(function () {
  'use strict';

  // Quiz progress lives only in this browser (localStorage). The former on-device
  // "accounts" (ID + password stored in this browser) were removed; whatever they
  // saved is still here under the legacy keys below and gets merged into the single
  // on-device progress by app.js (automatically for the account that was logged in,
  // or from Settings → Transfer & backup for the others).
  const PLAYERS_KEY = 'hirameki-lab.players.v1'; // legacy passwordless players
  const ACCOUNTS_KEY = 'hirameki-lab.accounts.v1'; // legacy on-device accounts
  const CURRENT_PLAYER_KEY = 'hirameki-lab.current-player'; // legacy "logged in" profile
  const BASE_QUIZ_KEY = 'hirameki-lab.quiz.v1'; // the progress (key kept for compatibility)
  const MERGED_KEY = 'trivia-lab.legacy-merged.v1';
  const DEFAULT_ID = 'default';

  // Localized message via dist/i18n.js (loaded before this file)
  function tr(key, params) {
    return window.triviaI18n ? window.triviaI18n.t(key, params) : key;
  }

  function safeRead(storage, key) {
    try {
      return storage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeWrite(storage, key, value) {
    try {
      storage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeRemove(storage, key) {
    try {
      storage.removeItem(key);
      return true;
    } catch (_) {
      return false;
    }
  }

  function readJsonArray(key) {
    const raw = safeRead(window.localStorage, key);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function getMergedIds() {
    return new Set(readJsonArray(MERGED_KEY).filter((id) => typeof id === 'string'));
  }

  // Former profiles that still have saved progress and haven't been merged yet
  function getLegacyProfiles() {
    const merged = getMergedIds();
    const seen = new Set();
    const out = [];
    for (const [key, kind] of [[ACCOUNTS_KEY, 'account'], [PLAYERS_KEY, 'player']]) {
      for (const p of readJsonArray(key)) {
        if (!p || typeof p !== 'object' || typeof p.id !== 'string') continue;
        const id = p.id.trim();
        if (!id || id === DEFAULT_ID || seen.has(id)) continue;
        seen.add(id);
        if (merged.has(id)) continue;
        const raw = safeRead(window.localStorage, BASE_QUIZ_KEY + '.' + id);
        if (!raw) continue;
        out.push({
          id: id,
          name: typeof p.name === 'string' && p.name.trim() ? p.name.trim() : id,
          kind: kind,
          raw: raw,
        });
      }
    }
    return out;
  }

  // The profile that was logged in on this device before login was removed (if any)
  function getActiveLegacyId() {
    const id = safeRead(window.sessionStorage, CURRENT_PLAYER_KEY) || safeRead(window.localStorage, CURRENT_PLAYER_KEY);
    return id && id !== DEFAULT_ID ? id : null;
  }

  // Remember that a former profile's progress was merged (its data itself is left untouched)
  function markLegacyMerged(id) {
    const merged = getMergedIds();
    merged.add(id);
    safeWrite(window.localStorage, MERGED_KEY, JSON.stringify(Array.from(merged)));
    if (getActiveLegacyId() === id) {
      safeRemove(window.sessionStorage, CURRENT_PLAYER_KEY);
      safeRemove(window.localStorage, CURRENT_PLAYER_KEY);
    }
  }

  function bytesToBase64Url(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(b64url) {
    const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  async function compressBytes(bytes) {
    if (typeof CompressionStream === 'undefined') return null;
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buf = await new Response(stream).arrayBuffer();
      return new Uint8Array(buf);
    } catch (_) {
      return null;
    }
  }

  async function decompressBytes(bytes) {
    if (typeof DecompressionStream === 'undefined') return null;
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    const buf = await new Response(stream).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function encodeTransferCode(stateObj) {
    const compact = {
      v: 1,
      a: stateObj.answers || {},
      e: stateObj.excludeAnswered !== false,
      c: stateObj.categoryFilter || 'all',
      m: stateObj.gradingMode === 'batch' ? 'batch' : 'instant',
      s: Number.isInteger(stateObj.roundSize) ? stateObj.roundSize : 5,
      h: Array.isArray(stateObj.history) ? stateObj.history : [],
      r: stateObj.round || null,
      p: stateObj.practice || null,
    };
    const rawBytes = new TextEncoder().encode(JSON.stringify(compact));
    const compressed = await compressBytes(rawBytes);
    if (compressed && compressed.length < rawBytes.length) {
      return 'HLAB1Z-' + bytesToBase64Url(compressed);
    }
    return 'HLAB1-' + bytesToBase64Url(rawBytes);
  }

  async function decodeTransferInput(rawInput) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { ok: false, error: tr('playersErr.importEmpty') };
    }

    // Codes run to thousands of characters and get wrapped/indented by mail and
    // note apps; base64url never contains whitespace, so ignore it in coded input.
    const compact = trimmed.replace(/\s+/g, '');

    try {
      if (compact.startsWith('HLAB1Z-')) {
        const bytes = base64UrlToBytes(compact.slice(7));
        const inflated = await decompressBytes(bytes);
        if (!inflated) {
          return { ok: false, error: tr('playersErr.noDecompress') };
        }
        const parsed = JSON.parse(new TextDecoder().decode(inflated));
        return unwrapTransferObject(parsed);
      }
      if (compact.startsWith('HLAB1-')) {
        const bytes = base64UrlToBytes(compact.slice(6));
        const parsed = JSON.parse(new TextDecoder().decode(bytes));
        return unwrapTransferObject(parsed);
      }
      const jsonParsed = JSON.parse(trimmed);
      return unwrapTransferObject(jsonParsed);
    } catch (_) {
      return { ok: false, error: tr('playersErr.badFormat') };
    }
  }

  function isPlainObject(v) {
    return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
  }

  function unwrapTransferObject(obj) {
    if (!isPlainObject(obj)) {
      return { ok: false, error: tr('playersErr.noProgress') };
    }
    if (obj.app === 'trivia-lab' || obj.app === 'hirameki-lab') {
      if (isPlainObject(obj.data) && (isPlainObject(obj.data.answers) || Array.isArray(obj.data.history) || isPlainObject(obj.data.round))) {
        return { ok: true, data: obj.data };
      }
      return { ok: false, error: tr('playersErr.badProgress') };
    }
    if (obj.v === 1 && isPlainObject(obj.a)) {
      return {
        ok: true,
        data: {
          answers: obj.a,
          excludeAnswered: obj.e !== false,
          categoryFilter: typeof obj.c === 'string' ? obj.c : 'all',
          gradingMode: obj.m === 'batch' ? 'batch' : 'instant',
          roundSize: Number.isInteger(obj.s) ? obj.s : 5,
          history: Array.isArray(obj.h) ? obj.h : [],
          round: isPlainObject(obj.r) ? obj.r : null,
          practice: isPlainObject(obj.p) ? obj.p : null,
        },
      };
    }
    if (isPlainObject(obj.answers) || isPlainObject(obj.round) || Array.isArray(obj.history)) {
      return { ok: true, data: obj };
    }
    return { ok: false, error: tr('playersErr.noValidProgress') };
  }

  window.quizPlayers = {
    storageKey: BASE_QUIZ_KEY,
    getLegacyProfiles: getLegacyProfiles,
    getActiveLegacyId: getActiveLegacyId,
    markLegacyMerged: markLegacyMerged,
    encodeTransferCode: encodeTransferCode,
    decodeTransferInput: decodeTransferInput,
  };
})();
