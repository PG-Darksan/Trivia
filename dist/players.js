(function () {
  'use strict';

  const PLAYERS_KEY = 'hirameki-lab.players.v1';
  const CURRENT_PLAYER_KEY = 'hirameki-lab.current-player';
  const BASE_QUIZ_KEY = 'hirameki-lab.quiz.v1';
  const DEFAULT_PLAYER = Object.freeze({ id: 'default', name: 'プレイヤー1' });
  const MAX_NAME_LENGTH = 24;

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

  function loadAdditionalPlayers() {
    const raw = safeRead(window.localStorage, PLAYERS_KEY);
    if (!raw) return [];
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (_) {
      return [];
    }
    if (!Array.isArray(parsed)) return [];

    const seenIds = new Set([DEFAULT_PLAYER.id]);
    const seenNames = new Set([normalizeName(DEFAULT_PLAYER.name)]);
    const valid = [];

    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      if (typeof item.id !== 'string' || typeof item.name !== 'string') continue;
      const id = item.id.trim();
      const name = item.name.trim();
      if (!id || id === DEFAULT_PLAYER.id || seenIds.has(id)) continue;
      if (!name || name.length > MAX_NAME_LENGTH) continue;
      const norm = normalizeName(name);
      if (seenNames.has(norm)) continue;
      seenIds.add(id);
      seenNames.add(norm);
      valid.push({ id, name });
    }
    return valid;
  }

  function getAllPlayers() {
    return [DEFAULT_PLAYER, ...loadAdditionalPlayers()];
  }

  function resolveCurrentPlayer() {
    const players = getAllPlayers();
    const sessionId = safeRead(window.sessionStorage, CURRENT_PLAYER_KEY);
    const localId = safeRead(window.localStorage, CURRENT_PLAYER_KEY);
    const candidateId = sessionId || localId || DEFAULT_PLAYER.id;
    const matched = players.find((p) => p.id === candidateId);
    return matched || DEFAULT_PLAYER;
  }

  function setCurrentPlayerId(id) {
    const okSession = safeWrite(window.sessionStorage, CURRENT_PLAYER_KEY, id);
    const okLocal = safeWrite(window.localStorage, CURRENT_PLAYER_KEY, id);
    return okSession || okLocal;
  }

  const currentPlayer = resolveCurrentPlayer();
  const storageKey =
    currentPlayer.id === DEFAULT_PLAYER.id
      ? BASE_QUIZ_KEY
      : BASE_QUIZ_KEY + '.' + currentPlayer.id;

  function appendControls(container) {
    if (!container) return;

    const players = getAllPlayers();
    const active = players.find((p) => p.id === currentPlayer.id) || DEFAULT_PLAYER;

    const details = document.createElement('details');
    details.className = 'player-details';

    const summary = document.createElement('summary');
    summary.className = 'player-summary';

    const summaryLabel = document.createElement('span');
    summaryLabel.textContent = 'プレイヤー';

    const summaryName = document.createElement('span');
    summaryName.className = 'player-summary-name';
    summaryName.textContent = active.name;

    summary.appendChild(summaryLabel);
    summary.appendChild(summaryName);
    details.appendChild(summary);

    const panel = document.createElement('div');
    panel.className = 'player-panel';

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

    if (players.length > 1) {
      const switchRow = document.createElement('div');
      switchRow.className = 'player-row';

      const switchLabel = document.createElement('label');
      switchLabel.className = 'player-label';
      switchLabel.htmlFor = 'player-select-input';
      switchLabel.textContent = 'プレイヤーを切り替える';

      const select = document.createElement('select');
      select.id = 'player-select-input';
      select.className = 'player-select';

      for (const player of players) {
        const option = document.createElement('option');
        option.value = player.id;
        option.textContent = player.name;
        if (player.id === active.id) {
          option.selected = true;
        }
        select.appendChild(option);
      }

      const switchBtn = document.createElement('button');
      switchBtn.type = 'button';
      switchBtn.className = 'btn btn-secondary btn-sm';
      switchBtn.id = 'player-switch-btn';
      switchBtn.textContent = '切り替える';

      switchBtn.addEventListener('click', function () {
        clearError();
        const latestPlayers = getAllPlayers();
        const targetId = select.value;
        const exists = latestPlayers.some((p) => p.id === targetId);
        const nextId = exists ? targetId : DEFAULT_PLAYER.id;
        if (!setCurrentPlayerId(nextId)) {
          showError('保存領域が利用できないため、プレイヤーを切り替えられません。');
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
    createLabel.textContent = '新しいプレイヤーを追加（24文字まで）';

    const input = document.createElement('input');
    input.id = 'player-create-input';
    input.className = 'player-input';
    input.type = 'text';
    input.maxLength = MAX_NAME_LENGTH;
    input.placeholder = '例: さくら';
    input.autocomplete = 'off';

    const addBtn = document.createElement('button');
    addBtn.type = 'submit';
    addBtn.className = 'btn btn-primary btn-sm';
    addBtn.id = 'player-add-btn';
    addBtn.textContent = '追加して切り替える';

    createForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearError();

      const trimmed = input.value.trim();
      if (!trimmed) {
        showError('プレイヤー名を入力してください。');
        input.focus();
        return;
      }
      if (trimmed.length > MAX_NAME_LENGTH) {
        showError('プレイヤー名は24文字以内で入力してください。');
        input.focus();
        return;
      }

      const latestAdditional = loadAdditionalPlayers();
      const latestAll = [DEFAULT_PLAYER, ...latestAdditional];
      const normalized = normalizeName(trimmed);
      if (latestAll.some((p) => normalizeName(p.name) === normalized)) {
        showError('同じ名前のプレイヤーがすでに登録されています。');
        input.focus();
        return;
      }

      const newPlayer = { id: generateUuid(), name: trimmed };
      const updated = [...latestAdditional, newPlayer];
      const savedList = safeWrite(window.localStorage, PLAYERS_KEY, JSON.stringify(updated));
      const savedCurrent = setCurrentPlayerId(newPlayer.id);
      if (!savedList || !savedCurrent) {
        showError('保存領域が利用できないため、プレイヤーを追加できません。');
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
    currentPlayer: activePlayerSnapshot(currentPlayer),
    appendControls: appendControls,
  };

  function activePlayerSnapshot(player) {
    return Object.freeze({ id: player.id, name: player.name });
  }
})();
