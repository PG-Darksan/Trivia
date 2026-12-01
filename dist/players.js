(function () {
  'use strict';

  const PLAYERS_KEY = 'hirameki-lab.players.v1';
  const ACCOUNTS_KEY = 'hirameki-lab.accounts.v1';
  const CURRENT_PLAYER_KEY = 'hirameki-lab.current-player';
  const BASE_QUIZ_KEY = 'hirameki-lab.quiz.v1';
  const DEFAULT_PLAYER = Object.freeze({
    id: 'default',
    name: 'プレイヤー1',
    isGuest: true,
    hasPassword: false,
    createdAt: null,
  });
  const MAX_NAME_LENGTH = 24;
  const MIN_PASSWORD_LENGTH = 4;
  const PBKDF2_ITERATIONS = 100000;

  // Localized message via dist/i18n.js (loaded before this file)
  function tr(key, params) {
    return window.triviaI18n ? window.triviaI18n.t(key, params) : key;
  }

  function normalizeName(name) {
    return String(name).trim().normalize('NFKC').toLowerCase();
  }

  function generateUuid() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
      return (
        hex.slice(0, 8) +
        '-' +
        hex.slice(8, 12) +
        '-' +
        hex.slice(12, 16) +
        '-' +
        hex.slice(16, 20) +
        '-' +
        hex.slice(20)
      );
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function randomHex(byteLen) {
    const bytes = new Uint8Array(byteLen);
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < byteLen; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  // Pure-JS SHA-256 fallback (for file:// where crypto.subtle may be unavailable)
  function sha256Fallback(asciiOrUtf8Bytes) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const msg = asciiOrUtf8Bytes;
    const bitLen = msg.length * 8;
    const paddedLen = (((msg.length + 9 + 63) >> 6) << 6);
    const padded = new Uint8Array(paddedLen);
    padded.set(msg);
    padded[msg.length] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    dv.setUint32(paddedLen - 4, bitLen >>> 0, false);

    const W = new Uint32Array(64);
    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(offset + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = ((W[i - 15] >>> 7) | (W[i - 15] << 25)) ^ ((W[i - 15] >>> 18) | (W[i - 15] << 14)) ^ (W[i - 15] >>> 3);
        const s1 = ((W[i - 2] >>> 17) | (W[i - 2] << 15)) ^ ((W[i - 2] >>> 19) | (W[i - 2] << 13)) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [
        (H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0,
        (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0,
      ];
    }
    return H.map((x) => x.toString(16).padStart(8, '0')).join('');
  }

  async function hashPassword(password, saltHex, algoHint) {
    const enc = new TextEncoder();
    const useSubtle =
      algoHint !== 'sha256-iter' &&
      typeof crypto !== 'undefined' &&
      crypto.subtle &&
      typeof crypto.subtle.importKey === 'function';

    if (algoHint === 'pbkdf2-sha256' && !useSubtle) {
      return {
        hash: null,
        algo: 'pbkdf2-sha256',
        error: tr('playersErr.noSecureCrypto'),
      };
    }

    if (useSubtle) {
      try {
        const keyMaterial = await crypto.subtle.importKey(
          'raw',
          enc.encode(password),
          { name: 'PBKDF2' },
          false,
          ['deriveBits']
        );
        const bits = await crypto.subtle.deriveBits(
          {
            name: 'PBKDF2',
            salt: enc.encode(saltHex),
            iterations: PBKDF2_ITERATIONS,
            hash: 'SHA-256',
          },
          keyMaterial,
          256
        );
        const hashHex = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
        return { hash: hashHex, algo: 'pbkdf2-sha256' };
      } catch (_) {
        if (algoHint === 'pbkdf2-sha256') {
          return {
            hash: null,
            algo: 'pbkdf2-sha256',
            error: tr('playersErr.hashFailed'),
          };
        }
        // fall through to JS fallback
      }
    }

    let digest = sha256Fallback(enc.encode(saltHex + ':' + password));
    for (let i = 0; i < 200; i++) {
      digest = sha256Fallback(enc.encode(digest + ':' + saltHex));
    }
    return { hash: digest, algo: 'sha256-iter' };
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

  function loadAdditionalPlayersRaw() {
    const raw = safeRead(window.localStorage, PLAYERS_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function loadAccountsMap() {
    const raw = safeRead(window.localStorage, ACCOUNTS_KEY);
    const map = new Map();
    if (!raw) return map;
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return map;
      for (const acc of parsed) {
        if (!acc || typeof acc !== 'object') continue;
        if (typeof acc.id !== 'string' || typeof acc.name !== 'string') continue;
        const id = acc.id.trim();
        const name = acc.name.trim();
        if (!id || id === DEFAULT_PLAYER.id || !name || name.length > MAX_NAME_LENGTH) continue;
        if (typeof acc.salt !== 'string' || typeof acc.hash !== 'string') continue;
        map.set(id, {
          id,
          name,
          salt: acc.salt,
          hash: acc.hash,
          algo: typeof acc.algo === 'string' ? acc.algo : 'pbkdf2-sha256',
          createdAt: typeof acc.createdAt === 'number' ? acc.createdAt : null,
        });
      }
    } catch (_) {
      // ignore corrupted
    }
    return map;
  }

  function saveAccountsMap(map) {
    return safeWrite(window.localStorage, ACCOUNTS_KEY, JSON.stringify(Array.from(map.values())));
  }

  function loadAdditionalPlayers() {
    const legacyList = loadAdditionalPlayersRaw();
    const accountsMap = loadAccountsMap();

    const seenIds = new Set([DEFAULT_PLAYER.id]);
    const seenNames = new Set([normalizeName(DEFAULT_PLAYER.name)]);
    const valid = [];

    function pushCandidate(idRaw, nameRaw, accMeta) {
      if (typeof idRaw !== 'string' || typeof nameRaw !== 'string') return;
      const id = idRaw.trim();
      const name = nameRaw.trim();
      if (!id || id === DEFAULT_PLAYER.id || seenIds.has(id)) return;
      if (!name || name.length > MAX_NAME_LENGTH) return;
      const norm = normalizeName(name);
      if (seenNames.has(norm)) return;
      seenIds.add(id);
      seenNames.add(norm);
      valid.push({
        id,
        name,
        isGuest: false,
        hasPassword: Boolean(accMeta),
        createdAt: accMeta ? accMeta.createdAt : null,
      });
    }

    for (const item of legacyList) {
      if (!item || typeof item !== 'object') continue;
      pushCandidate(item.id, item.name, accountsMap.get(item.id));
    }
    for (const acc of accountsMap.values()) {
      pushCandidate(acc.id, acc.name, acc);
    }

    return valid;
  }

  function getAllPlayers() {
    return [DEFAULT_PLAYER, ...loadAdditionalPlayers()];
  }

  // Profiles without a password: the default guest plus any legacy "simple players".
  function getPasswordlessPlayers() {
    return getAllPlayers()
      .filter((p) => !p.hasPassword)
      .map((p) => ({ id: p.id, name: p.name, isGuest: p.id === DEFAULT_PLAYER.id }));
  }

  function switchToPasswordlessPlayer(id) {
    const target = getAllPlayers().find((p) => p.id === id && !p.hasPassword);
    if (!target) {
      return { ok: false, error: tr('playersErr.playerNotFound') };
    }
    if (!setCurrentPlayerId(target.id, true)) {
      return { ok: false, error: tr('playersErr.switchStorage') };
    }
    window.location.reload();
    return { ok: true };
  }

  function getRegisteredAccounts() {
    const accountsMap = loadAccountsMap();
    return Array.from(accountsMap.values()).map((a) => ({
      id: a.id,
      name: a.name,
      createdAt: a.createdAt,
    }));
  }

  function resolveCurrentPlayer() {
    const players = getAllPlayers();
    const sessionId = safeRead(window.sessionStorage, CURRENT_PLAYER_KEY);
    const localId = safeRead(window.localStorage, CURRENT_PLAYER_KEY);
    const candidateId = sessionId || localId || DEFAULT_PLAYER.id;
    const matched = players.find((p) => p.id === candidateId);
    return matched || DEFAULT_PLAYER;
  }

  function setCurrentPlayerId(id, remember) {
    if (remember === false) {
      safeRemove(window.localStorage, CURRENT_PLAYER_KEY);
      return safeWrite(window.sessionStorage, CURRENT_PLAYER_KEY, id);
    }
    safeRemove(window.sessionStorage, CURRENT_PLAYER_KEY);
    return safeWrite(window.localStorage, CURRENT_PLAYER_KEY, id);
  }

  function logoutToGuest() {
    safeRemove(window.sessionStorage, CURRENT_PLAYER_KEY);
    safeRemove(window.localStorage, CURRENT_PLAYER_KEY);
    window.location.reload();
  }

  function getQuizKeyForId(id) {
    return id === DEFAULT_PLAYER.id ? BASE_QUIZ_KEY : BASE_QUIZ_KEY + '.' + id;
  }

  const currentPlayer = resolveCurrentPlayer();
  const storageKey = getQuizKeyForId(currentPlayer.id);

  async function registerAccount({ username, password, migrateGuest, remember }) {
    const trimmed = String(username || '').trim();
    if (!trimmed) {
      return { ok: false, error: tr('playersErr.usernameRequired') };
    }
    if (trimmed.length > MAX_NAME_LENGTH) {
      return { ok: false, error: tr('playersErr.usernameTooLong', { max: MAX_NAME_LENGTH }) };
    }
    if (String(password || '').length < MIN_PASSWORD_LENGTH) {
      return { ok: false, error: tr('playersErr.passwordTooShort', { min: MIN_PASSWORD_LENGTH }) };
    }

    const latestAll = getAllPlayers();
    const norm = normalizeName(trimmed);
    if (latestAll.some((p) => normalizeName(p.name) === norm)) {
      return { ok: false, error: tr('playersErr.usernameTaken') };
    }

    const id = generateUuid();
    const salt = randomHex(16);
    const { hash, algo } = await hashPassword(password, salt);

    const accountsMap = loadAccountsMap();
    accountsMap.set(id, {
      id,
      name: trimmed,
      salt,
      hash,
      algo,
      createdAt: Date.now(),
    });

    const latestLegacy = loadAdditionalPlayersRaw().filter(
      (p) => p && typeof p.id === 'string' && typeof p.name === 'string'
    );
    latestLegacy.push({ id, name: trimmed });

    const prevLegacyRaw = safeRead(window.localStorage, PLAYERS_KEY);
    const okAcc = saveAccountsMap(accountsMap);
    const okList = okAcc && safeWrite(window.localStorage, PLAYERS_KEY, JSON.stringify(latestLegacy));
    if (!okAcc || !okList) {
      if (okAcc) {
        accountsMap.delete(id);
        saveAccountsMap(accountsMap);
      }
      return { ok: false, error: tr('playersErr.registerStorage') };
    }

    // Carry over the records of the profile in use (default guest or a legacy
    // passwordless player); a signed-in account has nothing to migrate.
    if (migrateGuest && !currentPlayer.hasPassword) {
      const guestRaw = safeRead(window.localStorage, storageKey);
      if (guestRaw) {
        const okMigrate = safeWrite(window.localStorage, getQuizKeyForId(id), guestRaw);
        if (!okMigrate) {
          accountsMap.delete(id);
          saveAccountsMap(accountsMap);
          if (prevLegacyRaw === null) safeRemove(window.localStorage, PLAYERS_KEY);
          else safeWrite(window.localStorage, PLAYERS_KEY, prevLegacyRaw);
          return { ok: false, error: tr('playersErr.migrateFailed') };
        }
      }
    }

    if (!setCurrentPlayerId(id, remember !== false)) {
      return { ok: false, error: tr('playersErr.sessionSaveFailed') };
    }

    return { ok: true, id, name: trimmed };
  }

  async function loginAccount({ username, password, remember }) {
    const trimmed = String(username || '').trim();
    if (!trimmed) {
      return { ok: false, error: tr('playersErr.usernameRequired') };
    }
    if (!password) {
      return { ok: false, error: tr('playersErr.passwordRequired') };
    }

    const norm = normalizeName(trimmed);
    const accountsMap = loadAccountsMap();
    let matched = null;
    for (const acc of accountsMap.values()) {
      if (normalizeName(acc.name) === norm) {
        matched = acc;
        break;
      }
    }

    if (!matched) {
      return { ok: false, error: tr('playersErr.badCredentials') };
    }

    const hashed = await hashPassword(password, matched.salt, matched.algo);
    if (hashed.error) {
      return { ok: false, error: hashed.error };
    }
    if (hashed.hash !== matched.hash) {
      return { ok: false, error: tr('playersErr.badCredentials') };
    }

    if (!setCurrentPlayerId(matched.id, remember !== false)) {
      return { ok: false, error: tr('playersErr.sessionSaveFailed') };
    }

    return { ok: true, id: matched.id, name: matched.name };
  }

  async function changePassword({ currentPassword, newPassword }) {
    if (currentPlayer.isGuest || !currentPlayer.hasPassword) {
      return { ok: false, error: tr('playersErr.passwordOnlyLoggedIn') };
    }
    if (String(newPassword || '').length < MIN_PASSWORD_LENGTH) {
      return { ok: false, error: tr('playersErr.newPasswordTooShort', { min: MIN_PASSWORD_LENGTH }) };
    }

    const accountsMap = loadAccountsMap();
    const acc = accountsMap.get(currentPlayer.id);
    if (!acc) {
      return { ok: false, error: tr('playersErr.accountNotFound') };
    }

    const check = await hashPassword(currentPassword || '', acc.salt, acc.algo);
    if (check.hash !== acc.hash) {
      return { ok: false, error: tr('playersErr.currentPasswordWrong') };
    }

    const nextSalt = randomHex(16);
    const nextHash = await hashPassword(newPassword, nextSalt);
    acc.salt = nextSalt;
    acc.hash = nextHash.hash;
    acc.algo = nextHash.algo;
    accountsMap.set(acc.id, acc);

    if (!saveAccountsMap(accountsMap)) {
      return { ok: false, error: tr('playersErr.passwordSaveFailed') };
    }
    return { ok: true };
  }

  // Transfer Code (Base64URL with optional deflate-raw compression) & JSON backup helpers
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

  function appendControls(container) {
    if (!container) return;

    const players = getAllPlayers();
    const active = players.find((p) => p.id === currentPlayer.id) || DEFAULT_PLAYER;
    const passwordlessPlayers = players.filter((p) => !p.hasPassword);

    const details = document.createElement('details');
    details.className = 'player-details';

    const summary = document.createElement('summary');
    summary.className = 'player-summary';

    const summaryLabel = document.createElement('span');
    summaryLabel.textContent = active.hasPassword ? tr('players.loggedIn') : tr('players.player');

    const summaryName = document.createElement('span');
    summaryName.className = 'player-summary-name';
    summaryName.textContent = active.name;

    summary.appendChild(summaryLabel);
    summary.appendChild(summaryName);
    details.appendChild(summary);

    const panel = document.createElement('div');
    panel.className = 'player-panel';

    const accountCtaRow = document.createElement('div');
    accountCtaRow.className = 'player-row';

    const accountBtn = document.createElement('button');
    accountBtn.type = 'button';
    accountBtn.className = 'btn btn-primary btn-sm';
    accountBtn.textContent = active.hasPassword
      ? tr('players.openAccount')
      : tr('players.loginOrRegister');
    accountBtn.addEventListener('click', function () {
      const trigger = document.getElementById('nav-account') || document.getElementById('nav-account-mobile');
      if (trigger) trigger.click();
    });
    accountCtaRow.appendChild(accountBtn);
    panel.appendChild(accountCtaRow);

    const errorMsg = document.createElement('p');
    errorMsg.className = 'player-error';
    errorMsg.setAttribute('role', 'alert');
    errorMsg.hidden = true;

    function showError(text) {
      errorMsg.textContent = text;
      errorMsg.hidden = false;
    }

    function clearError() {
      errorMsg.textContent = '';
      errorMsg.hidden = true;
    }

    if (passwordlessPlayers.length > 1) {
      const switchRow = document.createElement('div');
      switchRow.className = 'player-row';

      const switchLabel = document.createElement('label');
      switchLabel.className = 'player-label';
      switchLabel.htmlFor = 'player-select-input';
      switchLabel.textContent = tr('players.switchSimple');

      const select = document.createElement('select');
      select.id = 'player-select-input';
      select.className = 'player-select';

      for (const player of passwordlessPlayers) {
        const option = document.createElement('option');
        option.value = player.id;
        option.textContent = player.name;
        if (player.id === active.id) option.selected = true;
        select.appendChild(option);
      }

      const switchBtn = document.createElement('button');
      switchBtn.type = 'button';
      switchBtn.className = 'btn btn-secondary btn-sm';
      switchBtn.id = 'player-switch-btn';
      switchBtn.textContent = tr('account.switch');

      switchBtn.addEventListener('click', function () {
        clearError();
        const targetId = select.value;
        const latest = getAllPlayers().filter((p) => !p.hasPassword);
        const exists = latest.some((p) => p.id === targetId);
        const nextId = exists ? targetId : DEFAULT_PLAYER.id;
        if (!setCurrentPlayerId(nextId, true)) {
          showError(tr('playersErr.switchStorage'));
          return;
        }
        window.location.reload();
      });

      switchRow.appendChild(switchLabel);
      switchRow.appendChild(select);
      switchRow.appendChild(switchBtn);
      panel.appendChild(switchRow);
    }

    const createForm = document.createElement('form');
    createForm.className = 'player-row';
    createForm.noValidate = true;

    const createLabel = document.createElement('label');
    createLabel.className = 'player-label';
    createLabel.htmlFor = 'player-create-input';
    createLabel.textContent = tr('players.addSimple', { max: MAX_NAME_LENGTH });

    const input = document.createElement('input');
    input.id = 'player-create-input';
    input.className = 'player-input';
    input.type = 'text';
    input.maxLength = MAX_NAME_LENGTH;
    input.placeholder = tr('players.addPlaceholder');
    input.autocomplete = 'off';

    const addBtn = document.createElement('button');
    addBtn.type = 'submit';
    addBtn.className = 'btn btn-secondary btn-sm';
    addBtn.id = 'player-add-btn';
    addBtn.textContent = tr('players.addAndSwitch');

    createForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearError();

      const trimmed = input.value.trim();
      if (!trimmed) {
        showError(tr('playersErr.nameRequired'));
        input.focus();
        return;
      }
      if (trimmed.length > MAX_NAME_LENGTH) {
        showError(tr('playersErr.nameTooLong', { max: MAX_NAME_LENGTH }));
        input.focus();
        return;
      }

      const latestAll = getAllPlayers();
      const normalized = normalizeName(trimmed);
      if (latestAll.some((p) => normalizeName(p.name) === normalized)) {
        showError(tr('playersErr.nameTaken'));
        input.focus();
        return;
      }

      const latestLegacy = loadAdditionalPlayersRaw().filter(
        (p) => p && typeof p.id === 'string' && typeof p.name === 'string'
      );
      const newPlayer = { id: generateUuid(), name: trimmed };
      latestLegacy.push(newPlayer);

      const savedList = safeWrite(window.localStorage, PLAYERS_KEY, JSON.stringify(latestLegacy));
      const savedCurrent = setCurrentPlayerId(newPlayer.id, true);
      if (!savedList || !savedCurrent) {
        showError(tr('playersErr.addStorage'));
        return;
      }

      window.location.reload();
    });

    createForm.appendChild(createLabel);
    createForm.appendChild(input);
    createForm.appendChild(addBtn);

    panel.appendChild(createForm);
    panel.appendChild(errorMsg);
    details.appendChild(panel);
    container.appendChild(details);
  }

  window.quizPlayers = {
    storageKey: storageKey,
    currentPlayerKey: CURRENT_PLAYER_KEY,
    currentPlayer: Object.freeze({ ...currentPlayer }),
    appendControls: appendControls,
    getPasswordlessPlayers: getPasswordlessPlayers,
    switchToPasswordlessPlayer: switchToPasswordlessPlayer,
    getRegisteredAccounts: getRegisteredAccounts,
    registerAccount: registerAccount,
    loginAccount: loginAccount,
    logoutToGuest: logoutToGuest,
    changePassword: changePassword,
    encodeTransferCode: encodeTransferCode,
    decodeTransferInput: decodeTransferInput,
  };
})();
