(function () {
  'use strict';

  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));
  const QUESTION_INDEX_MAP = new Map(QUESTIONS.map((q, idx) => [q.id, idx + 1]));
  const CATEGORIES = Array.from(new Set(QUESTIONS.map((q) => q.category)));
  const TOTAL_QUESTIONS = QUESTIONS.length;
  const ROUND_SIZE = 5;
  const MAX_HISTORY = 20;
  const CATALOG_PAGE_SIZE = 50;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const INITIAL_ORDER_IDS = ['octopus', 'moon-cycle', 'equator', 'potato', 'piano-hammer'];
  const HISATOR_CONTACT_ENDPOINT = 'https://api.hisator-notebook.com/contact';
  const CONTACT_TIMEOUT_MS = 20000;
  const CONTACT_MESSAGE_MIN = 5;
  const CONTACT_MESSAGE_MAX = 4500;
  // `label` stays Japanese on purpose: it is only used in the metadata sent to the developer inbox.
  const CONTACT_CATEGORY_META = Object.freeze({
    'question-error': { label: '問題の誤り・誤字の報告', labelKey: 'contact.catQuestionError', apiCategory: 'bug' },
    bug: { label: 'アプリの不具合・バグ報告', labelKey: 'contact.catBug', apiCategory: 'bug' },
    request: { label: '問題のリクエスト・機能要望', labelKey: 'contact.catRequest', apiCategory: 'request' },
    other: { label: 'その他のお問い合わせ', labelKey: 'contact.catOther', apiCategory: 'other' },
  });

  // i18n (dist/i18n.js). The fallback keeps the app usable in Japanese if it failed to load.
  const i18n = window.triviaI18n || {
    LANGUAGES: [{ code: 'ja', label: '日本語' }],
    SOURCE_LANG: 'ja',
    t: function (key) { return key; },
    getLanguage: function () { return 'ja'; },
    setLanguage: function () { return Promise.resolve(true); },
    onChange: function () {},
    applyStatic: function () {},
    setStaticParams: function () {},
    categoryLabel: function (c) { return c; },
    questionText: function (q) {
      return {
        translated: false,
        prompt: q.prompt,
        choices: q.choices,
        explanation: q.explanation,
        hint: q.hint,
        refTitles: [q.reference].concat(q.references || []).map((r) => r && r.title),
        videoTitles: (q.videos || []).map((v) => v && v.title),
      };
    },
    hasQuestionPack: function () { return true; },
    loadQuestionPack: function () { return Promise.resolve(true); },
    initialPackReady: Promise.resolve(true),
  };
  const t = i18n.t;
  const catLabel = i18n.categoryLabel;
  const qt = i18n.questionText;

  // Lowercase + strip accents/full-width digits so "cancion" finds "canción" and "４２" finds "42"
  function foldSearchText(raw) {
    let s = String(raw || '').replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));
    try {
      s = s.normalize('NFKD').replace(/[̀-ͯ]/g, '');
    } catch (_) {
      // older browsers without String.prototype.normalize
    }
    return s.toLowerCase();
  }

  // Search index per display language: translated text + the Japanese original
  const searchIndexCache = {};
  function getSearchIndex() {
    const lang = i18n.getLanguage();
    const cacheKey = lang + (i18n.hasQuestionPack(lang) ? ':full' : ':ja');
    if (searchIndexCache[cacheKey]) return searchIndexCache[cacheKey];
    const index = QUESTIONS.map((q, idx) => {
      const num = idx + 1;
      const numPadded = String(num).padStart(3, '0');
      const tr = qt(q);
      const parts = [
        String(num),
        numPadded,
        'no.' + num,
        'no.' + numPadded,
        q.id,
        q.category,
        catLabel(q.category),
        q.prompt,
        ...(Array.isArray(q.choices) ? q.choices : []),
        q.explanation || '',
        q.hint || '',
      ];
      if (tr.translated) {
        parts.push(tr.prompt, ...tr.choices, tr.explanation || '', tr.hint || '');
      }
      return { question: q, index: idx, number: num, searchText: foldSearchText(parts.join(' ')) };
    });
    searchIndexCache[cacheKey] = index;
    return index;
  }

  const playersApi = window.quizPlayers || {
    storageKey: 'hirameki-lab.quiz.v1',
    getLegacyProfiles: function () { return []; },
    getActiveLegacyId: function () { return null; },
    markLegacyMerged: function () {},
  };
  const licenseApi = window.hisatorLicense || null;
  const STORAGE_KEY = playersApi.storageKey;

  const dom = {
    siteHeader: document.querySelector('.site-header'),
    brandLink: document.getElementById('brand-link'),
    navQuiz: document.getElementById('nav-quiz'),
    navCatalog: document.getElementById('nav-catalog'),
    navReview: document.getElementById('nav-review'),
    navReviewBadge: document.getElementById('nav-review-badge'),
    navContact: document.getElementById('nav-contact'),
    navAccount: document.getElementById('nav-account'),
    navAccountMobile: document.getElementById('nav-account-mobile'),
    accountLabels: document.querySelectorAll('[data-account-label]'),

    heroEyebrowText: document.getElementById('hero-eyebrow-text'),
    heroTitle: document.getElementById('hero-title'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    practiceBackBtn: document.getElementById('practice-back-btn'),
    scoreCard: document.getElementById('score-card'),
    scoreLabel: document.getElementById('score-label'),
    scoreValue: document.getElementById('score-value'),
    scoreTotal: document.getElementById('score-total'),

    viewQuiz: document.getElementById('view-quiz'),
    questionNumber: document.getElementById('question-number'),
    questionCategoryText: document.getElementById('question-category-text'),
    questionPrompt: document.getElementById('question-prompt'),
    questionArt: document.getElementById('question-art'),
    answerHeading: document.getElementById('answer-heading'),
    choicesList: document.getElementById('choices-list'),
    feedbackBox: document.getElementById('feedback-box'),
    feedbackBadge: document.getElementById('feedback-badge'),
    feedbackAnswerLine: document.getElementById('feedback-answer-line'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    feedbackReferenceRow: document.getElementById('feedback-reference-row'),
    feedbackReferenceLink: document.getElementById('feedback-reference-link'),
    feedbackReportBtn: document.getElementById('feedback-report-btn'),
    nextBtn: document.getElementById('next-btn'),
    hintToggle: document.getElementById('hint-toggle'),
    hintToggleLabel: document.getElementById('hint-toggle-label'),
    hintBody: document.getElementById('hint-body'),
    hintText: document.getElementById('hint-text'),
    progressCard: document.getElementById('progress-card'),
    progressSegments: document.getElementById('progress-segments'),
    progressText: document.getElementById('progress-text'),

    viewResult: document.getElementById('view-result'),
    resultEyebrow: document.getElementById('result-eyebrow'),
    resultHeading: document.getElementById('result-heading'),
    resultMessage: document.getElementById('result-message'),
    resultScoreNum: document.getElementById('result-score-num'),
    resultScoreDen: document.getElementById('result-score-den'),
    resultCompleteBanner: document.getElementById('result-complete-banner'),
    resultCompleteTitle: document.getElementById('result-complete-title'),
    resultIncludeAllBtn: document.getElementById('result-include-all-btn'),
    retryBtn: document.getElementById('retry-btn'),
    resultBackQuizBtn: document.getElementById('result-back-quiz-btn'),
    resultReviewBtn: document.getElementById('result-review-btn'),
    resultReviewTitle: document.getElementById('result-review-title'),
    resultReviewList: document.getElementById('result-review-list'),

    viewComplete: document.getElementById('view-complete'),
    completeHeading: document.getElementById('complete-heading'),
    completeDesc: document.getElementById('complete-desc'),
    completeIncludeAllBtn: document.getElementById('complete-include-all-btn'),

    viewCatalog: document.getElementById('view-catalog'),
    catalogSearchInput: document.getElementById('catalog-search-input'),
    catalogSearchClear: document.getElementById('catalog-search-clear'),
    catalogStatusSelect: document.getElementById('catalog-status-select'),
    catalogSortSelect: document.getElementById('catalog-sort-select'),
    catalogCategoryChips: document.getElementById('catalog-category-chips'),
    catalogCount: document.getElementById('catalog-count'),
    catalogRevealAll: document.getElementById('catalog-reveal-all'),
    catalogList: document.getElementById('catalog-list'),
    catalogPagination: document.getElementById('catalog-pagination'),

    dialogAccount: document.getElementById('dialog-account'),
    accountDialogBody: document.getElementById('account-dialog-body'),
    viewReview: document.getElementById('view-review'),
    dialogReferences: document.getElementById('dialog-references'),
    viewContact: document.getElementById('view-contact'),
    contactCancelBtn: document.getElementById('contact-cancel-btn'),
    contactDoneBtn: document.getElementById('contact-done-btn'),
    dialogAdPopup: document.getElementById('dialog-ad-popup'),
    headerAdBtns: document.querySelectorAll('[data-open-ad]'),
    footerLicenseBtn: document.getElementById('footer-license-btn'),
    footerCatalogBtn: document.getElementById('footer-catalog-btn'),
    footerContactBtn: document.getElementById('footer-contact-btn'),
    adPopupLicenseBtn: document.getElementById('ad-popup-license-btn'),
    adPopupDismissBtn: document.getElementById('ad-popup-dismiss-btn'),

    reviewWrongCount: document.getElementById('review-wrong-count'),
    reviewBatchActions: document.getElementById('review-batch-actions'),
    reviewStart5Btn: document.getElementById('review-start-5-btn'),
    reviewStartAllBtn: document.getElementById('review-start-all-btn'),
    reviewFilterRow: document.getElementById('review-filter-row'),
    reviewCategorySelect: document.getElementById('review-category-select'),
    reviewWrongList: document.getElementById('review-wrong-list'),

    contactFormPanel: document.getElementById('contact-form-panel'),
    contactSuccessPanel: document.getElementById('contact-success-panel'),
    contactQuestionBanner: document.getElementById('contact-question-banner'),
    contactQuestionSummary: document.getElementById('contact-question-summary'),
    contactQuestionClearBtn: document.getElementById('contact-question-clear-btn'),
    contactForm: document.getElementById('contact-form'),
    contactGotcha: document.getElementById('contact-gotcha'),
    contactName: document.getElementById('contact-name'),
    contactEmail: document.getElementById('contact-email'),
    contactCategory: document.getElementById('contact-category'),
    contactMessage: document.getElementById('contact-message'),
    contactCharCount: document.getElementById('contact-char-count'),
    contactFeedback: document.getElementById('contact-feedback'),
    contactSubmitBtn: document.getElementById('contact-submit-btn'),
    contactSuccessMeta: document.getElementById('contact-success-meta'),
    contactAnotherBtn: document.getElementById('contact-another-btn'),

    refsLead: document.getElementById('refs-lead'),
    refsSearch: document.getElementById('refs-search'),
    refsCategory: document.getElementById('refs-category'),
    refsCount: document.getElementById('refs-count'),
    refsList: document.getElementById('refs-list'),
    refsSitesSummary: document.getElementById('refs-sites-summary'),
    refsSitesList: document.getElementById('refs-sites-list'),

    feedbackChoiceNotes: document.getElementById('feedback-choice-notes'),
    feedbackAiBtn: document.getElementById('feedback-ai-btn'),
    aiPanel: document.getElementById('ai-panel'),
    aiPanelTitle: document.getElementById('ai-panel-title'),
    aiPanelBody: document.getElementById('ai-panel-body'),
    aiPanelSubject: document.getElementById('ai-panel-subject'),
    aiPanelClose: document.getElementById('ai-panel-close'),
    aiPanelSizeBtn: document.getElementById('ai-panel-size-btn'),
    aiPanelResizer: document.getElementById('ai-panel-resizer'),
    aiChat: document.getElementById('ai-chat'),
    aiPrompt: document.getElementById('ai-prompt'),
    aiServices: document.getElementById('ai-services'),
    aiFeedback: document.getElementById('ai-feedback'),
    aiCopyBtn: document.getElementById('ai-copy-btn'),
    aiBuiltin: document.getElementById('ai-builtin'),
    aiSendBtn: document.getElementById('ai-send-btn'),
    aiBuiltinStatus: document.getElementById('ai-builtin-status'),
    aiBuiltinUnavailable: document.getElementById('ai-builtin-unavailable'),

    langSelects: document.querySelectorAll('[data-lang-select]'),
    langNotice: document.getElementById('lang-notice'),
  };

  // 復習・お問い合わせはクイズ・問題一覧と同じ「画面」（currentMainView）で、ポップアップではない
  const DIALOGS = {
    account: dom.dialogAccount,
    references: dom.dialogReferences,
    ad: dom.dialogAdPopup,
  };

  let storageAvailable = checkStorageAvailable();
  let lastSyncedRaw = null;
  let state = null;
  let activeDialogName = null;
  let dialogOpener = null;
  let accountActiveTab = 'license';
  let pendingAdPopup = false;
  let currentAdIsPreview = false;
  let currentMainView = 'quiz';
  let practiceOrigin = null;
  let catalogReturnContext = null;
  // Where "back" from the contact screen goes (the screen and spot the report was sent from)
  let contactReturn = null;
  let lastRenderedView = 'quiz';
  let reviewCategoryFilter = 'all';
  let contactContextQuestion = null;
  let contactSubmitting = false;

  const catalogState = {
    query: '',
    category: 'all',
    status: 'all',
    sort: 'default',
    revealAll: false,
    page: 1,
  };

  function checkStorageAvailable() {
    try {
      const testKey = '__hirameki_probe__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (_) {
      return false;
    }
  }

  function safeGetRaw(key) {
    try {
      const val = window.localStorage.getItem(key);
      return { ok: true, value: val };
    } catch (_) {
      storageAvailable = false;
      return { ok: false, value: null };
    }
  }

  function safeSetRaw(key, value) {
    try {
      window.localStorage.setItem(key, value);
      storageAvailable = true;
      return true;
    } catch (_) {
      storageAvailable = false;
      return false;
    }
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  }

  function isValidChoiceIndex(value) {
    return Number.isInteger(value) && value >= 0 && value <= 3;
  }

  function isValidOrder(order) {
    if (!Array.isArray(order) || order.length !== 4) return false;
    const seen = [false, false, false, false];
    for (let i = 0; i < 4; i++) {
      const n = order[i];
      if (!isValidChoiceIndex(n) || seen[n]) return false;
      seen[n] = true;
    }
    return true;
  }

  function isValidReference(ref) {
    return (
      isPlainObject(ref) &&
      typeof ref.title === 'string' &&
      ref.title.trim().length > 0 &&
      typeof ref.url === 'string' &&
      /^https?:\/\//i.test(ref.url)
    );
  }

  function fisherYatesShuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function createRoundItem(questionId, shuffleChoices) {
    return {
      id: questionId,
      order: shuffleChoices ? fisherYatesShuffle([0, 1, 2, 3]) : [0, 1, 2, 3],
      selected: null,
      hintOpen: false,
    };
  }

  function createInitialRound() {
    const picked = [];
    for (const id of INITIAL_ORDER_IDS) {
      if (QUESTION_MAP.has(id)) picked.push(id);
    }
    for (const q of QUESTIONS) {
      if (picked.length >= ROUND_SIZE) break;
      if (!picked.includes(q.id)) picked.push(q.id);
    }
    if (picked.length === 0) return null;
    return {
      index: 0,
      finished: false,
      items: picked.map((id) => createRoundItem(id, false)),
    };
  }

  function getPoolByCategory(categoryFilter) {
    if (!categoryFilter || categoryFilter === 'all' || !CATEGORIES.includes(categoryFilter)) {
      return QUESTIONS;
    }
    return QUESTIONS.filter((q) => q.category === categoryFilter);
  }

  function getUnansweredQuestions(answers, categoryFilter) {
    const pool = getPoolByCategory(categoryFilter);
    return pool.filter((q) => !Object.prototype.hasOwnProperty.call(answers, q.id));
  }

  function buildNormalRound(answers, excludeAnswered, previousRoundIds, categoryFilter) {
    const pool = getPoolByCategory(categoryFilter);
    let selectedQuestions = [];

    if (excludeAnswered) {
      const candidates = pool.filter((q) => !Object.prototype.hasOwnProperty.call(answers, q.id));
      if (candidates.length === 0) return null;
      selectedQuestions = fisherYatesShuffle(candidates).slice(0, ROUND_SIZE);
    } else {
      const prevSet = new Set(Array.isArray(previousRoundIds) ? previousRoundIds : []);
      const notInPrev = [];
      const inPrev = [];
      for (const q of pool) {
        if (prevSet.has(q.id)) inPrev.push(q);
        else notInPrev.push(q);
      }
      const ordered = [...fisherYatesShuffle(notInPrev), ...fisherYatesShuffle(inPrev)];
      selectedQuestions = ordered.slice(0, ROUND_SIZE);
    }

    if (selectedQuestions.length === 0) return null;

    return {
      index: 0,
      finished: false,
      items: selectedQuestions.map((q) => createRoundItem(q.id, true)),
    };
  }

  function buildPracticeRound(questionIds) {
    const ids = Array.isArray(questionIds) ? questionIds : [questionIds];
    const validIds = [];
    const seen = new Set();
    for (const id of ids) {
      if (typeof id === 'string' && QUESTION_MAP.has(id) && !seen.has(id)) {
        seen.add(id);
        validIds.push(id);
      }
    }
    if (validIds.length === 0) return null;
    return {
      index: 0,
      finished: false,
      items: validIds.map((id) => createRoundItem(id, true)),
    };
  }

  function sanitizeRound(rawRound, isPractice) {
    if (!isPlainObject(rawRound)) return null;
    if (!Array.isArray(rawRound.items)) return null;

    const len = rawRound.items.length;
    if (isPractice ? len < 1 || len > TOTAL_QUESTIONS : len < 1 || len > ROUND_SIZE) return null;

    const seenIds = new Set();
    const cleanItems = [];

    for (const rawItem of rawRound.items) {
      if (!isPlainObject(rawItem)) return null;
      if (typeof rawItem.id !== 'string' || !QUESTION_MAP.has(rawItem.id)) return null;
      if (seenIds.has(rawItem.id)) return null;
      if (!isValidOrder(rawItem.order)) return null;

      let selected = null;
      if (rawItem.selected !== null && rawItem.selected !== undefined) {
        if (!isValidChoiceIndex(rawItem.selected)) return null;
        selected = rawItem.selected;
      }

      seenIds.add(rawItem.id);
      cleanItems.push({
        id: rawItem.id,
        order: rawItem.order.slice(),
        selected: selected,
        hintOpen: Boolean(rawItem.hintOpen),
      });
    }

    const index = rawRound.index;
    if (!Number.isInteger(index) || index < 0 || index >= cleanItems.length) return null;

    for (let i = 0; i < cleanItems.length; i++) {
      if (i < index && cleanItems[i].selected === null) return null;
      if (i > index && cleanItems[i].selected !== null) return null;
    }

    const finished = Boolean(rawRound.finished);
    if (finished) {
      if (index !== cleanItems.length - 1) return null;
      if (cleanItems[index].selected === null) return null;
    }

    const cleanRound = {
      index: index,
      finished: finished,
      items: cleanItems,
    };
    if (isPractice) {
      cleanRound.origin = rawRound.origin === 'catalog' ? 'catalog' : 'review';
    }
    return cleanRound;
  }

  function parseAndNormalizeObject(raw) {
    if (!isPlainObject(raw)) {
      return {
        round: createInitialRound(),
        practice: null,
        answers: {},
        excludeAnswered: true,
        categoryFilter: 'all',
        history: [],
      };
    }

    const excludeAnswered = raw.excludeAnswered === false ? false : true;
    const categoryFilter = 'all';

    const answers = {};
    if (isPlainObject(raw.answers)) {
      for (const key of Object.keys(raw.answers)) {
        const val = raw.answers[key];
        if (QUESTION_MAP.has(key) && isValidChoiceIndex(val)) {
          answers[key] = val;
        }
      }
    }

    if (isPlainObject(raw.round) && Array.isArray(raw.round.items)) {
      for (const item of raw.round.items) {
        if (
          isPlainObject(item) &&
          typeof item.id === 'string' &&
          QUESTION_MAP.has(item.id) &&
          isValidChoiceIndex(item.selected) &&
          !Object.prototype.hasOwnProperty.call(answers, item.id)
        ) {
          answers[item.id] = item.selected;
        }
      }
    }

    const history = [];
    if (Array.isArray(raw.history)) {
      for (const entry of raw.history) {
        if (!isPlainObject(entry)) continue;
        const date = entry.date;
        if (typeof date !== 'number' || !Number.isFinite(date) || date <= 0) continue;
        const total =
          entry.total === undefined || entry.total === null ? ROUND_SIZE : entry.total;
        if (!Number.isInteger(total) || total < 1 || total > Math.min(ROUND_SIZE, TOTAL_QUESTIONS)) {
          continue;
        }
        const score = entry.score;
        if (!Number.isInteger(score) || score < 0 || score > total) continue;
        history.push({ date, score, total });
        if (history.length >= MAX_HISTORY) break;
      }
    }

    let round = null;
    if (raw.round === null) {
      if (excludeAnswered && getUnansweredQuestions(answers, categoryFilter).length === 0) {
        round = null;
      } else if (Object.keys(answers).length === 0 && history.length === 0 && categoryFilter === 'all') {
        round = createInitialRound();
      } else {
        round = buildNormalRound(answers, excludeAnswered, [], categoryFilter);
      }
    } else {
      round = sanitizeRound(raw.round, false);
      if (!round) {
        if (Object.keys(answers).length === 0 && history.length === 0 && categoryFilter === 'all') {
          round = createInitialRound();
        } else {
          round = buildNormalRound(answers, excludeAnswered, [], categoryFilter);
        }
      }
    }

    const practice = raw.practice ? sanitizeRound(raw.practice, true) : null;

    return {
      round: round,
      practice: practice,
      answers: answers,
      excludeAnswered: excludeAnswered,
      categoryFilter: categoryFilter,
      history: history,
    };
  }

  function parseAndNormalizeState(rawJson) {
    if (!rawJson) {
      return {
        state: parseAndNormalizeObject(null),
        repaired: false,
      };
    }
    let raw;
    try {
      raw = JSON.parse(rawJson);
    } catch (_) {
      return {
        state: parseAndNormalizeObject(null),
        repaired: true,
      };
    }
    const normalized = parseAndNormalizeObject(raw);
    return {
      state: normalized,
      repaired: JSON.stringify(normalized) !== rawJson,
    };
  }

  function saveState() {
    const serialized = JSON.stringify(state);
    if (safeSetRaw(STORAGE_KEY, serialized)) {
      lastSyncedRaw = serialized;
    }
    updateStorageWarning();
  }

  function syncFromStorageIfChanged() {
    const res = safeGetRaw(STORAGE_KEY);
    if (!res.ok) return false;
    if (res.value === lastSyncedRaw) return false;

    const parsed = parseAndNormalizeState(res.value);
    state = parsed.state;
    lastSyncedRaw = res.value;
    renderAll();
    return true;
  }

  function recordLatestAnswer(questionId, originalChoiceIndex) {
    delete state.answers[questionId];
    state.answers[questionId] = originalChoiceIndex;
  }

  function computeRoundScore(round) {
    if (!round) return 0;
    let score = 0;
    for (const item of round.items) {
      const q = QUESTION_MAP.get(item.id);
      if (q && item.selected === q.answer) {
        score += 1;
      }
    }
    return score;
  }

  function getWrongQuestionIds() {
    const keys = Object.keys(state.answers);
    const wrong = [];
    for (let i = keys.length - 1; i >= 0; i--) {
      const id = keys[i];
      const q = QUESTION_MAP.get(id);
      if (q && state.answers[id] !== q.answer) {
        wrong.push(id);
      }
    }
    return wrong;
  }

  // Approximate rendered width: CJK/Hangul/full-width characters count double
  function visualLength(text) {
    let width = 0;
    for (const ch of String(text || '')) {
      width += /[　-鿿가-힯＀-￯]/.test(ch) ? 2 : 1;
    }
    return width;
  }

  function formatQuestionNumber(index) {
    return 'Q.' + String(index + 1).padStart(2, '0');
  }

  function formatDateTime(unixMs) {
    const d = new Date(unixMs);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${y}/${m}/${day} ${hh}:${mm}`;
  }

  // References with their display titles (translated titles line up with [reference, ...references])
  function getQuestionReferences(question) {
    if (!question) return [];
    const titles = qt(question).refTitles;
    const all = [question.reference].concat(Array.isArray(question.references) ? question.references : []);
    const list = [];
    all.forEach((ref, i) => {
      if (isValidReference(ref)) list.push({ url: ref.url, title: titles[i] || ref.title });
    });
    return list;
  }

  function getQuestionVideos(question) {
    if (!question || !Array.isArray(question.videos)) return [];
    const titles = qt(question).videoTitles;
    const list = [];
    question.videos.forEach((video, i) => {
      if (isValidReference(video)) list.push({ url: video.url, title: titles[i] || video.title });
    });
    return list;
  }

  function appendReferenceEntries(container, question) {
    const refs = getQuestionReferences(question);
    const videos = getQuestionVideos(question);
    if (refs.length === 0 && videos.length === 0) return false;
    const langNote = t('ref.inJapanese');

    const appendItem = (badgeText, badgeClass, item, noteText) => {
      const entry = document.createElement('div');
      entry.className = 'reference-entry';

      const badge = document.createElement('span');
      badge.className = badgeClass;
      badge.textContent = badgeText;

      const link = document.createElement('a');
      link.className = 'reference-link';
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = item.title;

      entry.appendChild(badge);
      entry.appendChild(link);
      if (noteText) {
        const note = document.createElement('span');
        note.className = 'reference-lang';
        note.textContent = noteText;
        entry.appendChild(note);
      }
      container.appendChild(entry);
    };

    for (const ref of refs) {
      appendItem(t('ref.badge'), 'reference-badge', ref, langNote);
    }
    for (const video of videos) {
      appendItem(t('ref.video'), 'reference-badge is-video', video, '');
    }
    return true;
  }

  function createReferenceRow(question) {
    const row = document.createElement('div');
    row.className = 'reference-row';
    if (!appendReferenceEntries(row, question)) return null;
    return row;
  }

  function updateStorageWarning() {
    if (dom.storageWarning) {
      dom.storageWarning.hidden = storageAvailable;
    }
  }

  function getLicenseStatus() {
    if (licenseApi && typeof licenseApi.getStatus === 'function') {
      return licenseApi.getStatus();
    }
    return { plan: 'free', isAdFree: false, verified: false, sub: null, exp: null, reason: null };
  }

  function applyLicenseUi() {
    const lic = getLicenseStatus();
    const adFree = Boolean(lic.isAdFree);

    dom.headerAdBtns.forEach((btn) => {
      btn.hidden = adFree;
    });
    if (dom.footerLicenseBtn) {
      dom.footerLicenseBtn.textContent = adFree
        ? t('footer.adFreeActive', { plan: lic.plan.toUpperCase() })
        : t('footer.adFree');
    }

    renderAccountNavBadges();

    if (adFree && activeDialogName === 'ad') {
      pendingAdPopup = false;
      closeDialog({ restoreFocus: true });
    }
    if (activeDialogName === 'account') {
      renderAccountDialog();
    }
  }

  function renderAccountNavBadges() {
    const lic = getLicenseStatus();
    dom.accountLabels.forEach((el) => {
      el.textContent = t('nav.settings');
    });
    [dom.navAccount, dom.navAccountMobile].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle('is-logged-in', lic.isAdFree);
      let pill = btn.querySelector('.account-plan-pill');
      if (lic.isAdFree) {
        if (!pill) {
          pill = document.createElement('span');
          pill.className = 'account-plan-pill';
          btn.appendChild(pill);
        }
        pill.textContent = lic.plan.toUpperCase();
      } else if (pill) {
        pill.remove();
      }
    });
  }

  function setPracticeBackButtonLabel(text) {
    if (!dom.practiceBackBtn) return;
    const span = dom.practiceBackBtn.querySelector('span');
    if (span) span.textContent = text;
  }

  function renderReviewNavBadge() {
    if (!dom.navReviewBadge) return;
    const wrongCount = getWrongQuestionIds().length;
    // Cap the label so a large backlog can't widen the nav tab and push the row off-screen
    dom.navReviewBadge.textContent = wrongCount > 99 ? '99+' : String(wrongCount);
    dom.navReviewBadge.hidden = wrongCount === 0;
  }

  function renderHeaderAndHero(isPractice, activeRound) {
    renderAccountNavBadges();
    renderReviewNavBadge();

    const isCatalog = currentMainView === 'catalog';
    const navByView = { quiz: dom.navQuiz, catalog: dom.navCatalog, review: dom.navReview, contact: dom.navContact };
    for (const [view, btn] of Object.entries(navByView)) {
      if (!btn) continue;
      const active = view === currentMainView;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    }

    if (currentMainView === 'review') {
      dom.heroEyebrowText.textContent = 'REVIEW';
      dom.heroTitle.textContent = t('review.title');
      dom.heroSubtitle.textContent = t('review.lead');
      setPracticeBackButtonLabel(t('common.backToQuiz'));
      dom.practiceBackBtn.hidden = false;
      dom.scoreCard.hidden = true;
      return;
    }

    if (currentMainView === 'contact') {
      dom.heroEyebrowText.textContent = 'CONTACT';
      dom.heroTitle.textContent = t('contact.title');
      dom.heroSubtitle.textContent = htmlToText(t('contact.noteHtml'));
      setPracticeBackButtonLabel(contactBackLabel());
      dom.practiceBackBtn.hidden = false;
      dom.scoreCard.hidden = true;
      if (dom.contactDoneBtn) dom.contactDoneBtn.textContent = contactBackLabel();
      return;
    }

    if (isCatalog) {
      dom.heroEyebrowText.textContent = 'QUESTION CATALOG';
      dom.heroTitle.textContent = t('hero.catalogTitle');
      dom.heroSubtitle.textContent = t('hero.catalogSubtitle', { total: TOTAL_QUESTIONS, cats: CATEGORIES.length });
      setPracticeBackButtonLabel(t('common.backToQuiz'));
      dom.practiceBackBtn.hidden = false;
      dom.scoreCard.hidden = false;
      dom.scoreLabel.textContent = t('score.answered');
      dom.scoreValue.textContent = String(Object.keys(state.answers).length);
      dom.scoreTotal.textContent = '/ ' + String(TOTAL_QUESTIONS);
      return;
    }

    if (isPractice) {
      if (practiceOrigin === 'catalog') {
        dom.heroEyebrowText.textContent = 'SINGLE QUESTION';
        dom.heroTitle.textContent = t('hero.pickupTitle');
        dom.heroSubtitle.textContent = t('hero.pickupSubtitle');
        setPracticeBackButtonLabel(t('common.backToCatalog'));
        dom.scoreLabel.textContent = t('score.pickup');
      } else {
        const count = activeRound ? activeRound.items.length : 1;
        dom.heroEyebrowText.textContent = 'REVIEW MODE';
        dom.heroTitle.textContent = t('hero.reviewTitle');
        dom.heroSubtitle.textContent =
          count > 1 ? t('hero.reviewSubtitleMany', { n: count }) : t('hero.reviewSubtitleOne');
        setPracticeBackButtonLabel(t('common.backToQuiz'));
        dom.scoreLabel.textContent = t('score.review');
      }
      dom.practiceBackBtn.hidden = false;
    } else {
      dom.heroEyebrowText.textContent = 'TRIVIA QUIZ';
      dom.heroTitle.textContent = t('hero.quizTitle');
      const filterSuffix =
        state.categoryFilter && state.categoryFilter !== 'all'
          ? t('hero.filterSuffix', { cat: catLabel(state.categoryFilter) })
          : '';
      dom.heroSubtitle.textContent =
        t('hero.quizSubtitle', { total: TOTAL_QUESTIONS, round: ROUND_SIZE }) + filterSuffix;
      dom.practiceBackBtn.hidden = true;
      dom.scoreLabel.textContent = t('score.label');
    }

    if (activeRound) {
      dom.scoreCard.hidden = false;
      dom.scoreValue.textContent = String(computeRoundScore(activeRound));
      dom.scoreTotal.textContent = '/ ' + String(activeRound.items.length);
    } else {
      dom.scoreCard.hidden = true;
    }
  }

  function renderQuizView(activeRound, isPractice) {
    const item = activeRound.items[activeRound.index];
    const q = QUESTION_MAP.get(item.id);
    if (!q) return;

    const answered = item.selected !== null;
    const isCorrect = answered && item.selected === q.answer;
    const isLast = activeRound.index === activeRound.items.length - 1;
    const tq = qt(q);

    dom.questionNumber.textContent = formatQuestionNumber(activeRound.index);
    dom.questionCategoryText.textContent = catLabel(q.category);
    // Japanese prompts carry manual line breaks; translations wrap naturally
    dom.questionPrompt.textContent = tq.prompt;
    dom.questionPrompt.classList.toggle('is-translated', tq.translated);
    // Shrink long prompts (Latin-script translations run longer than the Japanese originals)
    const promptWidth = visualLength(tq.prompt);
    dom.questionPrompt.classList.toggle('is-long', promptWidth > 135 && promptWidth <= 185);
    dom.questionPrompt.classList.toggle('is-xlong', promptWidth > 185);
    dom.questionArt.src = './art/' + q.art + '.png';
    dom.questionArt.alt = t('quiz.artAlt', { cat: catLabel(q.category) });

    dom.answerHeading.textContent = answered
      ? isCorrect
        ? t('quiz.correctHeading')
        : t('quiz.wrongHeading')
      : t('quiz.choose');

    dom.choicesList.innerHTML = '';
    item.order.forEach((origIdx, displayIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice';
      btn.dataset.displayIndex = String(displayIdx);
      btn.dataset.choiceIndex = String(origIdx);

      const letterEl = document.createElement('span');
      letterEl.className = 'choice-letter';
      letterEl.textContent = LETTERS[displayIdx];

      const labelEl = document.createElement('span');
      labelEl.className = 'choice-label';
      labelEl.textContent = tq.choices[origIdx];

      const markEl = document.createElement('span');
      markEl.className = 'choice-mark';
      markEl.setAttribute('aria-hidden', 'true');

      if (answered) {
        btn.disabled = true;
        if (origIdx === q.answer) {
          btn.classList.add('is-correct');
          markEl.textContent = '✓';
        } else if (origIdx === item.selected) {
          btn.classList.add('is-wrong');
          markEl.textContent = '×';
        } else {
          btn.classList.add('is-dimmed');
        }
      } else {
        btn.addEventListener('click', function () {
          handleChoiceSelect(displayIdx);
        });
      }

      btn.appendChild(letterEl);
      btn.appendChild(labelEl);
      btn.appendChild(markEl);
      dom.choicesList.appendChild(btn);
    });

    if (answered) {
      dom.feedbackBox.hidden = false;
      dom.feedbackBox.classList.toggle('is-correct', isCorrect);
      dom.feedbackBox.classList.toggle('is-wrong', !isCorrect);
      dom.feedbackBadge.textContent = isCorrect ? t('quiz.badgeCorrect') : t('quiz.badgeWrong');

      const correctDisplayIdx = item.order.indexOf(q.answer);
      const correctPrefix = correctDisplayIdx >= 0 ? LETTERS[correctDisplayIdx] + ' ' : '';
      const answerText = correctPrefix + tq.choices[q.answer];
      dom.feedbackAnswerLine.textContent = isCorrect
        ? t('quiz.answerLineCorrect', { answer: answerText })
        : t('quiz.answerLineWrong', { answer: answerText });

      dom.feedbackExplanation.textContent = tq.explanation;

      if (dom.feedbackChoiceNotes) {
        dom.feedbackChoiceNotes.innerHTML = '';
        const notes = buildChoiceNotes(q, { order: item.order, selected: item.selected });
        if (notes) {
          while (notes.firstChild) dom.feedbackChoiceNotes.appendChild(notes.firstChild);
          dom.feedbackChoiceNotes.hidden = false;
        } else {
          dom.feedbackChoiceNotes.hidden = true;
        }
      }

      dom.feedbackReferenceRow.innerHTML = '';
      if (appendReferenceEntries(dom.feedbackReferenceRow, q)) {
        dom.feedbackReferenceRow.hidden = false;
      } else {
        dom.feedbackReferenceRow.hidden = true;
      }

      dom.nextBtn.textContent = isLast ? t('quiz.seeResult') : t('quiz.next');
    } else {
      dom.feedbackBox.hidden = true;
      dom.feedbackBox.classList.remove('is-correct', 'is-wrong');
      dom.feedbackReferenceRow.innerHTML = '';
      dom.feedbackReferenceRow.hidden = true;
    }

    dom.hintToggle.setAttribute('aria-expanded', item.hintOpen ? 'true' : 'false');
    dom.hintToggleLabel.textContent = item.hintOpen ? t('quiz.hintHide') : t('quiz.hintShow');
    dom.hintBody.hidden = !item.hintOpen;
    dom.hintText.textContent = tq.hint;

    dom.progressSegments.innerHTML = '';
    if (activeRound.items.length > 20) {
      const answeredInRound = activeRound.items.filter((it) => it.selected !== null).length;
      const pct = Math.round((answeredInRound / activeRound.items.length) * 100);
      const track = document.createElement('div');
      track.className = 'progress-bar-track';
      const fill = document.createElement('div');
      fill.className = 'progress-bar-fill';
      fill.style.width = `${pct}%`;
      track.appendChild(fill);
      dom.progressSegments.appendChild(track);
    } else {
      activeRound.items.forEach((it, idx) => {
        const seg = document.createElement('div');
        seg.className = 'progress-segment';
        seg.setAttribute('role', 'listitem');

        const segAnswered = it.selected !== null;
        const segCurrent = idx === activeRound.index;

        if (segCurrent) {
          seg.classList.add('is-current');
          seg.dataset.state = segAnswered ? 'current-answered' : 'current';
          seg.setAttribute(
            'aria-label',
            t(segAnswered ? 'progress.segCurrentAnswered' : 'progress.segCurrent', { n: idx + 1 })
          );
        } else if (segAnswered) {
          seg.classList.add('is-answered');
          seg.dataset.state = 'answered';
          seg.setAttribute('aria-label', t('progress.segAnswered', { n: idx + 1 }));
        } else {
          seg.dataset.state = 'unanswered';
          seg.setAttribute('aria-label', t('progress.segUnanswered', { n: idx + 1 }));
        }

        if (segCurrent && segAnswered) {
          seg.classList.add('is-answered');
        }

        dom.progressSegments.appendChild(seg);
      });
    }

    const progressParams = { current: activeRound.index + 1, total: activeRound.items.length };
    dom.progressText.textContent = isPractice
      ? t(practiceOrigin === 'catalog' ? 'progress.textPickup' : 'progress.textReview', progressParams)
      : t('progress.text', progressParams);
  }

  function renderResultView(activeRound, isPractice) {
    const score = computeRoundScore(activeRound);
    const total = activeRound.items.length;

    const wrongCountNow = getWrongQuestionIds().length;

    if (isPractice) {
      const fromCatalog = practiceOrigin === 'catalog';
      dom.resultEyebrow.textContent = fromCatalog ? 'CHALLENGE RESULT' : 'REVIEW RESULT';
      dom.resultHeading.textContent = fromCatalog
        ? score === 1
          ? t('result.pickupCorrectHeading')
          : t('result.pickupHeading')
        : score === total
          ? total > 1
            ? t('result.reviewClearAll')
            : t('result.reviewClear')
          : t('result.reviewHeading');
      dom.resultMessage.textContent = fromCatalog
        ? score === 1
          ? t('result.pickupCorrectMsg')
          : t('result.pickupWrongMsg')
        : score === total
          ? total > 1
            ? t('result.reviewAllMsg', { total: total, n: total })
            : t('result.reviewOneMsg')
          : score > 0
            ? t('result.reviewSomeMsg', { total: total, score: score, n: score })
            : t('result.reviewNoneMsg');
      dom.resultScoreNum.textContent = String(score);
      dom.resultScoreDen.textContent = t('result.scoreDen', { total: total, n: total });
      dom.resultCompleteBanner.hidden = true;
      dom.retryBtn.hidden = true;
      dom.resultBackQuizBtn.hidden = false;
      dom.resultBackQuizBtn.textContent = fromCatalog ? t('common.backToCatalog') : t('result.backToNormal');
      if (dom.resultReviewBtn) {
        dom.resultReviewBtn.hidden = wrongCountNow === 0;
        dom.resultReviewBtn.textContent = t('result.reviewRemaining', { n: wrongCountNow });
      }
      dom.resultReviewTitle.textContent = fromCatalog
        ? t('result.reviewTitlePickup')
        : t('result.reviewTitleReview');
    } else {
      dom.resultEyebrow.textContent = 'ROUND RESULT';
      dom.resultHeading.textContent = t('result.roundHeading');
      if (score === total) {
        dom.resultMessage.textContent = t('result.allCorrect');
      } else if (score >= Math.ceil(total * 0.6)) {
        dom.resultMessage.textContent = t('result.good');
      } else {
        dom.resultMessage.textContent = t('result.tryAgain');
      }
      dom.resultScoreNum.textContent = String(score);
      dom.resultScoreDen.textContent = t('result.scoreDen', { total: total, n: total });

      const remaining = getUnansweredQuestions(state.answers, state.categoryFilter).length;
      const allCompletedAndExcluded = state.excludeAnswered && remaining === 0;
      dom.resultCompleteBanner.hidden = !allCompletedAndExcluded;
      if (allCompletedAndExcluded) {
        dom.resultCompleteTitle.textContent = t('result.completeTitle', { scope: getScopeLabel() });
      }
      dom.retryBtn.hidden = allCompletedAndExcluded;
      dom.resultBackQuizBtn.hidden = true;
      if (dom.resultReviewBtn) {
        dom.resultReviewBtn.hidden = wrongCountNow === 0;
        dom.resultReviewBtn.textContent = t('result.reviewWrong', { n: wrongCountNow });
      }
      dom.resultReviewTitle.textContent = t('result.reviewTitle');
    }

    dom.resultReviewList.innerHTML = '';
    activeRound.items.forEach((item, idx) => {
      const q = QUESTION_MAP.get(item.id);
      if (!q) return;
      const isCorrect = item.selected === q.answer;
      const tq = qt(q);

      const li = document.createElement('li');
      li.className = 'review-item ' + (isCorrect ? 'is-correct' : 'is-wrong');

      const head = document.createElement('div');
      head.className = 'review-item-head';

      const qnum = document.createElement('span');
      qnum.className = 'review-qnum';
      qnum.textContent = formatQuestionNumber(idx);

      const cat = document.createElement('span');
      cat.className = 'review-category';
      cat.textContent = catLabel(q.category);

      const judge = document.createElement('span');
      judge.className = 'review-judge ' + (isCorrect ? 'is-correct' : 'is-wrong');
      judge.textContent = isCorrect ? t('quiz.badgeCorrect') : t('quiz.badgeWrong');

      head.appendChild(qnum);
      head.appendChild(cat);
      head.appendChild(judge);

      const promptEl = document.createElement('p');
      promptEl.className = 'review-prompt' + (tq.translated ? ' is-translated' : '');
      promptEl.textContent = tq.prompt;

      const answersEl = document.createElement('div');
      answersEl.className = 'review-answers';

      if (!isCorrect && isValidChoiceIndex(item.selected)) {
        const chosenSpan = document.createElement('span');
        chosenSpan.className = 'review-answer-chosen';
        chosenSpan.textContent = t('result.yourAnswer', { answer: tq.choices[item.selected] });
        answersEl.appendChild(chosenSpan);
      }

      const correctSpan = document.createElement('span');
      correctSpan.className = 'review-answer-correct';
      correctSpan.textContent = t('result.correctAnswer', { answer: tq.choices[q.answer] });
      answersEl.appendChild(correctSpan);

      const expEl = document.createElement('p');
      expEl.className = 'review-explanation';
      expEl.textContent = tq.explanation;

      li.appendChild(head);
      li.appendChild(promptEl);
      li.appendChild(answersEl);
      li.appendChild(expEl);

      const notes = buildChoiceNotes(q, { order: item.order, selected: item.selected });
      if (notes) li.appendChild(notes);

      const refRow = createReferenceRow(q);
      if (refRow) li.appendChild(refRow);
      li.appendChild(makeAiAskButton({ question: q, order: item.order, selected: item.selected }));

      dom.resultReviewList.appendChild(li);
    });
  }

  function getScopeLabel() {
    return state.categoryFilter === 'all'
      ? t('result.scopeAll', { total: TOTAL_QUESTIONS })
      : t('result.scopeCat', { cat: catLabel(state.categoryFilter) });
  }

  function renderCompleteView() {
    const answeredCount = Object.keys(state.answers).length;
    dom.completeHeading.textContent = t('complete.heading', { scope: getScopeLabel() });
    dom.completeDesc.textContent = t('complete.desc', { answered: answeredCount, total: TOTAL_QUESTIONS });
  }

  function getFilteredReviewWrongIds() {
    const wrongIds = getWrongQuestionIds();
    if (!reviewCategoryFilter || reviewCategoryFilter === 'all') {
      return wrongIds;
    }
    return wrongIds.filter((id) => {
      const q = QUESTION_MAP.get(id);
      return q && q.category === reviewCategoryFilter;
    });
  }

  function renderReviewView() {
    if (!dom.reviewWrongList) return;

    const allWrongIds = getWrongQuestionIds();
    const catCounts = new Map();
    for (const id of allWrongIds) {
      const q = QUESTION_MAP.get(id);
      if (!q) continue;
      catCounts.set(q.category, (catCounts.get(q.category) || 0) + 1);
    }

    if (reviewCategoryFilter !== 'all' && !catCounts.has(reviewCategoryFilter)) {
      reviewCategoryFilter = 'all';
    }

    if (dom.reviewFilterRow && dom.reviewCategorySelect) {
      if (catCounts.size > 1) {
        dom.reviewFilterRow.hidden = false;
        dom.reviewCategorySelect.innerHTML = '';
        const allOpt = document.createElement('option');
        allOpt.value = 'all';
        allOpt.textContent = t('review.filterAll', { n: allWrongIds.length });
        dom.reviewCategorySelect.appendChild(allOpt);
        for (const cat of CATEGORIES) {
          const cnt = catCounts.get(cat);
          if (!cnt) continue;
          const opt = document.createElement('option');
          opt.value = cat;
          opt.textContent = t('review.catOption', { cat: catLabel(cat), n: cnt });
          dom.reviewCategorySelect.appendChild(opt);
        }
        dom.reviewCategorySelect.value = reviewCategoryFilter;
      } else {
        dom.reviewFilterRow.hidden = true;
      }
    }

    const filteredIds = getFilteredReviewWrongIds();

    if (dom.reviewWrongCount) {
      if (reviewCategoryFilter !== 'all') {
        dom.reviewWrongCount.textContent = t('review.countFiltered', {
          n: filteredIds.length,
          cat: catLabel(reviewCategoryFilter),
          total: allWrongIds.length,
        });
      } else {
        dom.reviewWrongCount.textContent = t('review.countAll', { n: allWrongIds.length });
      }
    }

    if (dom.reviewBatchActions) {
      if (filteredIds.length === 0) {
        dom.reviewBatchActions.hidden = true;
      } else {
        dom.reviewBatchActions.hidden = false;
        if (dom.reviewStart5Btn) {
          if (filteredIds.length > ROUND_SIZE) {
            dom.reviewStart5Btn.hidden = false;
            dom.reviewStart5Btn.textContent = t('review.start5', { n: ROUND_SIZE });
          } else {
            dom.reviewStart5Btn.hidden = true;
          }
        }
        if (dom.reviewStartAllBtn) {
          dom.reviewStartAllBtn.className =
            filteredIds.length > ROUND_SIZE
              ? 'btn btn-secondary btn-sm'
              : 'btn btn-primary btn-sm';
          dom.reviewStartAllBtn.textContent =
            filteredIds.length === 1
              ? t('review.startOne')
              : t('review.startAll', { n: filteredIds.length });
        }
      }
    }

    dom.reviewWrongList.innerHTML = '';

    if (filteredIds.length === 0) {
      const box = document.createElement('div');
      box.className = 'wrong-empty-box';

      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = t('review.empty');
      box.appendChild(empty);

      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.className = 'btn btn-primary btn-sm';
      goBtn.textContent = t('review.goQuiz');
      goBtn.addEventListener('click', function () {
        currentMainView = 'quiz';
        renderAll();
        window.scrollTo(0, 0);
      });
      box.appendChild(goBtn);

      dom.reviewWrongList.appendChild(box);
      return;
    }

    const frag = document.createDocumentFragment();
    for (const id of filteredIds) {
      const q = QUESTION_MAP.get(id);
      if (!q) continue;
      const tq = qt(q);
      const prevSelected = state.answers[id];
      const qNo = QUESTION_INDEX_MAP.get(id);

      const card = document.createElement('div');
      card.className = 'wrong-item';

      const head = document.createElement('div');
      head.className = 'wrong-item-head';

      const badges = document.createElement('div');
      badges.className = 'wrong-item-badges';

      if (qNo) {
        const numSpan = document.createElement('span');
        numSpan.className = 'catalog-num';
        numSpan.textContent = formatCatalogNumber(qNo);
        badges.appendChild(numSpan);
      }

      const catSpan = document.createElement('span');
      catSpan.className = 'catalog-cat';
      catSpan.textContent = catLabel(q.category);
      badges.appendChild(catSpan);

      const retryPracticeBtn = document.createElement('button');
      retryPracticeBtn.type = 'button';
      retryPracticeBtn.className = 'btn btn-primary btn-sm';
      retryPracticeBtn.textContent = t('review.retry');
      retryPracticeBtn.dataset.practiceId = id;
      retryPracticeBtn.addEventListener('click', function () {
        handleStartPractice(id, { origin: 'review' });
      });

      head.appendChild(badges);
      head.appendChild(retryPracticeBtn);

      const promptP = document.createElement('p');
      promptP.className = 'wrong-item-prompt';
      promptP.textContent = tq.prompt.replace(/\n+/g, '');

      const prevP = document.createElement('p');
      prevP.className = 'wrong-item-prev';
      prevP.textContent = t('review.previous', { answer: tq.choices[prevSelected] });

      const details = document.createElement('details');
      details.className = 'wrong-details';

      const summary = document.createElement('summary');
      summary.textContent = t('review.showDetails');

      const body = document.createElement('div');
      body.className = 'wrong-details-body';

      const ansLine = document.createElement('div');
      ansLine.className = 'wrong-detail-correct';
      ansLine.textContent = t('review.correct', { answer: tq.choices[q.answer] });

      const expLine = document.createElement('div');
      expLine.textContent = t('review.explanation', { text: tq.explanation });

      body.appendChild(ansLine);
      body.appendChild(expLine);
      const reviewNotes = buildChoiceNotes(q, { selected: prevSelected });
      if (reviewNotes) body.appendChild(reviewNotes);

      const footer = document.createElement('div');
      footer.className = 'catalog-details-footer';

      const refRow = createReferenceRow(q);
      if (refRow) footer.appendChild(refRow);

      const reportBtn = document.createElement('button');
      reportBtn.type = 'button';
      reportBtn.className = 'catalog-report-btn';
      reportBtn.textContent = t('quiz.report');
      reportBtn.addEventListener('click', function () {
        openContactView({ question: q });
      });
      footer.appendChild(makeAiAskButton({ question: q, selected: prevSelected }));
      footer.appendChild(reportBtn);
      body.appendChild(footer);

      details.appendChild(summary);
      details.appendChild(body);

      card.appendChild(head);
      card.appendChild(promptP);
      card.appendChild(prevP);
      card.appendChild(details);
      frag.appendChild(card);
    }
    dom.reviewWrongList.appendChild(frag);
  }

  // Progress merging (used by import "merge" and by the former on-device accounts)
  // Answers: keep a correct answer over a wrong one; history: union, newest first.
  function mergeProgressInto(incoming) {
    const isEmpty = Object.keys(state.answers).length === 0 && state.history.length === 0;
    if (isEmpty) {
      // Nothing here yet: take the incoming progress as is (incl. a round in progress)
      state = incoming;
      practiceOrigin = (state.practice && state.practice.origin) || null;
      return;
    }
    const mergedAnswers = { ...state.answers };
    for (const qid of Object.keys(incoming.answers)) {
      const q = QUESTION_MAP.get(qid);
      const curAns = mergedAnswers[qid];
      const incAns = incoming.answers[qid];
      if (curAns === undefined || (q && curAns !== q.answer && incAns === q.answer)) {
        mergedAnswers[qid] = incAns;
      }
    }
    const seen = new Set();
    state.history = [...state.history, ...incoming.history]
      .sort((a, b) => b.date - a.date)
      .filter((item) => {
        const key = `${item.date}:${item.score}:${item.total}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, MAX_HISTORY);
    state.answers = mergedAnswers;
  }

  // Start over: answers, scores, review list and the current round are cleared
  // (language, ad-free registration and ad schedule are kept)
  function resetAllProgress() {
    state = parseAndNormalizeObject(null);
    practiceOrigin = null;
    catalogReturnContext = null;
    reviewCategoryFilter = 'all';
    currentMainView = 'quiz';
    saveState();
    renderAll();
  }

  function parseLegacyProgress(raw) {
    try {
      return parseAndNormalizeObject(JSON.parse(raw));
    } catch (_) {
      return null;
    }
  }

  // Login was removed: fold the progress of the account that was logged in on this device
  // into the single on-device progress, once. Returns the merged profile's name (or null).
  function migrateActiveLegacyProfile() {
    if (typeof playersApi.getActiveLegacyId !== 'function') return null;
    const activeId = playersApi.getActiveLegacyId();
    if (!activeId) return null;
    const profile = playersApi.getLegacyProfiles().find((p) => p.id === activeId);
    const incoming = profile ? parseLegacyProgress(profile.raw) : null;
    if (incoming) {
      mergeProgressInto(incoming);
      saveState();
    }
    playersApi.markLegacyMerged(activeId);
    return profile ? profile.name : null;
  }

  // Settings dialog: ad-free with a HisatorNotebook User ID (UID) + transfer & backup
  function renderAccountDialog() {
    const body = dom.accountDialogBody;
    body.innerHTML = '';

    const answeredCount = Object.keys(state.answers).length;
    const wrongCount = getWrongQuestionIds().length;

    // Summary of what is stored on this device
    const statusCard = document.createElement('div');
    statusCard.className = 'account-status-card';
    const metaP = document.createElement('p');
    metaP.className = 'account-status-name';
    metaP.textContent = t('settings.meta', {
      answered: answeredCount,
      total: TOTAL_QUESTIONS,
      wrong: wrongCount,
      history: state.history.length,
    });
    const noteP = document.createElement('p');
    noteP.className = 'account-status-meta';
    noteP.textContent = t('settings.storageNote');
    statusCard.appendChild(metaP);
    statusCard.appendChild(noteP);

    const topArea = document.createElement('div');
    topArea.className = 'account-dialog-top';
    topArea.appendChild(statusCard);

    const tabList = [
      { id: 'license', label: t('settings.tabAdFree') },
      { id: 'transfer', label: t('settings.tabTransfer') },
    ];
    if (!tabList.some((tab) => tab.id === accountActiveTab)) {
      accountActiveTab = tabList[0].id;
    }

    const tabsEl = document.createElement('div');
    tabsEl.className = 'account-tabs';
    tabsEl.setAttribute('role', 'tablist');
    for (const tab of tabList) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'account-tab-btn' + (tab.id === accountActiveTab ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', tab.id === accountActiveTab ? 'true' : 'false');
      btn.dataset.accountTab = tab.id;
      btn.textContent = tab.label;
      btn.addEventListener('click', function () {
        accountActiveTab = tab.id;
        renderAccountDialog();
        const nextBtn = body.querySelector(`.account-tab-btn[data-account-tab="${tab.id}"]`);
        if (nextBtn) nextBtn.focus();
      });
      tabsEl.appendChild(btn);
    }
    topArea.appendChild(tabsEl);
    body.appendChild(topArea);

    const tabPanel = document.createElement('div');
    tabPanel.className = 'account-tab-content';
    tabPanel.setAttribute('role', 'tabpanel');
    body.appendChild(tabPanel);

    const feedbackP = document.createElement('p');
    feedbackP.className = 'auth-message';
    feedbackP.setAttribute('role', 'alert');
    feedbackP.hidden = true;

    function setMessage(kind, text) {
      feedbackP.className = 'auth-message ' + (kind === 'error' ? 'is-error' : 'is-success');
      feedbackP.textContent = text;
      feedbackP.hidden = false;
    }

    if (accountActiveTab === 'license') {
      const lic = getLicenseStatus();
      const statusBox = document.createElement('div');
      statusBox.className = 'license-status-card' + (lic.isAdFree ? ' is-pro' : '');

      const head = document.createElement('div');
      head.className = 'license-status-head';
      const planBadge = document.createElement('span');
      planBadge.className = 'license-plan-badge';
      planBadge.id = 'license-plan-badge';
      planBadge.textContent = lic.isAdFree
        ? t('adfree.badgeActive', { plan: lic.plan.toUpperCase() })
        : t('adfree.badgeFree');
      head.appendChild(planBadge);

      if (lic.uid) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn btn-danger btn-sm';
        clearBtn.id = 'license-clear-btn';
        clearBtn.textContent = t('adfree.remove');
        clearBtn.addEventListener('click', function () {
          if (licenseApi) licenseApi.clearUid();
        });
        head.appendChild(clearBtn);
      }

      const desc = document.createElement('p');
      desc.className = 'license-status-desc';
      if (lic.isAdFree) {
        desc.textContent = t('adfree.descActive', { plan: lic.plan.toUpperCase() });
      } else if (lic.reason === 'lapsed') {
        desc.textContent = t('adfree.descLapsed');
      } else if (lic.reason === 'unverified') {
        desc.textContent = t('adfree.descUnverified');
      } else {
        desc.textContent = t('adfree.descFree');
      }
      statusBox.appendChild(head);
      statusBox.appendChild(desc);

      const metaList = document.createElement('ul');
      metaList.className = 'license-meta-list';
      if (lic.uid) {
        const liUid = document.createElement('li');
        liUid.textContent = t('adfree.registeredUid', { uid: lic.uid });
        metaList.appendChild(liUid);
      }
      if (lic.isAdFree && lic.verifiedAt) {
        const liChecked = document.createElement('li');
        liChecked.textContent = t('adfree.lastChecked', { date: formatDateTime(lic.verifiedAt) });
        metaList.appendChild(liChecked);
      }
      if (!lic.isAdFree && licenseApi) {
        const nextAt = licenseApi.getNextAdAt();
        if (nextAt) {
          const mins = Math.max(0, Math.ceil((nextAt - Date.now()) / 60000));
          const liNext = document.createElement('li');
          liNext.id = 'license-next-ad-info';
          liNext.textContent = mins === 0 ? t('adfree.nextAdSoon') : t('adfree.nextAdIn', { min: mins });
          metaList.appendChild(liNext);
        }
      }
      if (metaList.children.length > 0) statusBox.appendChild(metaList);

      if (!lic.isAdFree && licenseApi) {
        const previewWrap = document.createElement('div');
        previewWrap.style.marginTop = '10px';
        const previewBtn = document.createElement('button');
        previewBtn.type = 'button';
        previewBtn.className = 'btn btn-secondary btn-sm';
        previewBtn.id = 'ad-preview-btn';
        previewBtn.textContent = t('adfree.preview');
        previewBtn.addEventListener('click', function () {
          licenseApi.triggerAdPreview();
        });
        previewWrap.appendChild(previewBtn);
        statusBox.appendChild(previewWrap);
      }
      tabPanel.appendChild(statusBox);

      if (!lic.isAdFree) {
        const form = document.createElement('form');
        form.className = 'auth-form';
        form.noValidate = true;

        const uidField = document.createElement('div');
        uidField.className = 'form-field';
        const uidLabel = document.createElement('label');
        uidLabel.className = 'form-label';
        uidLabel.htmlFor = 'adfree-uid-input';
        uidLabel.textContent = t('adfree.uidLabel');
        const uidInput = document.createElement('input');
        uidInput.id = 'adfree-uid-input';
        uidInput.className = 'form-input';
        uidInput.type = 'text';
        uidInput.maxLength = 160;
        uidInput.autocomplete = 'off';
        uidInput.spellcheck = false;
        uidInput.setAttribute('autocapitalize', 'off');
        uidInput.placeholder = t('adfree.uidPlaceholder');
        if (lic.uid) uidInput.value = lic.uid;
        const uidHint = document.createElement('span');
        uidHint.className = 'field-hint';
        uidHint.textContent = t('adfree.howTo');
        uidField.appendChild(uidLabel);
        uidField.appendChild(uidInput);
        uidField.appendChild(uidHint);

        const verifyBtn = document.createElement('button');
        verifyBtn.type = 'submit';
        verifyBtn.className = 'btn btn-primary';
        verifyBtn.id = 'adfree-verify-btn';
        verifyBtn.textContent = t('adfree.submit');

        form.appendChild(uidField);
        form.appendChild(feedbackP);
        form.appendChild(verifyBtn);

        const errorKeys = {
          empty: 'adfree.errEmpty',
          format: 'adfree.errFormat',
          'not-pro': 'adfree.errNotPro',
          'rate-limit': 'adfree.errRateLimit',
          storage: 'adfree.errStorage',
          network: 'adfree.errNetwork',
        };

        form.addEventListener('submit', async function (e) {
          e.preventDefault();
          if (!licenseApi) {
            setMessage('error', t('adfree.errNetwork'));
            return;
          }
          verifyBtn.disabled = true;
          verifyBtn.textContent = t('adfree.checking');
          const res = await licenseApi.applyUid(uidInput.value);
          verifyBtn.disabled = false;
          verifyBtn.textContent = t('adfree.submit');
          if (!res.ok) {
            setMessage('error', t(errorKeys[res.reason] || 'adfree.errNetwork'));
            return;
          }
          if (activeDialogName === 'account' && accountActiveTab === 'license') {
            const afterMsg = body.querySelector('.auth-message');
            if (afterMsg) {
              afterMsg.className = 'auth-message is-success';
              afterMsg.textContent = t('adfree.success', { plan: res.status.plan.toUpperCase() });
              afterMsg.hidden = false;
            } else {
              tabPanel.appendChild(feedbackP);
              setMessage('success', t('adfree.success', { plan: res.status.plan.toUpperCase() }));
            }
          }
        });
        tabPanel.appendChild(form);
      } else {
        tabPanel.appendChild(feedbackP);
      }
    } else if (accountActiveTab === 'transfer') {
      // Export section
      const exportBlock = document.createElement('div');
      exportBlock.className = 'transfer-block';

      const expTitle = document.createElement('h3');
      expTitle.className = 'transfer-title';
      expTitle.textContent = t('transfer.exportTitle');

      const expDesc = document.createElement('p');
      expDesc.className = 'transfer-desc';
      expDesc.textContent = t('transfer.exportDesc');

      const codeArea = document.createElement('textarea');
      codeArea.id = 'transfer-export-code';
      codeArea.className = 'form-textarea';
      codeArea.readOnly = true;
      codeArea.placeholder = t('transfer.codePlaceholder');

      const expBtnRow = document.createElement('div');
      expBtnRow.className = 'transfer-btn-row';

      const genBtn = document.createElement('button');
      genBtn.type = 'button';
      genBtn.className = 'btn btn-primary btn-sm';
      genBtn.id = 'transfer-generate-btn';
      genBtn.textContent = t('transfer.generate');

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-secondary btn-sm';
      copyBtn.id = 'transfer-copy-btn';
      copyBtn.textContent = t('transfer.copy');

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn btn-secondary btn-sm';
      dlBtn.id = 'transfer-download-btn';
      dlBtn.textContent = t('transfer.download');

      genBtn.addEventListener('click', async function () {
        try {
          const code = await playersApi.encodeTransferCode(state);
          codeArea.value = code;
          setMessage('success', t('transfer.generated'));
        } catch (_) {
          setMessage('error', t('transfer.generateFailed'));
        }
      });

      copyBtn.addEventListener('click', async function () {
        try {
          if (!codeArea.value) {
            codeArea.value = await playersApi.encodeTransferCode(state);
          }
        } catch (_) {
          setMessage('error', t('transfer.generateFailed'));
          return;
        }
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(codeArea.value);
          } else {
            codeArea.select();
            document.execCommand('copy');
          }
          setMessage('success', t('transfer.copied'));
        } catch (_) {
          codeArea.select();
          setMessage('error', t('transfer.copyFailed'));
        }
      });

      dlBtn.addEventListener('click', function () {
        const payload = {
          version: 1,
          app: 'trivia-lab',
          exportedAt: Date.now(),
          data: state,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const d = new Date();
        const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
        a.href = url;
        a.download = `trivia-lab-progress-${stamp}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setMessage('success', t('transfer.downloaded'));
      });

      expBtnRow.appendChild(genBtn);
      expBtnRow.appendChild(copyBtn);
      expBtnRow.appendChild(dlBtn);
      exportBlock.appendChild(expTitle);
      exportBlock.appendChild(expDesc);
      exportBlock.appendChild(codeArea);
      exportBlock.appendChild(expBtnRow);

      // Import section
      const importBlock = document.createElement('div');
      importBlock.className = 'transfer-block';

      const impTitle = document.createElement('h3');
      impTitle.className = 'transfer-title';
      impTitle.textContent = t('transfer.importTitle');

      const impDesc = document.createElement('p');
      impDesc.className = 'transfer-desc';
      impDesc.textContent = t('transfer.importDesc');

      const impArea = document.createElement('textarea');
      impArea.id = 'transfer-import-input';
      impArea.className = 'form-textarea';
      impArea.placeholder = t('transfer.importPlaceholder');

      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.id = 'transfer-file-input';
      fileInput.accept = '.json,application/json,text/plain';
      fileInput.addEventListener('change', function () {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          impArea.value = String(reader.result || '');
          fileInput.value = '';
          setMessage('success', t('transfer.fileLoaded'));
        };
        reader.onerror = function () {
          fileInput.value = '';
          setMessage('error', t('transfer.fileFailed'));
        };
        reader.readAsText(file);
      });

      const impBtnRow = document.createElement('div');
      impBtnRow.className = 'transfer-btn-row';

      const replaceBtn = document.createElement('button');
      replaceBtn.type = 'button';
      replaceBtn.className = 'btn btn-primary btn-sm';
      replaceBtn.id = 'transfer-restore-btn';
      replaceBtn.textContent = t('transfer.restore');

      const mergeBtn = document.createElement('button');
      mergeBtn.type = 'button';
      mergeBtn.className = 'btn btn-secondary btn-sm';
      mergeBtn.id = 'transfer-merge-btn';
      mergeBtn.textContent = t('transfer.merge');

      async function applyImport(mode) {
        const res = await playersApi.decodeTransferInput(impArea.value);
        if (!res.ok) {
          setMessage('error', res.error);
          return;
        }
        const incoming = parseAndNormalizeObject(res.data);
        if (mode === 'replace') {
          state = incoming;
          practiceOrigin = (state.practice && state.practice.origin) || null;
        } else {
          mergeProgressInto(incoming);
        }
        saveState();
        renderAll();
        renderAccountDialog();
        const afterMsg = body.querySelector('.auth-message');
        if (afterMsg) {
          afterMsg.className = 'auth-message is-success';
          afterMsg.textContent = t(mode === 'replace' ? 'transfer.restored' : 'transfer.merged', {
            n: Object.keys(state.answers).length,
          });
          afterMsg.hidden = false;
        }
      }

      replaceBtn.addEventListener('click', function () {
        applyImport('replace');
      });
      mergeBtn.addEventListener('click', function () {
        applyImport('merge');
      });

      impBtnRow.appendChild(replaceBtn);
      impBtnRow.appendChild(mergeBtn);
      importBlock.appendChild(impTitle);
      importBlock.appendChild(impDesc);
      importBlock.appendChild(fileInput);
      importBlock.appendChild(impArea);
      importBlock.appendChild(impBtnRow);

      tabPanel.appendChild(exportBlock);
      tabPanel.appendChild(importBlock);

      // Reset all progress (answers, scores, review list, current round) — with a confirmation step
      const resetBlock = document.createElement('div');
      resetBlock.className = 'transfer-block reset-block';
      const resetTitle = document.createElement('h3');
      resetTitle.className = 'transfer-title';
      resetTitle.textContent = t('reset.title');
      const resetDesc = document.createElement('p');
      resetDesc.className = 'transfer-desc';
      resetDesc.textContent = t('reset.desc');
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-danger btn-sm';
      resetBtn.id = 'reset-progress-btn';
      resetBtn.textContent = t('reset.button');
      const resetConfirm = document.createElement('div');
      resetConfirm.className = 'reset-confirm';
      resetConfirm.hidden = true;
      const resetConfirmText = document.createElement('p');
      resetConfirmText.textContent = t('reset.confirmText');
      const resetConfirmRow = document.createElement('div');
      resetConfirmRow.className = 'transfer-btn-row';
      const resetYes = document.createElement('button');
      resetYes.type = 'button';
      resetYes.className = 'btn btn-danger btn-sm';
      resetYes.id = 'reset-progress-confirm-btn';
      resetYes.textContent = t('reset.confirm');
      const resetNo = document.createElement('button');
      resetNo.type = 'button';
      resetNo.className = 'btn btn-secondary btn-sm';
      resetNo.textContent = t('common.cancel');
      resetConfirmRow.appendChild(resetYes);
      resetConfirmRow.appendChild(resetNo);
      resetConfirm.appendChild(resetConfirmText);
      resetConfirm.appendChild(resetConfirmRow);
      resetBtn.addEventListener('click', function () {
        resetConfirm.hidden = false;
        resetBtn.hidden = true;
        resetNo.focus();
      });
      resetNo.addEventListener('click', function () {
        resetConfirm.hidden = true;
        resetBtn.hidden = false;
        resetBtn.focus();
      });
      resetYes.addEventListener('click', function () {
        resetAllProgress();
        renderAccountDialog();
        const afterMsg = body.querySelector('.auth-message');
        if (afterMsg) {
          afterMsg.className = 'auth-message is-success';
          afterMsg.textContent = t('reset.done');
          afterMsg.hidden = false;
        }
      });
      resetBlock.appendChild(resetTitle);
      resetBlock.appendChild(resetDesc);
      resetBlock.appendChild(resetBtn);
      resetBlock.appendChild(resetConfirm);

      // Records left on this device by the former (removed) on-device accounts
      const legacy = typeof playersApi.getLegacyProfiles === 'function' ? playersApi.getLegacyProfiles() : [];
      if (legacy.length > 0) {
        const legacyBlock = document.createElement('div');
        legacyBlock.className = 'transfer-block';
        const lgTitle = document.createElement('h3');
        lgTitle.className = 'transfer-title';
        lgTitle.textContent = t('transfer.legacyTitle');
        const lgDesc = document.createElement('p');
        lgDesc.className = 'transfer-desc';
        lgDesc.textContent = t('transfer.legacyDesc');
        legacyBlock.appendChild(lgTitle);
        legacyBlock.appendChild(lgDesc);
        for (const profile of legacy) {
          const incoming = parseLegacyProgress(profile.raw);
          const row = document.createElement('div');
          row.className = 'legacy-row';
          const label = document.createElement('span');
          label.className = 'legacy-name';
          label.textContent = t('transfer.legacyItem', {
            name: profile.name,
            n: incoming ? Object.keys(incoming.answers).length : 0,
          });
          const mergeLegacyBtn = document.createElement('button');
          mergeLegacyBtn.type = 'button';
          mergeLegacyBtn.className = 'btn btn-secondary btn-sm';
          mergeLegacyBtn.textContent = t('transfer.legacyMerge');
          mergeLegacyBtn.addEventListener('click', function () {
            if (incoming) mergeProgressInto(incoming);
            playersApi.markLegacyMerged(profile.id);
            saveState();
            renderAll();
            renderAccountDialog();
            const afterMsg = body.querySelector('.auth-message');
            if (afterMsg) {
              afterMsg.className = 'auth-message is-success';
              afterMsg.textContent = t('transfer.legacyMerged', {
                name: profile.name,
                n: Object.keys(state.answers).length,
              });
              afterMsg.hidden = false;
            }
          });
          row.appendChild(label);
          row.appendChild(mergeLegacyBtn);
          legacyBlock.appendChild(row);
        }
        tabPanel.appendChild(legacyBlock);
      }
      tabPanel.appendChild(resetBlock);
      tabPanel.appendChild(feedbackP);
    }
  }

  // Catalog (問題一覧) Renderer
  function getQuestionAnswerStatus(q) {
    if (!Object.prototype.hasOwnProperty.call(state.answers, q.id)) {
      return 'unanswered';
    }
    return state.answers[q.id] === q.answer ? 'correct' : 'wrong';
  }

  function normalizeSearchText(raw) {
    return foldSearchText(raw).trim();
  }

  function formatCatalogNumber(num) {
    return 'No.' + String(num).padStart(3, '0');
  }

  function buildPaginationModel(current, total) {
    if (total <= 7) {
      const all = [];
      for (let i = 1; i <= total; i++) all.push(i);
      return all;
    }
    const pages = [1];
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    if (start > 2) pages.push('ellipsis');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < total - 1) pages.push('ellipsis');
    pages.push(total);
    return pages;
  }

  function getStickyHeaderOffset() {
    if (!dom.siteHeader) return 0;
    const position = window.getComputedStyle(dom.siteHeader).position;
    if (position !== 'sticky' && position !== 'fixed') return 0;
    return dom.siteHeader.getBoundingClientRect().height;
  }

  function scrollCatalogToTop() {
    if (!dom.viewCatalog) return;
    const rect = dom.viewCatalog.getBoundingClientRect();
    // The sticky header's height varies by breakpoint, so measure it instead of
    // assuming a fixed offset (which hid the search box behind it on mobile).
    const targetTop = Math.max(0, window.scrollY + rect.top - getStickyHeaderOffset() - 12);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  function renderCatalogView() {
    if (!dom.viewCatalog) return;

    if (dom.catalogSearchInput && dom.catalogSearchInput.value !== catalogState.query) {
      dom.catalogSearchInput.value = catalogState.query;
    }
    if (dom.catalogSearchClear) {
      dom.catalogSearchClear.hidden = catalogState.query.length === 0;
    }
    if (dom.catalogStatusSelect) {
      dom.catalogStatusSelect.value = catalogState.status;
    }
    if (dom.catalogSortSelect) {
      dom.catalogSortSelect.value = catalogState.sort;
    }
    if (dom.catalogRevealAll) {
      dom.catalogRevealAll.checked = catalogState.revealAll;
    }

    const tokens = normalizeSearchText(catalogState.query)
      .split(/[\s\u3000]+/)
      .filter(Boolean);

    const baseMatched = [];
    const categoryCounts = new Map();
    for (const cat of CATEGORIES) {
      categoryCounts.set(cat, 0);
    }

    for (const entry of getSearchIndex()) {
      const q = entry.question;
      const status = getQuestionAnswerStatus(q);
      if (catalogState.status !== 'all' && status !== catalogState.status) {
        continue;
      }
      if (tokens.length > 0) {
        let ok = true;
        for (let i = 0; i < tokens.length; i++) {
          if (!entry.searchText.includes(tokens[i])) {
            ok = false;
            break;
          }
        }
        if (!ok) continue;
      }
      baseMatched.push({ entry: entry, status: status });
      categoryCounts.set(q.category, (categoryCounts.get(q.category) || 0) + 1);
    }

    // Render category chips
    if (dom.catalogCategoryChips) {
      const chipsFrag = document.createDocumentFragment();
      const allChip = document.createElement('button');
      allChip.type = 'button';
      allChip.className = 'catalog-chip' + (catalogState.category === 'all' ? ' is-active' : '');
      allChip.setAttribute('aria-pressed', catalogState.category === 'all' ? 'true' : 'false');
      allChip.dataset.catalogCategory = 'all';

      const allText = document.createElement('span');
      allText.textContent = t('catalog.chipAll');
      const allCnt = document.createElement('span');
      allCnt.className = 'catalog-chip-count';
      allCnt.textContent = String(baseMatched.length);
      allChip.appendChild(allText);
      allChip.appendChild(allCnt);
      allChip.addEventListener('click', function () {
        catalogState.category = 'all';
        catalogState.page = 1;
        renderCatalogView();
      });
      chipsFrag.appendChild(allChip);

      for (const cat of CATEGORIES) {
        const chip = document.createElement('button');
        chip.type = 'button';
        const isActive = catalogState.category === cat;
        chip.className = 'catalog-chip' + (isActive ? ' is-active' : '');
        chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        chip.dataset.catalogCategory = cat;

        const labelSpan = document.createElement('span');
        labelSpan.textContent = catLabel(cat);
        const cntSpan = document.createElement('span');
        cntSpan.className = 'catalog-chip-count';
        cntSpan.textContent = String(categoryCounts.get(cat) || 0);
        chip.appendChild(labelSpan);
        chip.appendChild(cntSpan);
        chip.addEventListener('click', function () {
          catalogState.category = cat;
          catalogState.page = 1;
          renderCatalogView();
        });
        chipsFrag.appendChild(chip);
      }

      dom.catalogCategoryChips.innerHTML = '';
      dom.catalogCategoryChips.appendChild(chipsFrag);
    }

    const filtered =
      catalogState.category === 'all'
        ? baseMatched.slice()
        : baseMatched.filter((item) => item.entry.question.category === catalogState.category);

    // Sort
    if (catalogState.sort === 'category') {
      const catRank = new Map(CATEGORIES.map((c, idx) => [c, idx]));
      filtered.sort(
        (a, b) =>
          (catRank.get(a.entry.question.category) || 0) -
            (catRank.get(b.entry.question.category) || 0) ||
          a.entry.index - b.entry.index
      );
    } else if (catalogState.sort === 'unanswered-first') {
      const rank = { unanswered: 0, wrong: 1, correct: 2 };
      filtered.sort((a, b) => rank[a.status] - rank[b.status] || a.entry.index - b.entry.index);
    } else if (catalogState.sort === 'wrong-first') {
      const rank = { wrong: 0, unanswered: 1, correct: 2 };
      filtered.sort((a, b) => rank[a.status] - rank[b.status] || a.entry.index - b.entry.index);
    } else {
      filtered.sort((a, b) => a.entry.index - b.entry.index);
    }

    const totalMatched = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalMatched / CATALOG_PAGE_SIZE));
    if (catalogState.page > totalPages) catalogState.page = totalPages;
    if (catalogState.page < 1) catalogState.page = 1;

    const startIdx = (catalogState.page - 1) * CATALOG_PAGE_SIZE;
    const endIdx = Math.min(startIdx + CATALOG_PAGE_SIZE, totalMatched);
    const pageItems = filtered.slice(startIdx, endIdx);

    if (dom.catalogCount) {
      if (totalMatched === 0) {
        dom.catalogCount.textContent = t('catalog.countNone', { total: TOTAL_QUESTIONS });
      } else {
        dom.catalogCount.textContent = t('catalog.count', {
          matched: totalMatched,
          start: startIdx + 1,
          end: endIdx,
          total: TOTAL_QUESTIONS,
          n: totalMatched,
        });
      }
    }

    dom.catalogList.innerHTML = '';
    if (totalMatched === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'catalog-empty';

      const emptyText = document.createElement('p');
      emptyText.textContent = t('catalog.empty');
      emptyBox.appendChild(emptyText);

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-secondary btn-sm';
      resetBtn.textContent = t('catalog.resetFilters');
      resetBtn.addEventListener('click', function () {
        catalogState.query = '';
        catalogState.category = 'all';
        catalogState.status = 'all';
        catalogState.page = 1;
        renderCatalogView();
      });
      emptyBox.appendChild(resetBtn);
      dom.catalogList.appendChild(emptyBox);
    } else {
      const listFrag = document.createDocumentFragment();
      for (const item of pageItems) {
        const q = item.entry.question;
        const tq = qt(q);
        const status = item.status;
        const prevSelected =
          status === 'unanswered' ? null : state.answers[q.id];

        const article = document.createElement('article');
        article.className =
          'catalog-item' +
          (status === 'correct' ? ' is-correct' : status === 'wrong' ? ' is-wrong' : '');
        article.dataset.questionId = q.id;

        const head = document.createElement('div');
        head.className = 'catalog-item-head';

        const badges = document.createElement('div');
        badges.className = 'catalog-item-badges';

        const numEl = document.createElement('span');
        numEl.className = 'catalog-num';
        numEl.textContent = formatCatalogNumber(item.entry.number);

        const catEl = document.createElement('span');
        catEl.className = 'catalog-cat';
        catEl.textContent = catLabel(q.category);

        const statusEl = document.createElement('span');
        statusEl.className =
          'catalog-status' +
          (status === 'correct' ? ' is-correct' : status === 'wrong' ? ' is-wrong' : '');
        statusEl.textContent =
          status === 'correct'
            ? t('catalog.badgeCorrect')
            : status === 'wrong'
              ? t('catalog.badgeWrong')
              : t('catalog.badgeUnanswered');

        badges.appendChild(numEl);
        badges.appendChild(catEl);
        badges.appendChild(statusEl);

        const solveBtn = document.createElement('button');
        solveBtn.type = 'button';
        solveBtn.className = 'btn btn-secondary btn-sm catalog-solve-btn';
        solveBtn.textContent = status === 'unanswered' ? t('catalog.solve') : t('catalog.retry');
        solveBtn.addEventListener('click', function () {
          handleStartPractice(q.id, { origin: 'catalog' });
        });

        head.appendChild(badges);
        head.appendChild(solveBtn);

        const promptP = document.createElement('p');
        promptP.className = 'catalog-prompt';
        promptP.textContent = tq.prompt.replace(/\n+/g, '');

        const details = document.createElement('details');
        details.className = 'catalog-details';
        if (catalogState.revealAll) {
          details.open = true;
        }

        const summary = document.createElement('summary');
        summary.textContent = t('catalog.showDetails');

        const detailsBody = document.createElement('div');
        detailsBody.className = 'catalog-details-body';

        const choicesGrid = document.createElement('div');
        choicesGrid.className = 'catalog-choices-grid';
        tq.choices.forEach((choiceText, cIdx) => {
          const isAnswer = cIdx === q.answer;
          const isUserWrong = prevSelected !== null && cIdx === prevSelected && !isAnswer;

          const cEl = document.createElement('div');
          cEl.className =
            'catalog-choice-chip' +
            (isAnswer ? ' is-correct' : isUserWrong ? ' is-user-wrong' : '');

          const lSpan = document.createElement('span');
          lSpan.className = 'catalog-choice-letter';
          lSpan.textContent = LETTERS[cIdx] || String(cIdx + 1);

          const tSpan = document.createElement('span');
          tSpan.textContent = choiceText;

          cEl.appendChild(lSpan);
          cEl.appendChild(tSpan);

          if (isAnswer) {
            const tag = document.createElement('span');
            tag.className = 'catalog-choice-tag';
            tag.textContent = t('catalog.tagCorrect');
            cEl.appendChild(tag);
          } else if (isUserWrong) {
            const tag = document.createElement('span');
            tag.className = 'catalog-choice-tag';
            tag.textContent = t('catalog.tagPrevious');
            cEl.appendChild(tag);
          }
          if (!isAnswer && tq.choiceNotes[cIdx]) {
            const noteEl = document.createElement('span');
            noteEl.className = 'catalog-choice-note';
            noteEl.textContent = tq.choiceNotes[cIdx];
            cEl.appendChild(noteEl);
          }

          choicesGrid.appendChild(cEl);
        });
        detailsBody.appendChild(choicesGrid);

        if (tq.hint) {
          const hintP = document.createElement('p');
          hintP.className = 'catalog-hint-line';
          hintP.textContent = t('catalog.hintLine', { text: tq.hint });
          detailsBody.appendChild(hintP);
        }

        const expP = document.createElement('p');
        expP.className = 'catalog-explanation';
        expP.textContent = t('catalog.explanationLine', { text: tq.explanation });
        detailsBody.appendChild(expP);

        const footer = document.createElement('div');
        footer.className = 'catalog-details-footer';

        const refRow = createReferenceRow(q);
        if (refRow) {
          footer.appendChild(refRow);
        }

        const reportBtn = document.createElement('button');
        reportBtn.type = 'button';
        reportBtn.className = 'catalog-report-btn';
        reportBtn.textContent = t('quiz.report');
        reportBtn.addEventListener('click', function () {
          openContactView({ question: q });
        });
        // Asking an AI is offered once the question has been answered (graded)
        if (status !== 'unanswered') {
          footer.appendChild(makeAiAskButton({ question: q, selected: prevSelected }));
        }
        footer.appendChild(reportBtn);

        detailsBody.appendChild(footer);
        details.appendChild(summary);
        details.appendChild(detailsBody);

        article.appendChild(head);
        article.appendChild(promptP);
        article.appendChild(details);
        listFrag.appendChild(article);
      }

      dom.catalogList.appendChild(listFrag);
    }

    // Render pagination
    if (dom.catalogPagination) {
      dom.catalogPagination.innerHTML = '';
      if (totalPages <= 1) {
        dom.catalogPagination.hidden = true;
      } else {
        dom.catalogPagination.hidden = false;
        const frag = document.createDocumentFragment();

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'page-btn';
        prevBtn.textContent = t('catalog.prev');
        prevBtn.disabled = catalogState.page <= 1;
        prevBtn.addEventListener('click', function () {
          if (catalogState.page > 1) {
            catalogState.page -= 1;
            renderCatalogView();
            scrollCatalogToTop();
          }
        });
        frag.appendChild(prevBtn);

        const pages = buildPaginationModel(catalogState.page, totalPages);
        for (const p of pages) {
          if (p === 'ellipsis') {
            const dots = document.createElement('span');
            dots.className = 'page-ellipsis';
            dots.setAttribute('aria-hidden', 'true');
            dots.textContent = '…';
            frag.appendChild(dots);
            continue;
          }
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'page-btn' + (p === catalogState.page ? ' is-current' : '');
          btn.textContent = String(p);
          if (p === catalogState.page) {
            btn.setAttribute('aria-current', 'page');
          }
          btn.addEventListener('click', function () {
            if (catalogState.page !== p) {
              catalogState.page = p;
              renderCatalogView();
              scrollCatalogToTop();
            }
          });
          frag.appendChild(btn);
        }

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'page-btn';
        nextBtn.textContent = t('catalog.next');
        nextBtn.disabled = catalogState.page >= totalPages;
        nextBtn.addEventListener('click', function () {
          if (catalogState.page < totalPages) {
            catalogState.page += 1;
            renderCatalogView();
            scrollCatalogToTop();
          }
        });
        frag.appendChild(nextBtn);

        dom.catalogPagination.appendChild(frag);
      }
    }
  }

  // References dialog: every source the questions cite (deduplicated by URL) ----------
  const refsFilter = { query: '', category: 'all' };
  let refsIndexCache = null;
  let refsRenderTimer = null;

  function buildReferencesIndex() {
    const lang = i18n.getLanguage();
    const key = lang + (i18n.hasQuestionPack(lang) ? ':full' : ':ja');
    if (refsIndexCache && refsIndexCache.key === key) return refsIndexCache;
    const byUrl = new Map();
    const entries = [];
    QUESTIONS.forEach((q, idx) => {
      const num = idx + 1;
      const add = (item, isVideo) => {
        let entry = byUrl.get(item.url);
        if (!entry) {
          let host = '';
          try {
            host = new URL(item.url).hostname.replace(/^www\./, '');
          } catch (_) {
            host = '';
          }
          entry = { url: item.url, title: item.title, isVideo: isVideo, host: host, category: q.category, numbers: [] };
          byUrl.set(item.url, entry);
          entries.push(entry);
        }
        if (!entry.numbers.includes(num)) entry.numbers.push(num);
      };
      getQuestionReferences(q).forEach((ref) => add(ref, false));
      getQuestionVideos(q).forEach((video) => add(video, true));
    });
    const hosts = new Map();
    for (const entry of entries) {
      entry.searchText = foldSearchText([entry.title, entry.host, entry.url, catLabel(entry.category)].join(' '));
      if (entry.host) hosts.set(entry.host, (hosts.get(entry.host) || 0) + 1);
    }
    refsIndexCache = {
      key: key,
      entries: entries,
      refCount: entries.filter((e) => !e.isVideo).length,
      videoCount: entries.filter((e) => e.isVideo).length,
      hosts: Array.from(hosts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
    };
    return refsIndexCache;
  }

  function referenceMatches(entry, tokens) {
    for (const token of tokens) {
      // A bare number (e.g. "42" or "No.042") matches the question numbers that cite the source
      const numMatch = token.match(/^(?:no\.?)?0*(\d+)$/);
      if (numMatch) {
        if (!entry.numbers.includes(Number(numMatch[1]))) return false;
      } else if (!entry.searchText.includes(token)) {
        return false;
      }
    }
    return true;
  }

  function renderReferencesDialog() {
    if (!dom.refsList) return;
    const index = buildReferencesIndex();

    if (dom.refsLead) {
      dom.refsLead.textContent = t('refs.lead', {
        total: TOTAL_QUESTIONS,
        refs: index.refCount,
        videos: index.videoCount,
        sites: index.hosts.length,
      });
    }

    if (refsFilter.category !== 'all' && !CATEGORIES.includes(refsFilter.category)) refsFilter.category = 'all';
    if (dom.refsCategory) {
      const perCategory = new Map();
      for (const entry of index.entries) perCategory.set(entry.category, (perCategory.get(entry.category) || 0) + 1);
      dom.refsCategory.innerHTML = '';
      const allOpt = document.createElement('option');
      allOpt.value = 'all';
      allOpt.textContent = t('refs.allGenres', { n: index.entries.length });
      dom.refsCategory.appendChild(allOpt);
      for (const cat of CATEGORIES) {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = t('refs.genreOption', { cat: catLabel(cat), n: perCategory.get(cat) || 0 });
        dom.refsCategory.appendChild(opt);
      }
      dom.refsCategory.value = refsFilter.category;
    }
    if (dom.refsSearch && dom.refsSearch.value !== refsFilter.query) dom.refsSearch.value = refsFilter.query;

    const tokens = normalizeSearchText(refsFilter.query).split(/[\s\u3000]+/).filter(Boolean);
    const shown = index.entries.filter(
      (entry) =>
        (refsFilter.category === 'all' || entry.category === refsFilter.category) && referenceMatches(entry, tokens)
    );

    if (dom.refsCount) {
      dom.refsCount.textContent = t('refs.count', { shown: shown.length, all: index.entries.length });
    }

    const frag = document.createDocumentFragment();
    if (shown.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = t('refs.empty');
      frag.appendChild(empty);
    }
    for (const cat of CATEGORIES) {
      const group = shown.filter((entry) => entry.category === cat);
      if (group.length === 0) continue;
      const section = document.createElement('section');
      section.className = 'refs-group';
      const heading = document.createElement('h3');
      heading.className = 'refs-group-title';
      heading.textContent = t('refs.genreOption', { cat: catLabel(cat), n: group.length });
      section.appendChild(heading);
      const list = document.createElement('ol');
      list.className = 'refs-items';
      for (const entry of group) {
        const li = document.createElement('li');
        li.className = 'refs-item';
        if (entry.isVideo) {
          const badge = document.createElement('span');
          badge.className = 'reference-badge is-video';
          badge.textContent = t('ref.video');
          li.appendChild(badge);
        }
        const link = document.createElement('a');
        link.className = 'reference-link';
        link.href = entry.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = entry.title;
        li.appendChild(link);
        const meta = document.createElement('span');
        meta.className = 'refs-item-meta';
        const nums = entry.numbers.slice(0, 6).map(formatCatalogNumber).join(', ') + (entry.numbers.length > 6 ? ' …' : '');
        meta.textContent = (entry.host ? entry.host + ' · ' : '') + t('refs.usedIn', { list: nums });
        li.appendChild(meta);
        list.appendChild(li);
      }
      section.appendChild(list);
      frag.appendChild(section);
    }
    dom.refsList.innerHTML = '';
    dom.refsList.appendChild(frag);

    if (dom.refsSitesSummary) dom.refsSitesSummary.textContent = t('refs.sitesSummary', { n: index.hosts.length });
    if (dom.refsSitesList) {
      const sitesFrag = document.createDocumentFragment();
      for (const [host, count] of index.hosts) {
        const li = document.createElement('li');
        const name = document.createElement('span');
        name.textContent = host;
        const cnt = document.createElement('span');
        cnt.className = 'refs-site-count';
        cnt.textContent = t('refs.siteCount', { n: count });
        li.appendChild(name);
        li.appendChild(cnt);
        sitesFrag.appendChild(li);
      }
      dom.refsSitesList.innerHTML = '';
      dom.refsSitesList.appendChild(sitesFrag);
    }
  }

  function bindReferencesControls() {
    if (dom.refsSearch) {
      dom.refsSearch.addEventListener('input', function () {
        refsFilter.query = dom.refsSearch.value;
        if (refsRenderTimer !== null) window.clearTimeout(refsRenderTimer);
        refsRenderTimer = window.setTimeout(function () {
          refsRenderTimer = null;
          renderReferencesDialog();
        }, 120);
      });
    }
    if (dom.refsCategory) {
      dom.refsCategory.addEventListener('change', function () {
        refsFilter.category = dom.refsCategory.value || 'all';
        renderReferencesDialog();
      });
    }
  }

  // Notes for the choices that are not the answer ----------------------------
  // order: display order of the original choice indexes; selected: the player's pick (original index)
  function buildChoiceNotes(q, options) {
    const opts = options || {};
    const tq = qt(q);
    const order = Array.isArray(opts.order) ? opts.order : [0, 1, 2, 3];
    const list = document.createElement('ul');
    list.className = 'choice-notes-list';
    order.forEach((origIdx, displayIdx) => {
      if (origIdx === q.answer) return;
      const note = tq.choiceNotes[origIdx];
      if (!note) return;
      const li = document.createElement('li');
      li.className = 'choice-note' + (origIdx === opts.selected ? ' is-picked' : '');
      const head = document.createElement('span');
      head.className = 'choice-note-head';
      const letter = document.createElement('span');
      letter.className = 'choice-note-letter';
      letter.textContent = LETTERS[displayIdx] || String(displayIdx + 1);
      const name = document.createElement('span');
      name.className = 'choice-note-name';
      name.textContent = tq.choices[origIdx];
      head.appendChild(letter);
      head.appendChild(name);
      if (origIdx === opts.selected) {
        const tag = document.createElement('span');
        tag.className = 'choice-note-tag';
        tag.textContent = t('quiz.yourPick');
        head.appendChild(tag);
      }
      const body = document.createElement('span');
      body.className = 'choice-note-text';
      body.textContent = note;
      li.appendChild(head);
      li.appendChild(body);
      list.appendChild(li);
    });
    if (list.children.length === 0) return null;
    const wrap = document.createElement('div');
    wrap.className = 'choice-notes';
    const title = document.createElement('p');
    title.className = 'choice-notes-title';
    title.textContent = t('quiz.otherChoices');
    wrap.appendChild(title);
    wrap.appendChild(list);
    return wrap;
  }

  // Ask an AI about a graded question --------------------------------------------
  // Opens a panel beside the page (not a popup): docked on the right on wide screens, the lower half
  // on phones. The browser's built-in AI (Prompt API) answers inside the panel where available. AI
  // services (ChatGPT etc.) refuse to be embedded in other pages, so those open in a new tab.
  const AI_SERVICES = [
    { id: 'chatgpt', name: 'ChatGPT', base: 'https://chatgpt.com/', query: (p) => 'https://chatgpt.com/?q=' + p },
    { id: 'claude', name: 'Claude', base: 'https://claude.ai/new', query: (p) => 'https://claude.ai/new?q=' + p },
    { id: 'gemini', name: 'Gemini', base: 'https://gemini.google.com/app', query: null },
    { id: 'perplexity', name: 'Perplexity', base: 'https://www.perplexity.ai/', query: (p) => 'https://www.perplexity.ai/search?q=' + p },
    { id: 'copilot', name: 'Copilot', base: 'https://copilot.microsoft.com/', query: (p) => 'https://copilot.microsoft.com/?q=' + p },
  ];
  const AI_MAX_URL_LENGTH = 7000;
  const BUILTIN_AI_LANGS = ['en', 'ja', 'es'];
  const AI_PANEL_STORAGE_KEY = 'trivia-lab.ai-panel.v1';
  // Docked on the right on wide screens (and landscape tablets/phones); a bottom sheet otherwise
  const AI_DOCK_QUERY = '(min-width: 900px), (min-width: 600px) and (orientation: landscape)';
  const AI_PANEL_MIN_W = 300;
  const AI_PAGE_MIN_W = 320;
  const AI_SHEET_MIN = 0.3;
  const AI_SHEET_DEFAULT = 0.5;
  const AI_SHEET_EXPANDED = 0.88;
  const AI_SHEET_MAX = 0.92;
  const AI_VH_UNIT = window.CSS && typeof CSS.supports === 'function' && CSS.supports('height', '1dvh') ? 'dvh' : 'vh';
  const aiDockMedia = typeof window.matchMedia === 'function' ? window.matchMedia(AI_DOCK_QUERY) : null;
  let aiContext = null;
  let aiContextKey = '';
  let aiGeneratedPrompt = '';
  let aiPanelOpen = false;
  let aiPanelOpener = null;
  let aiPanelSavedWidth = loadAiPanelWidth();
  let aiSheetRatio = AI_SHEET_DEFAULT;
  let aiBuiltinState = 'unavailable';
  let aiBuiltinRunning = false;
  let aiSession = null;
  let aiAbort = null;
  let aiRunSeq = 0;
  let aiStatus = null;

  function buildAiPrompt(q, options) {
    const opts = options || {};
    const tq = qt(q);
    const order = Array.isArray(opts.order) ? opts.order : [0, 1, 2, 3];
    const letterOf = (origIdx) => LETTERS[order.indexOf(origIdx)] || '';
    const lines = [t('ai.promptIntro'), '', t('ai.promptQuestion', { text: tq.prompt.replace(/\n+/g, '') }), t('ai.promptChoices')];
    order.forEach((origIdx, displayIdx) => {
      lines.push(`${LETTERS[displayIdx]}. ${tq.choices[origIdx]}`);
    });
    lines.push(t('ai.promptCorrect', { text: `${letterOf(q.answer)}. ${tq.choices[q.answer]}` }));
    if (isValidChoiceIndex(opts.selected)) {
      const verdict = opts.selected === q.answer ? t('ai.verdictCorrect') : t('ai.verdictWrong');
      lines.push(t('ai.promptMine', { text: `${letterOf(opts.selected)}. ${tq.choices[opts.selected]}`, verdict: verdict }));
    }
    lines.push(t('ai.promptExplanation', { text: tq.explanation }));
    lines.push('', t('ai.promptAsk'));
    return lines.join('\n');
  }

  function setAiFeedback(text) {
    if (!dom.aiFeedback) return;
    dom.aiFeedback.textContent = text || '';
    dom.aiFeedback.hidden = !text;
  }

  // Status line under the send button; kept as a key so it follows language changes
  function setAiStatus(key, params) {
    aiStatus = key ? { key: key, params: params || null } : null;
    renderAiStatus();
  }

  function renderAiStatus() {
    if (!dom.aiBuiltinStatus) return;
    dom.aiBuiltinStatus.textContent = aiStatus ? t(aiStatus.key, aiStatus.params || undefined) : '';
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        if (ok) resolve();
        else reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  // What the copy button and the AI-service links pass on: the box's text, or (once the box has
  // been emptied by sending to the built-in AI) the original question prompt
  function currentAiPromptText() {
    const typed = dom.aiPrompt ? dom.aiPrompt.value : '';
    return typed.trim() ? typed : aiGeneratedPrompt;
  }

  // Service links: prefilled where the service supports it; otherwise (or when too long) copy + open
  function renderAiServices() {
    if (!dom.aiServices) return;
    const promptText = currentAiPromptText();
    const encoded = encodeURIComponent(promptText);
    dom.aiServices.innerHTML = '';
    for (const svc of AI_SERVICES) {
      const link = document.createElement('a');
      link.className = 'ai-service-btn';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.dataset.service = svc.id;
      const prefilled = svc.query ? svc.query(encoded) : null;
      const usePrefill = prefilled && prefilled.length <= AI_MAX_URL_LENGTH;
      link.href = usePrefill ? prefilled : svc.base;
      const name = document.createElement('span');
      name.className = 'ai-service-name';
      name.textContent = svc.name;
      const hint = document.createElement('span');
      hint.className = 'ai-service-hint';
      hint.textContent = usePrefill ? t('ai.opensWithText') : t('ai.copyAndOpen');
      link.appendChild(name);
      link.appendChild(hint);
      if (!usePrefill) {
        link.addEventListener('click', function () {
          copyText(currentAiPromptText()).then(
            function () {
              setAiFeedback(t('ai.pasteHint', { name: svc.name }));
            },
            function () {
              setAiFeedback(t('ai.copyFailed'));
            }
          );
        });
      }
      dom.aiServices.appendChild(link);
    }
  }

  function getBuiltinAi() {
    return typeof window.LanguageModel !== 'undefined' ? window.LanguageModel : null;
  }

  function builtinAiOptions() {
    const lang = i18n.getLanguage();
    const out = BUILTIN_AI_LANGS.includes(lang) ? lang : null;
    if (!out) return null;
    return {
      expectedInputs: [{ type: 'text', languages: [out] }],
      expectedOutputs: [{ type: 'text', languages: [out] }],
    };
  }

  function hasAiMessages() {
    return Boolean(dom.aiChat && dom.aiChat.childElementCount > 0);
  }

  async function refreshBuiltinAi() {
    const LM = getBuiltinAi();
    const opts = builtinAiOptions();
    let availability = 'unavailable';
    if (LM && opts && typeof LM.availability === 'function') {
      try {
        availability = await LM.availability(opts);
      } catch (_) {
        availability = 'unavailable';
      }
    }
    aiBuiltinState = availability || 'unavailable';
    const usable = aiBuiltinState !== 'unavailable';
    if (dom.aiBuiltin) dom.aiBuiltin.hidden = !usable;
    if (dom.aiBuiltinUnavailable) dom.aiBuiltinUnavailable.hidden = usable;
    if (dom.aiPanel) dom.aiPanel.classList.toggle('has-builtin-ai', usable);
    if (usable && !aiBuiltinRunning && !hasAiMessages()) {
      setAiStatus(aiBuiltinState === 'available' ? 'ai.builtinHint' : 'ai.builtinNeedsDownload');
    }
  }

  function updateAiSendButton() {
    if (!dom.aiSendBtn) return;
    dom.aiSendBtn.textContent = aiBuiltinRunning ? t('ai.stop') : t('ai.send');
    dom.aiSendBtn.classList.toggle('btn-primary', !aiBuiltinRunning);
    dom.aiSendBtn.classList.toggle('btn-secondary', aiBuiltinRunning);
  }

  function destroyAiSession() {
    if (aiSession && typeof aiSession.destroy === 'function') {
      try {
        aiSession.destroy();
      } catch (_) {
        // already gone
      }
    }
    aiSession = null;
  }

  function stopBuiltinAi() {
    if (aiAbort) {
      try {
        aiAbort.abort();
      } catch (_) {
        // ignore
      }
    }
  }

  // Minimal, safe rendering of the AI's Markdown-ish reply (built from DOM nodes, never innerHTML)
  function appendAiInline(parent, text) {
    const parts = String(text).split(/(\*\*[^*\n]+\*\*|__[^_\n]+__)/g);
    for (const part of parts) {
      if (!part) continue;
      const strong = part.match(/^(\*\*|__)([\s\S]+)\1$/);
      if (strong) {
        const el = document.createElement('strong');
        el.textContent = strong[2];
        parent.appendChild(el);
      } else {
        parent.appendChild(document.createTextNode(part.replace(/`([^`\n]+)`/g, '$1')));
      }
    }
  }

  function renderAiRichText(container, text) {
    container.textContent = '';
    let list = null;
    let para = null;
    String(text)
      .replace(/\r\n?/g, '\n')
      .split('\n')
      .forEach(function (raw) {
        const line = raw.replace(/\s+$/, '');
        if (!line.trim()) {
          list = null;
          para = null;
          return;
        }
        const heading = line.match(/^\s*#{1,6}\s+(.*)$/);
        if (heading) {
          list = null;
          para = null;
          const h = document.createElement('p');
          h.className = 'ai-md-heading';
          appendAiInline(h, heading[1].replace(/\*\*/g, ''));
          container.appendChild(h);
          return;
        }
        const item = line.match(/^\s*(?:([-*•・])|(\d{1,3})[.)])\s+(.*)$/);
        if (item) {
          const ordered = Boolean(item[2]);
          const tag = ordered ? 'OL' : 'UL';
          if (!list || list.tagName !== tag) {
            list = document.createElement(tag.toLowerCase());
            if (ordered && item[2] !== '1') list.start = Number(item[2]);
            container.appendChild(list);
          }
          para = null;
          const li = document.createElement('li');
          appendAiInline(li, item[3]);
          list.appendChild(li);
          return;
        }
        list = null;
        if (!para) {
          para = document.createElement('p');
          container.appendChild(para);
        } else {
          para.appendChild(document.createElement('br'));
        }
        appendAiInline(para, line.trim());
      });
  }

  function aiWhoLabel(role) {
    return role === 'user' ? t('ai.you') : t('ai.builtinName');
  }

  function appendAiMessage(role, text) {
    const item = document.createElement('div');
    item.className = 'ai-msg ai-msg-' + role;
    const who = document.createElement('p');
    who.className = 'ai-msg-who';
    who.dataset.aiWho = role;
    who.textContent = aiWhoLabel(role);
    const body = document.createElement('div');
    body.className = 'ai-msg-body';
    if (role === 'user') {
      const lines = text.split('\n');
      if (lines.length > 2 || text.length > 140) {
        // The first message carries the whole question: show its first line, the rest on demand
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = lines[0];
        const rest = document.createElement('div');
        rest.className = 'ai-msg-rest';
        rest.textContent = lines.slice(1).join('\n').replace(/^\n+/, '');
        details.appendChild(summary);
        details.appendChild(rest);
        body.appendChild(details);
      } else {
        body.textContent = text;
      }
    } else {
      renderAiRichText(body, text);
    }
    item.appendChild(who);
    item.appendChild(body);
    if (dom.aiChat) {
      dom.aiChat.appendChild(item);
      dom.aiChat.hidden = false;
    }
    return { item: item, body: body };
  }

  function removeAiMessage(msg) {
    if (msg && msg.item) msg.item.remove();
    if (dom.aiChat && !hasAiMessages()) dom.aiChat.hidden = true;
  }

  function scrollAiPanelTo(el) {
    const body = dom.aiPanelBody;
    if (!body || !el) return;
    const top = el.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 10;
    body.scrollTop = Math.max(0, top);
  }

  // The box is shorter for follow-ups, and on phones so the AI-service buttons stay in view
  function setAiPromptMode(followUp) {
    if (!dom.aiPrompt) return;
    dom.aiPrompt.rows = followUp ? 3 : isAiDocked() && window.innerHeight >= 640 ? 9 : 5;
    dom.aiPrompt.placeholder = followUp ? t('ai.followupPlaceholder') : '';
  }

  // Ask the built-in AI. The session is kept, so follow-up questions continue the conversation.
  async function sendToBuiltinAi() {
    if (aiBuiltinRunning) {
      stopBuiltinAi();
      return;
    }
    const LM = getBuiltinAi();
    const opts = builtinAiOptions();
    if (!LM || !opts || !dom.aiPrompt) return;
    const text = dom.aiPrompt.value.trim();
    if (!text) {
      dom.aiPrompt.focus();
      return;
    }

    const runId = ++aiRunSeq;
    const isCurrent = function () {
      return runId === aiRunSeq;
    };
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const signal = controller ? controller.signal : undefined;
    aiAbort = controller;
    aiBuiltinRunning = true;
    updateAiSendButton();
    setAiFeedback('');

    const asked = appendAiMessage('user', text);
    const reply = appendAiMessage('assistant', '');
    reply.item.classList.add('is-pending');
    dom.aiPrompt.value = '';
    setAiPromptMode(true);
    renderAiServices();
    scrollAiPanelTo(asked.item);
    setAiStatus('ai.builtinThinking');

    let out = '';
    try {
      if (!aiSession) {
        const session = await LM.create(
          Object.assign({}, opts, {
            signal: signal,
            monitor: function (m) {
              m.addEventListener('downloadprogress', function (e) {
                if (isCurrent()) setAiStatus('ai.builtinDownloading', { pct: Math.round((e.loaded || 0) * 100) });
              });
            },
          })
        );
        if (!isCurrent()) {
          if (session && typeof session.destroy === 'function') session.destroy();
          return;
        }
        aiSession = session;
        setAiStatus('ai.builtinThinking');
      }
      const stream = aiSession.promptStreaming(text, signal ? { signal: signal } : undefined);
      for await (const chunk of stream) {
        if (!isCurrent()) return;
        // Older builds stream the whole text so far, newer ones only the new part
        out = typeof chunk === 'string' && chunk.startsWith(out) ? chunk : out + chunk;
        renderAiRichText(reply.body, out);
      }
      if (!isCurrent()) return;
      setAiStatus(out.trim() ? 'ai.builtinDone' : 'ai.builtinFailed');
    } catch (_) {
      if (!isCurrent()) return;
      setAiStatus(signal && signal.aborted ? 'ai.builtinStopped' : 'ai.builtinFailed');
    } finally {
      if (isCurrent()) {
        aiBuiltinRunning = false;
        aiAbort = null;
        reply.item.classList.remove('is-pending');
        if (!out.trim()) {
          // Nothing came back: put the question back in the box so it can be sent again
          removeAiMessage(reply);
          removeAiMessage(asked);
          if (!dom.aiPrompt.value.trim()) dom.aiPrompt.value = text;
          setAiPromptMode(hasAiMessages());
          renderAiServices();
        }
        updateAiSendButton();
        if (!isAiPanelBusy()) showPendingAdIfAny();
      }
    }
  }

  // Panel size ------------------------------------------------------------------
  function loadAiPanelWidth() {
    try {
      const raw = window.localStorage.getItem(AI_PANEL_STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : null;
      return saved && Number.isFinite(saved.w) ? saved.w : null;
    } catch (_) {
      return null;
    }
  }

  function saveAiPanelWidth() {
    if (aiPanelSavedWidth === null) return;
    try {
      window.localStorage.setItem(AI_PANEL_STORAGE_KEY, JSON.stringify({ w: Math.round(aiPanelSavedWidth) }));
    } catch (_) {
      // storage unavailable: the size just isn't remembered
    }
  }

  function isAiDocked() {
    return aiDockMedia ? aiDockMedia.matches : window.innerWidth >= 900;
  }

  function aiPanelMaxWidth() {
    const vw = window.innerWidth;
    return Math.max(AI_PANEL_MIN_W, Math.round(Math.min(vw * 0.6, vw - AI_PAGE_MIN_W)));
  }

  function currentAiPanelWidth() {
    const preferred = aiPanelSavedWidth !== null ? aiPanelSavedWidth : Math.min(440, Math.max(340, window.innerWidth * 0.34));
    return Math.round(Math.max(AI_PANEL_MIN_W, Math.min(aiPanelMaxWidth(), preferred)));
  }

  function updateAiSizeButton() {
    if (!dom.aiPanelSizeBtn) return;
    const expanded = aiSheetRatio > (AI_SHEET_DEFAULT + AI_SHEET_EXPANDED) / 2;
    const label = expanded ? t('ai.shrink') : t('ai.expand');
    dom.aiPanelSizeBtn.setAttribute('aria-pressed', expanded ? 'true' : 'false');
    dom.aiPanelSizeBtn.setAttribute('aria-label', label);
    dom.aiPanelSizeBtn.title = label;
  }

  function applyAiPanelSize() {
    const root = document.documentElement;
    const docked = isAiDocked();
    const width = currentAiPanelWidth();
    root.style.setProperty('--ai-panel-w', width + 'px');
    root.style.setProperty('--ai-sheet-h', (aiSheetRatio * 100).toFixed(1) + AI_VH_UNIT);
    if (dom.aiPanelResizer) {
      const pct = docked ? (width / Math.max(1, window.innerWidth)) * 100 : aiSheetRatio * 100;
      dom.aiPanelResizer.setAttribute('aria-orientation', docked ? 'vertical' : 'horizontal');
      dom.aiPanelResizer.setAttribute('aria-valuenow', String(Math.round(pct)));
    }
    updateAiSizeButton();
  }

  function setAiPanelWidth(width) {
    aiPanelSavedWidth = Math.max(AI_PANEL_MIN_W, Math.min(aiPanelMaxWidth(), width));
    applyAiPanelSize();
  }

  function setAiSheetRatio(ratio) {
    aiSheetRatio = Math.max(AI_SHEET_MIN, Math.min(AI_SHEET_MAX, ratio));
    applyAiPanelSize();
  }

  function toggleAiSheetExpanded() {
    const expanded = aiSheetRatio > (AI_SHEET_DEFAULT + AI_SHEET_EXPANDED) / 2;
    setAiSheetRatio(expanded ? AI_SHEET_DEFAULT : AI_SHEET_EXPANDED);
  }

  function bindAiPanelResizer() {
    const handle = dom.aiPanelResizer;
    if (!handle || !dom.aiPanel) return;
    handle.addEventListener('pointerdown', function (e) {
      if (typeof e.button === 'number' && e.button !== 0) return;
      e.preventDefault();
      const docked = isAiDocked();
      const startX = e.clientX;
      const startY = e.clientY;
      const startW = dom.aiPanel.offsetWidth;
      const startH = dom.aiPanel.offsetHeight;
      let moved = false;
      try {
        handle.setPointerCapture(e.pointerId);
      } catch (_) {
        // pointer capture is best effort
      }
      document.documentElement.classList.add('ai-panel-resizing');
      function onMove(ev) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (!moved && Math.abs(docked ? dx : dy) < 5) return;
        moved = true;
        if (docked) setAiPanelWidth(startW - dx);
        else setAiSheetRatio((startH - dy) / Math.max(1, window.innerHeight));
      }
      function onEnd() {
        handle.removeEventListener('pointermove', onMove);
        handle.removeEventListener('pointerup', onEnd);
        handle.removeEventListener('pointercancel', onEnd);
        document.documentElement.classList.remove('ai-panel-resizing');
        if (moved) {
          if (docked) saveAiPanelWidth();
        } else if (!docked) {
          // A tap on the grip switches between half and nearly full height
          toggleAiSheetExpanded();
        }
      }
      handle.addEventListener('pointermove', onMove);
      handle.addEventListener('pointerup', onEnd);
      handle.addEventListener('pointercancel', onEnd);
    });
    handle.addEventListener('keydown', function (e) {
      let handled = true;
      if (isAiDocked()) {
        const width = currentAiPanelWidth();
        if (e.key === 'ArrowLeft') setAiPanelWidth(width + 32);
        else if (e.key === 'ArrowRight') setAiPanelWidth(width - 32);
        else if (e.key === 'Home') setAiPanelWidth(AI_PANEL_MIN_W);
        else if (e.key === 'End') setAiPanelWidth(aiPanelMaxWidth());
        else handled = false;
        if (handled) saveAiPanelWidth();
      } else {
        if (e.key === 'ArrowUp') setAiSheetRatio(aiSheetRatio + 0.06);
        else if (e.key === 'ArrowDown') setAiSheetRatio(aiSheetRatio - 0.06);
        else if (e.key === 'Home') setAiSheetRatio(AI_SHEET_MIN);
        else if (e.key === 'End') setAiSheetRatio(AI_SHEET_MAX);
        else if (e.key === 'Enter' || e.key === ' ') toggleAiSheetExpanded();
        else handled = false;
      }
      if (handled) e.preventDefault();
    });
  }

  // Open / close ------------------------------------------------------------------
  function aiContextKeyOf(context) {
    return [
      context.question.id,
      isValidChoiceIndex(context.selected) ? context.selected : '',
      Array.isArray(context.order) ? context.order.join('') : '',
    ].join('|');
  }

  function renderAiSubject() {
    if (!dom.aiPanelSubject) return;
    const q = aiContext && aiContext.question;
    dom.aiPanelSubject.textContent = q ? 'Q. ' + qt(q).prompt.replace(/\s*\n+\s*/g, '') : '';
  }

  function startAiConversation(context, key) {
    stopBuiltinAi();
    aiRunSeq++;
    aiBuiltinRunning = false;
    aiAbort = null;
    destroyAiSession();
    aiContext = context;
    aiContextKey = key;
    if (dom.aiChat) {
      dom.aiChat.textContent = '';
      dom.aiChat.hidden = true;
    }
    aiGeneratedPrompt = buildAiPrompt(context.question, context);
    if (dom.aiPrompt) dom.aiPrompt.value = aiGeneratedPrompt;
    setAiPromptMode(false);
    renderAiSubject();
    setAiFeedback('');
    setAiStatus(null);
    updateAiSendButton();
    if (dom.aiPanelBody) dom.aiPanelBody.scrollTop = 0;
  }

  // On phones, keep the question visible in the upper half (between the header and the panel)
  function revealQuestionAbovePanel(openerEl) {
    if (!openerEl || !document.contains(openerEl) || !dom.aiPanel) return;
    // Quiz: the question itself (the button sits in the answer card below it); lists: the item
    const target =
      (openerEl.closest('#view-quiz') && document.getElementById('question-card')) ||
      openerEl.closest('li, details') ||
      openerEl;
    window.requestAnimationFrame(function () {
      const header = document.querySelector('.site-header');
      const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      const panelTop = window.innerHeight - dom.aiPanel.offsetHeight;
      const rect = target.getBoundingClientRect();
      const openerRect = openerEl.getBoundingClientRect();
      if (rect.top >= headerBottom && openerRect.bottom <= panelTop) return;
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, window.scrollY + rect.top - headerBottom - 8),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    });
  }

  // context: { question, order, selected }
  function openAiPanel(context, openerEl) {
    if (!context || !context.question || !dom.aiPanel) return;
    const key = aiContextKeyOf(context);
    // Asking about the same question again keeps the conversation; another question starts afresh
    if (key !== aiContextKey) startAiConversation(context, key);
    aiPanelOpener = openerEl || null;
    if (!aiPanelOpen) {
      aiPanelOpen = true;
      aiSheetRatio = AI_SHEET_DEFAULT;
      dom.aiPanel.hidden = false;
      document.documentElement.classList.add('ai-panel-open');
    }
    applyAiPanelSize();
    setAiPromptMode(hasAiMessages());
    renderAiServices();
    updateAiSendButton();
    refreshBuiltinAi();
    if (!isAiDocked()) revealQuestionAbovePanel(openerEl);
    focusElement(dom.aiPanelTitle);
  }

  function closeAiPanel(options) {
    if (!aiPanelOpen || !dom.aiPanel) return;
    const opts = options || {};
    stopBuiltinAi();
    aiPanelOpen = false;
    dom.aiPanel.hidden = true;
    document.documentElement.classList.remove('ai-panel-open');
    const opener = aiPanelOpener;
    aiPanelOpener = null;
    if (opts.restoreFocus && opener && document.contains(opener) && opener.offsetParent !== null) {
      focusElement(opener);
    }
    showPendingAdIfAny();
  }

  // While the AI is answering or the panel is in use, a due ad waits (shown once that ends)
  function isAiPanelBusy() {
    if (!aiPanelOpen || !dom.aiPanel) return false;
    return aiBuiltinRunning || dom.aiPanel.contains(document.activeElement);
  }

  function refreshAiPanelLanguage() {
    if (!aiContext) return;
    const untouched = dom.aiPrompt && !hasAiMessages() && dom.aiPrompt.value === aiGeneratedPrompt;
    aiGeneratedPrompt = buildAiPrompt(aiContext.question, aiContext);
    if (untouched) dom.aiPrompt.value = aiGeneratedPrompt;
    setAiPromptMode(hasAiMessages());
    renderAiSubject();
    if (dom.aiChat) {
      dom.aiChat.querySelectorAll('[data-ai-who]').forEach(function (el) {
        el.textContent = aiWhoLabel(el.dataset.aiWho);
      });
    }
    // The built-in AI session was created for the previous language
    if (!aiBuiltinRunning) destroyAiSession();
    updateAiSendButton();
    updateAiSizeButton();
    renderAiStatus();
    renderAiServices();
    refreshBuiltinAi();
  }

  function makeAiAskButton(context) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ai-ask-btn ai-ask-btn-sm';
    btn.textContent = t('ai.ask');
    btn.addEventListener('click', function () {
      openAiPanel(context, btn);
    });
    return btn;
  }

  function bindAiControls() {
    if (dom.feedbackAiBtn) {
      dom.feedbackAiBtn.addEventListener('click', function () {
        const activeRound = state.practice || state.round;
        const item = activeRound && activeRound.items[activeRound.index];
        const q = item ? QUESTION_MAP.get(item.id) : null;
        if (q && item.selected !== null) {
          openAiPanel({ question: q, order: item.order, selected: item.selected }, dom.feedbackAiBtn);
        }
      });
    }
    if (dom.aiPrompt) {
      dom.aiPrompt.addEventListener('input', function () {
        renderAiServices();
      });
      dom.aiPrompt.addEventListener('keydown', function (e) {
        // Ctrl/⌘ + Enter sends to the built-in AI (Enter alone adds a line)
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.isComposing && aiBuiltinState !== 'unavailable') {
          e.preventDefault();
          sendToBuiltinAi();
        }
      });
    }
    if (dom.aiCopyBtn) {
      dom.aiCopyBtn.addEventListener('click', function () {
        copyText(currentAiPromptText()).then(
          function () {
            setAiFeedback(t('ai.copied'));
          },
          function () {
            if (dom.aiPrompt) dom.aiPrompt.select();
            setAiFeedback(t('ai.copyFailed'));
          }
        );
      });
    }
    if (dom.aiSendBtn) {
      dom.aiSendBtn.addEventListener('click', sendToBuiltinAi);
    }
    if (dom.aiPanelClose) {
      dom.aiPanelClose.addEventListener('click', function () {
        closeAiPanel({ restoreFocus: true });
      });
    }
    if (dom.aiPanelSizeBtn) {
      dom.aiPanelSizeBtn.addEventListener('click', toggleAiSheetExpanded);
    }
    bindAiPanelResizer();
    if (dom.aiPanel) {
      dom.aiPanel.addEventListener('focusout', function (e) {
        if (e.relatedTarget && dom.aiPanel.contains(e.relatedTarget)) return;
        window.setTimeout(function () {
          if (!isAiPanelBusy()) showPendingAdIfAny();
        }, 0);
      });
    }
    const onLayoutChange = function () {
      if (!aiPanelOpen) return;
      applyAiPanelSize();
      setAiPromptMode(hasAiMessages());
    };
    if (aiDockMedia) {
      if (typeof aiDockMedia.addEventListener === 'function') aiDockMedia.addEventListener('change', onLayoutChange);
      else if (typeof aiDockMedia.addListener === 'function') aiDockMedia.addListener(onLayoutChange);
    }
    window.addEventListener('resize', onLayoutChange);
  }

  // Contact form
  function updateContactCharCount() {
    if (!dom.contactMessage || !dom.contactCharCount) return;
    const len = dom.contactMessage.value.length;
    dom.contactCharCount.textContent = `${len} / ${CONTACT_MESSAGE_MAX}`;
  }

  function setContactFeedback(kind, text) {
    if (!dom.contactFeedback) return;
    if (!text) {
      dom.contactFeedback.hidden = true;
      dom.contactFeedback.textContent = '';
      dom.contactFeedback.className = 'auth-message';
      return;
    }
    dom.contactFeedback.className = 'auth-message ' + (kind === 'error' ? 'is-error' : 'is-success');
    dom.contactFeedback.textContent = text;
    dom.contactFeedback.hidden = false;
  }

  function renderContactQuestionBanner() {
    if (!dom.contactQuestionBanner || !dom.contactQuestionSummary) return;
    if (!contactContextQuestion) {
      dom.contactQuestionBanner.hidden = true;
      dom.contactQuestionSummary.textContent = '';
      return;
    }
    const qNo = QUESTION_INDEX_MAP.get(contactContextQuestion.id);
    const noPrefix = qNo ? formatCatalogNumber(qNo) + ' ' : '';
    const promptFlat = qt(contactContextQuestion).prompt.replace(/\n+/g, '');
    const clipped = promptFlat.length > 44 ? promptFlat.slice(0, 44) + '…' : promptFlat;
    dom.contactQuestionSummary.textContent = t('contact.bannerSummary', {
      no: noPrefix.trim(),
      cat: catLabel(contactContextQuestion.category),
      prompt: clipped,
    });
    dom.contactQuestionBanner.hidden = false;
  }

  function prepareContactDialog(options) {
    if (contactSubmitting) return;
    const opts = options || {};
    if (Object.prototype.hasOwnProperty.call(opts, 'question')) {
      contactContextQuestion = opts.question || null;
    }
    if (dom.contactFormPanel) dom.contactFormPanel.hidden = false;
    if (dom.contactSuccessPanel) dom.contactSuccessPanel.hidden = true;
    setContactFeedback(null, '');

    if (dom.contactCategory) {
      const hasDraftMessage = Boolean(dom.contactMessage && dom.contactMessage.value.trim());
      if (contactContextQuestion) {
        dom.contactCategory.value = 'question-error';
      } else if (!hasDraftMessage || !CONTACT_CATEGORY_META[dom.contactCategory.value]) {
        dom.contactCategory.value = 'bug';
      }
    }

    renderContactQuestionBanner();
    updateContactCharCount();
  }

  function htmlToText(html) {
    const box = document.createElement('div');
    box.innerHTML = String(html || '');
    return box.textContent || '';
  }

  function contactBackLabel() {
    const view = contactReturn ? contactReturn.view : 'quiz';
    if (view === 'catalog') return t('common.backToCatalog');
    if (view === 'review') return t('common.backToReview');
    return t('common.backToQuiz');
  }

  // Open the contact screen (from the tab, the footer, or a question's "report" button)
  function openContactView(options) {
    const opts = options || {};
    if (activeDialogName) closeDialog({ restoreFocus: false });
    if (currentMainView !== 'contact') {
      contactReturn = {
        view: opts.question ? currentMainView : 'quiz',
        scrollY: window.scrollY,
        questionId: opts.question ? opts.question.id : null,
      };
    }
    prepareContactDialog({ question: opts.question || null });
    currentMainView = 'contact';
    renderAll();
    window.scrollTo(0, 0);
  }

  // Back from the contact screen to where the report was sent from
  function leaveContactView() {
    const back = contactReturn || { view: 'quiz', scrollY: 0, questionId: null };
    contactReturn = null;
    currentMainView = back.view === 'contact' ? 'quiz' : back.view;
    renderAll();
    if (back.view === 'catalog' && back.questionId) {
      catalogReturnContext = { questionId: back.questionId, scrollY: back.scrollY };
      restoreCatalogPosition();
    } else if (back.view === 'quiz') {
      window.scrollTo(0, back.scrollY || 0);
    } else {
      window.scrollTo(0, back.scrollY || 0);
    }
  }

  function openReviewView(options) {
    if (activeDialogName) closeDialog({ restoreFocus: false });
    syncFromStorageIfChanged();
    // Leaving a finished practice for the review list: that result is done with
    if (options && options.fromResult && state.practice && state.practice.finished) {
      state.practice = null;
      practiceOrigin = null;
      saveState();
    }
    currentMainView = 'review';
    renderAll();
    window.scrollTo(0, 0);
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    if (contactSubmitting) return;

    const nameValue = dom.contactName ? dom.contactName.value.trim() : '';
    const emailValue = dom.contactEmail ? dom.contactEmail.value.trim() : '';
    const categoryKey = dom.contactCategory ? dom.contactCategory.value : '';
    const messageValue = dom.contactMessage ? dom.contactMessage.value.trim() : '';
    const gotchaValue = dom.contactGotcha ? dom.contactGotcha.value : '';

    if (!nameValue) {
      setContactFeedback('error', t('contact.errName'));
      focusElement(dom.contactName);
      return;
    }
    if (!emailValue) {
      setContactFeedback('error', t('contact.errEmail'));
      focusElement(dom.contactEmail);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setContactFeedback('error', t('contact.errEmailFormat'));
      focusElement(dom.contactEmail);
      return;
    }
    const catMeta = CONTACT_CATEGORY_META[categoryKey];
    if (!catMeta) {
      setContactFeedback('error', t('contact.errCategory'));
      focusElement(dom.contactCategory);
      return;
    }
    if (!messageValue) {
      setContactFeedback('error', t('contact.errMessage'));
      focusElement(dom.contactMessage);
      return;
    }
    if (messageValue.length < CONTACT_MESSAGE_MIN) {
      setContactFeedback('error', t('contact.errMin', { min: CONTACT_MESSAGE_MIN }));
      focusElement(dom.contactMessage);
      return;
    }
    if (messageValue.length > CONTACT_MESSAGE_MAX) {
      setContactFeedback('error', t('contact.errMax', { max: CONTACT_MESSAGE_MAX }));
      focusElement(dom.contactMessage);
      return;
    }

    // Metadata for the developer inbox stays in Japanese (the developer's language);
    // the display language is added so replies can be written in the sender's language.
    const metaLines = [
      '[アプリ] トリビアラボ — 雑学チャレンジ',
      `[種別] ${catMeta.label}`,
      `[表示言語] ${i18n.getLanguage()}`,
    ];
    let targetSummaryText = '';
    if (contactContextQuestion) {
      const qNo = QUESTION_INDEX_MAP.get(contactContextQuestion.id);
      const noLabel = qNo ? `${formatCatalogNumber(qNo)} / ` : '';
      const shortPrompt = contactContextQuestion.prompt.replace(/\n+/g, '');
      const shownPrompt = qt(contactContextQuestion).prompt.replace(/\n+/g, '');
      targetSummaryText = `${noLabel}${catLabel(contactContextQuestion.category)} “${shownPrompt}”`;
      metaLines.push(
        `[対象問題] ${noLabel}id:${contactContextQuestion.id}（${contactContextQuestion.category}） ${shortPrompt}`
      );
    }
    const lic = getLicenseStatus();
    if (lic && lic.plan) {
      metaLines.push(`[ライセンス] ${String(lic.plan).toUpperCase()}`);
    }
    if (window.location && window.location.href) {
      metaLines.push(`[ページ] ${window.location.href.slice(0, 200)}`);
    }

    const metaPrefix = metaLines.join('\n').slice(0, 480);
    const composedMessage = (metaPrefix + '\n\n' + messageValue).slice(0, 5000);

    contactSubmitting = true;
    setContactFeedback(null, '');
    if (dom.contactSubmitBtn) {
      dom.contactSubmitBtn.disabled = true;
      dom.contactSubmitBtn.textContent = t('contact.sending');
    }

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, CONTACT_TIMEOUT_MS)
      : null;

    try {
      const response = await fetch(HISATOR_CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: nameValue.slice(0, 100),
          email: emailValue.slice(0, 200),
          category: catMeta.apiCategory,
          message: composedMessage,
          _gotcha: gotchaValue,
        }),
        signal: controller ? controller.signal : undefined,
      });

      const data = await response.json().catch(() => null);
      if (response.ok && data && data.ok) {
        if (dom.contactSuccessMeta) {
          const lines = [
            t('contact.metaType', { type: t(catMeta.labelKey) }),
            t('contact.metaReply', { email: emailValue }),
          ];
          if (targetSummaryText) {
            lines.push(t('contact.metaTarget', { target: targetSummaryText }));
          }
          dom.contactSuccessMeta.textContent = '';
          lines.forEach((line, idx) => {
            if (idx > 0) dom.contactSuccessMeta.appendChild(document.createElement('br'));
            dom.contactSuccessMeta.appendChild(document.createTextNode(line));
          });
        }
        if (dom.contactMessage) dom.contactMessage.value = '';
        contactContextQuestion = null;
        renderContactQuestionBanner();
        updateContactCharCount();
        if (dom.contactFormPanel) dom.contactFormPanel.hidden = true;
        if (dom.contactSuccessPanel) dom.contactSuccessPanel.hidden = false;
      } else if (response.status === 429) {
        setContactFeedback('error', t('contact.errRateLimit'));
      } else if (response.status === 413) {
        setContactFeedback('error', t('contact.errTooLong'));
      } else if (response.status === 400 && data && data.error === 'invalid email') {
        setContactFeedback('error', t('contact.errEmailFormat'));
        focusElement(dom.contactEmail);
      } else {
        setContactFeedback('error', t('contact.errFailed'));
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        setContactFeedback('error', t('contact.errTimeout'));
      } else {
        setContactFeedback('error', t('contact.errNetwork'));
      }
    } finally {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      contactSubmitting = false;
      if (dom.contactSubmitBtn) {
        dom.contactSubmitBtn.disabled = false;
        dom.contactSubmitBtn.textContent = t('contact.submit');
      }
    }
  }

  function renderAll() {
    const isPractice = Boolean(state.practice);
    if (isPractice && state.practice.origin) {
      practiceOrigin = state.practice.origin;
    } else if (!isPractice) {
      practiceOrigin = null;
    }
    const activeRound = isPractice ? state.practice : state.round;

    renderHeaderAndHero(isPractice, activeRound);

    if (dom.viewReview) dom.viewReview.hidden = currentMainView !== 'review';
    if (dom.viewContact) dom.viewContact.hidden = currentMainView !== 'contact';

    if (currentMainView === 'review' || currentMainView === 'contact') {
      dom.viewQuiz.hidden = true;
      dom.viewResult.hidden = true;
      dom.viewComplete.hidden = true;
      if (dom.viewCatalog) dom.viewCatalog.hidden = true;
      if (currentMainView === 'review') renderReviewView();
    } else if (currentMainView === 'catalog') {
      dom.viewQuiz.hidden = true;
      dom.viewResult.hidden = true;
      dom.viewComplete.hidden = true;
      if (dom.viewCatalog) dom.viewCatalog.hidden = false;
      renderCatalogView();
    } else {
      if (dom.viewCatalog) dom.viewCatalog.hidden = true;
      if (!activeRound) {
        dom.viewQuiz.hidden = true;
        dom.viewResult.hidden = true;
        dom.viewComplete.hidden = false;
        renderCompleteView();
      } else if (activeRound.finished) {
        dom.viewQuiz.hidden = true;
        dom.viewResult.hidden = false;
        dom.viewComplete.hidden = true;
        renderResultView(activeRound, isPractice);
      } else {
        dom.viewQuiz.hidden = false;
        dom.viewResult.hidden = true;
        dom.viewComplete.hidden = true;
        renderQuizView(activeRound, isPractice);
      }
    }

    if (activeDialogName === 'account') {
      renderAccountDialog();
    } else if (activeDialogName === 'references') {
      renderReferencesDialog();
    }

    // The 30-minute ad waits while a message is being written on the contact screen
    if (lastRenderedView === 'contact' && currentMainView !== 'contact') {
      showPendingAdIfAny();
    }
    lastRenderedView = currentMainView;
  }

  function focusElement(el) {
    if (el && typeof el.focus === 'function') {
      el.focus();
    }
  }

  // Actions
  function handleChoiceSelect(displayIdx) {
    if (!isValidChoiceIndex(displayIdx)) return;

    const prevActive = state.practice || state.round;
    const prevQuestionId =
      prevActive && !prevActive.finished && prevActive.items[prevActive.index]
        ? prevActive.items[prevActive.index].id
        : null;

    if (syncFromStorageIfChanged()) {
      const syncedActive = state.practice || state.round;
      const syncedItem =
        syncedActive && !syncedActive.finished ? syncedActive.items[syncedActive.index] : null;
      if (!syncedItem || syncedItem.id !== prevQuestionId || syncedItem.selected !== null) {
        return;
      }
    }

    const activeRound = state.practice || state.round;
    if (!activeRound || activeRound.finished) return;

    const item = activeRound.items[activeRound.index];
    if (!item || item.selected !== null) return;

    const origChoiceIdx = item.order[displayIdx];
    if (!isValidChoiceIndex(origChoiceIdx)) return;

    item.selected = origChoiceIdx;
    recordLatestAnswer(item.id, origChoiceIdx);
    saveState();
    renderAll();
    focusElement(dom.feedbackBox);
  }

  function handleToggleHint() {
    const prevActive = state.practice || state.round;
    const prevQuestionId =
      prevActive && !prevActive.finished && prevActive.items[prevActive.index]
        ? prevActive.items[prevActive.index].id
        : null;

    if (syncFromStorageIfChanged()) {
      const syncedActive = state.practice || state.round;
      const syncedItem =
        syncedActive && !syncedActive.finished ? syncedActive.items[syncedActive.index] : null;
      if (!syncedItem || syncedItem.id !== prevQuestionId) {
        return;
      }
    }

    const activeRound = state.practice || state.round;
    if (!activeRound || activeRound.finished) return;

    const item = activeRound.items[activeRound.index];
    if (!item) return;

    item.hintOpen = !item.hintOpen;
    saveState();
    renderAll();
  }

  function handleNextOrFinish() {
    const prevIsPractice = Boolean(state.practice);
    const prevActive = prevIsPractice ? state.practice : state.round;
    const prevIndex = prevActive ? prevActive.index : -1;

    if (syncFromStorageIfChanged()) {
      const syncedIsPractice = Boolean(state.practice);
      const syncedActive = syncedIsPractice ? state.practice : state.round;
      if (
        syncedIsPractice !== prevIsPractice ||
        !syncedActive ||
        syncedActive.finished ||
        syncedActive.index !== prevIndex
      ) {
        return;
      }
    }

    const isPractice = Boolean(state.practice);
    const activeRound = isPractice ? state.practice : state.round;
    if (!activeRound || activeRound.finished) return;

    const item = activeRound.items[activeRound.index];
    if (!item || item.selected === null) return;

    const isLast = activeRound.index === activeRound.items.length - 1;
    if (!isLast) {
      activeRound.index += 1;
      saveState();
      renderAll();
      focusElement(dom.questionPrompt);
      return;
    }

    activeRound.finished = true;
    if (!isPractice) {
      const entry = {
        date: Date.now(),
        score: computeRoundScore(activeRound),
        total: activeRound.items.length,
      };
      state.history = [entry, ...state.history].slice(0, MAX_HISTORY);
    }

    saveState();
    renderAll();
    focusElement(dom.resultHeading);
  }

  function handleStartNewNormalRound() {
    syncFromStorageIfChanged();

    const prevIds = state.round ? state.round.items.map((it) => it.id) : [];
    state.practice = null;
    state.round = buildNormalRound(
      state.answers,
      state.excludeAnswered,
      prevIds,
      state.categoryFilter
    );
    saveState();
    renderAll();
    if (state.round) {
      focusElement(dom.questionPrompt);
    } else {
      focusElement(dom.completeHeading);
    }
  }

  function handleIncludeAllAndRestart() {
    syncFromStorageIfChanged();

    const prevIds = state.round ? state.round.items.map((it) => it.id) : [];
    state.excludeAnswered = false;
    state.practice = null;
    state.round = buildNormalRound(state.answers, false, prevIds, state.categoryFilter);
    saveState();
    renderAll();
    if (state.round) {
      focusElement(dom.questionPrompt);
    }
  }

  function handleStartPractice(questionId, options) {
    syncFromStorageIfChanged();
    const practiceRound = buildPracticeRound(questionId);
    if (!practiceRound) return;

    practiceOrigin = (options && options.origin) === 'catalog' ? 'catalog' : 'review';
    practiceRound.origin = practiceOrigin;
    if (practiceOrigin === 'catalog' && currentMainView === 'catalog') {
      // Remember where in the list the user was, to bring them back there afterwards
      catalogReturnContext = { questionId: practiceRound.items[0].id, scrollY: window.scrollY };
    }
    currentMainView = 'quiz';
    state.practice = practiceRound;
    saveState();
    closeDialog({ restoreFocus: false });
    renderAll();
    focusElement(dom.questionPrompt);
  }

  // Back in the catalog after a pickup challenge: return to the item the user came from.
  // (Focusing the search box instead popped up the keyboard on phones and lost their place.)
  function restoreCatalogPosition() {
    const ctx = catalogReturnContext;
    catalogReturnContext = null;
    const article =
      ctx && dom.catalogList
        ? Array.from(dom.catalogList.querySelectorAll('.catalog-item')).find(
            (el) => el.dataset.questionId === ctx.questionId
          )
        : null;
    if (article) {
      article.scrollIntoView({ block: 'center' });
      const solveBtn = article.querySelector('.catalog-solve-btn');
      if (solveBtn) solveBtn.focus({ preventScroll: true });
      return;
    }
    if (ctx) window.scrollTo(0, ctx.scrollY);
    if (dom.navCatalog) dom.navCatalog.focus({ preventScroll: true });
  }

  function handleExitPractice() {
    syncFromStorageIfChanged();
    if (currentMainView === 'contact') {
      leaveContactView();
      return;
    }
    if (currentMainView === 'catalog' || currentMainView === 'review') {
      if (state.practice && state.practice.finished) {
        state.practice = null;
        practiceOrigin = null;
        saveState();
      }
      currentMainView = 'quiz';
      renderAll();
      const active = state.practice || state.round;
      if (!active) {
        focusElement(dom.completeHeading);
      } else if (active.finished) {
        focusElement(dom.resultHeading);
      } else {
        focusElement(dom.questionPrompt);
      }
      return;
    }
    if (!state.practice) return;

    const shouldReturnCatalog = practiceOrigin === 'catalog';
    state.practice = null;
    practiceOrigin = null;
    saveState();
    if (shouldReturnCatalog) {
      currentMainView = 'catalog';
      renderAll();
      restoreCatalogPosition();
      return;
    }
    renderAll();
    if (!state.round) {
      focusElement(dom.completeHeading);
    } else if (state.round.finished) {
      focusElement(dom.resultHeading);
    } else {
      focusElement(dom.questionPrompt);
    }
  }

  function openDialog(name, openerEl) {
    const overlay = DIALOGS[name];
    if (!overlay) return;

    let inheritedOpener = null;
    if (activeDialogName && activeDialogName !== name) {
      const prevName = activeDialogName;
      const currentOverlay = DIALOGS[prevName];
      if (currentOverlay) {
        if (openerEl && currentOverlay.contains(openerEl) && dialogOpener) {
          inheritedOpener = dialogOpener;
        }
        currentOverlay.hidden = true;
      }
      if (prevName === 'ad') {
        const wasPreview = currentAdIsPreview;
        currentAdIsPreview = false;
        if (!wasPreview && licenseApi) {
          licenseApi.recordAdDismissed();
        }
      }
    }

    syncFromStorageIfChanged();
    activeDialogName = name;
    dialogOpener = inheritedOpener || openerEl || document.activeElement;

    if (name === 'account') {
      renderAccountDialog();
    } else if (name === 'references') {
      renderReferencesDialog();
    }

    overlay.hidden = false;
    const titleEl = overlay.querySelector('.modal-title');
    focusElement(titleEl || overlay.querySelector('.modal-close'));
  }

  function closeDialog(options) {
    const opts = options || {};
    const restoreFocus = opts.restoreFocus !== false;
    if (!activeDialogName) return;

    const closingName = activeDialogName;
    const overlay = DIALOGS[closingName];
    if (overlay) overlay.hidden = true;

    const opener = dialogOpener;
    activeDialogName = null;
    dialogOpener = null;

    if (closingName === 'ad') {
      const wasPreview = currentAdIsPreview;
      currentAdIsPreview = false;
      if (!wasPreview && licenseApi) {
        licenseApi.recordAdDismissed();
      }
    }

    if (restoreFocus && opener && document.contains(opener) && opener.offsetParent !== null) {
      focusElement(opener);
    }

    if (closingName !== 'ad' && pendingAdPopup && !opts.suppressPendingAd) {
      pendingAdPopup = false;
      if (!getLicenseStatus().isAdFree) {
        showAdPopupDialog({ preview: false });
      }
    }
  }

  // options.preview: settings preview (doesn't count as shown)
  // options.manual: opened from the header ad button (counts as shown; opens over other dialogs)
  function showAdPopupDialog(options) {
    const preview = Boolean(options && options.preview);
    const manual = Boolean(options && options.manual);
    if (!preview && !manual && getLicenseStatus().isAdFree) return;

    // Don't interrupt writing a message or a conversation with the AI: show it right after
    if (!preview && !manual && (currentMainView === 'contact' || isAiPanelBusy())) {
      pendingAdPopup = true;
      return;
    }
    if (activeDialogName && activeDialogName !== 'ad') {
      if (preview || manual) {
        closeDialog({ restoreFocus: false, suppressPendingAd: true });
      } else {
        pendingAdPopup = true;
        return;
      }
    }
    if (activeDialogName === 'ad') return;

    currentAdIsPreview = preview;
    if (dom.adPopupDismissBtn) {
      dom.adPopupDismissBtn.textContent = preview ? t('ad.dismissPreview') : t('ad.dismiss');
    }
    openDialog('ad', (options && options.openerEl) || document.activeElement);
    // The 30-minute schedule counts from the moment the ad is actually on screen
    if (!preview && licenseApi && typeof licenseApi.recordAdShown === 'function') {
      licenseApi.recordAdShown();
    }
  }

  function showPendingAdIfAny() {
    if (!pendingAdPopup || activeDialogName) return;
    pendingAdPopup = false;
    if (!getLicenseStatus().isAdFree) {
      window.setTimeout(function () {
        showAdPopupDialog({ preview: false });
      }, 0);
    }
  }

  function isEditableElement(target) {
    if (!target || !(target instanceof Element)) return false;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    return Boolean(target.closest('[contenteditable=""], [contenteditable="true"]'));
  }

  function bindEvents() {
    dom.brandLink.addEventListener('click', function (e) {
      e.preventDefault();
      if (activeDialogName) closeDialog({ restoreFocus: false });
      currentMainView = 'quiz';
      if (state.practice) {
        practiceOrigin = null;
        handleExitPractice();
      } else {
        renderAll();
      }
    });

    dom.navQuiz.addEventListener('click', function () {
      if (activeDialogName) closeDialog({ restoreFocus: false });
      currentMainView = 'quiz';
      if (state.practice) {
        practiceOrigin = null;
        handleExitPractice();
      } else {
        renderAll();
      }
    });

    function openCatalogView(shouldScrollTop) {
      if (activeDialogName) closeDialog({ restoreFocus: false });
      currentMainView = 'catalog';
      renderAll();
      if (shouldScrollTop) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    if (dom.navCatalog) {
      dom.navCatalog.addEventListener('click', function () {
        openCatalogView(false);
      });
    }

    if (dom.footerCatalogBtn) {
      dom.footerCatalogBtn.addEventListener('click', function () {
        openCatalogView(true);
      });
    }

    if (dom.navReview) {
      dom.navReview.addEventListener('click', function () {
        openReviewView();
      });
    }
    if (dom.navContact) {
      dom.navContact.addEventListener('click', function () {
        openContactView({ question: null });
      });
    }
    if (dom.footerContactBtn) {
      dom.footerContactBtn.addEventListener('click', function () {
        openContactView({ question: null });
      });
    }
    if (dom.contactCancelBtn) {
      dom.contactCancelBtn.addEventListener('click', leaveContactView);
    }
    if (dom.contactDoneBtn) {
      dom.contactDoneBtn.addEventListener('click', leaveContactView);
    }

    if (dom.catalogSearchInput) {
      dom.catalogSearchInput.addEventListener('input', function () {
        catalogState.query = dom.catalogSearchInput.value;
        catalogState.page = 1;
        renderCatalogView();
      });
    }

    if (dom.catalogSearchClear) {
      dom.catalogSearchClear.addEventListener('click', function () {
        catalogState.query = '';
        catalogState.page = 1;
        renderCatalogView();
        focusElement(dom.catalogSearchInput);
      });
    }

    if (dom.catalogStatusSelect) {
      dom.catalogStatusSelect.addEventListener('change', function () {
        catalogState.status = dom.catalogStatusSelect.value || 'all';
        catalogState.page = 1;
        renderCatalogView();
      });
    }

    if (dom.catalogSortSelect) {
      dom.catalogSortSelect.addEventListener('change', function () {
        catalogState.sort = dom.catalogSortSelect.value || 'default';
        catalogState.page = 1;
        renderCatalogView();
      });
    }

    if (dom.catalogRevealAll) {
      dom.catalogRevealAll.addEventListener('change', function () {
        catalogState.revealAll = Boolean(dom.catalogRevealAll.checked);
        renderCatalogView();
      });
    }

    if (dom.feedbackReportBtn) {
      dom.feedbackReportBtn.addEventListener('click', function () {
        const activeRound = state.practice || state.round;
        const item = activeRound && activeRound.items[activeRound.index];
        const q = item ? QUESTION_MAP.get(item.id) : null;
        openContactView({ question: q });
      });
    }

    if (dom.contactQuestionClearBtn) {
      dom.contactQuestionClearBtn.addEventListener('click', function () {
        contactContextQuestion = null;
        renderContactQuestionBanner();
      });
    }

    if (dom.contactMessage) {
      dom.contactMessage.addEventListener('input', updateContactCharCount);
    }

    if (dom.contactForm) {
      dom.contactForm.addEventListener('submit', handleContactSubmit);
    }

    if (dom.contactAnotherBtn) {
      dom.contactAnotherBtn.addEventListener('click', function () {
        prepareContactDialog({ question: null });
        focusElement(dom.contactMessage);
      });
    }

    document.querySelectorAll('[data-dialog-open]').forEach((btn) => {
      btn.addEventListener('click', function () {
        openDialog(btn.getAttribute('data-dialog-open'), btn);
      });
    });

    document.querySelectorAll('[data-open-license]').forEach((btn) => {
      btn.addEventListener('click', function () {
        accountActiveTab = 'license';
        openDialog('account', btn);
      });
    });

    dom.headerAdBtns.forEach((btn) => {
      btn.addEventListener('click', function () {
        showAdPopupDialog({ manual: true, openerEl: btn });
      });
    });

    if (dom.adPopupLicenseBtn) {
      dom.adPopupLicenseBtn.addEventListener('click', function () {
        closeDialog({ restoreFocus: false, suppressPendingAd: true });
        accountActiveTab = 'license';
        openDialog('account', dom.navAccount || dom.navAccountMobile);
      });
    }

    Object.values(DIALOGS).forEach((overlay) => {
      if (!overlay) return;
      // Close only on a genuine backdrop click. A text-selection drag that starts inside the
      // panel and is released over the backdrop also fires "click" on the overlay, which used
      // to close the dialog and throw away what the user had typed or pasted.
      let pressStartedOnOverlay = false;
      overlay.addEventListener('pointerdown', function (event) {
        pressStartedOnOverlay = event.target === overlay;
      });
      overlay.addEventListener('click', function (event) {
        const startedOnOverlay = pressStartedOnOverlay;
        pressStartedOnOverlay = false;
        if (event.target === overlay && startedOnOverlay) {
          closeDialog({ restoreFocus: true });
        }
      });

      overlay.querySelectorAll('[data-dialog-close]').forEach((closeBtn) => {
        closeBtn.addEventListener('click', function () {
          closeDialog({ restoreFocus: true });
        });
      });
    });

    dom.hintToggle.addEventListener('click', handleToggleHint);
    dom.nextBtn.addEventListener('click', handleNextOrFinish);
    dom.retryBtn.addEventListener('click', handleStartNewNormalRound);
    dom.resultIncludeAllBtn.addEventListener('click', handleIncludeAllAndRestart);
    dom.completeIncludeAllBtn.addEventListener('click', handleIncludeAllAndRestart);
    dom.practiceBackBtn.addEventListener('click', handleExitPractice);
    dom.resultBackQuizBtn.addEventListener('click', handleExitPractice);

    if (dom.resultReviewBtn) {
      dom.resultReviewBtn.addEventListener('click', function () {
        openReviewView({ fromResult: true });
      });
    }
    if (dom.reviewCategorySelect) {
      dom.reviewCategorySelect.addEventListener('change', function () {
        reviewCategoryFilter = dom.reviewCategorySelect.value || 'all';
        renderReviewView();
      });
    }
    if (dom.reviewStart5Btn) {
      dom.reviewStart5Btn.addEventListener('click', function () {
        const ids = getFilteredReviewWrongIds().slice(0, ROUND_SIZE);
        if (ids.length > 0) handleStartPractice(ids, { origin: 'review' });
      });
    }
    if (dom.reviewStartAllBtn) {
      dom.reviewStartAllBtn.addEventListener('click', function () {
        const ids = getFilteredReviewWrongIds();
        if (ids.length > 0) handleStartPractice(ids, { origin: 'review' });
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && activeDialogName) {
        event.preventDefault();
        closeDialog({ restoreFocus: true });
        return;
      }

      // Esc closes the AI panel (unless typing in another field on the page)
      if (event.key === 'Escape' && aiPanelOpen && !event.isComposing) {
        const inPanel = dom.aiPanel.contains(event.target);
        if (inPanel || !isEditableElement(event.target)) {
          event.preventDefault();
          closeAiPanel({ restoreFocus: inPanel });
          return;
        }
      }

      if (activeDialogName) return;
      // Answer shortcuts (1–4 / A–D) don't apply while working in the AI panel
      if (dom.aiPanel && dom.aiPanel.contains(event.target)) return;
      if (currentMainView !== 'quiz') return;
      if (event.repeat) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.isComposing) return;
      if (isEditableElement(event.target)) return;

      const key = event.key;
      let choiceDisplayIdx = -1;
      if (key === '1' || key === 'a' || key === 'A') choiceDisplayIdx = 0;
      else if (key === '2' || key === 'b' || key === 'B') choiceDisplayIdx = 1;
      else if (key === '3' || key === 'c' || key === 'C') choiceDisplayIdx = 2;
      else if (key === '4' || key === 'd' || key === 'D') choiceDisplayIdx = 3;

      if (choiceDisplayIdx < 0) return;

      const activeRound = state.practice || state.round;
      if (!activeRound || activeRound.finished) return;
      const item = activeRound.items[activeRound.index];
      if (!item || item.selected !== null) return;

      event.preventDefault();
      handleChoiceSelect(choiceDisplayIdx);
    });

    window.addEventListener('storage', function (event) {
      if (event.storageArea !== window.localStorage) return;
      if (event.key !== STORAGE_KEY && event.key !== null) return;

      const res = safeGetRaw(STORAGE_KEY);
      if (!res.ok) return;
      const parsed = parseAndNormalizeState(res.value);
      state = parsed.state;
      practiceOrigin = (state.practice && state.practice.origin) || null;
      lastSyncedRaw = res.value;
      renderAll();
    });
  }

  // Language switcher (header) ------------------------------------------------
  function populateLanguageSelects() {
    const current = i18n.getLanguage();
    dom.langSelects.forEach((select) => {
      if (select.options.length !== i18n.LANGUAGES.length) {
        select.innerHTML = '';
        for (const lang of i18n.LANGUAGES) {
          const opt = document.createElement('option');
          opt.value = lang.code;
          opt.textContent = lang.label;
          opt.lang = lang.htmlLang || lang.code;
          select.appendChild(opt);
        }
      }
      select.value = current;
    });
  }

  function setLangNotice(text) {
    if (!dom.langNotice) return;
    const textEl = document.getElementById('lang-notice-text');
    if (textEl) textEl.textContent = text || '';
    else dom.langNotice.textContent = text || '';
    dom.langNotice.hidden = !text;
  }

  function refreshLanguageNotice() {
    const lang = i18n.getLanguage();
    if (lang === i18n.SOURCE_LANG || i18n.hasQuestionPack(lang)) {
      setLangNotice('');
    }
  }

  function handleLanguageChanged() {
    populateLanguageSelects();
    applyLicenseUi();
    renderAll();
    if (currentMainView === 'contact') {
      renderContactQuestionBanner();
    }
    updateContactCharCount();
    refreshAiPanelLanguage();
    if (dom.adPopupDismissBtn) {
      dom.adPopupDismissBtn.textContent = currentAdIsPreview ? t('ad.dismissPreview') : t('ad.dismiss');
    }
    refreshLanguageNotice();
  }

  function bindLanguageSelects() {
    dom.langSelects.forEach((select) => {
      select.addEventListener('change', function () {
        const lang = select.value;
        if (lang === i18n.getLanguage()) return;
        if (lang !== i18n.SOURCE_LANG && !i18n.hasQuestionPack(lang)) {
          setLangNotice(t('lang.loading'));
        }
        i18n.setLanguage(lang).then(function (ok) {
          if (i18n.getLanguage() !== lang) return;
          if (ok) setLangNotice('');
          else setLangNotice(t('lang.loadFailed'));
        });
      });
    });
    i18n.onChange(handleLanguageChanged);
    const noticeClose = document.getElementById('lang-notice-close');
    if (noticeClose) {
      noticeClose.addEventListener('click', function () {
        setLangNotice('');
      });
    }
  }

  function revealPage() {
    document.documentElement.classList.remove('i18n-pending');
  }

  function init() {
    i18n.setStaticParams({ total: TOTAL_QUESTIONS, round: ROUND_SIZE, min: CONTACT_MESSAGE_MIN });
    i18n.applyStatic();
    populateLanguageSelects();

    const res = safeGetRaw(STORAGE_KEY);
    const parsed = parseAndNormalizeState(res.ok ? res.value : null);
    state = parsed.state;
    practiceOrigin = (state.practice && state.practice.origin) || null;
    lastSyncedRaw = res.ok ? res.value : null;

    if (res.ok && (res.value === null || parsed.repaired)) {
      saveState();
    }

    // Login was removed: keep the logged-in account's progress by merging it in (once)
    const migratedName = migrateActiveLegacyProfile();

    if (licenseApi) {
      licenseApi.setAdTriggerHandler(function (opts) {
        showAdPopupDialog(opts);
      });
      licenseApi.onChange(function () {
        applyLicenseUi();
      });
    }

    bindEvents();
    bindReferencesControls();
    bindAiControls();
    bindLanguageSelects();
    applyLicenseUi();
    renderAll();
    updateContactCharCount();

    // Keep the page hidden briefly while the selected language's questions load, so players
    // don't see the Japanese originals flash first (CSS also reveals it after 3 s as a fallback).
    const lang = i18n.getLanguage();
    if (lang === i18n.SOURCE_LANG || i18n.hasQuestionPack(lang)) {
      if (migratedName) setLangNotice(t('settings.migratedNotice', { name: migratedName }));
      revealPage();
    } else {
      const revealTimer = window.setTimeout(revealPage, 2500);
      i18n.initialPackReady.then(function (ok) {
        window.clearTimeout(revealTimer);
        if (migratedName) setLangNotice(t('settings.migratedNotice', { name: migratedName }));
        if (ok) {
          handleLanguageChanged();
        } else {
          setLangNotice(t('lang.loadFailed'));
        }
        revealPage();
      });
    }
  }

  init();
})();
