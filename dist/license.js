(function () {
  'use strict';

  const LICENSE_STORAGE_KEY = 'hirameki-lab.license.v1';
  const AD_SCHEDULE_KEY = 'hirameki-lab.ad-schedule.v1';
  const AD_INTERVAL_MS = 60 * 60 * 1000; // 1 hour
  const TOKEN_PREFIX = 'HNLIC1';
  const EXPECTED_ISSUER = 'hisator-notebook';
  const AD_FREE_PLANS = new Set(['pro', 'max']);

  // Public ECDSA P-256 verification key (safe to publish; private signing key is never stored here)
  const PUBLIC_KEY_JWK = Object.freeze({
    kty: 'EC',
    crv: 'P-256',
    x: 'kxZ7qX8yxmW2cMxjLq5AUVSb6nFalsXSh4MLHL-iH0c',
    y: 'awGI5NQ3a0R1KAz1npU27uXHT2Lq7IO31NtmLk06b90',
    ext: true,
    key_ops: ['verify'],
  });

  let importedPubKeyPromise = null;
  let currentStatus = createFreeStatus(null);
  let adTimerId = null;
  let adTriggerHandler = null;
  const changeListeners = new Set();

  function createFreeStatus(extra) {
    return Object.freeze({
      plan: 'free',
      isAdFree: false,
      verified: false,
      sub: null,
      iat: null,
      exp: null,
      token: null,
      reason: (extra && extra.reason) || null,
    });
  }

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeRemove(key) {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch (_) {
      return false;
    }
  }

  function base64UrlToBytes(b64url) {
    if (typeof b64url !== 'string' || !/^[A-Za-z0-9_-]+$/.test(b64url)) {
      throw new Error('Invalid base64url');
    }
    const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function isSubtleAvailable() {
    return Boolean(
      typeof window.crypto !== 'undefined' &&
        window.crypto.subtle &&
        typeof window.crypto.subtle.importKey === 'function' &&
        typeof window.crypto.subtle.verify === 'function'
    );
  }

  function getPublicKey() {
    if (!importedPubKeyPromise) {
      importedPubKeyPromise = window.crypto.subtle
        .importKey(
          'jwk',
          PUBLIC_KEY_JWK,
          { name: 'ECDSA', namedCurve: 'P-256' },
          false,
          ['verify']
        )
        .catch(function (err) {
          importedPubKeyPromise = null;
          throw err;
        });
    }
    return importedPubKeyPromise;
  }

  async function verifyToken(rawToken) {
    // Tokens are long and often pick up line breaks/spaces when copied from
    // mail or PDFs; base64url never contains whitespace, so strip all of it.
    const token = String(rawToken || '').replace(/\s+/g, '');
    if (!token) {
      return {
        ok: false,
        reason: 'empty',
        error: 'ライセンストークン（HNLIC1....）を入力してください。',
      };
    }

    const parts = token.split('.');
    if (parts.length !== 3 || parts[0] !== TOKEN_PREFIX) {
      return {
        ok: false,
        reason: 'format',
        error: 'トークン形式が正しくありません（HNLIC1.xxxx.yyyy 形式）。',
      };
    }

    if (!isSubtleAvailable()) {
      return {
        ok: false,
        reason: 'no-webcrypto',
        error: 'この閲覧環境では暗号署名検証（Web Crypto API）を利用できません。HTTPS またはローカルサーバー経由で開いてください。',
      };
    }

    let payloadBytes;
    let sigBytes;
    let payload;
    try {
      payloadBytes = base64UrlToBytes(parts[1]);
      sigBytes = base64UrlToBytes(parts[2]);
      payload = JSON.parse(new TextDecoder().decode(payloadBytes));
    } catch (_) {
      return {
        ok: false,
        reason: 'malformed',
        error: 'トークンの読み取りに失敗しました。正しいライセンストークンを入力してください。',
      };
    }

    if (sigBytes.length !== 64) {
      return {
        ok: false,
        reason: 'bad-signature',
        error: '署名の検証に失敗しました。トークンが改ざんされているか無効です。',
      };
    }

    let validSig = false;
    try {
      const pubKey = await getPublicKey();
      const signingInput = new TextEncoder().encode(TOKEN_PREFIX + '.' + parts[1]);
      validSig = await window.crypto.subtle.verify(
        { name: 'ECDSA', hash: 'SHA-256' },
        pubKey,
        sigBytes,
        signingInput
      );
    } catch (_) {
      validSig = false;
    }

    if (!validSig) {
      return {
        ok: false,
        reason: 'bad-signature',
        error: '署名の検証に失敗しました。トークンが改ざんされているか、別の鍵で発行されたものです。',
      };
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return { ok: false, reason: 'bad-payload', error: 'ライセンス内容が不正です。' };
    }
    if (payload.ver !== 1 || payload.iss !== EXPECTED_ISSUER) {
      return { ok: false, reason: 'bad-issuer', error: 'HisatorNotebook の有効なライセンスではありません。' };
    }

    const plan = typeof payload.plan === 'string' ? payload.plan.toLowerCase() : '';
    if (!['free', 'pro', 'max'].includes(plan)) {
      return { ok: false, reason: 'bad-plan', error: '不明なプラン種別が含まれています。' };
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (typeof payload.nbf === 'number' && Number.isFinite(payload.nbf) && nowSec < payload.nbf) {
      return {
        ok: false,
        reason: 'not-yet-valid',
        error: 'このライセンスはまだ有効開始前です。',
      };
    }
    if (typeof payload.exp === 'number' && Number.isFinite(payload.exp) && nowSec >= payload.exp) {
      return {
        ok: false,
        reason: 'expired',
        plan: plan,
        exp: payload.exp,
        sub: typeof payload.sub === 'string' ? payload.sub : null,
        error: 'このライセンスは有効期限が切れています。',
      };
    }

    const isAdFree = AD_FREE_PLANS.has(plan);
    return {
      ok: true,
      status: Object.freeze({
        plan: plan,
        isAdFree: isAdFree,
        verified: true,
        sub: typeof payload.sub === 'string' ? payload.sub : null,
        iat: typeof payload.iat === 'number' ? payload.iat : null,
        exp: typeof payload.exp === 'number' ? payload.exp : null,
        token: token,
        reason: isAdFree ? null : 'plan-below-pro',
      }),
    };
  }

  function notifyListeners() {
    for (const fn of changeListeners) {
      try {
        fn(currentStatus);
      } catch (_) {
        // isolate listener errors
      }
    }
  }

  function clearAdTimer() {
    if (adTimerId !== null) {
      window.clearTimeout(adTimerId);
      adTimerId = null;
    }
  }

  function readNextAdAt() {
    const raw = safeGet(AD_SCHEDULE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.nextShowAt === 'number' && Number.isFinite(parsed.nextShowAt) && parsed.nextShowAt > 0) {
        return parsed.nextShowAt;
      }
    } catch (_) {
      // ignore corrupted
    }
    return null;
  }

  let memoryNextAdAt = null;

  function writeNextAdAt(timestampMs) {
    memoryNextAdAt = timestampMs;
    safeSet(AD_SCHEDULE_KEY, JSON.stringify({ nextShowAt: timestampMs }));
  }

  function ensureNextAdAt() {
    const existing = readNextAdAt();
    if (existing !== null) {
      memoryNextAdAt = existing;
      return existing;
    }
    if (memoryNextAdAt !== null) return memoryNextAdAt;
    const next = Date.now() + AD_INTERVAL_MS;
    writeNextAdAt(next);
    return next;
  }

  function scheduleAdCheck() {
    clearAdTimer();
    if (currentStatus.isAdFree) return;

    const nextShowAt = ensureNextAdAt();
    const delay = nextShowAt - Date.now();

    if (delay <= 0) {
      fireAdPopupIfEligible();
      return;
    }

    // Clamp timeout safely (also re-checked on expiry & visibilitychange)
    const waitMs = Math.min(delay, AD_INTERVAL_MS);
    adTimerId = window.setTimeout(function () {
      adTimerId = null;
      recheckNow();
    }, waitMs);
  }

  async function fireAdPopupIfEligible() {
    // Re-verify stored license right before displaying ad popup (handles expiry while tab stays open)
    await refreshLicenseFromStorage(false);
    if (currentStatus.isAdFree) {
      clearAdTimer();
      return;
    }
    if (typeof adTriggerHandler === 'function') {
      adTriggerHandler({ preview: false });
    }
  }

  function recordAdDismissed() {
    if (currentStatus.isAdFree) {
      clearAdTimer();
      return;
    }
    const next = Date.now() + AD_INTERVAL_MS;
    writeNextAdAt(next);
    scheduleAdCheck();
  }

  function triggerAdPreview() {
    if (typeof adTriggerHandler === 'function') {
      adTriggerHandler({ preview: true });
    }
  }

  async function refreshLicenseFromStorage(shouldSchedule) {
    const raw = safeGet(LICENSE_STORAGE_KEY);
    let nextStatus = createFreeStatus(null);

    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.token === 'string') {
          const check = await verifyToken(parsed.token);
          if (check.ok) {
            nextStatus = check.status;
          } else {
            nextStatus = createFreeStatus({ reason: check.reason });
          }
        }
      } catch (_) {
        nextStatus = createFreeStatus({ reason: 'corrupted' });
      }
    }

    const changed =
      nextStatus.plan !== currentStatus.plan ||
      nextStatus.isAdFree !== currentStatus.isAdFree ||
      nextStatus.token !== currentStatus.token ||
      nextStatus.reason !== currentStatus.reason;

    currentStatus = nextStatus;

    if (currentStatus.isAdFree) {
      clearAdTimer();
    } else if (shouldSchedule !== false) {
      scheduleAdCheck();
    }

    if (changed) {
      notifyListeners();
    }
    return currentStatus;
  }

  async function applyToken(rawToken) {
    const check = await verifyToken(rawToken);
    if (!check.ok) {
      return check;
    }

    const status = check.status;
    if (!status.isAdFree) {
      return {
        ok: false,
        reason: 'plan-below-pro',
        status: status,
        error: 'Freeプランの正規ライセンスを確認しました。広告を非表示にするには HisatorNotebook Pro 版以上のライセンスが必要です。',
      };
    }

    if (!safeSet(LICENSE_STORAGE_KEY, JSON.stringify({ token: status.token }))) {
      return {
        ok: false,
        reason: 'storage-unavailable',
        error: 'ブラウザの保存領域が利用できないため、ライセンスを保存できません。',
      };
    }

    currentStatus = status;
    clearAdTimer();
    notifyListeners();
    return { ok: true, status: currentStatus };
  }

  function clearLicense() {
    safeRemove(LICENSE_STORAGE_KEY);
    currentStatus = createFreeStatus(null);
    scheduleAdCheck();
    notifyListeners();
    return currentStatus;
  }

  function getNextAdAt() {
    if (currentStatus.isAdFree) return null;
    return ensureNextAdAt();
  }

  function onChange(fn) {
    if (typeof fn === 'function') {
      changeListeners.add(fn);
    }
    return function unsubscribe() {
      changeListeners.delete(fn);
    };
  }

  function setAdTriggerHandler(fn) {
    adTriggerHandler = typeof fn === 'function' ? fn : null;
    if (adTriggerHandler && !currentStatus.isAdFree) {
      const nextAt = readNextAdAt();
      if (nextAt !== null && nextAt <= Date.now()) {
        fireAdPopupIfEligible();
      }
    }
  }

  async function recheckNow() {
    await refreshLicenseFromStorage(true);
    return currentStatus;
  }

  window.addEventListener('storage', function (event) {
    if (event.storageArea !== window.localStorage) return;
    if (event.key === LICENSE_STORAGE_KEY || event.key === null) {
      refreshLicenseFromStorage(true);
    } else if (event.key === AD_SCHEDULE_KEY) {
      scheduleAdCheck();
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') {
      recheckNow();
    }
  });

  const readyPromise = refreshLicenseFromStorage(true).then(function (status) {
    notifyListeners();
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('previewAd') === '1' && !status.isAdFree) {
        window.setTimeout(triggerAdPreview, 150);
      }
    } catch (_) {
      // ignore invalid URL search
    }
    return status;
  });

  window.hisatorLicense = {
    AD_INTERVAL_MS: AD_INTERVAL_MS,
    ready: readyPromise,
    getStatus: function () {
      return currentStatus;
    },
    verifyToken: verifyToken,
    applyToken: applyToken,
    clearLicense: clearLicense,
    getNextAdAt: getNextAdAt,
    recordAdDismissed: recordAdDismissed,
    setAdTriggerHandler: setAdTriggerHandler,
    triggerAdPreview: triggerAdPreview,
    onChange: onChange,
    recheckNow: recheckNow,
  };
})();
