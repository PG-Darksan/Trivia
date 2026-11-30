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
  const CONTACT_CATEGORY_META = Object.freeze({
    'question-error': { label: '問題の誤り・誤字の報告', apiCategory: 'bug' },
    bug: { label: 'アプリの不具合・バグ報告', apiCategory: 'bug' },
    request: { label: '問題のリクエスト・機能要望', apiCategory: 'request' },
    other: { label: 'その他のお問い合わせ', apiCategory: 'other' },
  });

  const QUESTION_SEARCH_INDEX = QUESTIONS.map((q, idx) => {
    const num = idx + 1;
    const numPadded = String(num).padStart(3, '0');
    const searchText = [
      String(num),
      numPadded,
      'no.' + num,
      'no.' + numPadded,
      q.id,
      q.category,
      q.prompt,
      ...(Array.isArray(q.choices) ? q.choices : []),
      q.explanation || '',
      q.hint || '',
    ]
      .join(' ')
      .toLowerCase();
    return { question: q, index: idx, number: num, searchText: searchText };
  });

  const playersApi = window.quizPlayers || {
    storageKey: 'hirameki-lab.quiz.v1',
    currentPlayer: { id: 'default', name: 'プレイヤー1', isGuest: true, hasPassword: false },
    appendControls: function () {},
    getRegisteredAccounts: function () { return []; },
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
    dialogReview: document.getElementById('dialog-review'),
    dialogReferences: document.getElementById('dialog-references'),
    dialogHelp: document.getElementById('dialog-help'),
    dialogContact: document.getElementById('dialog-contact'),
    dialogAdPopup: document.getElementById('dialog-ad-popup'),
    footerAdLink: document.getElementById('footer-ad-link'),
    footerLicenseBtn: document.getElementById('footer-license-btn'),
    footerCatalogBtn: document.getElementById('footer-catalog-btn'),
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
  };

  const DIALOGS = {
    account: dom.dialogAccount,
    review: dom.dialogReview,
    references: dom.dialogReferences,
    help: dom.dialogHelp,
    contact: dom.dialogContact,
    ad: dom.dialogAdPopup,
  };

  let storageAvailable = checkStorageAvailable();
  let lastSyncedRaw = null;
  let state = null;
  let activeDialogName = null;
  let dialogOpener = null;
  let accountActiveTab = playersApi.currentPlayer && playersApi.currentPlayer.hasPassword ? 'profile' : 'login';
  let pendingAdPopup = false;
  let currentAdIsPreview = false;
  let currentMainView = 'quiz';
  let practiceOrigin = null;
  let catalogReturnContext = null;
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

  function getQuestionReferences(question) {
    if (!question) return [];
    const list = [];
    if (isValidReference(question.reference)) {
      list.push(question.reference);
    }
    if (Array.isArray(question.references)) {
      for (const ref of question.references) {
        if (isValidReference(ref)) list.push(ref);
      }
    }
    return list;
  }

  function getQuestionVideos(question) {
    if (!question || !Array.isArray(question.videos)) return [];
    return question.videos.filter(isValidReference);
  }

  function appendReferenceEntries(container, question) {
    const refs = getQuestionReferences(question);
    const videos = getQuestionVideos(question);
    if (refs.length === 0 && videos.length === 0) return false;

    const appendItem = (badgeText, badgeClass, item) => {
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
      container.appendChild(entry);
    };

    for (const ref of refs) {
      appendItem('参考文献', 'reference-badge', ref);
    }
    for (const video of videos) {
      appendItem('YouTube動画', 'reference-badge is-video', video);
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

    if (dom.footerAdLink) {
      dom.footerAdLink.hidden = adFree;
    }
    if (dom.footerLicenseBtn) {
      dom.footerLicenseBtn.textContent = adFree
        ? `Hisator ${lic.plan.toUpperCase()}（広告非表示）`
        : '広告非表示';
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
    const cp = playersApi.currentPlayer || { name: 'プレイヤー1', isGuest: true, hasPassword: false };
    const lic = getLicenseStatus();
    const isLoggedIn = Boolean(cp.hasPassword);
    const label = isLoggedIn ? cp.name : 'ログイン';
    dom.accountLabels.forEach((el) => {
      el.textContent = label;
    });
    [dom.navAccount, dom.navAccountMobile].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle('is-logged-in', isLoggedIn || lic.isAdFree);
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
    if (dom.navQuiz) {
      dom.navQuiz.classList.toggle('is-active', !isCatalog);
      if (!isCatalog) dom.navQuiz.setAttribute('aria-current', 'page');
      else dom.navQuiz.removeAttribute('aria-current');
    }
    if (dom.navCatalog) {
      dom.navCatalog.classList.toggle('is-active', isCatalog);
      if (isCatalog) dom.navCatalog.setAttribute('aria-current', 'page');
      else dom.navCatalog.removeAttribute('aria-current');
    }

    if (isCatalog) {
      dom.heroEyebrowText.textContent = 'QUESTION CATALOG';
      dom.heroTitle.textContent = '問題一覧';
      dom.heroSubtitle.textContent = `全${TOTAL_QUESTIONS}問・${CATEGORIES.length}ジャンルを検索・絞り込みして確認できます。`;
      setPracticeBackButtonLabel('クイズに戻る');
      dom.practiceBackBtn.hidden = false;
      dom.scoreCard.hidden = false;
      dom.scoreLabel.textContent = '回答済み';
      dom.scoreValue.textContent = String(Object.keys(state.answers).length);
      dom.scoreTotal.textContent = '/ ' + String(TOTAL_QUESTIONS);
      return;
    }

    if (isPractice) {
      if (practiceOrigin === 'catalog') {
        dom.heroEyebrowText.textContent = 'SINGLE QUESTION';
        dom.heroTitle.textContent = 'ピックアップ挑戦';
        dom.heroSubtitle.textContent = '通常のスコア・成績を保ったまま、問題一覧から選んだ1問に挑戦しています。';
        setPracticeBackButtonLabel('問題一覧に戻る');
        dom.scoreLabel.textContent = '挑戦スコア';
      } else {
        const count = activeRound ? activeRound.items.length : 1;
        dom.heroEyebrowText.textContent = 'REVIEW MODE';
        dom.heroTitle.textContent = '間違えた問題の復習';
        dom.heroSubtitle.textContent =
          count > 1
            ? `通常のスコアを保ったまま、間違えた${count}問を続けて復習しています。`
            : '通常のスコアを保ったまま、間違えた問題を1問ずつ解き直せます。';
        setPracticeBackButtonLabel('クイズに戻る');
        dom.scoreLabel.textContent = '復習スコア';
      }
      dom.practiceBackBtn.hidden = false;
    } else {
      dom.heroEyebrowText.textContent = 'TRIVIA QUIZ';
      dom.heroTitle.textContent = '雑学チャレンジ';
      const filterSuffix =
        state.categoryFilter && state.categoryFilter !== 'all'
          ? `（出題設定：${state.categoryFilter}）`
          : '';
      dom.heroSubtitle.textContent = `全${TOTAL_QUESTIONS}問から、1回最大${ROUND_SIZE}問の腕試し。${filterSuffix}`;
      dom.practiceBackBtn.hidden = true;
      dom.scoreLabel.textContent = 'スコア';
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

    dom.questionNumber.textContent = formatQuestionNumber(activeRound.index);
    dom.questionCategoryText.textContent = q.category;
    dom.questionPrompt.textContent = q.prompt;
    dom.questionArt.src = './art/' + q.art + '.png';
    dom.questionArt.alt = q.category + 'の挿絵';

    dom.answerHeading.textContent = answered
      ? isCorrect
        ? '正解です！'
        : '残念、不正解です'
      : '答えを選んでください';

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
      labelEl.textContent = q.choices[origIdx];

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
      dom.feedbackBadge.textContent = isCorrect ? '✓ 正解' : '× 不正解';

      const correctDisplayIdx = item.order.indexOf(q.answer);
      const correctPrefix = correctDisplayIdx >= 0 ? LETTERS[correctDisplayIdx] + ' ' : '';
      dom.feedbackAnswerLine.textContent = isCorrect
        ? `正解：${correctPrefix}${q.choices[q.answer]}`
        : `正解は「${correctPrefix}${q.choices[q.answer]}」です`;

      dom.feedbackExplanation.textContent = q.explanation;

      dom.feedbackReferenceRow.innerHTML = '';
      if (appendReferenceEntries(dom.feedbackReferenceRow, q)) {
        dom.feedbackReferenceRow.hidden = false;
      } else {
        dom.feedbackReferenceRow.hidden = true;
      }

      dom.nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ';
    } else {
      dom.feedbackBox.hidden = true;
      dom.feedbackBox.classList.remove('is-correct', 'is-wrong');
      dom.feedbackReferenceRow.innerHTML = '';
      dom.feedbackReferenceRow.hidden = true;
    }

    dom.hintToggle.setAttribute('aria-expanded', item.hintOpen ? 'true' : 'false');
    dom.hintToggleLabel.textContent = item.hintOpen ? 'ヒントを隠す' : 'ヒントを見る';
    dom.hintBody.hidden = !item.hintOpen;
    dom.hintText.textContent = q.hint;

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
            `第${idx + 1}問: ${segAnswered ? '出題中・回答済み' : '出題中'}`
          );
        } else if (segAnswered) {
          seg.classList.add('is-answered');
          seg.dataset.state = 'answered';
          seg.setAttribute('aria-label', `第${idx + 1}問: 回答済み`);
        } else {
          seg.dataset.state = 'unanswered';
          seg.setAttribute('aria-label', `第${idx + 1}問: 未回答`);
        }

        if (segCurrent && segAnswered) {
          seg.classList.add('is-answered');
        }

        dom.progressSegments.appendChild(seg);
      });
    }

    dom.progressText.textContent = isPractice
      ? `${practiceOrigin === 'catalog' ? 'ピックアップ' : '復習'} ${activeRound.index + 1} / ${activeRound.items.length} 問`
      : `${activeRound.index + 1} / ${activeRound.items.length} 問`;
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
          ? '正解！'
          : '挑戦結果'
        : score === total
          ? total > 1
            ? '全問復習クリア！'
            : '復習クリア！'
          : '復習結果';
      dom.resultMessage.textContent = fromCatalog
        ? score === 1
          ? '正解しました！回答記録を更新しました。'
          : '今回は不正解でした。解説を確認して、また問題一覧や復習から挑戦できます。'
        : score === total
          ? total > 1
            ? `全${total}問に正解しました！これらの問題は「復習」一覧から外れています。`
            : '正解しました！この問題は「復習」一覧から外れています。'
          : score > 0
            ? `${total}問中 ${score}問に正解しました！正解した問題は「復習」一覧から外れています。`
            : '今回は不正解でした。解説を確認して、また「復習」から挑戦できます。';
      dom.resultScoreNum.textContent = String(score);
      dom.resultScoreDen.textContent = `/ ${total} 問正解`;
      dom.resultCompleteBanner.hidden = true;
      dom.retryBtn.hidden = true;
      dom.resultBackQuizBtn.hidden = false;
      dom.resultBackQuizBtn.textContent = fromCatalog ? '問題一覧に戻る' : '通常クイズに戻る';
      if (dom.resultReviewBtn) {
        dom.resultReviewBtn.hidden = wrongCountNow === 0;
        dom.resultReviewBtn.textContent = `残りの間違いを復習（${wrongCountNow}問）`;
      }
      dom.resultReviewTitle.textContent = fromCatalog
        ? '挑戦した問題の振り返り'
        : '復習した問題の振り返り';
    } else {
      dom.resultEyebrow.textContent = 'ROUND RESULT';
      dom.resultHeading.textContent = 'ラウンド結果';
      if (score === total) {
        dom.resultMessage.textContent = '全問正解です！素晴らしい知識ですね。';
      } else if (score >= Math.ceil(total * 0.6)) {
        dom.resultMessage.textContent = 'ナイスチャレンジ！間違えた問題は「復習」から解き直せます。';
      } else {
        dom.resultMessage.textContent = 'お疲れさまでした！解説を読んで、「復習」から解き直してみましょう。';
      }
      dom.resultScoreNum.textContent = String(score);
      dom.resultScoreDen.textContent = `/ ${total} 問正解`;

      const remaining = getUnansweredQuestions(state.answers, state.categoryFilter).length;
      const allCompletedAndExcluded = state.excludeAnswered && remaining === 0;
      dom.resultCompleteBanner.hidden = !allCompletedAndExcluded;
      if (allCompletedAndExcluded) {
        const scopeLabel =
          state.categoryFilter === 'all'
            ? `全${TOTAL_QUESTIONS}問`
            : `「${state.categoryFilter}」の全問題`;
        dom.resultCompleteTitle.textContent = `${scopeLabel}に回答済みです！`;
      }
      dom.retryBtn.hidden = allCompletedAndExcluded;
      dom.resultBackQuizBtn.hidden = true;
      if (dom.resultReviewBtn) {
        dom.resultReviewBtn.hidden = wrongCountNow === 0;
        dom.resultReviewBtn.textContent = `間違えた問題を復習（${wrongCountNow}問）`;
      }
      dom.resultReviewTitle.textContent = '全問の振り返り';
    }

    dom.resultReviewList.innerHTML = '';
    activeRound.items.forEach((item, idx) => {
      const q = QUESTION_MAP.get(item.id);
      if (!q) return;
      const isCorrect = item.selected === q.answer;

      const li = document.createElement('li');
      li.className = 'review-item ' + (isCorrect ? 'is-correct' : 'is-wrong');

      const head = document.createElement('div');
      head.className = 'review-item-head';

      const qnum = document.createElement('span');
      qnum.className = 'review-qnum';
      qnum.textContent = formatQuestionNumber(idx);

      const cat = document.createElement('span');
      cat.className = 'review-category';
      cat.textContent = q.category;

      const judge = document.createElement('span');
      judge.className = 'review-judge ' + (isCorrect ? 'is-correct' : 'is-wrong');
      judge.textContent = isCorrect ? '✓ 正解' : '× 不正解';

      head.appendChild(qnum);
      head.appendChild(cat);
      head.appendChild(judge);

      const promptEl = document.createElement('p');
      promptEl.className = 'review-prompt';
      promptEl.textContent = q.prompt;

      const answersEl = document.createElement('div');
      answersEl.className = 'review-answers';

      if (!isCorrect && isValidChoiceIndex(item.selected)) {
        const chosenSpan = document.createElement('span');
        chosenSpan.className = 'review-answer-chosen';
        chosenSpan.textContent = 'あなたの回答：' + q.choices[item.selected];
        answersEl.appendChild(chosenSpan);
      }

      const correctSpan = document.createElement('span');
      correctSpan.className = 'review-answer-correct';
      correctSpan.textContent = '正解：' + q.choices[q.answer];
      answersEl.appendChild(correctSpan);

      const expEl = document.createElement('p');
      expEl.className = 'review-explanation';
      expEl.textContent = q.explanation;

      li.appendChild(head);
      li.appendChild(promptEl);
      li.appendChild(answersEl);
      li.appendChild(expEl);

      const refRow = createReferenceRow(q);
      if (refRow) li.appendChild(refRow);

      dom.resultReviewList.appendChild(li);
    });
  }

  function renderCompleteView() {
    const answeredCount = Object.keys(state.answers).length;
    const scopeLabel =
      state.categoryFilter === 'all'
        ? `全${TOTAL_QUESTIONS}問`
        : `「${state.categoryFilter}」の全問題`;
    dom.completeHeading.textContent = `${scopeLabel}に回答完了！`;
    dom.completeDesc.textContent = `回答済み ${answeredCount} / ${TOTAL_QUESTIONS} 問。「回答済みも含めて挑戦する」を選ぶと、回答記録を残したまま除外設定をオフにして再開します。`;
  }

  function populateCategoryFilterOptions() {
    dom.categoryFilterSelect.innerHTML = '';
    const allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.textContent = `すべてのジャンル（全${TOTAL_QUESTIONS}問）`;
    dom.categoryFilterSelect.appendChild(allOpt);

    for (const cat of CATEGORIES) {
      const count = QUESTIONS.filter((q) => q.category === cat).length;
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = `${cat}（${count}問）`;
      dom.categoryFilterSelect.appendChild(opt);
    }
  }

  function renderNotesDialog() {
    updateStorageWarning();

    const answeredCount = Object.keys(state.answers).length;
    dom.notesAnsweredCount.textContent = `回答済み ${answeredCount} / ${TOTAL_QUESTIONS} 問`;

    // Category progress breakdown
    dom.categoryProgressGrid.innerHTML = '';
    for (const cat of CATEGORIES) {
      const catQuestions = QUESTIONS.filter((q) => q.category === cat);
      let catAnswered = 0;
      for (const q of catQuestions) {
        if (Object.prototype.hasOwnProperty.call(state.answers, q.id)) catAnswered += 1;
      }
      const pct = catQuestions.length ? Math.round((catAnswered / catQuestions.length) * 100) : 0;

      const card = document.createElement('div');
      card.className = 'cat-prog-item';
      card.innerHTML = '';

      const top = document.createElement('div');
      top.className = 'cat-prog-top';
      const nameSpan = document.createElement('span');
      nameSpan.textContent = cat;
      const cntSpan = document.createElement('span');
      cntSpan.textContent = `${catAnswered} / ${catQuestions.length}`;
      top.appendChild(nameSpan);
      top.appendChild(cntSpan);

      const bar = document.createElement('div');
      bar.className = 'cat-prog-bar';
      const fill = document.createElement('div');
      fill.className = 'cat-prog-fill';
      fill.style.width = `${pct}%`;
      bar.appendChild(fill);

      card.appendChild(top);
      card.appendChild(bar);
      dom.categoryProgressGrid.appendChild(card);
    }

    dom.excludeCheckbox.checked = state.excludeAnswered;
    dom.categoryFilterSelect.value = state.categoryFilter || 'all';

    const wrongIds = getWrongQuestionIds();
    if (dom.notesWrongTitle) {
      dom.notesWrongTitle.textContent = `間違えた問題（${wrongIds.length}問）`;
    }
    if (dom.notesOpenReviewBtn) {
      dom.notesOpenReviewBtn.textContent =
        wrongIds.length > 0 ? `復習を開く（${wrongIds.length}問）` : '復習を開く';
    }
    renderHistoryList();
  }

  function renderHistoryList() {
    if (!dom.historyList) return;
    dom.historyList.innerHTML = '';

    if (state.history.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'まだラウンドの記録がありません。通常クイズを最後まで回答すると記録されます。';
      dom.historyList.appendChild(empty);
      return;
    }

    for (const entry of state.history) {
      const row = document.createElement('div');
      row.className = 'history-item';

      const dateEl = document.createElement('span');
      dateEl.className = 'history-date';
      dateEl.textContent = formatDateTime(entry.date);

      const scoreEl = document.createElement('span');
      scoreEl.className = 'history-score';
      scoreEl.textContent = `${entry.score} / ${entry.total} 問正解`;

      row.appendChild(dateEl);
      row.appendChild(scoreEl);
      dom.historyList.appendChild(row);
    }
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

  function renderReviewDialog() {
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
        allOpt.textContent = `すべてのジャンル（${allWrongIds.length}問）`;
        dom.reviewCategorySelect.appendChild(allOpt);
        for (const cat of CATEGORIES) {
          const cnt = catCounts.get(cat);
          if (!cnt) continue;
          const opt = document.createElement('option');
          opt.value = cat;
          opt.textContent = `${cat}（${cnt}問）`;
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
        dom.reviewWrongCount.textContent = `間違えた問題：${filteredIds.length}問（${reviewCategoryFilter} ／ 全体 ${allWrongIds.length}問）`;
      } else {
        dom.reviewWrongCount.textContent = `間違えた問題：${allWrongIds.length}問`;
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
            dom.reviewStart5Btn.textContent = `まとめて復習（最大${ROUND_SIZE}問）`;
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
              ? 'この1問を復習する'
              : `すべて続けて復習（全${filteredIds.length}問）`;
        }
      }
    }

    dom.reviewWrongList.innerHTML = '';

    if (filteredIds.length === 0) {
      const box = document.createElement('div');
      box.className = 'wrong-empty-box';

      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent =
        '現在、間違えた問題はありません。クイズに挑戦して間違えた問題があると、ここに自動で集まります。';
      box.appendChild(empty);

      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.className = 'btn btn-primary btn-sm';
      goBtn.textContent = 'クイズに挑戦する';
      goBtn.addEventListener('click', function () {
        closeDialog({ restoreFocus: false });
        currentMainView = 'quiz';
        renderAll();
      });
      box.appendChild(goBtn);

      dom.reviewWrongList.appendChild(box);
      return;
    }

    const frag = document.createDocumentFragment();
    for (const id of filteredIds) {
      const q = QUESTION_MAP.get(id);
      if (!q) continue;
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
      catSpan.textContent = q.category;
      badges.appendChild(catSpan);

      const retryPracticeBtn = document.createElement('button');
      retryPracticeBtn.type = 'button';
      retryPracticeBtn.className = 'btn btn-primary btn-sm';
      retryPracticeBtn.textContent = '解き直す';
      retryPracticeBtn.dataset.practiceId = id;
      retryPracticeBtn.addEventListener('click', function () {
        handleStartPractice(id, { origin: 'review' });
      });

      head.appendChild(badges);
      head.appendChild(retryPracticeBtn);

      const promptP = document.createElement('p');
      promptP.className = 'wrong-item-prompt';
      promptP.textContent = q.prompt.replace(/\n+/g, '');

      const prevP = document.createElement('p');
      prevP.className = 'wrong-item-prev';
      prevP.textContent = '前回の回答：' + q.choices[prevSelected];

      const details = document.createElement('details');
      details.className = 'wrong-details';

      const summary = document.createElement('summary');
      summary.textContent = '正解・解説・参考文献を見る';

      const body = document.createElement('div');
      body.className = 'wrong-details-body';

      const ansLine = document.createElement('div');
      ansLine.className = 'wrong-detail-correct';
      ansLine.textContent = '正解：' + q.choices[q.answer];

      const expLine = document.createElement('div');
      expLine.textContent = '解説：' + q.explanation;

      body.appendChild(ansLine);
      body.appendChild(expLine);

      const footer = document.createElement('div');
      footer.className = 'catalog-details-footer';

      const refRow = createReferenceRow(q);
      if (refRow) footer.appendChild(refRow);

      const reportBtn = document.createElement('button');
      reportBtn.type = 'button';
      reportBtn.className = 'catalog-report-btn';
      reportBtn.textContent = 'この問題について問い合わせ';
      reportBtn.addEventListener('click', function () {
        openContactDialog({ question: q, openerEl: reportBtn });
      });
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

  // Account & Transfer Dialog Renderer
  function renderAccountDialog() {
    const body = dom.accountDialogBody;
    body.innerHTML = '';

    const cp = playersApi.currentPlayer || { id: 'default', name: 'プレイヤー1', isGuest: true, hasPassword: false };
    const isLoggedIn = Boolean(cp.hasPassword);
    const answeredCount = Object.keys(state.answers).length;
    const wrongCount = getWrongQuestionIds().length;

    // Status Card
    const statusCard = document.createElement('div');
    statusCard.className = 'account-status-card';

    const statusHead = document.createElement('div');
    statusHead.className = 'account-status-head';

    // Legacy passwordless "simple player" profile (not the default guest)
    const isSimplePlayer = !isLoggedIn && !cp.isGuest;

    const badge = document.createElement('span');
    badge.className = 'account-status-badge' + (isLoggedIn ? '' : ' is-guest');
    badge.textContent = isLoggedIn ? 'ログイン中' : isSimplePlayer ? '簡易プレイヤー' : 'ゲストモード';
    statusHead.appendChild(badge);

    if (isLoggedIn) {
      const logoutBtn = document.createElement('button');
      logoutBtn.type = 'button';
      logoutBtn.className = 'btn btn-danger btn-sm';
      logoutBtn.id = 'account-logout-btn';
      logoutBtn.textContent = 'ログアウト';
      logoutBtn.addEventListener('click', function () {
        playersApi.logoutToGuest();
      });
      statusHead.appendChild(logoutBtn);
    }

    const nameP = document.createElement('p');
    nameP.className = 'account-status-name';
    nameP.textContent = cp.name;

    const metaP = document.createElement('p');
    metaP.className = 'account-status-meta';
    metaP.textContent = `回答済み ${answeredCount} / ${TOTAL_QUESTIONS} 問 ・ 間違えた問題 ${wrongCount} 問 ・ 成績 ${state.history.length} 件`;

    statusCard.appendChild(statusHead);
    statusCard.appendChild(nameP);
    statusCard.appendChild(metaP);

    // Switcher between the guest and legacy passwordless profiles. It used to live in the
    // removed Study Notes dialog; without it, those profiles' records were unreachable.
    const passwordlessPlayers =
      !isLoggedIn &&
      typeof playersApi.getPasswordlessPlayers === 'function' &&
      typeof playersApi.switchToPasswordlessPlayer === 'function'
        ? playersApi.getPasswordlessPlayers()
        : [];
    if (passwordlessPlayers.length > 1) {
      const switchRow = document.createElement('div');
      switchRow.className = 'account-player-switch';

      const switchLabel = document.createElement('label');
      switchLabel.className = 'genre-filter-label';
      switchLabel.htmlFor = 'account-player-select';
      switchLabel.textContent = 'この端末のプレイヤーを切り替える（パスワードなし）';

      const switchSelect = document.createElement('select');
      switchSelect.id = 'account-player-select';
      switchSelect.className = 'genre-filter-select';
      for (const p of passwordlessPlayers) {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.isGuest ? `${p.name}（ゲスト）` : p.name;
        if (p.id === cp.id) opt.selected = true;
        switchSelect.appendChild(opt);
      }

      const switchBtn = document.createElement('button');
      switchBtn.type = 'button';
      switchBtn.className = 'btn btn-secondary btn-sm';
      switchBtn.id = 'account-player-switch-btn';
      switchBtn.textContent = '切り替える';

      const switchError = document.createElement('p');
      switchError.className = 'player-error';
      switchError.setAttribute('role', 'alert');
      switchError.hidden = true;

      switchBtn.addEventListener('click', function () {
        if (switchSelect.value === cp.id) return;
        const res = playersApi.switchToPasswordlessPlayer(switchSelect.value);
        if (res && !res.ok) {
          switchError.textContent = res.error;
          switchError.hidden = false;
        }
      });

      switchRow.appendChild(switchLabel);
      switchRow.appendChild(switchSelect);
      switchRow.appendChild(switchBtn);
      switchRow.appendChild(switchError);
      statusCard.appendChild(switchRow);
    }

    const topArea = document.createElement('div');
    topArea.className = 'account-dialog-top';
    topArea.appendChild(statusCard);

    // Tabs
    const tabList = isLoggedIn
      ? [
          { id: 'profile', label: 'アカウント設定' },
          { id: 'license', label: 'ライセンス' },
          { id: 'transfer', label: '引き継ぎ・バックアップ' },
          { id: 'login', label: '別アカウントへ切替' },
          { id: 'register', label: '新規登録' },
        ]
      : [
          { id: 'login', label: 'ログイン' },
          { id: 'register', label: '新規登録' },
          { id: 'license', label: 'ライセンス' },
          { id: 'transfer', label: '引き継ぎ・バックアップ' },
        ];

    if (!tabList.some((t) => t.id === accountActiveTab)) {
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

    if (accountActiveTab === 'login') {
      const form = document.createElement('form');
      form.className = 'auth-form';
      form.noValidate = true;

      const accounts = playersApi.getRegisteredAccounts ? playersApi.getRegisteredAccounts() : [];
      if (accounts.length > 0) {
        const chipsRow = document.createElement('div');
        chipsRow.className = 'auth-chips';
        const hintSpan = document.createElement('span');
        hintSpan.textContent = 'この端末の登録済みID:';
        chipsRow.appendChild(hintSpan);
        for (const acc of accounts) {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'auth-chip';
          chip.textContent = acc.name;
          chip.addEventListener('click', function () {
            userInput.value = acc.name;
            passInput.focus();
          });
          chipsRow.appendChild(chip);
        }
        form.appendChild(chipsRow);
      }

      const userField = document.createElement('div');
      userField.className = 'form-field';
      const userLabel = document.createElement('label');
      userLabel.className = 'form-label';
      userLabel.htmlFor = 'login-username';
      userLabel.textContent = 'ユーザーID';
      const userInput = document.createElement('input');
      userInput.id = 'login-username';
      userInput.className = 'form-input';
      userInput.type = 'text';
      userInput.maxLength = 24;
      userInput.autocomplete = 'username';
      userInput.placeholder = '登録したユーザーID';
      userField.appendChild(userLabel);
      userField.appendChild(userInput);

      const passField = document.createElement('div');
      passField.className = 'form-field';
      const passLabel = document.createElement('label');
      passLabel.className = 'form-label';
      passLabel.htmlFor = 'login-password';
      passLabel.textContent = 'パスワード';
      const passInput = document.createElement('input');
      passInput.id = 'login-password';
      passInput.className = 'form-input';
      passInput.type = 'password';
      passInput.autocomplete = 'current-password';
      passInput.placeholder = 'パスワード';
      passField.appendChild(passLabel);
      passField.appendChild(passInput);

      const remLabel = document.createElement('label');
      remLabel.className = 'form-check-row';
      const remCheck = document.createElement('input');
      remCheck.type = 'checkbox';
      remCheck.id = 'login-remember';
      remCheck.checked = true;
      const remText = document.createElement('span');
      remText.textContent = '次回以降もログイン状態を保持する';
      remLabel.appendChild(remCheck);
      remLabel.appendChild(remText);

      const submitBtn = document.createElement('button');
      submitBtn.type = 'submit';
      submitBtn.className = 'btn btn-primary';
      submitBtn.id = 'login-submit-btn';
      submitBtn.textContent = 'ログインする';

      form.appendChild(userField);
      form.appendChild(passField);
      form.appendChild(remLabel);
      form.appendChild(feedbackP);
      form.appendChild(submitBtn);

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        submitBtn.disabled = true;
        const res = await playersApi.loginAccount({
          username: userInput.value,
          password: passInput.value,
          remember: remCheck.checked,
        });
        submitBtn.disabled = false;
        if (!res.ok) {
          setMessage('error', res.error);
          return;
        }
        window.location.reload();
      });

      tabPanel.appendChild(form);
    } else if (accountActiveTab === 'register') {
      const form = document.createElement('form');
      form.className = 'auth-form';
      form.noValidate = true;

      const userField = document.createElement('div');
      userField.className = 'form-field';
      const userLabel = document.createElement('label');
      userLabel.className = 'form-label';
      userLabel.htmlFor = 'reg-username';
      userLabel.textContent = 'ユーザーID（24文字まで）';
      const userInput = document.createElement('input');
      userInput.id = 'reg-username';
      userInput.className = 'form-input';
      userInput.type = 'text';
      userInput.maxLength = 24;
      userInput.autocomplete = 'username';
      userInput.placeholder = '例: taro_quiz';
      userField.appendChild(userLabel);
      userField.appendChild(userInput);

      const passField = document.createElement('div');
      passField.className = 'form-field';
      const passLabel = document.createElement('label');
      passLabel.className = 'form-label';
      passLabel.htmlFor = 'reg-password';
      passLabel.textContent = 'パスワード（4文字以上）';
      const passInput = document.createElement('input');
      passInput.id = 'reg-password';
      passInput.className = 'form-input';
      passInput.type = 'password';
      passInput.autocomplete = 'new-password';
      passInput.placeholder = '4文字以上で設定';
      passField.appendChild(passLabel);
      passField.appendChild(passInput);

      const confirmField = document.createElement('div');
      confirmField.className = 'form-field';
      const confirmLabel = document.createElement('label');
      confirmLabel.className = 'form-label';
      confirmLabel.htmlFor = 'reg-password-confirm';
      confirmLabel.textContent = 'パスワード（確認用）';
      const confirmInput = document.createElement('input');
      confirmInput.id = 'reg-password-confirm';
      confirmInput.className = 'form-input';
      confirmInput.type = 'password';
      confirmInput.autocomplete = 'new-password';
      confirmInput.placeholder = 'もう一度入力';
      confirmField.appendChild(confirmLabel);
      confirmField.appendChild(confirmInput);

      let migrateCheck = null;
      if (!isLoggedIn && (answeredCount > 0 || state.history.length > 0)) {
        const migLabel = document.createElement('label');
        migLabel.className = 'form-check-row';
        migrateCheck = document.createElement('input');
        migrateCheck.type = 'checkbox';
        migrateCheck.id = 'reg-migrate-guest';
        migrateCheck.checked = true;
        const migText = document.createElement('span');
        migText.textContent = `現在の${isSimplePlayer ? 'プレイヤー' : 'ゲスト'}記録（回答済み${answeredCount}問）をこのアカウントに引き継ぐ`;
        migLabel.appendChild(migrateCheck);
        migLabel.appendChild(migText);
        form.appendChild(userField);
        form.appendChild(passField);
        form.appendChild(confirmField);
        form.appendChild(migLabel);
      } else {
        form.appendChild(userField);
        form.appendChild(passField);
        form.appendChild(confirmField);
      }

      const submitBtn = document.createElement('button');
      submitBtn.type = 'submit';
      submitBtn.className = 'btn btn-primary';
      submitBtn.id = 'reg-submit-btn';
      submitBtn.textContent = 'アカウントを作成してログイン';

      form.appendChild(feedbackP);
      form.appendChild(submitBtn);

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (passInput.value !== confirmInput.value) {
          setMessage('error', '確認用パスワードが一致しません。');
          return;
        }
        submitBtn.disabled = true;
        const res = await playersApi.registerAccount({
          username: userInput.value,
          password: passInput.value,
          migrateGuest: Boolean(migrateCheck && migrateCheck.checked),
          remember: true,
        });
        submitBtn.disabled = false;
        if (!res.ok) {
          setMessage('error', res.error);
          return;
        }
        window.location.reload();
      });

      tabPanel.appendChild(form);
    } else if (accountActiveTab === 'profile') {
      const form = document.createElement('form');
      form.className = 'auth-form';
      form.noValidate = true;

      const title = document.createElement('h3');
      title.className = 'transfer-title';
      title.textContent = 'パスワード変更';
      form.appendChild(title);

      const curField = document.createElement('div');
      curField.className = 'form-field';
      const curLabel = document.createElement('label');
      curLabel.className = 'form-label';
      curLabel.htmlFor = 'pw-current';
      curLabel.textContent = '現在のパスワード';
      const curInput = document.createElement('input');
      curInput.id = 'pw-current';
      curInput.className = 'form-input';
      curInput.type = 'password';
      curInput.autocomplete = 'current-password';
      curField.appendChild(curLabel);
      curField.appendChild(curInput);

      const newField = document.createElement('div');
      newField.className = 'form-field';
      const newLabel = document.createElement('label');
      newLabel.className = 'form-label';
      newLabel.htmlFor = 'pw-new';
      newLabel.textContent = '新しいパスワード（4文字以上）';
      const newInput = document.createElement('input');
      newInput.id = 'pw-new';
      newInput.className = 'form-input';
      newInput.type = 'password';
      newInput.autocomplete = 'new-password';
      newField.appendChild(newLabel);
      newField.appendChild(newInput);

      const saveBtn = document.createElement('button');
      saveBtn.type = 'submit';
      saveBtn.className = 'btn btn-primary btn-sm';
      saveBtn.id = 'pw-change-btn';
      saveBtn.textContent = 'パスワードを更新する';

      form.appendChild(curField);
      form.appendChild(newField);
      form.appendChild(feedbackP);
      form.appendChild(saveBtn);

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        saveBtn.disabled = true;
        const res = await playersApi.changePassword({
          currentPassword: curInput.value,
          newPassword: newInput.value,
        });
        saveBtn.disabled = false;
        if (!res.ok) {
          setMessage('error', res.error);
          return;
        }
        curInput.value = '';
        newInput.value = '';
        setMessage('success', 'パスワードを更新しました。');
      });

      tabPanel.appendChild(form);
    } else if (accountActiveTab === 'license') {
      const lic = getLicenseStatus();
      const statusBox = document.createElement('div');
      statusBox.className = 'license-status-card' + (lic.isAdFree ? ' is-pro' : '');

      const head = document.createElement('div');
      head.className = 'license-status-head';

      const planBadge = document.createElement('span');
      planBadge.className = 'license-plan-badge';
      planBadge.id = 'license-plan-badge';
      planBadge.textContent = lic.isAdFree
        ? `✓ HisatorNotebook ${lic.plan.toUpperCase()} 認証済み`
        : 'Free（未認証）';
      head.appendChild(planBadge);

      if (lic.isAdFree) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn btn-danger btn-sm';
        clearBtn.id = 'license-clear-btn';
        clearBtn.textContent = 'ライセンス解除';
        clearBtn.addEventListener('click', function () {
          if (licenseApi) licenseApi.clearLicense();
        });
        head.appendChild(clearBtn);
      }

      const desc = document.createElement('p');
      desc.className = 'license-status-desc';
      if (lic.isAdFree) {
        desc.textContent = '広告非表示が有効です。フッター広告および1時間ごとの広告ポップアップは表示されません。';
      } else if (lic.reason === 'expired') {
        desc.textContent = '登録されていたライセンスの有効期限が切れたため、広告表示に戻りました。新しいトークンを認証してください。';
      } else {
        desc.textContent = 'HisatorNotebook の Pro 版以上（Pro / Max）の署名付きライセンストークンを認証すると、広告がすべて非表示になります。';
      }

      statusBox.appendChild(head);
      statusBox.appendChild(desc);

      const metaList = document.createElement('ul');
      metaList.className = 'license-meta-list';
      if (lic.isAdFree) {
        if (lic.sub) {
          const liSub = document.createElement('li');
          liSub.textContent = 'ライセンス保持者：' + lic.sub;
          metaList.appendChild(liSub);
        }
        const liExp = document.createElement('li');
        liExp.textContent = lic.exp
          ? '有効期限：' + formatDateTime(lic.exp * 1000)
          : '有効期限：無期限';
        metaList.appendChild(liExp);

        const liSig = document.createElement('li');
        liSig.textContent = '検証方式：ECDSA P-256 公開鍵署名検証済み';
        metaList.appendChild(liSig);
      } else if (licenseApi) {
        const nextAt = licenseApi.getNextAdAt();
        if (nextAt) {
          const mins = Math.max(0, Math.ceil((nextAt - Date.now()) / 60000));
          const liNext = document.createElement('li');
          liNext.id = 'license-next-ad-info';
          liNext.textContent =
            mins === 0
              ? '次回の広告ポップアップ：まもなく表示されます（1時間間隔）'
              : `次回の広告ポップアップまで：約 ${mins} 分（1時間間隔）`;
          metaList.appendChild(liNext);
        }
      }
      if (metaList.children.length > 0) {
        statusBox.appendChild(metaList);
      }

      if (!lic.isAdFree && licenseApi) {
        const previewWrap = document.createElement('div');
        previewWrap.style.marginTop = '10px';
        const previewBtn = document.createElement('button');
        previewBtn.type = 'button';
        previewBtn.className = 'btn btn-secondary btn-sm';
        previewBtn.id = 'ad-preview-btn';
        previewBtn.textContent = '1時間ごとの広告ポップアップをプレビュー';
        previewBtn.addEventListener('click', function () {
          licenseApi.triggerAdPreview();
        });
        previewWrap.appendChild(previewBtn);
        statusBox.appendChild(previewWrap);
      }

      tabPanel.appendChild(statusBox);

      const form = document.createElement('form');
      form.className = 'auth-form';
      form.noValidate = true;

      const tokenField = document.createElement('div');
      tokenField.className = 'form-field';
      const tokenLabel = document.createElement('label');
      tokenLabel.className = 'form-label';
      tokenLabel.htmlFor = 'license-token-input';
      tokenLabel.textContent = 'HisatorNotebook ライセンストークン（HNLIC1....）';
      const tokenInput = document.createElement('textarea');
      tokenInput.id = 'license-token-input';
      tokenInput.className = 'form-textarea';
      tokenInput.placeholder = 'HNLIC1.eyJ2ZXIiOjEs...';
      tokenField.appendChild(tokenLabel);
      tokenField.appendChild(tokenInput);

      const verifyBtn = document.createElement('button');
      verifyBtn.type = 'submit';
      verifyBtn.className = 'btn btn-primary';
      verifyBtn.id = 'license-verify-btn';
      verifyBtn.textContent = 'ライセンスを認証して広告を非表示にする';

      form.appendChild(tokenField);
      form.appendChild(feedbackP);
      form.appendChild(verifyBtn);

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (!licenseApi) {
          setMessage('error', 'ライセンス検証モジュールが読み込まれていません。');
          return;
        }
        verifyBtn.disabled = true;
        const res = await licenseApi.applyToken(tokenInput.value);
        verifyBtn.disabled = false;
        if (!res.ok) {
          setMessage('error', res.error || 'ライセンス認証に失敗しました。');
          return;
        }
        if (activeDialogName === 'account' && accountActiveTab === 'license') {
          const afterMsg = body.querySelector('.auth-message');
          if (afterMsg) {
            afterMsg.className = 'auth-message is-success';
            afterMsg.textContent = `HisatorNotebook ${res.status.plan.toUpperCase()} ライセンスを認証しました！広告を非表示にしました。`;
            afterMsg.hidden = false;
          }
        }
      });

      tabPanel.appendChild(form);
    } else if (accountActiveTab === 'transfer') {
      // Export section
      const exportBlock = document.createElement('div');
      exportBlock.className = 'transfer-block';

      const expTitle = document.createElement('h3');
      expTitle.className = 'transfer-title';
      expTitle.textContent = '進行状況を書き出す（別端末へ引き継ぎ）';

      const expDesc = document.createElement('p');
      expDesc.className = 'transfer-desc';
      expDesc.textContent = '現在のアカウントの回答記録・成績・途中経過を引き継ぎコードまたはJSONファイルとして保存できます。';

      const codeArea = document.createElement('textarea');
      codeArea.id = 'transfer-export-code';
      codeArea.className = 'form-textarea';
      codeArea.readOnly = true;
      codeArea.placeholder = '「引き継ぎコードを発行」を押すとここに表示されます';

      const expBtnRow = document.createElement('div');
      expBtnRow.className = 'transfer-btn-row';

      const genBtn = document.createElement('button');
      genBtn.type = 'button';
      genBtn.className = 'btn btn-primary btn-sm';
      genBtn.id = 'transfer-generate-btn';
      genBtn.textContent = '引き継ぎコードを発行';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-secondary btn-sm';
      copyBtn.id = 'transfer-copy-btn';
      copyBtn.textContent = 'コードをコピー';

      const dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.className = 'btn btn-secondary btn-sm';
      dlBtn.id = 'transfer-download-btn';
      dlBtn.textContent = 'JSONファイルを保存';

      genBtn.addEventListener('click', async function () {
        try {
          const code = await playersApi.encodeTransferCode(state);
          codeArea.value = code;
          setMessage('success', '引き継ぎコードを発行しました。別端末で貼り付けて復元できます。');
        } catch (_) {
          setMessage('error', '引き継ぎコードの発行に失敗しました。JSONファイルの保存をお試しください。');
        }
      });

      copyBtn.addEventListener('click', async function () {
        try {
          if (!codeArea.value) {
            codeArea.value = await playersApi.encodeTransferCode(state);
          }
        } catch (_) {
          setMessage('error', '引き継ぎコードの発行に失敗しました。JSONファイルの保存をお試しください。');
          return;
        }
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(codeArea.value);
          } else {
            codeArea.select();
            document.execCommand('copy');
          }
          setMessage('success', '引き継ぎコードをクリップボードにコピーしました。');
        } catch (_) {
          codeArea.select();
          setMessage('error', '自動コピーに失敗しました。枠内を選択して手動でコピーしてください。');
        }
      });

      dlBtn.addEventListener('click', function () {
        const payload = {
          version: 1,
          app: 'hirameki-lab',
          exportedAt: Date.now(),
          accountName: cp.name,
          data: state,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const safeName = cp.name.replace(/[^a-zA-Z0-9_-]/g, '_') || 'player';
        const d = new Date();
        const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
        a.href = url;
        a.download = `hirameki-lab-${safeName}-${stamp}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setMessage('success', 'バックアップファイル（JSON）を保存しました。');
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
      impTitle.textContent = '進行状況を読み込む（復元・統合）';

      const impDesc = document.createElement('p');
      impDesc.className = 'transfer-desc';
      impDesc.textContent = '別端末で発行した引き継ぎコード、または保存したJSONファイルを読み込みます。';

      const impArea = document.createElement('textarea');
      impArea.id = 'transfer-import-input';
      impArea.className = 'form-textarea';
      impArea.placeholder = 'HLAB1Z-... または JSON テキストを貼り付け';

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
          setMessage('success', 'ファイルを読み込みました。「復元」または「統合」を押してください。');
        };
        reader.onerror = function () {
          fileInput.value = '';
          setMessage('error', 'ファイルの読み込みに失敗しました。ファイル内容をご確認のうえ再度お試しください。');
        };
        reader.readAsText(file);
      });

      const impBtnRow = document.createElement('div');
      impBtnRow.className = 'transfer-btn-row';

      const replaceBtn = document.createElement('button');
      replaceBtn.type = 'button';
      replaceBtn.className = 'btn btn-primary btn-sm';
      replaceBtn.id = 'transfer-restore-btn';
      replaceBtn.textContent = '上書き復元する';

      const mergeBtn = document.createElement('button');
      mergeBtn.type = 'button';
      mergeBtn.className = 'btn btn-secondary btn-sm';
      mergeBtn.id = 'transfer-merge-btn';
      mergeBtn.textContent = '現在の記録と統合する';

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
          const mergedAnswers = { ...state.answers };
          for (const qid of Object.keys(incoming.answers)) {
            const q = QUESTION_MAP.get(qid);
            const curAns = mergedAnswers[qid];
            const incAns = incoming.answers[qid];
            if (curAns === undefined || (q && curAns !== q.answer && incAns === q.answer)) {
              mergedAnswers[qid] = incAns;
            }
          }
          const seenDates = new Set();
          const mergedHistory = [...state.history, ...incoming.history]
            .sort((a, b) => b.date - a.date)
            .filter((item) => {
              const key = `${item.date}:${item.score}:${item.total}`;
              if (seenDates.has(key)) return false;
              seenDates.add(key);
              return true;
            })
            .slice(0, MAX_HISTORY);
          state.answers = mergedAnswers;
          state.history = mergedHistory;
        }
        saveState();
        renderAll();
        renderAccountDialog();
        const afterMsg = body.querySelector('.auth-message');
        if (afterMsg) {
          afterMsg.className = 'auth-message is-success';
          afterMsg.textContent =
            mode === 'replace'
              ? `進行状況を復元しました（回答済み ${Object.keys(state.answers).length} 問）。`
              : `進行状況を統合しました（回答済み ${Object.keys(state.answers).length} 問）。`;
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
    return String(raw || '')
      .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
      .trim()
      .toLowerCase();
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

    for (const entry of QUESTION_SEARCH_INDEX) {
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
      allText.textContent = 'すべて';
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
        labelSpan.textContent = cat;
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
        dom.catalogCount.textContent = `該当する問題がありません（全${TOTAL_QUESTIONS}問）`;
      } else {
        dom.catalogCount.textContent = `該当 ${totalMatched} 問中 ${startIdx + 1}〜${endIdx} 問を表示（全${TOTAL_QUESTIONS}問）`;
      }
    }

    dom.catalogList.innerHTML = '';
    if (totalMatched === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'catalog-empty';

      const emptyText = document.createElement('p');
      emptyText.textContent = '条件に一致する問題が見つかりませんでした。';
      emptyBox.appendChild(emptyText);

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-secondary btn-sm';
      resetBtn.textContent = '絞り込みをリセット';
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
        catEl.textContent = q.category;

        const statusEl = document.createElement('span');
        statusEl.className =
          'catalog-status' +
          (status === 'correct' ? ' is-correct' : status === 'wrong' ? ' is-wrong' : '');
        statusEl.textContent =
          status === 'correct' ? '✓ 正解済み' : status === 'wrong' ? '× 不正解' : '未回答';

        badges.appendChild(numEl);
        badges.appendChild(catEl);
        badges.appendChild(statusEl);

        const solveBtn = document.createElement('button');
        solveBtn.type = 'button';
        solveBtn.className = 'btn btn-secondary btn-sm catalog-solve-btn';
        solveBtn.textContent = status === 'unanswered' ? 'この問題を解く' : '解き直す';
        solveBtn.addEventListener('click', function () {
          handleStartPractice(q.id, { origin: 'catalog' });
        });

        head.appendChild(badges);
        head.appendChild(solveBtn);

        const promptP = document.createElement('p');
        promptP.className = 'catalog-prompt';
        promptP.textContent = q.prompt.replace(/\n+/g, '');

        const details = document.createElement('details');
        details.className = 'catalog-details';
        if (catalogState.revealAll) {
          details.open = true;
        }

        const summary = document.createElement('summary');
        summary.textContent = '選択肢・答え・解説を見る';

        const detailsBody = document.createElement('div');
        detailsBody.className = 'catalog-details-body';

        const choicesGrid = document.createElement('div');
        choicesGrid.className = 'catalog-choices-grid';
        q.choices.forEach((choiceText, cIdx) => {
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
            tag.textContent = '✓ 正解';
            cEl.appendChild(tag);
          } else if (isUserWrong) {
            const tag = document.createElement('span');
            tag.className = 'catalog-choice-tag';
            tag.textContent = '前回の回答';
            cEl.appendChild(tag);
          }

          choicesGrid.appendChild(cEl);
        });
        detailsBody.appendChild(choicesGrid);

        if (q.hint) {
          const hintP = document.createElement('p');
          hintP.className = 'catalog-hint-line';
          hintP.textContent = 'ヒント：' + q.hint;
          detailsBody.appendChild(hintP);
        }

        const expP = document.createElement('p');
        expP.className = 'catalog-explanation';
        expP.textContent = '解説：' + q.explanation;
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
        reportBtn.textContent = 'この問題について問い合わせ';
        reportBtn.addEventListener('click', function () {
          openContactDialog({ question: q, openerEl: reportBtn });
        });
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
        prevBtn.textContent = '前へ';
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
        nextBtn.textContent = '次へ';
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

  // Contact (お問い合わせ → HisatorNotebook 開発者モード受信箱)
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
    const promptFlat = contactContextQuestion.prompt.replace(/\n+/g, '');
    const clipped = promptFlat.length > 44 ? promptFlat.slice(0, 44) + '…' : promptFlat;
    dom.contactQuestionSummary.textContent = `${noPrefix}（${contactContextQuestion.category}）「${clipped}」`;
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

    if (dom.contactName && !dom.contactName.value.trim()) {
      const cp = playersApi.currentPlayer;
      if (cp && cp.hasPassword && cp.name) {
        dom.contactName.value = cp.name;
      }
    }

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

  function openContactDialog(options) {
    const opts = options || {};
    prepareContactDialog({ question: opts.question || null });
    openDialog('contact', opts.openerEl || document.activeElement);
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
      setContactFeedback('error', 'お名前（ニックネーム可）を入力してください。');
      focusElement(dom.contactName);
      return;
    }
    if (!emailValue) {
      setContactFeedback('error', '返信先メールアドレスを入力してください。');
      focusElement(dom.contactEmail);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setContactFeedback('error', '正しい形式のメールアドレスを入力してください。');
      focusElement(dom.contactEmail);
      return;
    }
    const catMeta = CONTACT_CATEGORY_META[categoryKey];
    if (!catMeta) {
      setContactFeedback('error', 'お問い合わせの種類を選択してください。');
      focusElement(dom.contactCategory);
      return;
    }
    if (!messageValue) {
      setContactFeedback('error', 'お問い合わせ内容を入力してください。');
      focusElement(dom.contactMessage);
      return;
    }
    if (messageValue.length < CONTACT_MESSAGE_MIN) {
      setContactFeedback('error', `お問い合わせ内容は${CONTACT_MESSAGE_MIN}文字以上で入力してください。`);
      focusElement(dom.contactMessage);
      return;
    }
    if (messageValue.length > CONTACT_MESSAGE_MAX) {
      setContactFeedback('error', `お問い合わせ内容は${CONTACT_MESSAGE_MAX}文字以内で入力してください。`);
      focusElement(dom.contactMessage);
      return;
    }

    const metaLines = [
      '[アプリ] ひらめきラボ — 雑学チャレンジ',
      `[種別] ${catMeta.label}`,
    ];
    let targetSummaryText = '';
    if (contactContextQuestion) {
      const qNo = QUESTION_INDEX_MAP.get(contactContextQuestion.id);
      const noLabel = qNo ? `${formatCatalogNumber(qNo)} / ` : '';
      const shortPrompt = contactContextQuestion.prompt.replace(/\n+/g, '');
      targetSummaryText = `${noLabel}${contactContextQuestion.category}「${shortPrompt}」`;
      metaLines.push(
        `[対象問題] ${noLabel}id:${contactContextQuestion.id}（${contactContextQuestion.category}） ${shortPrompt}`
      );
    }
    const lic = getLicenseStatus();
    if (lic && lic.plan) {
      metaLines.push(`[ライセンス] ${String(lic.plan).toUpperCase()}`);
    }
    const cp = playersApi.currentPlayer;
    if (cp && cp.hasPassword && cp.name) {
      metaLines.push(`[ユーザーID] ${cp.name}`);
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
      dom.contactSubmitBtn.textContent = '送信中...';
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
            `送信先：HisatorNotebook 開発者モード受信箱`,
            `種類：${catMeta.label}`,
            `返信先：${emailValue}`,
          ];
          if (targetSummaryText) {
            lines.push(`対象問題：${targetSummaryText}`);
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
        setContactFeedback(
          'error',
          '送信回数の上限に達しました。1時間ほど時間を空けてから再度お試しください。'
        );
      } else if (response.status === 413) {
        setContactFeedback(
          'error',
          '送信内容が長すぎます。メッセージを短くして再度お試しください。'
        );
      } else if (response.status === 400 && data && data.error === 'invalid email') {
        setContactFeedback('error', '正しい形式のメールアドレスを入力してください。');
        focusElement(dom.contactEmail);
      } else {
        setContactFeedback(
          'error',
          '送信に失敗しました。しばらく時間を空けて再度お試しください。'
        );
      }
    } catch (err) {
      if (err && err.name === 'AbortError') {
        setContactFeedback(
          'error',
          '通信がタイムアウトしました。ネットワーク環境を確認して再度お試しください。'
        );
      } else {
        setContactFeedback(
          'error',
          '通信エラーが発生しました。インターネット接続を確認して再度お試しください。'
        );
      }
    } finally {
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      contactSubmitting = false;
      if (dom.contactSubmitBtn) {
        dom.contactSubmitBtn.disabled = false;
        dom.contactSubmitBtn.textContent = '送信する';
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

    if (currentMainView === 'catalog') {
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

    if (activeDialogName === 'review') {
      renderReviewDialog();
    } else if (activeDialogName === 'account') {
      renderAccountDialog();
    }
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
    if (currentMainView === 'catalog') {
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

    if (name === 'review') {
      renderReviewDialog();
    } else if (name === 'account') {
      renderAccountDialog();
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

  function showAdPopupDialog(options) {
    const preview = Boolean(options && options.preview);
    if (!preview && getLicenseStatus().isAdFree) return;

    if (activeDialogName && activeDialogName !== 'ad') {
      if (preview) {
        closeDialog({ restoreFocus: false, suppressPendingAd: true });
      } else {
        pendingAdPopup = true;
        return;
      }
    }
    if (activeDialogName === 'ad') return;

    currentAdIsPreview = preview;
    if (dom.adPopupDismissBtn) {
      dom.adPopupDismissBtn.textContent = preview
        ? '閉じる（プレビュー）'
        : '閉じる（1時間後に再表示）';
    }
    openDialog('ad', document.activeElement);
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
        openContactDialog({ question: q, openerEl: dom.feedbackReportBtn });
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
        const name = btn.getAttribute('data-dialog-open');
        if (name === 'contact') {
          openContactDialog({ question: null, openerEl: btn });
          return;
        }
        openDialog(name, btn);
      });
    });

    document.querySelectorAll('[data-open-license]').forEach((btn) => {
      btn.addEventListener('click', function () {
        accountActiveTab = 'license';
        openDialog('account', btn);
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
        openDialog('review', dom.resultReviewBtn);
      });
    }
    if (dom.reviewCategorySelect) {
      dom.reviewCategorySelect.addEventListener('change', function () {
        reviewCategoryFilter = dom.reviewCategorySelect.value || 'all';
        renderReviewDialog();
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

      if (activeDialogName) return;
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
      if (playersApi.currentPlayerKey && event.key === playersApi.currentPlayerKey) {
        window.location.reload();
        return;
      }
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

  function init() {
    const res = safeGetRaw(STORAGE_KEY);
    const parsed = parseAndNormalizeState(res.ok ? res.value : null);
    state = parsed.state;
    practiceOrigin = (state.practice && state.practice.origin) || null;
    lastSyncedRaw = res.ok ? res.value : null;

    if (res.ok && (res.value === null || parsed.repaired)) {
      saveState();
    }

    if (licenseApi) {
      licenseApi.setAdTriggerHandler(function (opts) {
        showAdPopupDialog(opts);
      });
      licenseApi.onChange(function () {
        applyLicenseUi();
      });
    }

    bindEvents();
    applyLicenseUi();
    renderAll();
  }

  init();
})();
