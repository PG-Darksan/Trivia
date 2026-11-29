(function () {
  'use strict';

  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));
  const CATEGORIES = Array.from(new Set(QUESTIONS.map((q) => q.category)));
  const TOTAL_QUESTIONS = QUESTIONS.length;
  const ROUND_SIZE = 5;
  const MAX_HISTORY = 20;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const INITIAL_ORDER_IDS = ['octopus', 'moon-cycle', 'equator', 'potato', 'piano-hammer'];

  const playersApi = window.quizPlayers || {
    storageKey: 'hirameki-lab.quiz.v1',
    currentPlayer: { id: 'default', name: 'プレイヤー1', isGuest: true, hasPassword: false },
    appendControls: function () {},
    getRegisteredAccounts: function () { return []; },
  };
  const licenseApi = window.hisatorLicense || null;
  const STORAGE_KEY = playersApi.storageKey;

  const dom = {
    brandLink: document.getElementById('brand-link'),
    navQuiz: document.getElementById('nav-quiz'),
    navNotes: document.getElementById('nav-notes'),
    navHistory: document.getElementById('nav-history'),
    navHelp: document.getElementById('nav-help'),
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
    resultNotesBtn: document.getElementById('result-notes-btn'),
    resultReviewTitle: document.getElementById('result-review-title'),
    resultReviewList: document.getElementById('result-review-list'),

    viewComplete: document.getElementById('view-complete'),
    completeHeading: document.getElementById('complete-heading'),
    completeDesc: document.getElementById('complete-desc'),
    completeIncludeAllBtn: document.getElementById('complete-include-all-btn'),
    completeNotesBtn: document.getElementById('complete-notes-btn'),

    dialogAccount: document.getElementById('dialog-account'),
    accountDialogBody: document.getElementById('account-dialog-body'),
    dialogNotes: document.getElementById('dialog-notes'),
    dialogHistory: document.getElementById('dialog-history'),
    dialogReferences: document.getElementById('dialog-references'),
    dialogHelp: document.getElementById('dialog-help'),
    dialogAdPopup: document.getElementById('dialog-ad-popup'),
    footerAdLink: document.getElementById('footer-ad-link'),
    footerLicenseBtn: document.getElementById('footer-license-btn'),
    adPopupLicenseBtn: document.getElementById('ad-popup-license-btn'),
    adPopupDismissBtn: document.getElementById('ad-popup-dismiss-btn'),
    storageWarning: document.getElementById('storage-warning'),
    notesAnsweredCount: document.getElementById('notes-answered-count'),
    notesPlayerSlot: document.getElementById('notes-player-slot'),
    categoryProgressGrid: document.getElementById('category-progress-grid'),
    excludeCheckbox: document.getElementById('exclude-answered-checkbox'),
    categoryFilterSelect: document.getElementById('category-filter-select'),
    notesWrongTitle: document.getElementById('notes-wrong-title'),
    notesWrongList: document.getElementById('notes-wrong-list'),
    historyList: document.getElementById('history-list'),
  };

  const DIALOGS = {
    account: dom.dialogAccount,
    notes: dom.dialogNotes,
    history: dom.dialogHistory,
    references: dom.dialogReferences,
    help: dom.dialogHelp,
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

  function buildPracticeRound(questionId) {
    if (!QUESTION_MAP.has(questionId)) return null;
    return {
      index: 0,
      finished: false,
      items: [createRoundItem(questionId, true)],
    };
  }

  function sanitizeRound(rawRound, isPractice) {
    if (!isPlainObject(rawRound)) return null;
    if (!Array.isArray(rawRound.items)) return null;

    const len = rawRound.items.length;
    if (isPractice ? len !== 1 : len < 1 || len > ROUND_SIZE) return null;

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

    return {
      index: index,
      finished: finished,
      items: cleanItems,
    };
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
    const categoryFilter =
      typeof raw.categoryFilter === 'string' && CATEGORIES.includes(raw.categoryFilter)
        ? raw.categoryFilter
        : 'all';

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

  function createReferenceRow(question) {
    if (!question || !isValidReference(question.reference)) return null;
    const row = document.createElement('div');
    row.className = 'reference-row';

    const badge = document.createElement('span');
    badge.className = 'reference-badge';
    badge.textContent = '参考文献';

    const link = document.createElement('a');
    link.className = 'reference-link';
    link.href = question.reference.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = question.reference.title;

    row.appendChild(badge);
    row.appendChild(link);
    return row;
  }

  function updateStorageWarning() {
    dom.storageWarning.hidden = storageAvailable;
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

  function renderHeaderAndHero(isPractice, activeRound) {
    renderAccountNavBadges();

    if (isPractice) {
      dom.heroEyebrowText.textContent = 'PRACTICE MODE';
      dom.heroTitle.textContent = '間違えた問題の復習';
      dom.heroSubtitle.textContent = '通常のスコア・成績を保ったまま、1問ずつ解き直せます。';
      dom.practiceBackBtn.hidden = false;
      dom.scoreLabel.textContent = '復習スコア';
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

      if (isValidReference(q.reference)) {
        dom.feedbackReferenceRow.hidden = false;
        dom.feedbackReferenceLink.href = q.reference.url;
        dom.feedbackReferenceLink.textContent = q.reference.title;
      } else {
        dom.feedbackReferenceRow.hidden = true;
      }

      dom.nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ';
    } else {
      dom.feedbackBox.hidden = true;
      dom.feedbackBox.classList.remove('is-correct', 'is-wrong');
      dom.feedbackReferenceRow.hidden = true;
    }

    dom.hintToggle.setAttribute('aria-expanded', item.hintOpen ? 'true' : 'false');
    dom.hintToggleLabel.textContent = item.hintOpen ? 'ヒントを隠す' : 'ヒントを見る';
    dom.hintBody.hidden = !item.hintOpen;
    dom.hintText.textContent = q.hint;

    dom.progressSegments.innerHTML = '';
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

    dom.progressText.textContent = isPractice
      ? '復習 1 / 1 問'
      : `${activeRound.index + 1} / ${activeRound.items.length} 問`;
  }

  function renderResultView(activeRound, isPractice) {
    const score = computeRoundScore(activeRound);
    const total = activeRound.items.length;

    if (isPractice) {
      dom.resultEyebrow.textContent = 'PRACTICE RESULT';
      dom.resultHeading.textContent = score === 1 ? '復習クリア！' : '復習結果';
      dom.resultMessage.textContent =
        score === 1
          ? '正解しました！この問題は「間違えた問題」一覧から外れています。'
          : '今回は不正解でした。解説を確認して、また学習ノートから挑戦できます。';
      dom.resultScoreNum.textContent = String(score);
      dom.resultScoreDen.textContent = `/ ${total} 問正解`;
      dom.resultCompleteBanner.hidden = true;
      dom.retryBtn.hidden = true;
      dom.resultBackQuizBtn.hidden = false;
      dom.resultReviewTitle.textContent = '復習した問題の振り返り';
    } else {
      dom.resultEyebrow.textContent = 'ROUND RESULT';
      dom.resultHeading.textContent = 'ラウンド結果';
      if (score === total) {
        dom.resultMessage.textContent = '全問正解です！素晴らしい知識ですね。';
      } else if (score >= Math.ceil(total * 0.6)) {
        dom.resultMessage.textContent = 'ナイスチャレンジ！間違えた問題は学習ノートから復習できます。';
      } else {
        dom.resultMessage.textContent = 'お疲れさまでした！解説を読んで、学習ノートから解き直してみましょう。';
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
    dom.notesWrongTitle.textContent = `間違えた問題（${wrongIds.length}問）`;
    dom.notesWrongList.innerHTML = '';

    if (wrongIds.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = '現在、間違えた問題はありません。';
      dom.notesWrongList.appendChild(empty);
      return;
    }

    for (const id of wrongIds) {
      const q = QUESTION_MAP.get(id);
      if (!q) continue;
      const prevSelected = state.answers[id];

      const card = document.createElement('div');
      card.className = 'wrong-item';

      const promptP = document.createElement('p');
      promptP.className = 'wrong-item-prompt';
      promptP.textContent = q.prompt.replace(/\n+/g, '');

      const controls = document.createElement('div');
      controls.className = 'wrong-item-controls';

      const retryPracticeBtn = document.createElement('button');
      retryPracticeBtn.type = 'button';
      retryPracticeBtn.className = 'btn btn-secondary btn-sm';
      retryPracticeBtn.textContent = '解き直す';
      retryPracticeBtn.dataset.practiceId = id;
      retryPracticeBtn.addEventListener('click', function () {
        handleStartPractice(id);
      });

      const details = document.createElement('details');
      details.className = 'wrong-details';

      const summary = document.createElement('summary');
      summary.textContent = '前回の回答と解説';

      const body = document.createElement('div');
      body.className = 'wrong-details-body';

      const prevLine = document.createElement('div');
      prevLine.className = 'wrong-detail-wrong';
      prevLine.textContent = '前回の回答：' + q.choices[prevSelected];

      const ansLine = document.createElement('div');
      ansLine.className = 'wrong-detail-correct';
      ansLine.textContent = '正解：' + q.choices[q.answer];

      const expLine = document.createElement('div');
      expLine.textContent = '解説：' + q.explanation;

      body.appendChild(prevLine);
      body.appendChild(ansLine);
      body.appendChild(expLine);

      const refRow = createReferenceRow(q);
      if (refRow) body.appendChild(refRow);

      details.appendChild(summary);
      details.appendChild(body);

      controls.appendChild(retryPracticeBtn);
      controls.appendChild(details);
      card.appendChild(promptP);
      card.appendChild(controls);
      dom.notesWrongList.appendChild(card);
    }
  }

  function renderHistoryDialog() {
    dom.historyList.innerHTML = '';

    if (state.history.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'まだ成績の記録がありません。通常クイズを最後まで回答すると記録されます。';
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

    const badge = document.createElement('span');
    badge.className = 'account-status-badge' + (isLoggedIn ? '' : ' is-guest');
    badge.textContent = isLoggedIn ? 'ログイン中' : 'ゲストモード';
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
    body.appendChild(statusCard);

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
      });
      tabsEl.appendChild(btn);
    }
    body.appendChild(tabsEl);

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

      body.appendChild(form);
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
      if (cp.isGuest && (answeredCount > 0 || state.history.length > 0)) {
        const migLabel = document.createElement('label');
        migLabel.className = 'form-check-row';
        migrateCheck = document.createElement('input');
        migrateCheck.type = 'checkbox';
        migrateCheck.id = 'reg-migrate-guest';
        migrateCheck.checked = true;
        const migText = document.createElement('span');
        migText.textContent = `現在のゲスト記録（回答済み${answeredCount}問）をこのアカウントに引き継ぐ`;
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

      body.appendChild(form);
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

      body.appendChild(form);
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

      body.appendChild(statusBox);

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
        renderAccountDialog();
        const afterMsg = body.querySelector('.auth-message');
        if (afterMsg) {
          afterMsg.className = 'auth-message is-success';
          afterMsg.textContent = `HisatorNotebook ${res.status.plan.toUpperCase()} ライセンスを認証しました！広告を非表示にしました。`;
          afterMsg.hidden = false;
        }
      });

      body.appendChild(form);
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
        const code = await playersApi.encodeTransferCode(state);
        codeArea.value = code;
        setMessage('success', '引き継ぎコードを発行しました。別端末で貼り付けて復元できます。');
      });

      copyBtn.addEventListener('click', async function () {
        if (!codeArea.value) {
          codeArea.value = await playersApi.encodeTransferCode(state);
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
          setMessage('success', 'ファイルを読み込みました。「復元」または「統合」を押してください。');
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
        } else {
          const mergedAnswers = { ...state.answers, ...incoming.answers };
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

      body.appendChild(exportBlock);
      body.appendChild(importBlock);
      body.appendChild(feedbackP);
    }
  }

  function renderAll() {
    const isPractice = Boolean(state.practice);
    const activeRound = isPractice ? state.practice : state.round;

    renderHeaderAndHero(isPractice, activeRound);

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

    if (activeDialogName === 'notes') {
      renderNotesDialog();
    } else if (activeDialogName === 'history') {
      renderHistoryDialog();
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

  function handleStartPractice(questionId) {
    syncFromStorageIfChanged();
    const practiceRound = buildPracticeRound(questionId);
    if (!practiceRound) return;

    state.practice = practiceRound;
    saveState();
    closeDialog({ restoreFocus: false });
    renderAll();
    focusElement(dom.questionPrompt);
  }

  function handleExitPractice() {
    syncFromStorageIfChanged();
    if (!state.practice) return;

    state.practice = null;
    saveState();
    renderAll();
    if (!state.round) {
      focusElement(dom.completeHeading);
    } else if (state.round.finished) {
      focusElement(dom.resultHeading);
    } else {
      focusElement(dom.questionPrompt);
    }
  }

  function handleExcludeToggle(checked) {
    syncFromStorageIfChanged();
    state.excludeAnswered = Boolean(checked);
    saveState();
    renderAll();
  }

  function handleCategoryFilterChange(nextCategory) {
    syncFromStorageIfChanged();
    state.categoryFilter =
      nextCategory === 'all' || CATEGORIES.includes(nextCategory) ? nextCategory : 'all';
    saveState();
    renderAll();
  }

  // Dialog management
  function mountPlayerControls() {
    dom.notesPlayerSlot.innerHTML = '';
    if (typeof playersApi.appendControls === 'function') {
      playersApi.appendControls(dom.notesPlayerSlot);
    }
  }

  function openDialog(name, openerEl) {
    const overlay = DIALOGS[name];
    if (!overlay) return;

    if (activeDialogName && activeDialogName !== name) {
      const currentOverlay = DIALOGS[activeDialogName];
      if (currentOverlay) currentOverlay.hidden = true;
    }

    syncFromStorageIfChanged();
    activeDialogName = name;
    dialogOpener = openerEl || document.activeElement;

    if (name === 'notes') {
      mountPlayerControls();
      renderNotesDialog();
    } else if (name === 'history') {
      renderHistoryDialog();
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

    if (restoreFocus && opener && document.contains(opener)) {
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
      if (state.practice) {
        handleExitPractice();
      }
    });

    dom.navQuiz.addEventListener('click', function () {
      if (activeDialogName) closeDialog({ restoreFocus: false });
      if (state.practice) {
        handleExitPractice();
      }
    });

    document.querySelectorAll('[data-dialog-open]').forEach((btn) => {
      btn.addEventListener('click', function () {
        const name = btn.getAttribute('data-dialog-open');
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
      overlay.addEventListener('click', function (event) {
        if (event.target === overlay) {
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

    dom.resultNotesBtn.addEventListener('click', function () {
      openDialog('notes', dom.resultNotesBtn);
    });
    dom.completeNotesBtn.addEventListener('click', function () {
      openDialog('notes', dom.completeNotesBtn);
    });

    dom.excludeCheckbox.addEventListener('change', function () {
      handleExcludeToggle(dom.excludeCheckbox.checked);
    });

    dom.categoryFilterSelect.addEventListener('change', function () {
      handleCategoryFilterChange(dom.categoryFilterSelect.value);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && activeDialogName) {
        event.preventDefault();
        closeDialog({ restoreFocus: true });
        return;
      }

      if (activeDialogName) return;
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
      lastSyncedRaw = res.value;
      renderAll();
    });
  }

  function init() {
    populateCategoryFilterOptions();

    const res = safeGetRaw(STORAGE_KEY);
    const parsed = parseAndNormalizeState(res.ok ? res.value : null);
    state = parsed.state;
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

    mountPlayerControls();
    bindEvents();
    applyLicenseUi();
    renderAll();
  }

  init();
})();
