(function () {
  'use strict';

  const QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];
  const QUESTION_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));
  const TOTAL_QUESTIONS = QUESTIONS.length;
  const ROUND_SIZE = 5;
  const MAX_HISTORY = 20;
  const LETTERS = ['A', 'B', 'C', 'D'];
  const INITIAL_ORDER_IDS = ['octopus', 'moon-cycle', 'equator', 'potato', 'piano-hammer'];

  const playersApi = window.quizPlayers || {
    storageKey: 'hirameki-lab.quiz.v1',
    appendControls: function () {},
  };
  const STORAGE_KEY = playersApi.storageKey;

  const dom = {
    brandLink: document.getElementById('brand-link'),
    navQuiz: document.getElementById('nav-quiz'),
    navNotes: document.getElementById('nav-notes'),
    navHistory: document.getElementById('nav-history'),
    navHelp: document.getElementById('nav-help'),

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

    dialogNotes: document.getElementById('dialog-notes'),
    dialogHistory: document.getElementById('dialog-history'),
    dialogHelp: document.getElementById('dialog-help'),
    storageWarning: document.getElementById('storage-warning'),
    notesAnsweredCount: document.getElementById('notes-answered-count'),
    notesPlayerSlot: document.getElementById('notes-player-slot'),
    excludeCheckbox: document.getElementById('exclude-answered-checkbox'),
    notesWrongTitle: document.getElementById('notes-wrong-title'),
    notesWrongList: document.getElementById('notes-wrong-list'),
    historyList: document.getElementById('history-list'),
  };

  const DIALOGS = {
    notes: dom.dialogNotes,
    history: dom.dialogHistory,
    help: dom.dialogHelp,
  };

  let storageAvailable = checkStorageAvailable();
  let lastSyncedRaw = null;
  let state = null;
  let activeDialogName = null;
  let dialogOpener = null;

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

  function getUnansweredQuestions(answers) {
    return QUESTIONS.filter((q) => !Object.prototype.hasOwnProperty.call(answers, q.id));
  }

  function buildNormalRound(answers, excludeAnswered, previousRoundIds) {
    let selectedQuestions = [];

    if (excludeAnswered) {
      const candidates = getUnansweredQuestions(answers);
      if (candidates.length === 0) return null;
      selectedQuestions = fisherYatesShuffle(candidates).slice(0, ROUND_SIZE);
    } else {
      const prevSet = new Set(Array.isArray(previousRoundIds) ? previousRoundIds : []);
      const notInPrev = [];
      const inPrev = [];
      for (const q of QUESTIONS) {
        if (prevSet.has(q.id)) {
          inPrev.push(q);
        } else {
          notInPrev.push(q);
        }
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

    // Invariant: before index must be answered, after index must be unanswered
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

  function parseAndNormalizeState(rawJson) {
    if (!rawJson) {
      return {
        state: {
          round: createInitialRound(),
          practice: null,
          answers: {},
          excludeAnswered: true,
          history: [],
        },
        repaired: false,
      };
    }

    let raw;
    try {
      raw = JSON.parse(rawJson);
    } catch (_) {
      return {
        state: {
          round: createInitialRound(),
          practice: null,
          answers: {},
          excludeAnswered: true,
          history: [],
        },
        repaired: true,
      };
    }

    if (!isPlainObject(raw)) {
      return {
        state: {
          round: createInitialRound(),
          practice: null,
          answers: {},
          excludeAnswered: true,
          history: [],
        },
        repaired: true,
      };
    }

    const excludeAnswered = raw.excludeAnswered === false ? false : true;

    const answers = {};
    if (isPlainObject(raw.answers)) {
      for (const key of Object.keys(raw.answers)) {
        const val = raw.answers[key];
        if (QUESTION_MAP.has(key) && isValidChoiceIndex(val)) {
          answers[key] = val;
        }
      }
    }

    // Legacy backfill: preserve answers present in the most recent normal round if not already in answers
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
      if (excludeAnswered && getUnansweredQuestions(answers).length === 0) {
        round = null;
      } else if (Object.keys(answers).length === 0 && history.length === 0) {
        round = createInitialRound();
      } else {
        round = buildNormalRound(answers, excludeAnswered, []);
      }
    } else {
      round = sanitizeRound(raw.round, false);
      if (!round) {
        if (Object.keys(answers).length === 0 && history.length === 0) {
          round = createInitialRound();
        } else {
          round = buildNormalRound(answers, excludeAnswered, []);
        }
      }
    }

    const practice = raw.practice ? sanitizeRound(raw.practice, true) : null;

    const normalized = {
      round: round,
      practice: practice,
      answers: answers,
      excludeAnswered: excludeAnswered,
      history: history,
    };

    const repaired = JSON.stringify(normalized) !== rawJson;
    return { state: normalized, repaired: repaired };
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

  function updateStorageWarning() {
    dom.storageWarning.hidden = storageAvailable;
  }

  function renderHeaderAndHero(isPractice, activeRound) {
    if (isPractice) {
      dom.heroEyebrowText.textContent = 'PRACTICE MODE';
      dom.heroTitle.textContent = '間違えた問題の復習';
      dom.heroSubtitle.textContent = '通常のスコア・成績を保ったまま、1問ずつ解き直せます。';
      dom.practiceBackBtn.hidden = false;
      dom.scoreLabel.textContent = '復習スコア';
    } else {
      dom.heroEyebrowText.textContent = 'TRIVIA QUIZ';
      dom.heroTitle.textContent = '雑学チャレンジ';
      dom.heroSubtitle.textContent = `全${TOTAL_QUESTIONS}問から、1回最大${ROUND_SIZE}問の腕試し。`;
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

    // Feedback box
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
      dom.nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ';
    } else {
      dom.feedbackBox.hidden = true;
      dom.feedbackBox.classList.remove('is-correct', 'is-wrong');
    }

    // Hint
    dom.hintToggle.setAttribute('aria-expanded', item.hintOpen ? 'true' : 'false');
    dom.hintToggleLabel.textContent = item.hintOpen ? 'ヒントを隠す' : 'ヒントを見る';
    dom.hintBody.hidden = !item.hintOpen;
    dom.hintText.textContent = q.hint;

    // Progress bar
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

      const allCompletedAndExcluded =
        state.excludeAnswered && getUnansweredQuestions(state.answers).length === 0;
      dom.resultCompleteBanner.hidden = !allCompletedAndExcluded;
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
      dom.resultReviewList.appendChild(li);
    });
  }

  function renderCompleteView() {
    const answeredCount = Object.keys(state.answers).length;
    dom.completeHeading.textContent = `全${TOTAL_QUESTIONS}問に回答完了！`;
    dom.completeDesc.textContent = `回答済み ${answeredCount} / ${TOTAL_QUESTIONS} 問。「回答済みも含めて挑戦する」を選ぶと、回答記録を残したまま除外設定をオフにして再開します。`;
  }

  function renderNotesDialog() {
    updateStorageWarning();

    const answeredCount = Object.keys(state.answers).length;
    dom.notesAnsweredCount.textContent = `回答済み ${answeredCount} / ${TOTAL_QUESTIONS} 問`;

    dom.excludeCheckbox.checked = state.excludeAnswered;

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
    state.round = buildNormalRound(state.answers, state.excludeAnswered, prevIds);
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
    state.round = buildNormalRound(state.answers, false, prevIds);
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
    }

    overlay.hidden = false;
    const titleEl = overlay.querySelector('.modal-title');
    focusElement(titleEl || overlay.querySelector('.modal-close'));
  }

  function closeDialog(options) {
    const opts = options || {};
    const restoreFocus = opts.restoreFocus !== false;
    if (!activeDialogName) return;

    const overlay = DIALOGS[activeDialogName];
    if (overlay) overlay.hidden = true;

    const opener = dialogOpener;
    activeDialogName = null;
    dialogOpener = null;

    if (restoreFocus && opener && document.contains(opener)) {
      focusElement(opener);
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

    Object.values(DIALOGS).forEach((overlay) => {
      overlay.addEventListener('click', function (event) {
        if (event.target === overlay) {
          closeDialog({ restoreFocus: true });
        }
      });

      const closeBtn = overlay.querySelector('[data-dialog-close]');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          closeDialog({ restoreFocus: true });
        });
      }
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
    const res = safeGetRaw(STORAGE_KEY);
    const parsed = parseAndNormalizeState(res.ok ? res.value : null);
    state = parsed.state;
    lastSyncedRaw = res.ok ? res.value : null;

    if (res.ok && (res.value === null || parsed.repaired)) {
      saveState();
    }

    mountPlayerControls();
    bindEvents();
    renderAll();
  }

  init();
})();
