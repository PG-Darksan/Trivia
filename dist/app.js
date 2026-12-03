(function () {
  'use strict';

  const ALL_QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  // Per-question illustration names (materials/question-images.json → dist/art/q/<name>.svg)
  const QUESTION_IMAGES =
    window.QUIZ_QUESTION_IMAGES && typeof window.QUIZ_QUESTION_IMAGES === 'object' ? window.QUIZ_QUESTION_IMAGES : {};
  const QUESTION_INDEX_MAP = new Map(ALL_QUESTIONS.map((q, idx) => [q.id, idx + 1]));
  const GLOBAL_QUESTIONS = ALL_QUESTIONS.filter((q) => !q.jaOnly);
  const ALL_CATEGORIES = Array.from(new Set(ALL_QUESTIONS.map((q) => q.category)));
  const GLOBAL_CATEGORIES = Array.from(new Set(GLOBAL_QUESTIONS.map((q) => q.category)));
  const MAX_TOTAL_QUESTIONS = ALL_QUESTIONS.length;
  const ROUND_SIZE = 5;
  const MIN_ROUND_SIZE = 1;
  const MAX_ROUND_SIZE = 100;
  const ROUND_SIZE_PRESETS = [5, 10, 15, 20, 30, 50];
  const CAT_FILTER_ENT = '__ent__';
  const CAT_FILTER_GENERAL = '__general__';
  const MAX_HISTORY = 20;
  const CATALOG_PAGE_SIZE = 50;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const HISATOR_CONTACT_ENDPOINT = 'https://api.hisator-notebook.com/contact';
  const CONTACT_TIMEOUT_MS = 20000;
  const CONTACT_MESSAGE_MIN = 5;
  const CONTACT_MESSAGE_MAX = 4500;
  // Footer visitor counter: each browser is counted once per day with the Abacus counting API.
  // VISITOR_COUNT_OFFSET is added to the number shown (set it to 0 to show the raw count).
  const VISITOR_API = 'https://abacus.jasoncameron.dev';
  const VISITOR_COUNTER = 'trivia-hisator-notebook/visitors';
  const VISITOR_COUNT_OFFSET = 310;
  const VISITOR_DAY_KEY = 'trivia-lab.visitor-day';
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

  // Questions flagged with jaOnly: true appear only when the display language is Japanese.
  function isQuestionAvailable(q, lang) {
    if (!q) return false;
    if (!q.jaOnly) return true;
    return (lang || i18n.getLanguage()) === i18n.SOURCE_LANG;
  }

  function getActiveQuestions(lang) {
    return (lang || i18n.getLanguage()) === i18n.SOURCE_LANG ? ALL_QUESTIONS : GLOBAL_QUESTIONS;
  }

  function getActiveCategories(lang) {
    return (lang || i18n.getLanguage()) === i18n.SOURCE_LANG ? ALL_CATEGORIES : GLOBAL_CATEGORIES;
  }

  function getTotalQuestions(lang) {
    return getActiveQuestions(lang).length;
  }

  function countActiveAnswers(answers, lang) {
    if (!answers) return 0;
    let count = 0;
    for (const id of Object.keys(answers)) {
      const q = QUESTION_MAP.get(id);
      if (q && isQuestionAvailable(q, lang)) count += 1;
    }
    return count;
  }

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
    const index = getActiveQuestions(lang).map((q) => {
      const num = QUESTION_INDEX_MAP.get(q.id) || 0;
      const idx = num - 1;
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
    mainContent: document.getElementById('main-content'),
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

    quizSetupBar: document.getElementById('quiz-setup-bar'),
    setupMobileToggle: document.getElementById('setup-mobile-toggle'),
    setupMobileSummary: document.getElementById('setup-mobile-summary'),
    quizSetupControls: document.getElementById('quiz-setup-controls'),
    setupModeInstant: document.getElementById('setup-mode-instant'),
    setupModeBatch: document.getElementById('setup-mode-batch'),
    setupRoundSize: document.getElementById('setup-round-size'),
    setupCategory: document.getElementById('setup-category'),
    setupMoreToggle: document.getElementById('setup-more-toggle'),
    quizSetupExtra: document.getElementById('quiz-setup-extra'),
    setupCustomSizeForm: document.getElementById('setup-custom-size-form'),
    setupCustomSize: document.getElementById('setup-custom-size'),
    setupExcludeAnswered: document.getElementById('setup-exclude-answered'),
    setupUnansweredCount: document.getElementById('setup-unanswered-count'),
    setupReshuffleBtn: document.getElementById('setup-reshuffle-btn'),
    quizSetupPending: document.getElementById('quiz-setup-pending'),
    quizSetupPendingText: document.getElementById('quiz-setup-pending-text'),
    setupApplyNowBtn: document.getElementById('setup-apply-now-btn'),

    viewQuiz: document.getElementById('view-quiz'),
    questionNumber: document.getElementById('question-number'),
    questionCategoryText: document.getElementById('question-category-text'),
    questionPrompt: document.getElementById('question-prompt'),
    questionArt: document.getElementById('question-art'),
    answerHeading: document.getElementById('answer-heading'),
    choicesList: document.getElementById('choices-list'),
    batchNav: document.getElementById('batch-nav'),
    batchStatus: document.getElementById('batch-status'),
    batchPrevBtn: document.getElementById('batch-prev-btn'),
    batchNextBtn: document.getElementById('batch-next-btn'),
    batchJumpUnansweredBtn: document.getElementById('batch-jump-unanswered-btn'),
    batchSubmitBtn: document.getElementById('batch-submit-btn'),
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
    progressJumpSelect: document.getElementById('progress-jump-select'),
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
    resultReviewThisRoundBtn: document.getElementById('result-review-this-round-btn'),
    resultReviewBtn: document.getElementById('result-review-btn'),
    resultReviewTitle: document.getElementById('result-review-title'),
    resultReviewFilters: document.getElementById('result-review-filters'),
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
    footerVisitors: document.getElementById('footer-visitors'),
    footerVisitorsCount: document.getElementById('footer-visitors-count'),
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
    feedbackSearch: document.getElementById('feedback-search'),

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
  let setupExtraOpen = false;
  let setupMobileOpen = false;
  let resultReviewFilter = 'all';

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

  function normalizeRoundSize(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return ROUND_SIZE;
    return Math.max(MIN_ROUND_SIZE, Math.min(MAX_ROUND_SIZE, Math.round(n)));
  }

  function normalizeGradingMode(value) {
    return value === 'batch' ? 'batch' : 'instant';
  }

  function getRoundMode(round) {
    return round && round.mode === 'batch' ? 'batch' : 'instant';
  }

  function getRoundSize() {
    return state ? normalizeRoundSize(state.roundSize) : ROUND_SIZE;
  }

  function isValidCategoryFilter(categoryFilter, lang) {
    if (!categoryFilter || categoryFilter === 'all') return true;
    const current = lang || i18n.getLanguage();
    if (categoryFilter === CAT_FILTER_ENT || categoryFilter === CAT_FILTER_GENERAL) {
      return current === i18n.SOURCE_LANG;
    }
    return getActiveCategories(current).includes(categoryFilter);
  }

  function getCategoryFilterLabel(categoryFilter) {
    if (!categoryFilter || categoryFilter === 'all') return t('setup.catAll');
    if (categoryFilter === CAT_FILTER_ENT) return t('setup.catEnt');
    if (categoryFilter === CAT_FILTER_GENERAL) return t('setup.catGeneral');
    return catLabel(categoryFilter);
  }

  function isRoundUnstarted(round) {
    if (!round || round.finished) return true;
    return round.items.every((it) => it.selected === null);
  }

  function hasPendingSetupChanges() {
    if (!state || !state.round || state.round.finished) return false;
    if (isRoundUnstarted(state.round)) return false;
    const roundMode = getRoundMode(state.round);
    const roundReqSize =
      typeof state.round.requestedSize === 'number' ? state.round.requestedSize : state.round.items.length;
    const roundCat = typeof state.round.categoryFilter === 'string' ? state.round.categoryFilter : 'all';
    const roundExcl =
      typeof state.round.excludeAnswered === 'boolean' ? state.round.excludeAnswered : state.excludeAnswered;
    return (
      roundMode !== state.gradingMode ||
      roundReqSize !== state.roundSize ||
      roundCat !== state.categoryFilter ||
      roundExcl !== state.excludeAnswered
    );
  }

  // The very first round is random too (questions and choice order), like every later one
  function createInitialRound(roundSize, gradingMode, categoryFilter) {
    return buildNormalRound({}, true, [], categoryFilter || 'all', roundSize, gradingMode);
  }

  function getPoolByCategory(categoryFilter, lang) {
    const current = lang || i18n.getLanguage();
    const active = getActiveQuestions(current);
    if (!categoryFilter || categoryFilter === 'all') {
      return active;
    }
    if (current === i18n.SOURCE_LANG) {
      if (categoryFilter === CAT_FILTER_ENT) return ALL_QUESTIONS.filter((q) => q.jaOnly);
      if (categoryFilter === CAT_FILTER_GENERAL) return GLOBAL_QUESTIONS;
    }
    const cats = getActiveCategories(current);
    if (!cats.includes(categoryFilter)) {
      return active;
    }
    return active.filter((q) => q.category === categoryFilter);
  }

  function getUnansweredQuestions(answers, categoryFilter) {
    const pool = getPoolByCategory(categoryFilter);
    return pool.filter((q) => !Object.prototype.hasOwnProperty.call(answers, q.id));
  }

  function roundHasUnavailableQuestion(round) {
    if (!round || !Array.isArray(round.items)) return false;
    return round.items.some((item) => !isQuestionAvailable(QUESTION_MAP.get(item.id)));
  }

  // Keep active rounds and filters consistent with the display language without
  // dropping any saved answers from state.answers. Returns true if state changed.
  function ensureStateMatchesLanguage() {
    let changed = false;
    const cats = getActiveCategories();
    if (catalogState.category !== 'all' && !cats.includes(catalogState.category)) {
      catalogState.category = 'all';
      catalogState.page = 1;
    }
    if (reviewCategoryFilter !== 'all' && !cats.includes(reviewCategoryFilter)) {
      reviewCategoryFilter = 'all';
    }
    if (refsFilter.category !== 'all' && !cats.includes(refsFilter.category)) {
      refsFilter.category = 'all';
    }
    if (contactContextQuestion && !isQuestionAvailable(contactContextQuestion)) {
      contactContextQuestion = null;
    }
    if (!state) return false;

    if (!isValidCategoryFilter(state.categoryFilter)) {
      state.categoryFilter = 'all';
      changed = true;
    }
    if (state.practice && roundHasUnavailableQuestion(state.practice)) {
      state.practice = null;
      practiceOrigin = null;
      changed = true;
    }
    if (state.round && roundHasUnavailableQuestion(state.round)) {
      state.round = buildNormalRound(
        state.answers,
        state.excludeAnswered,
        [],
        state.categoryFilter,
        state.roundSize,
        state.gradingMode
      );
      changed = true;
    } else if (!state.round) {
      if (!state.excludeAnswered || getUnansweredQuestions(state.answers, state.categoryFilter).length > 0) {
        state.round = buildNormalRound(
          state.answers,
          state.excludeAnswered,
          [],
          state.categoryFilter,
          state.roundSize,
          state.gradingMode
        );
        if (state.round) changed = true;
      }
    }
    return changed;
  }

  function buildNormalRound(answers, excludeAnswered, previousRoundIds, categoryFilter, roundSize, gradingMode) {
    const validCat = isValidCategoryFilter(categoryFilter) ? categoryFilter || 'all' : 'all';
    const size = normalizeRoundSize(roundSize !== undefined ? roundSize : getRoundSize());
    const mode = normalizeGradingMode(gradingMode !== undefined ? gradingMode : state ? state.gradingMode : 'instant');
    const pool = getPoolByCategory(validCat);
    let selectedQuestions = [];

    if (excludeAnswered) {
      const candidates = pool.filter((q) => !Object.prototype.hasOwnProperty.call(answers, q.id));
      if (candidates.length === 0) return null;
      selectedQuestions = fisherYatesShuffle(candidates).slice(0, size);
    } else {
      const prevSet = new Set(Array.isArray(previousRoundIds) ? previousRoundIds : []);
      const notInPrev = [];
      const inPrev = [];
      for (const q of pool) {
        if (prevSet.has(q.id)) inPrev.push(q);
        else notInPrev.push(q);
      }
      const ordered = [...fisherYatesShuffle(notInPrev), ...fisherYatesShuffle(inPrev)];
      selectedQuestions = ordered.slice(0, size);
    }

    if (selectedQuestions.length === 0) return null;

    return {
      index: 0,
      finished: false,
      mode: mode,
      requestedSize: size,
      categoryFilter: validCat,
      excludeAnswered: Boolean(excludeAnswered),
      items: selectedQuestions.map((q) => createRoundItem(q.id, true)),
    };
  }

  // Older versions always saved this fixed first round (choices unshuffled)
  const LEGACY_FIXED_ROUND_IDS = ['octopus', 'moon-cycle', 'equator', 'potato', 'piano-hammer'];

  // Run once per page open, so a saved round does not bring back the same questions every visit:
  // - a round with no answers yet holds no progress → replaced by a fresh random round
  // - the old fixed round (octopus → moon-cycle → …) with some answers → its unanswered
  //   questions are replaced by random ones (answered ones and the score so far are kept)
  // Returns true if the round changed.
  function refreshSavedRoundOnOpen() {
    const round = state.round;
    if (!round || round.finished) return false;
    const answered = round.items.filter((it) => it.selected !== null);
    const roundIds = round.items.map((it) => it.id);

    if (answered.length === 0) {
      const fresh = buildNormalRound(
        state.answers,
        state.excludeAnswered,
        roundIds,
        state.categoryFilter,
        state.roundSize,
        state.gradingMode
      );
      if (!fresh) return false;
      state.round = fresh;
      return true;
    }

    const isLegacyFixed =
      roundIds.length === LEGACY_FIXED_ROUND_IDS.length &&
      roundIds.every((id, i) => id === LEGACY_FIXED_ROUND_IDS[i]);
    if (!isLegacyFixed) return false;
    const used = new Set(roundIds);
    const candidates = getPoolByCategory(state.categoryFilter).filter(
      (q) =>
        !used.has(q.id) &&
        !(state.excludeAnswered && Object.prototype.hasOwnProperty.call(state.answers, q.id))
    );
    const needed = round.items.length - answered.length;
    if (candidates.length < needed) return false;
    const extra = fisherYatesShuffle(candidates).slice(0, needed).map((q) => createRoundItem(q.id, true));
    // Answered items are always the leading ones, so round.index stays valid
    state.round = {
      index: round.index,
      finished: false,
      mode: getRoundMode(round),
      requestedSize: round.items.length,
      categoryFilter: state.categoryFilter,
      excludeAnswered: state.excludeAnswered,
      items: answered.concat(extra),
    };
    return true;
  }

  function buildPracticeRound(questionIds, gradingMode) {
    const ids = Array.isArray(questionIds) ? questionIds : [questionIds];
    const validIds = [];
    const seen = new Set();
    for (const id of ids) {
      const q = typeof id === 'string' ? QUESTION_MAP.get(id) : null;
      if (q && isQuestionAvailable(q) && !seen.has(id)) {
        seen.add(id);
        validIds.push(id);
      }
    }
    if (validIds.length === 0) return null;
    // Single-question pickup/review stays instant; multi-question review follows the user's mode
    const mode =
      validIds.length === 1
        ? 'instant'
        : normalizeGradingMode(gradingMode !== undefined ? gradingMode : state ? state.gradingMode : 'instant');
    // Review rounds come in random order as well
    return {
      index: 0,
      finished: false,
      mode: mode,
      items: fisherYatesShuffle(validIds).map((id) => createRoundItem(id, true)),
    };
  }

  function sanitizeRound(rawRound, isPractice) {
    if (!isPlainObject(rawRound)) return null;
    if (!Array.isArray(rawRound.items)) return null;

    const len = rawRound.items.length;
    const maxLen = isPractice ? MAX_TOTAL_QUESTIONS : Math.min(MAX_ROUND_SIZE, MAX_TOTAL_QUESTIONS);
    if (len < 1 || len > maxLen) return null;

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

    const mode = rawRound.mode === 'batch' ? 'batch' : 'instant';
    const finished = Boolean(rawRound.finished);

    if (mode === 'instant') {
      for (let i = 0; i < cleanItems.length; i++) {
        if (i < index && cleanItems[i].selected === null) return null;
        if (i > index && cleanItems[i].selected !== null) return null;
      }
      if (finished) {
        if (index !== cleanItems.length - 1) return null;
        if (cleanItems[index].selected === null) return null;
      }
    } else if (finished) {
      if (cleanItems.some((it) => it.selected === null)) return null;
    }

    const cleanRound = {
      index: index,
      finished: finished,
      mode: mode,
      items: cleanItems,
    };
    if (!isPractice) {
      cleanRound.requestedSize = Number.isInteger(rawRound.requestedSize)
        ? normalizeRoundSize(rawRound.requestedSize)
        : cleanItems.length;
      cleanRound.categoryFilter =
        typeof rawRound.categoryFilter === 'string' && isValidCategoryFilter(rawRound.categoryFilter)
          ? rawRound.categoryFilter
          : 'all';
      if (typeof rawRound.excludeAnswered === 'boolean') {
        cleanRound.excludeAnswered = rawRound.excludeAnswered;
      }
    } else {
      cleanRound.origin = rawRound.origin === 'catalog' ? 'catalog' : 'review';
    }
    return cleanRound;
  }

  function parseAndNormalizeObject(raw) {
    if (!isPlainObject(raw)) {
      return {
        round: createInitialRound(ROUND_SIZE, 'instant', 'all'),
        practice: null,
        answers: {},
        excludeAnswered: true,
        categoryFilter: 'all',
        gradingMode: 'instant',
        roundSize: ROUND_SIZE,
        history: [],
      };
    }

    const excludeAnswered = raw.excludeAnswered === false ? false : true;
    const categoryFilter =
      typeof raw.categoryFilter === 'string' && isValidCategoryFilter(raw.categoryFilter)
        ? raw.categoryFilter
        : 'all';
    const gradingMode = normalizeGradingMode(raw.gradingMode);
    const roundSize = normalizeRoundSize(raw.roundSize);

    const answers = {};
    if (isPlainObject(raw.answers)) {
      for (const key of Object.keys(raw.answers)) {
        const val = raw.answers[key];
        if (QUESTION_MAP.has(key) && isValidChoiceIndex(val)) {
          answers[key] = val;
        }
      }
    }

    // Do not copy unsubmitted provisional choices from an unfinished batch round into answers
    const rawRoundIsPendingBatch =
      isPlainObject(raw.round) && raw.round.mode === 'batch' && !raw.round.finished;
    if (isPlainObject(raw.round) && Array.isArray(raw.round.items) && !rawRoundIsPendingBatch) {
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
        if (!Number.isInteger(total) || total < 1 || total > Math.min(MAX_ROUND_SIZE, MAX_TOTAL_QUESTIONS)) {
          continue;
        }
        const score = entry.score;
        if (!Number.isInteger(score) || score < 0 || score > total) continue;
        const cleanEntry = { date, score, total };
        if (entry.mode === 'batch' || entry.mode === 'instant') {
          cleanEntry.mode = entry.mode;
        }
        history.push(cleanEntry);
        if (history.length >= MAX_HISTORY) break;
      }
    }

    let round = null;
    if (raw.round === null) {
      if (excludeAnswered && getUnansweredQuestions(answers, categoryFilter).length === 0) {
        round = null;
      } else if (Object.keys(answers).length === 0 && history.length === 0 && categoryFilter === 'all') {
        round = createInitialRound(roundSize, gradingMode, categoryFilter);
      } else {
        round = buildNormalRound(answers, excludeAnswered, [], categoryFilter, roundSize, gradingMode);
      }
    } else {
      round = sanitizeRound(raw.round, false);
      if (!round || roundHasUnavailableQuestion(round)) {
        if (Object.keys(answers).length === 0 && history.length === 0 && categoryFilter === 'all') {
          round = createInitialRound(roundSize, gradingMode, categoryFilter);
        } else {
          round = buildNormalRound(answers, excludeAnswered, [], categoryFilter, roundSize, gradingMode);
        }
      }
    }

    let practice = raw.practice ? sanitizeRound(raw.practice, true) : null;
    if (practice && roundHasUnavailableQuestion(practice)) {
      practice = null;
    }

    return {
      round: round,
      practice: practice,
      answers: answers,
      excludeAnswered: excludeAnswered,
      categoryFilter: categoryFilter,
      gradingMode: gradingMode,
      roundSize: roundSize,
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
    practiceOrigin = (state.practice && state.practice.origin) || null;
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
      if (q && isQuestionAvailable(q) && state.answers[id] !== q.answer) {
        wrong.push(id);
      }
    }
    return wrong;
  }

  // The manual line breaks in the Japanese prompts are tuned for the wide desktop card.
  // Render them as <br class="prompt-br"> so phone CSS can drop them: the text then wraps
  // naturally (no stray short lines, fewer lines) without inserting spaces into Japanese.
  function setPromptText(el, text) {
    el.textContent = '';
    String(text || '')
      .split('\n')
      .forEach((part, idx) => {
        if (idx > 0) {
          const br = document.createElement('br');
          br.className = 'prompt-br';
          el.appendChild(br);
        }
        el.appendChild(document.createTextNode(part));
      });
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
      const totalQuestions = getTotalQuestions();
      dom.heroEyebrowText.textContent = 'QUESTION CATALOG';
      dom.heroTitle.textContent = t('hero.catalogTitle');
      dom.heroSubtitle.textContent = t('hero.catalogSubtitle', {
        total: totalQuestions,
        cats: getActiveCategories().length,
      });
      setPracticeBackButtonLabel(t('common.backToQuiz'));
      dom.practiceBackBtn.hidden = false;
      dom.scoreCard.hidden = false;
      dom.scoreLabel.textContent = t('score.answered');
      dom.scoreValue.textContent = String(countActiveAnswers(state.answers));
      dom.scoreTotal.textContent = '/ ' + String(totalQuestions);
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
      const hasCatFilter = state.categoryFilter && state.categoryFilter !== 'all';
      const filterSuffix = hasCatFilter
        ? t('hero.filterSuffix', { cat: getCategoryFilterLabel(state.categoryFilter) })
        : '';
      const poolTotal = hasCatFilter ? getPoolByCategory(state.categoryFilter).length : getTotalQuestions();
      dom.heroSubtitle.textContent =
        t('hero.quizSubtitle', { total: poolTotal, round: getRoundSize() }) + filterSuffix;
      dom.practiceBackBtn.hidden = true;
      dom.scoreLabel.textContent = t('score.label');
    }

    if (activeRound) {
      dom.scoreCard.hidden = false;
      const isBatchInProgress = !activeRound.finished && getRoundMode(activeRound) === 'batch';
      if (isBatchInProgress) {
        const selectedCount = activeRound.items.filter((it) => it.selected !== null).length;
        dom.scoreLabel.textContent = t('score.selected');
        dom.scoreValue.textContent = String(selectedCount);
      } else {
        dom.scoreValue.textContent = String(computeRoundScore(activeRound));
      }
      dom.scoreTotal.textContent = '/ ' + String(activeRound.items.length);
    } else {
      dom.scoreCard.hidden = true;
    }
  }

  function formatSetupSummary() {
    const modeText = state.gradingMode === 'batch' ? t('setup.modeBatch') : t('setup.modeInstant');
    const countText = t('setup.countOption', { n: getRoundSize() });
    const catText = getCategoryFilterLabel(state.categoryFilter);
    return `${modeText} ・ ${countText} ・ ${catText}`;
  }

  function renderQuizSetupBar(isPractice) {
    if (!dom.quizSetupBar) return;
    const showBar = currentMainView === 'quiz' && !isPractice;
    dom.quizSetupBar.hidden = !showBar;
    if (!showBar) return;

    const isBatchMode = state.gradingMode === 'batch';
    if (dom.setupModeInstant) {
      dom.setupModeInstant.classList.toggle('is-active', !isBatchMode);
      dom.setupModeInstant.setAttribute('aria-pressed', !isBatchMode ? 'true' : 'false');
    }
    if (dom.setupModeBatch) {
      dom.setupModeBatch.classList.toggle('is-active', isBatchMode);
      dom.setupModeBatch.setAttribute('aria-pressed', isBatchMode ? 'true' : 'false');
    }

    const currentSize = getRoundSize();
    if (dom.setupRoundSize) {
      const sizeSet = new Set(ROUND_SIZE_PRESETS);
      sizeSet.add(currentSize);
      if (state.round && !state.round.finished && typeof state.round.requestedSize === 'number') {
        sizeSet.add(normalizeRoundSize(state.round.requestedSize));
      }
      const sizes = Array.from(sizeSet).sort((a, b) => a - b);
      dom.setupRoundSize.innerHTML = '';
      for (const n of sizes) {
        const opt = document.createElement('option');
        opt.value = String(n);
        opt.textContent = t('setup.countOption', { n: n });
        dom.setupRoundSize.appendChild(opt);
      }
      dom.setupRoundSize.value = String(currentSize);
    }

    if (dom.setupCategory) {
      const lang = i18n.getLanguage();
      const activeCats = getActiveCategories(lang);
      dom.setupCategory.innerHTML = '';

      const addOpt = (val, text) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = text;
        dom.setupCategory.appendChild(opt);
      };
      addOpt('all', t('setup.catAll'));
      if (lang === i18n.SOURCE_LANG) {
        addOpt(CAT_FILTER_ENT, t('setup.catEnt'));
        addOpt(CAT_FILTER_GENERAL, t('setup.catGeneral'));
      }
      for (const cat of activeCats) {
        addOpt(cat, catLabel(cat));
      }
      dom.setupCategory.value = isValidCategoryFilter(state.categoryFilter, lang) ? state.categoryFilter : 'all';
    }

    if (dom.setupMobileSummary) {
      dom.setupMobileSummary.textContent = formatSetupSummary();
    }
    dom.quizSetupBar.classList.toggle('is-mobile-open', setupMobileOpen);
    if (dom.setupMobileToggle) {
      dom.setupMobileToggle.setAttribute('aria-expanded', setupMobileOpen ? 'true' : 'false');
    }

    if (dom.setupMoreToggle) {
      dom.setupMoreToggle.setAttribute('aria-expanded', setupExtraOpen ? 'true' : 'false');
      dom.setupMoreToggle.classList.toggle('is-active', setupExtraOpen);
    }
    if (dom.quizSetupExtra) {
      dom.quizSetupExtra.hidden = !setupExtraOpen;
    }

    if (dom.setupCustomSize && document.activeElement !== dom.setupCustomSize) {
      dom.setupCustomSize.value = String(currentSize);
    }
    if (dom.setupExcludeAnswered) {
      dom.setupExcludeAnswered.checked = state.excludeAnswered;
    }
    if (dom.setupUnansweredCount) {
      const remain = getUnansweredQuestions(state.answers, state.categoryFilter).length;
      dom.setupUnansweredCount.textContent = t('setup.unansweredRemain', { n: remain });
    }

    const pending = hasPendingSetupChanges();
    if (dom.quizSetupPending) {
      dom.quizSetupPending.hidden = !pending;
      if (pending && dom.quizSetupPendingText) {
        dom.quizSetupPendingText.textContent = t('setup.pendingNotice', { summary: formatSetupSummary() });
      }
    }
  }

  function renderQuizView(activeRound, isPractice) {
    const item = activeRound.items[activeRound.index];
    const q = QUESTION_MAP.get(item.id);
    if (!q) return;

    const isBatch = getRoundMode(activeRound) === 'batch';
    const answered = item.selected !== null;
    const isCorrect = answered && item.selected === q.answer;
    const isLast = activeRound.index === activeRound.items.length - 1;
    const tq = qt(q);

    dom.questionNumber.textContent = formatQuestionNumber(activeRound.index);
    dom.questionCategoryText.textContent = catLabel(q.category);
    // Japanese prompts carry manual line breaks; translations wrap naturally
    setPromptText(dom.questionPrompt, tq.prompt);
    dom.questionPrompt.classList.toggle('is-translated', tq.translated);
    // Shrink long prompts (Latin-script translations run longer than the Japanese originals)
    const promptWidth = visualLength(tq.prompt);
    dom.questionPrompt.classList.toggle('is-long', promptWidth > 135 && promptWidth <= 185);
    dom.questionPrompt.classList.toggle('is-xlong', promptWidth > 185);
    // The question's own illustration (Noto Emoji, chosen per question) or else the genre engraving
    const subjectArt = QUESTION_IMAGES[q.id];
    dom.questionArt.src = subjectArt ? './art/q/' + subjectArt + '.svg' : './art/' + q.art + '.png';
    dom.questionArt.classList.toggle('is-subject-art', Boolean(subjectArt));
    dom.questionArt.alt = t('quiz.artAlt', { cat: catLabel(q.category) });

    if (isBatch) {
      dom.answerHeading.textContent = answered ? t('quiz.batchSelectedHeading') : t('quiz.choose');
    } else {
      dom.answerHeading.textContent = answered
        ? isCorrect
          ? t('quiz.correctHeading')
          : t('quiz.wrongHeading')
        : t('quiz.choose');
    }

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

      if (isBatch) {
        const isSelected = answered && origIdx === item.selected;
        if (isSelected) {
          btn.classList.add('is-selected');
          btn.setAttribute('aria-pressed', 'true');
          markEl.textContent = '●';
        } else {
          btn.setAttribute('aria-pressed', 'false');
        }
        btn.addEventListener('click', function () {
          handleChoiceSelect(displayIdx);
        });
      } else if (answered) {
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

    if (isBatch) {
      dom.feedbackBox.hidden = true;
      dom.feedbackBox.classList.remove('is-correct', 'is-wrong');
      dom.feedbackReferenceRow.innerHTML = '';
      dom.feedbackReferenceRow.hidden = true;

      if (dom.batchNav) {
        const totalInRound = activeRound.items.length;
        const selectedCount = activeRound.items.filter((it) => it.selected !== null).length;
        const unansweredCount = totalInRound - selectedCount;
        dom.batchNav.hidden = false;

        if (dom.batchStatus) {
          dom.batchStatus.textContent = t('quiz.batchProgress', {
            answered: selectedCount,
            total: totalInRound,
          });
        }
        if (dom.batchPrevBtn) {
          dom.batchPrevBtn.disabled = activeRound.index === 0;
        }
        if (unansweredCount === 0) {
          if (dom.batchSubmitBtn) dom.batchSubmitBtn.hidden = false;
          if (dom.batchJumpUnansweredBtn) dom.batchJumpUnansweredBtn.hidden = true;
          if (dom.batchNextBtn) {
            dom.batchNextBtn.hidden = isLast;
            dom.batchNextBtn.className = 'btn btn-secondary';
          }
        } else {
          if (dom.batchSubmitBtn) dom.batchSubmitBtn.hidden = true;
          if (isLast) {
            if (dom.batchNextBtn) dom.batchNextBtn.hidden = true;
            if (dom.batchJumpUnansweredBtn) {
              dom.batchJumpUnansweredBtn.hidden = false;
              dom.batchJumpUnansweredBtn.textContent = t('quiz.batchJumpUnanswered', { n: unansweredCount });
            }
          } else {
            if (dom.batchJumpUnansweredBtn) dom.batchJumpUnansweredBtn.hidden = true;
            if (dom.batchNextBtn) {
              dom.batchNextBtn.hidden = false;
              dom.batchNextBtn.className = answered ? 'btn btn-primary' : 'btn btn-secondary';
            }
          }
        }
      }
    } else {
      if (dom.batchNav) dom.batchNav.hidden = true;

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

        if (dom.feedbackSearch) {
          dom.feedbackSearch.innerHTML = '';
          dom.feedbackSearch.appendChild(makeChoiceSearchRow(q, item.order));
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

      if (dom.progressJumpSelect) {
        if (isBatch) {
          dom.progressJumpSelect.hidden = false;
          dom.progressJumpSelect.innerHTML = '';
          activeRound.items.forEach((it, idx) => {
            const opt = document.createElement('option');
            opt.value = String(idx);
            const no = String(idx + 1).padStart(2, '0');
            opt.textContent = t(it.selected !== null ? 'quiz.batchJumpItemDone' : 'quiz.batchJumpItem', { no: no });
            dom.progressJumpSelect.appendChild(opt);
          });
          dom.progressJumpSelect.value = String(activeRound.index);
        } else {
          dom.progressJumpSelect.hidden = true;
        }
      }
    } else {
      if (dom.progressJumpSelect) dom.progressJumpSelect.hidden = true;
      activeRound.items.forEach((it, idx) => {
        const seg = document.createElement(isBatch ? 'button' : 'div');
        if (isBatch) seg.type = 'button';
        seg.className = 'progress-segment' + (isBatch ? ' is-clickable' : '');
        if (!isBatch) seg.setAttribute('role', 'listitem');

        const segAnswered = it.selected !== null;
        const segCurrent = idx === activeRound.index;

        const statusLabel = segCurrent
          ? t(segAnswered ? 'progress.segCurrentAnswered' : 'progress.segCurrent', { n: idx + 1 })
          : t(segAnswered ? 'progress.segAnswered' : 'progress.segUnanswered', { n: idx + 1 });

        if (segCurrent) {
          seg.classList.add('is-current');
          seg.dataset.state = segAnswered ? 'current-answered' : 'current';
        } else if (segAnswered) {
          seg.classList.add('is-answered');
          seg.dataset.state = 'answered';
        } else {
          seg.dataset.state = 'unanswered';
        }

        if (segCurrent && segAnswered) {
          seg.classList.add(isBatch ? 'is-answered-batch' : 'is-answered');
        }

        seg.setAttribute('aria-label', isBatch ? t('progress.segJumpAria', { n: idx + 1, status: statusLabel }) : statusLabel);
        if (isBatch) {
          seg.title = statusLabel;
          seg.addEventListener('click', function () {
            handleBatchMove(idx);
          });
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
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const scoreDenText =
      t('result.scoreDen', { total: total, n: total }) +
      (total > 1 ? ' ' + t('result.scorePct', { pct: pct }) : '');

    const wrongInRoundIds = [];
    for (const item of activeRound.items) {
      const q = QUESTION_MAP.get(item.id);
      if (q && item.selected !== q.answer) wrongInRoundIds.push(item.id);
    }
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
      dom.resultScoreDen.textContent = scoreDenText;
      dom.resultCompleteBanner.hidden = true;
      dom.retryBtn.hidden = true;
      dom.resultBackQuizBtn.hidden = false;
      dom.resultBackQuizBtn.textContent = fromCatalog ? t('common.backToCatalog') : t('result.backToNormal');
      if (dom.resultReviewThisRoundBtn) {
        dom.resultReviewThisRoundBtn.hidden = true;
      }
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
      dom.resultScoreDen.textContent = scoreDenText;

      const remaining = getUnansweredQuestions(state.answers, state.categoryFilter).length;
      const allCompletedAndExcluded = state.excludeAnswered && remaining === 0;
      dom.resultCompleteBanner.hidden = !allCompletedAndExcluded;
      if (allCompletedAndExcluded) {
        dom.resultCompleteTitle.textContent = t('result.completeTitle', { scope: getScopeLabel() });
      }
      dom.retryBtn.hidden = allCompletedAndExcluded;
      dom.resultBackQuizBtn.hidden = true;
      if (dom.resultReviewThisRoundBtn) {
        const showThisRound = wrongInRoundIds.length > 0;
        dom.resultReviewThisRoundBtn.hidden = !showThisRound;
        if (showThisRound) {
          dom.resultReviewThisRoundBtn.textContent = t('result.reviewThisRound', { n: wrongInRoundIds.length });
        }
      }
      if (dom.resultReviewBtn) {
        dom.resultReviewBtn.hidden = wrongCountNow === 0;
        dom.resultReviewBtn.textContent = t('result.reviewWrong', { n: wrongCountNow });
      }
      dom.resultReviewTitle.textContent = t('result.reviewTitle');
    }

    // Filter chips for the round review list (super handy for 10–50 question sets)
    if (dom.resultReviewFilters) {
      dom.resultReviewFilters.innerHTML = '';
      if (total > 1) {
        dom.resultReviewFilters.hidden = false;
        const filters = [
          { id: 'all', label: t('result.filterAll', { n: total }) },
          { id: 'wrong', label: t('result.filterWrong', { n: wrongInRoundIds.length }) },
          { id: 'correct', label: t('result.filterCorrect', { n: score }) },
        ];
        for (const f of filters) {
          const btn = document.createElement('button');
          btn.type = 'button';
          const active = resultReviewFilter === f.id;
          btn.className = 'result-filter-btn' + (active ? ' is-active' : '');
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.textContent = f.label;
          btn.addEventListener('click', function () {
            if (resultReviewFilter !== f.id) {
              resultReviewFilter = f.id;
              renderResultView(activeRound, isPractice);
            }
          });
          dom.resultReviewFilters.appendChild(btn);
        }
      } else {
        dom.resultReviewFilters.hidden = true;
        resultReviewFilter = 'all';
      }
    }

    dom.resultReviewList.innerHTML = '';
    let renderedCount = 0;
    activeRound.items.forEach((item, idx) => {
      const q = QUESTION_MAP.get(item.id);
      if (!q) return;
      const isCorrect = item.selected === q.answer;
      if (resultReviewFilter === 'wrong' && isCorrect) return;
      if (resultReviewFilter === 'correct' && !isCorrect) return;
      renderedCount += 1;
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
      li.appendChild(makeChoiceSearchRow(q, item.order));

      dom.resultReviewList.appendChild(li);
    });

    if (renderedCount === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'review-filter-empty';
      emptyLi.textContent = t('result.filterEmpty');
      dom.resultReviewList.appendChild(emptyLi);
    }
  }

  function getScopeLabel() {
    return state.categoryFilter === 'all'
      ? t('result.scopeAll', { total: getTotalQuestions() })
      : t('result.scopeCat', { cat: getCategoryFilterLabel(state.categoryFilter) });
  }

  function renderCompleteView() {
    const pool = getPoolByCategory(state.categoryFilter);
    const answeredCount = pool.filter((q) => Object.prototype.hasOwnProperty.call(state.answers, q.id)).length;
    dom.completeHeading.textContent = t('complete.heading', { scope: getScopeLabel() });
    dom.completeDesc.textContent = t('complete.desc', { answered: answeredCount, total: pool.length });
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
        for (const cat of getActiveCategories()) {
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
        const batchSize = getRoundSize();
        dom.reviewBatchActions.hidden = false;
        if (dom.reviewStart5Btn) {
          if (filteredIds.length > batchSize) {
            dom.reviewStart5Btn.hidden = false;
            dom.reviewStart5Btn.textContent = t('review.start5', { n: batchSize });
          } else {
            dom.reviewStart5Btn.hidden = true;
          }
        }
        if (dom.reviewStartAllBtn) {
          dom.reviewStartAllBtn.className =
            filteredIds.length > batchSize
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
      footer.appendChild(reportBtn);
      body.appendChild(makeChoiceSearchRow(q));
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
    const keepMode = state ? state.gradingMode : 'instant';
    const keepSize = state ? state.roundSize : ROUND_SIZE;
    const keepCat = state ? state.categoryFilter : 'all';
    state = parseAndNormalizeObject({
      gradingMode: keepMode,
      roundSize: keepSize,
      categoryFilter: keepCat,
      excludeAnswered: true,
    });
    practiceOrigin = null;
    catalogReturnContext = null;
    reviewCategoryFilter = 'all';
    resultReviewFilter = 'all';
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

    const answeredCount = countActiveAnswers(state.answers);
    const wrongCount = getWrongQuestionIds().length;

    // Summary of what is stored on this device
    const statusCard = document.createElement('div');
    statusCard.className = 'account-status-card';
    const metaP = document.createElement('p');
    metaP.className = 'account-status-name';
    metaP.textContent = t('settings.meta', {
      answered: answeredCount,
      total: getTotalQuestions(),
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
      { id: 'stats', label: t('settings.tabStats') },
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
            n: countActiveAnswers(state.answers),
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

      const transferGrid = document.createElement('div');
      transferGrid.className = 'transfer-grid';
      transferGrid.appendChild(exportBlock);
      transferGrid.appendChild(importBlock);
      tabPanel.appendChild(transferGrid);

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
            n: incoming ? countActiveAnswers(incoming.answers) : 0,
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
                n: countActiveAnswers(state.answers),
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
    } else if (accountActiveTab === 'stats') {
      const activeQuestions = getActiveQuestions();
      const activeCats = getActiveCategories();
      const totalQ = activeQuestions.length;
      let correctCount = 0;
      const perCat = new Map();
      for (const cat of activeCats) {
        perCat.set(cat, { total: 0, answered: 0, correct: 0 });
      }
      for (const q of activeQuestions) {
        const entry = perCat.get(q.category);
        if (entry) entry.total += 1;
        if (Object.prototype.hasOwnProperty.call(state.answers, q.id)) {
          const isOk = state.answers[q.id] === q.answer;
          if (isOk) correctCount += 1;
          if (entry) {
            entry.answered += 1;
            if (isOk) entry.correct += 1;
          }
        }
      }
      const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

      const kpiGrid = document.createElement('div');
      kpiGrid.className = 'stats-summary-grid';
      const kpis = [
        { label: t('stats.answered'), value: `${answeredCount} / ${totalQ}` },
        { label: t('stats.correct'), value: String(correctCount) },
        { label: t('stats.accuracy'), value: answeredCount > 0 ? `${accuracy}%` : '—' },
        { label: t('stats.wrong'), value: String(wrongCount) },
      ];
      for (const kpi of kpis) {
        const card = document.createElement('div');
        card.className = 'stats-kpi-card';
        const lbl = document.createElement('span');
        lbl.className = 'stats-kpi-label';
        lbl.textContent = kpi.label;
        const val = document.createElement('strong');
        val.className = 'stats-kpi-value';
        val.textContent = kpi.value;
        card.appendChild(lbl);
        card.appendChild(val);
        kpiGrid.appendChild(card);
      }
      tabPanel.appendChild(kpiGrid);

      const genreBlock = document.createElement('div');
      genreBlock.className = 'transfer-block';
      const genreTitle = document.createElement('h3');
      genreTitle.className = 'transfer-title';
      genreTitle.textContent = t('stats.byGenre');
      genreBlock.appendChild(genreTitle);

      const genreGrid = document.createElement('div');
      genreGrid.className = 'category-progress-grid';
      for (const cat of activeCats) {
        const st = perCat.get(cat) || { total: 0, answered: 0, correct: 0 };
        const pct = st.total > 0 ? Math.round((st.answered / st.total) * 100) : 0;
        const item = document.createElement('div');
        item.className = 'cat-prog-item';

        const top = document.createElement('div');
        top.className = 'cat-prog-top';
        const nameEl = document.createElement('span');
        nameEl.textContent = catLabel(cat);
        const countEl = document.createElement('span');
        countEl.textContent = `${st.answered} / ${st.total}`;
        top.appendChild(nameEl);
        top.appendChild(countEl);

        const bar = document.createElement('div');
        bar.className = 'cat-prog-bar';
        const fill = document.createElement('div');
        fill.className = 'cat-prog-fill';
        fill.style.width = `${pct}%`;
        bar.appendChild(fill);

        const sub = document.createElement('div');
        sub.className = 'cat-prog-sub';
        sub.textContent = t('stats.genreMeta', {
          correct: st.correct,
          answered: st.answered,
          total: st.total,
        });

        item.appendChild(top);
        item.appendChild(bar);
        item.appendChild(sub);
        genreGrid.appendChild(item);
      }
      genreBlock.appendChild(genreGrid);
      tabPanel.appendChild(genreBlock);

      const histBlock = document.createElement('div');
      histBlock.className = 'transfer-block';
      const histTitle = document.createElement('h3');
      histTitle.className = 'transfer-title';
      histTitle.textContent = t('stats.historyTitle', { n: MAX_HISTORY });
      histBlock.appendChild(histTitle);

      if (!state.history || state.history.length === 0) {
        const emptyP = document.createElement('p');
        emptyP.className = 'transfer-desc';
        emptyP.textContent = t('stats.historyEmpty');
        histBlock.appendChild(emptyP);
      } else {
        const list = document.createElement('div');
        list.className = 'history-list';
        for (const h of state.history) {
          const row = document.createElement('div');
          row.className = 'history-item';

          const left = document.createElement('div');
          left.className = 'history-left';
          const dateEl = document.createElement('span');
          dateEl.className = 'history-date';
          dateEl.textContent = formatDateTime(h.date);
          left.appendChild(dateEl);

          if (h.mode === 'batch' || h.mode === 'instant') {
            const modeTag = document.createElement('span');
            modeTag.className = 'history-mode-badge' + (h.mode === 'batch' ? ' is-batch' : '');
            modeTag.textContent = h.mode === 'batch' ? t('stats.modeBatchTag') : t('stats.modeInstantTag');
            left.appendChild(modeTag);
          }

          const scoreEl = document.createElement('span');
          scoreEl.className = 'history-score';
          const hpct = h.total > 0 ? Math.round((h.score / h.total) * 100) : 0;
          scoreEl.textContent = `${h.score} / ${h.total} (${hpct}%)`;

          row.appendChild(left);
          row.appendChild(scoreEl);
          list.appendChild(row);
        }
        histBlock.appendChild(list);
      }
      tabPanel.appendChild(histBlock);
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

    const activeCategories = getActiveCategories();
    const totalQuestions = getTotalQuestions();
    if (catalogState.category !== 'all' && !activeCategories.includes(catalogState.category)) {
      catalogState.category = 'all';
      catalogState.page = 1;
    }

    const tokens = normalizeSearchText(catalogState.query)
      .split(/[\s\u3000]+/)
      .filter(Boolean);

    const baseMatched = [];
    const categoryCounts = new Map();
    for (const cat of activeCategories) {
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

      for (const cat of activeCategories) {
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
      const catRank = new Map(activeCategories.map((c, idx) => [c, idx]));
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
        dom.catalogCount.textContent = t('catalog.countNone', { total: totalQuestions });
      } else {
        dom.catalogCount.textContent = t('catalog.count', {
          matched: totalMatched,
          start: startIdx + 1,
          end: endIdx,
          total: totalQuestions,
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
        footer.appendChild(reportBtn);

        // Googling the choices is offered once the question has been answered
        if (status !== 'unanswered') detailsBody.appendChild(makeChoiceSearchRow(q));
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
    getActiveQuestions(lang).forEach((q) => {
      const num = QUESTION_INDEX_MAP.get(q.id) || 0;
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
    const activeCategories = getActiveCategories();

    if (dom.refsLead) {
      dom.refsLead.textContent = t('refs.lead', {
        total: getTotalQuestions(),
        refs: index.refCount,
        videos: index.videoCount,
        sites: index.hosts.length,
      });
    }

    if (refsFilter.category !== 'all' && !activeCategories.includes(refsFilter.category)) refsFilter.category = 'all';
    if (dom.refsCategory) {
      const perCategory = new Map();
      for (const entry of index.entries) perCategory.set(entry.category, (perCategory.get(entry.category) || 0) + 1);
      dom.refsCategory.innerHTML = '';
      const allOpt = document.createElement('option');
      allOpt.value = 'all';
      allOpt.textContent = t('refs.allGenres', { n: index.entries.length });
      dom.refsCategory.appendChild(allOpt);
      for (const cat of activeCategories) {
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
    for (const cat of activeCategories) {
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

  // Google search for the choices and related terms (offered once a question has been answered)
  // Only the words of the choice or related term itself are searched (the question text is left
  // out, since a long question buried the choice and gave odd results). Opens in a new tab.
  const GOOGLE_SEARCH_URL = 'https://www.google.com/search?q=';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function makeSearchIcon(size) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const lens = document.createElementNS(SVG_NS, 'circle');
    lens.setAttribute('cx', '8.5');
    lens.setAttribute('cy', '8.5');
    lens.setAttribute('r', '5.5');
    const handle = document.createElementNS(SVG_NS, 'path');
    handle.setAttribute('d', 'M12.6 12.6 17 17');
    svg.appendChild(lens);
    svg.appendChild(handle);
    return svg;
  }

  function googleSearchUrl(queryText) {
    return GOOGLE_SEARCH_URL + encodeURIComponent(String(queryText).replace(/\s+/g, ' ').trim());
  }

  // order: the display order of the choices on that screen (defaults to A–D as stored)
  function makeChoiceSearchRow(q, order) {
    const tq = qt(q);
    const count = tq.choices.length;
    const displayOrder =
      Array.isArray(order) && order.length === count ? order : tq.choices.map(function (_, i) { return i; });
    const rawTerms = Array.isArray(tq.searchTerms) ? tq.searchTerms : [];
    const choiceSet = new Set(
      tq.choices
        .filter(Boolean)
        .map(function (c) { return String(c).replace(/\s+/g, ' ').trim().toLowerCase(); })
    );
    const seenTerms = new Set();
    const relatedTerms = rawTerms.filter(function (term) {
      if (typeof term !== 'string') return false;
      const cleaned = term.replace(/\s+/g, ' ').trim();
      const key = cleaned.toLowerCase();
      if (!cleaned || choiceSet.has(key) || seenTerms.has(key)) return false;
      seenTerms.add(key);
      return true;
    });

    const wrap = document.createElement('div');
    wrap.className = 'search-row';

    const head = document.createElement('p');
    head.className = 'search-row-head';
    const title = document.createElement('span');
    title.className = 'search-row-title';
    title.appendChild(makeSearchIcon(15));
    title.appendChild(document.createTextNode(t('search.title')));
    const hint = document.createElement('span');
    hint.className = 'search-row-hint';
    hint.textContent = relatedTerms.length > 0 ? t('search.hintWithTerms') : t('search.hint');
    head.appendChild(title);
    head.appendChild(hint);

    const links = document.createElement('div');
    links.className = 'search-row-links';
    displayOrder.forEach(function (origIdx, displayIdx) {
      const choice = tq.choices[origIdx];
      if (!choice) return;
      const link = document.createElement('a');
      link.className = 'search-chip' + (origIdx === q.answer ? ' is-correct' : '');
      link.href = googleSearchUrl(choice);
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', t('search.choiceAria', { choice: choice }));
      const letter = document.createElement('span');
      letter.className = 'search-chip-letter';
      letter.setAttribute('aria-hidden', 'true');
      letter.textContent = LETTERS[displayIdx] || String(displayIdx + 1);
      const text = document.createElement('span');
      text.className = 'search-chip-text';
      text.textContent = choice;
      link.appendChild(letter);
      link.appendChild(text);
      links.appendChild(link);
    });

    wrap.appendChild(head);
    wrap.appendChild(links);

    if (relatedTerms.length > 0) {
      const termsBlock = document.createElement('div');
      termsBlock.className = 'search-row-terms';
      const subhead = document.createElement('p');
      subhead.className = 'search-row-subhead';
      subhead.textContent = t('search.related');
      const termLinks = document.createElement('div');
      termLinks.className = 'search-row-links';
      relatedTerms.forEach(function (term) {
        const link = document.createElement('a');
        link.className = 'search-chip is-term';
        link.href = googleSearchUrl(term);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', t('search.choiceAria', { choice: term }));
        const icon = document.createElement('span');
        icon.className = 'search-chip-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.appendChild(makeSearchIcon(12));
        const text = document.createElement('span');
        text.className = 'search-chip-text';
        text.textContent = term;
        link.appendChild(icon);
        link.appendChild(text);
        termLinks.appendChild(link);
      });
      termsBlock.appendChild(subhead);
      termsBlock.appendChild(termLinks);
      wrap.appendChild(termsBlock);
    }

    return wrap;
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
        // Most inquiries are requests for new questions, so that is the default
        dom.contactCategory.value = 'request';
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

    // Lets the CSS compact the hero on the quiz screens (phones fit question + choices on one screen)
    if (dom.mainContent) {
      dom.mainContent.dataset.screen =
        currentMainView === 'quiz' ? (isPractice ? 'practice' : 'quiz') : currentMainView;
    }

    renderHeaderAndHero(isPractice, activeRound);
    renderQuizSetupBar(isPractice);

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

  // Bring a newly shown question into view from its top, then focus the prompt.
  // Plain focus() centred the prompt, which on phones left the choices below the fold.
  // If the question and all four choices fit on one screen, start at the page top;
  // otherwise tuck the question card just under the sticky header to show as many as possible.
  function focusQuestion() {
    const card = dom.questionPrompt ? dom.questionPrompt.closest('.question-card') : null;
    const choices = dom.choicesList ? dom.choicesList.querySelectorAll('.choice') : [];
    if (card && choices.length && !dom.viewQuiz.hidden) {
      const scrollY = window.scrollY;
      const lastChoiceBottom = choices[choices.length - 1].getBoundingClientRect().bottom + scrollY;
      let target = 0;
      if (lastChoiceBottom > window.innerHeight) {
        const cardTop = card.getBoundingClientRect().top + scrollY;
        target = Math.max(0, cardTop - getStickyHeaderOffset() - 8);
      }
      window.scrollTo(0, target);
    }
    if (dom.questionPrompt) dom.questionPrompt.focus({ preventScroll: true });
  }

  // Actions
  function handleChoiceSelect(displayIdx) {
    if (!isValidChoiceIndex(displayIdx)) return;

    const prevActive = state.practice || state.round;
    const prevQuestionId =
      prevActive && !prevActive.finished && prevActive.items[prevActive.index]
        ? prevActive.items[prevActive.index].id
        : null;
    const prevIsBatch = getRoundMode(prevActive) === 'batch';

    if (syncFromStorageIfChanged()) {
      const syncedActive = state.practice || state.round;
      const syncedItem =
        syncedActive && !syncedActive.finished ? syncedActive.items[syncedActive.index] : null;
      if (!syncedItem || syncedItem.id !== prevQuestionId || (!prevIsBatch && syncedItem.selected !== null)) {
        return;
      }
    }

    const activeRound = state.practice || state.round;
    if (!activeRound || activeRound.finished) return;

    const isBatch = getRoundMode(activeRound) === 'batch';
    const item = activeRound.items[activeRound.index];
    if (!item || (!isBatch && item.selected !== null)) return;

    const origChoiceIdx = item.order[displayIdx];
    if (!isValidChoiceIndex(origChoiceIdx)) return;

    item.selected = origChoiceIdx;
    if (!isBatch) {
      recordLatestAnswer(item.id, origChoiceIdx);
    }
    saveState();
    renderAll();
    if (!isBatch) {
      focusElement(dom.feedbackBox);
    }
  }

  function handleBatchMove(targetIndex) {
    syncFromStorageIfChanged();
    const activeRound = state.practice || state.round;
    if (!activeRound || activeRound.finished || getRoundMode(activeRound) !== 'batch') return;
    if (!Number.isInteger(targetIndex) || targetIndex < 0 || targetIndex >= activeRound.items.length) return;
    if (activeRound.index === targetIndex) return;
    activeRound.index = targetIndex;
    saveState();
    renderAll();
    focusQuestion();
  }

  function handleBatchJumpUnanswered() {
    syncFromStorageIfChanged();
    const activeRound = state.practice || state.round;
    if (!activeRound || activeRound.finished || getRoundMode(activeRound) !== 'batch') return;
    const len = activeRound.items.length;
    for (let offset = 1; offset <= len; offset++) {
      const idx = (activeRound.index + offset) % len;
      if (activeRound.items[idx].selected === null) {
        handleBatchMove(idx);
        return;
      }
    }
  }

  function handleBatchSubmit() {
    syncFromStorageIfChanged();
    const isPractice = Boolean(state.practice);
    const activeRound = isPractice ? state.practice : state.round;
    if (!activeRound || activeRound.finished || getRoundMode(activeRound) !== 'batch') return;

    const firstUnanswered = activeRound.items.findIndex((it) => it.selected === null);
    if (firstUnanswered >= 0) {
      handleBatchMove(firstUnanswered);
      return;
    }

    for (const item of activeRound.items) {
      if (isValidChoiceIndex(item.selected)) {
        recordLatestAnswer(item.id, item.selected);
      }
    }
    activeRound.finished = true;
    resultReviewFilter = 'all';
    if (!isPractice) {
      const entry = {
        date: Date.now(),
        score: computeRoundScore(activeRound),
        total: activeRound.items.length,
        mode: 'batch',
      };
      state.history = [entry, ...state.history].slice(0, MAX_HISTORY);
    }
    saveState();
    renderAll();
    focusElement(dom.resultHeading);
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

    if (getRoundMode(activeRound) === 'batch') {
      if (activeRound.index < activeRound.items.length - 1) {
        handleBatchMove(activeRound.index + 1);
      } else {
        handleBatchSubmit();
      }
      return;
    }

    const item = activeRound.items[activeRound.index];
    if (!item || item.selected === null) return;

    const isLast = activeRound.index === activeRound.items.length - 1;
    if (!isLast) {
      activeRound.index += 1;
      saveState();
      renderAll();
      focusQuestion();
      return;
    }

    activeRound.finished = true;
    resultReviewFilter = 'all';
    if (!isPractice) {
      const entry = {
        date: Date.now(),
        score: computeRoundScore(activeRound),
        total: activeRound.items.length,
        mode: 'instant',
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
    resultReviewFilter = 'all';
    state.round = buildNormalRound(
      state.answers,
      state.excludeAnswered,
      prevIds,
      state.categoryFilter,
      state.roundSize,
      state.gradingMode
    );
    saveState();
    renderAll();
    if (state.round) {
      focusQuestion();
    } else {
      focusElement(dom.completeHeading);
    }
  }

  function handleIncludeAllAndRestart() {
    syncFromStorageIfChanged();

    const prevIds = state.round ? state.round.items.map((it) => it.id) : [];
    state.excludeAnswered = false;
    state.practice = null;
    resultReviewFilter = 'all';
    state.round = buildNormalRound(
      state.answers,
      false,
      prevIds,
      state.categoryFilter,
      state.roundSize,
      state.gradingMode
    );
    saveState();
    renderAll();
    if (state.round) {
      focusQuestion();
    }
  }

  // Update quiz setup (gradingMode, roundSize, categoryFilter, excludeAnswered).
  // If the current round hasn't been answered yet (or is empty on the Complete view),
  // apply immediately so the change is visible right away. If the player is mid-round,
  // keep their progress intact and offer a 1-click "Start new set now" button.
  function handleUpdateQuizSetup(patch) {
    syncFromStorageIfChanged();
    if (!patch || typeof patch !== 'object') return;

    if (patch.gradingMode !== undefined) {
      state.gradingMode = normalizeGradingMode(patch.gradingMode);
    }
    if (patch.roundSize !== undefined) {
      state.roundSize = normalizeRoundSize(patch.roundSize);
    }
    if (patch.categoryFilter !== undefined) {
      state.categoryFilter = isValidCategoryFilter(patch.categoryFilter) ? patch.categoryFilter : 'all';
    }
    if (patch.excludeAnswered !== undefined) {
      state.excludeAnswered = Boolean(patch.excludeAnswered);
    }

    const round = state.round;
    const canApplyImmediately =
      !round || (!round.finished && isRoundUnstarted(round));

    if (canApplyImmediately) {
      const prevIds = round ? round.items.map((it) => it.id) : [];
      resultReviewFilter = 'all';
      state.round = buildNormalRound(
        state.answers,
        state.excludeAnswered,
        prevIds,
        state.categoryFilter,
        state.roundSize,
        state.gradingMode
      );
    }

    saveState();
    renderAll();
  }

  function handleReviewThisRound() {
    syncFromStorageIfChanged();
    const round = state.round;
    if (!round || !round.finished) return;
    const wrongIds = [];
    for (const item of round.items) {
      const q = QUESTION_MAP.get(item.id);
      if (q && item.selected !== q.answer) wrongIds.push(item.id);
    }
    if (wrongIds.length > 0) {
      handleStartPractice(wrongIds, { origin: 'review' });
    }
  }

  function handleStartPractice(questionId, options) {
    syncFromStorageIfChanged();
    const practiceRound = buildPracticeRound(questionId, state.gradingMode);
    if (!practiceRound) return;

    practiceOrigin = (options && options.origin) === 'catalog' ? 'catalog' : 'review';
    practiceRound.origin = practiceOrigin;
    resultReviewFilter = 'all';
    if (practiceOrigin === 'catalog' && currentMainView === 'catalog') {
      // Remember where in the list the user was, to bring them back there afterwards
      catalogReturnContext = { questionId: practiceRound.items[0].id, scrollY: window.scrollY };
    }
    currentMainView = 'quiz';
    state.practice = practiceRound;
    saveState();
    closeDialog({ restoreFocus: false });
    renderAll();
    focusQuestion();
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
        focusQuestion();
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
      focusQuestion();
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

    // Don't interrupt writing a message: show it right after leaving the contact screen
    if (!preview && !manual && currentMainView === 'contact') {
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

    if (dom.setupMobileToggle) {
      dom.setupMobileToggle.addEventListener('click', function () {
        setupMobileOpen = !setupMobileOpen;
        renderQuizSetupBar(false);
      });
    }
    if (dom.setupModeInstant) {
      dom.setupModeInstant.addEventListener('click', function () {
        handleUpdateQuizSetup({ gradingMode: 'instant' });
      });
    }
    if (dom.setupModeBatch) {
      dom.setupModeBatch.addEventListener('click', function () {
        handleUpdateQuizSetup({ gradingMode: 'batch' });
      });
    }
    if (dom.setupRoundSize) {
      dom.setupRoundSize.addEventListener('change', function () {
        handleUpdateQuizSetup({ roundSize: Number(dom.setupRoundSize.value) });
      });
    }
    if (dom.setupCategory) {
      dom.setupCategory.addEventListener('change', function () {
        handleUpdateQuizSetup({ categoryFilter: dom.setupCategory.value });
      });
    }
    if (dom.setupMoreToggle) {
      dom.setupMoreToggle.addEventListener('click', function () {
        setupExtraOpen = !setupExtraOpen;
        renderQuizSetupBar(false);
      });
    }
    if (dom.setupCustomSizeForm) {
      dom.setupCustomSizeForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!dom.setupCustomSize) return;
        const val = normalizeRoundSize(Number(dom.setupCustomSize.value));
        dom.setupCustomSize.value = String(val);
        handleUpdateQuizSetup({ roundSize: val });
      });
    }
    if (dom.setupExcludeAnswered) {
      dom.setupExcludeAnswered.addEventListener('change', function () {
        handleUpdateQuizSetup({ excludeAnswered: Boolean(dom.setupExcludeAnswered.checked) });
      });
    }
    if (dom.setupReshuffleBtn) {
      dom.setupReshuffleBtn.addEventListener('click', handleStartNewNormalRound);
    }
    if (dom.setupApplyNowBtn) {
      dom.setupApplyNowBtn.addEventListener('click', handleStartNewNormalRound);
    }

    if (dom.batchPrevBtn) {
      dom.batchPrevBtn.addEventListener('click', function () {
        const active = state.practice || state.round;
        if (active && !active.finished) handleBatchMove(active.index - 1);
      });
    }
    if (dom.batchNextBtn) {
      dom.batchNextBtn.addEventListener('click', function () {
        const active = state.practice || state.round;
        if (active && !active.finished) handleBatchMove(active.index + 1);
      });
    }
    if (dom.batchJumpUnansweredBtn) {
      dom.batchJumpUnansweredBtn.addEventListener('click', handleBatchJumpUnanswered);
    }
    if (dom.batchSubmitBtn) {
      dom.batchSubmitBtn.addEventListener('click', handleBatchSubmit);
    }
    if (dom.progressJumpSelect) {
      dom.progressJumpSelect.addEventListener('change', function () {
        handleBatchMove(Number(dom.progressJumpSelect.value));
      });
    }

    if (dom.resultReviewThisRoundBtn) {
      dom.resultReviewThisRoundBtn.addEventListener('click', handleReviewThisRound);
    }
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
        const ids = fisherYatesShuffle(getFilteredReviewWrongIds()).slice(0, getRoundSize());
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

      if (activeDialogName) return;
      if (currentMainView !== 'quiz') return;
      if (event.repeat) return;
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.isComposing) return;
      if (isEditableElement(event.target)) return;

      const activeRound = state.practice || state.round;
      if (!activeRound || activeRound.finished) return;
      const item = activeRound.items[activeRound.index];
      if (!item) return;

      const isBatch = getRoundMode(activeRound) === 'batch';
      const key = event.key;

      if (key === 'h' || key === 'H') {
        event.preventDefault();
        handleToggleHint();
        return;
      }

      if (key === 'ArrowLeft') {
        if (isBatch && activeRound.index > 0) {
          event.preventDefault();
          handleBatchMove(activeRound.index - 1);
        }
        return;
      }

      if (key === 'ArrowRight') {
        if (isBatch) {
          if (activeRound.index < activeRound.items.length - 1) {
            event.preventDefault();
            handleBatchMove(activeRound.index + 1);
          }
        } else if (item.selected !== null) {
          event.preventDefault();
          handleNextOrFinish();
        }
        return;
      }

      if (key === 'Enter') {
        const interactive =
          event.target &&
          typeof event.target.closest === 'function' &&
          event.target.closest('button, a, select, input, textarea, summary');
        if (interactive) return;
        if (isBatch) {
          if (activeRound.index < activeRound.items.length - 1) {
            event.preventDefault();
            handleBatchMove(activeRound.index + 1);
          } else if (activeRound.items.every((it) => it.selected !== null)) {
            event.preventDefault();
            handleBatchSubmit();
          }
        } else if (item.selected !== null) {
          event.preventDefault();
          handleNextOrFinish();
        }
        return;
      }

      let choiceDisplayIdx = -1;
      if (key === '1' || key === 'a' || key === 'A') choiceDisplayIdx = 0;
      else if (key === '2' || key === 'b' || key === 'B') choiceDisplayIdx = 1;
      else if (key === '3' || key === 'c' || key === 'C') choiceDisplayIdx = 2;
      else if (key === '4' || key === 'd' || key === 'D') choiceDisplayIdx = 3;

      if (choiceDisplayIdx < 0) return;
      if (!isBatch && item.selected !== null) return;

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

  // Visitor counter (footer) ----------------------------------------------------
  let visitorCount = null;

  function renderVisitorCount() {
    if (!dom.footerVisitors || !dom.footerVisitorsCount) return;
    if (visitorCount === null) {
      dom.footerVisitors.hidden = true;
      return;
    }
    let text;
    try {
      text = visitorCount.toLocaleString(i18n.getLanguage());
    } catch (_) {
      text = String(visitorCount);
    }
    dom.footerVisitorsCount.textContent = text;
    dom.footerVisitors.hidden = false;
  }

  // Counts this browser once per day (later visits that day only read the total).
  // If the counter can't be reached (offline, file://, blocked) it simply stays hidden.
  function loadVisitorCount() {
    if (!dom.footerVisitors || typeof window.fetch !== 'function') return;
    if (!/^https?:$/.test(window.location.protocol)) return;
    const now = new Date();
    const today = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();
    let lastDay = null;
    try {
      lastDay = window.localStorage.getItem(VISITOR_DAY_KEY);
    } catch (_) {
      lastDay = null;
    }
    const alreadyCounted = lastDay === today;
    const url = VISITOR_API + (alreadyCounted ? '/get/' : '/hit/') + VISITOR_COUNTER;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), 8000) : 0;
    window
      .fetch(url, { cache: 'no-store', credentials: 'omit', signal: controller ? controller.signal : undefined })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const raw = data ? (data.value !== undefined ? data.value : data.count) : undefined;
        const n = Number(raw);
        if (raw === undefined || raw === null || !Number.isFinite(n) || n < 0) return;
        if (!alreadyCounted) {
          try {
            window.localStorage.setItem(VISITOR_DAY_KEY, today);
          } catch (_) {
            // ignore (private mode etc.)
          }
        }
        visitorCount = Math.floor(n) + VISITOR_COUNT_OFFSET;
        renderVisitorCount();
      })
      .catch(() => {})
      .then(() => {
        if (timer) window.clearTimeout(timer);
      });
  }

  function handleLanguageChanged() {
    if (ensureStateMatchesLanguage()) {
      saveState();
    }
    populateLanguageSelects();
    renderVisitorCount();
    applyLicenseUi();
    renderAll();
    if (currentMainView === 'contact') {
      renderContactQuestionBanner();
    }
    updateContactCharCount();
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
    i18n.setStaticParams(function (lang) {
      return {
        total: getTotalQuestions(lang),
        cats: getActiveCategories(lang).length,
        round: ROUND_SIZE,
        min: CONTACT_MESSAGE_MIN,
      };
    });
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
    if (ensureStateMatchesLanguage()) saveState();

    // Every visit starts on a random question (not the same saved first question each time)
    if (refreshSavedRoundOnOpen()) saveState();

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
    bindLanguageSelects();
    applyLicenseUi();
    renderAll();
    updateContactCharCount();
    loadVisitorCount();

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
