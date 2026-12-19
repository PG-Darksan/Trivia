// Bespoke animated SVG scenes for category: seiyuu (Voice Actors)
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  function sineWavePath(x1, x2, y0, amp, freq, phase, step = 6) {
    let d = '';
    for (let x = x1; x <= x2; x += step) {
      const env = Math.sin(((x - x1) / Math.max(1, x2 - x1)) * Math.PI);
      const y = y0 + Math.sin((x - x1) * freq + phase) * amp * (0.35 + 0.65 * env);
      d += (x === x1 ? 'M' : 'L') + `${x.toFixed(1)},${y.toFixed(1)} `;
    }
    return d;
  }

  function jaggedWavePath(x1, x2, y0, amp, freq, phase, step = 7) {
    let d = '';
    for (let x = x1; x <= x2; x += step) {
      const env = Math.sin(((x - x1) / Math.max(1, x2 - x1)) * Math.PI);
      const s = Math.sin((x - x1) * freq + phase);
      const tri = Math.asin(s) * (2 / Math.PI);
      const y = y0 + tri * amp * (0.3 + 0.7 * env);
      d += (x === x1 ? 'M' : 'L') + `${x.toFixed(1)},${y.toFixed(1)} `;
    }
    return d;
  }

  // ==================== 1. NOZAWA MASAKO: 3+1 VOICES FROM ONE STUDIO MIC ====================
  window.registerScene('nozawa_three_voices', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const activeTurn = Math.floor(lt * 1.45) % (b1 > 0.4 ? 4 : 3);
    const micPulse = 0.7 + 0.3 * Math.sin(lt * 5.2);
    const dashOff = (-(lt * 38) % 24).toFixed(1);

    const tracks = [
      { name: '孫悟空', sub: '元気・まっすぐ', y: 66, amp: 14, freq: 0.058, spd: -6.2, col: '#FB923C', bp: beatProg(anim, 0, 0.00) },
      { name: '孫悟飯', sub: '誠実・知的', y: 144, amp: 11, freq: 0.048, spd: -4.8, col: '#38BDF8', bp: beatProg(anim, 0, 0.12) },
      { name: '孫悟天', sub: '無邪気・高め', y: 222, amp: 12, freq: 0.082, spd: -7.5, col: '#34D399', bp: beatProg(anim, 0, 0.24) },
      { name: '父・バーダック', sub: '渋く重厚＋α！', y: 300, amp: 15, freq: 0.034, spd: -3.6, col: '#F472B6', bp: b1 },
    ];

    let rowsSvg = '';
    tracks.forEach((tr, i) => {
      const isSpeaking = i === activeTurn && tr.bp > 0.3;
      const waveD = i === 3
        ? jaggedWavePath(336, 566, tr.y, tr.amp * (isSpeaking ? 1.25 : 0.78), tr.freq, lt * tr.spd)
        : sineWavePath(336, 566, tr.y, tr.amp * (isSpeaking ? 1.28 : 0.78), tr.freq, lt * tr.spd);
      rowsSvg += `<g opacity="${(0.14 + 0.86 * tr.bp).toFixed(3)}">
        <path d="M132 184 C156 184 156 ${tr.y} 174 ${tr.y}" fill="none" stroke="${tr.col}" stroke-width="${isSpeaking ? 4.4 : 2.8}" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" opacity="${(0.45 + 0.55 * tr.bp).toFixed(2)}"/>
        <rect x="174" y="${tr.y - 31}" width="406" height="62" rx="16" fill="${isSpeaking ? 'rgba(255,255,255,0.12)' : 'rgba(18,12,38,0.9)'}" stroke="${isSpeaking ? '#FFDA4D' : tr.col}" stroke-width="${isSpeaking ? 3.4 : 2.3}"/>
        <circle cx="192" cy="${tr.y}" r="${isSpeaking ? 7.5 : 5}" fill="${tr.col}"/>
        <text x="208" y="${tr.y - 5}" fill="#FFFFFF" font-size="17" font-weight="900">${esc(tr.name)}</text>
        <text x="208" y="${tr.y + 17}" fill="${tr.col}" font-size="12.5" font-weight="800">${esc(tr.sub)}</text>
        <path d="${waveD}" fill="none" stroke="${tr.col}" stroke-width="${isSpeaking ? 4.4 : 3.2}" stroke-linecap="round"/>
      </g>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="nozawaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#FFDA4D" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="12" y="14" width="576" height="330" rx="22" fill="rgba(22,14,44,0.92)" stroke="rgba(251,146,60,0.45)" stroke-width="2.6"/>

      <!-- Left Studio Microphone Hub -->
      <circle cx="82" cy="184" r="68" fill="url(#nozawaGlow)"/>
      <circle cx="82" cy="184" r="${(48 + 8 * micPulse).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.2" opacity="${(0.65 - 0.35 * micPulse).toFixed(2)}"/>
      <g transform="translate(82,182)">
        <!-- Mic stand -->
        <line x1="0" y1="34" x2="0" y2="86" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/>
        <line x1="-26" y1="86" x2="26" y2="86" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
        <!-- Shock mount cradle -->
        <path d="M-26 6 A26 26 0 0 0 26 6" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Condenser capsule -->
        <rect x="-17" y="-44" width="34" height="54" rx="17" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>
        <line x1="-11" y1="-28" x2="11" y2="-28" stroke="#0F172A" stroke-width="2.6"/>
        <line x1="-11" y1="-18" x2="11" y2="-18" stroke="#0F172A" stroke-width="2.6"/>
        <line x1="-11" y1="-8" x2="11" y2="-8" stroke="#0F172A" stroke-width="2.6"/>
        <!-- ON AIR dot -->
        <circle cx="0" cy="48" r="5" fill="#FB7185" opacity="${micPulse.toFixed(2)}"/>
      </g>
      <rect x="26" y="40" width="112" height="30" rx="15" fill="#FFDA4D"/>
      <text x="82" y="60" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">1本のマイク</text>
      <text x="82" y="294" text-anchor="middle" fill="#FDE68A" font-size="14" font-weight="900">野沢雅子</text>
      <text x="82" y="314" text-anchor="middle" fill="#CBD5E1" font-size="12.5" font-weight="800">別撮りなし！</text>

      ${rowsSvg}

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">別撮りなし！1人で親子3役＋父まで連続掛け合い</text>
    </svg>`;
  });

  // ==================== 2. KATO MIDORI: SAZAE-SAN ACROSS 3 JAPANESE ERAS ====================
  window.registerScene('kato_sazae_eras', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const waveD = sineWavePath(38, 562, 108, 14, 0.045, -lt * 4.4);
    const glow = 0.65 + 0.35 * Math.sin(lt * 3.8);

    const eras = [
      { label: '昭和', years: '1969〜', x: 118, col: '#FB923C', bp: beatProg(anim, 0, 0.00) },
      { label: '平成', years: '1989〜', x: 300, col: '#38BDF8', bp: beatProg(anim, 0, 0.14) },
      { label: '令和', years: '2019〜現役', x: 482, col: '#FFDA4D', bp: beatProg(anim, 0, 0.28) },
    ];

    let eraNodes = '';
    eras.forEach((e) => {
      const sc = 0.78 + 0.22 * easeOutBack(e.bp);
      eraNodes += `<g transform="translate(${e.x},176) scale(${sc.toFixed(3)})" opacity="${(0.2 + 0.8 * e.bp).toFixed(3)}">
        <circle cx="0" cy="0" r="46" fill="rgba(18,12,38,0.96)" stroke="${e.col}" stroke-width="4"/>
        <circle cx="0" cy="0" r="37" fill="${e.col}" fill-opacity="0.18"/>
        <text x="0" y="-2" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">${esc(e.label)}</text>
        <text x="0" y="21" text-anchor="middle" fill="${e.col}" font-size="13" font-weight="900">${esc(e.years)}</text>
      </g>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="328" rx="22" fill="rgba(22,14,44,0.92)" stroke="rgba(255,218,77,0.5)" stroke-width="2.8"/>

      <!-- Top continuous Sunday 18:30 broadcast signal -->
      <rect x="36" y="30" width="174" height="32" rx="16" fill="#FB923C"/>
      <text x="123" y="52" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">毎週日曜 18:30</text>
      <rect x="382" y="30" width="182" height="32" rx="16" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="2"/>
      <text x="473" y="51" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">初回キャストで現役</text>

      <path d="${waveD}" fill="none" stroke="rgba(255,218,77,0.3)" stroke-width="9" stroke-linecap="round"/>
      <path d="${waveD}" fill="none" stroke="#FFDA4D" stroke-width="3.8" stroke-linecap="round"/>

      <!-- Connecting ribbon across 3 eras -->
      <line x1="118" y1="176" x2="${(118 + 364 * b0).toFixed(1)}" y2="176" stroke="#FFDA4D" stroke-width="6" stroke-linecap="round"/>
      ${eraNodes}

      <!-- Bottom iconic catchphrase plaque (Beat 1) -->
      <g transform="translate(300,284) scale(${(0.84 + 0.16 * easeOutBack(b1)).toFixed(3)}) translate(-300,-284)" opacity="${(0.18 + 0.82 * b1).toFixed(3)}">
        <rect x="44" y="244" width="512" height="78" rx="20" fill="#FFFDF7" stroke="#FFDA4D" stroke-width="4"/>
        <circle cx="88" cy="283" r="22" fill="#FB923C" opacity="${glow.toFixed(2)}"/>
        <polygon points="82,273 82,293 99,283" fill="#FFFFFF"/>
        <text x="322" y="278" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">「来週もまた見てくださいね」</text>
        <text x="322" y="306" text-anchor="middle" fill="#B45309" font-size="15.5" font-weight="900">日本の日曜夕方を包む半世紀超の安心感</text>
      </g>

      <rect x="14" y="352" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">昭和・平成・令和の3時代を貫く変わらぬサザエの声</text>
    </svg>`;
  });

  // ==================== 3. MATSUOKA YOSHITSUGU: HAND-TO-EAR STANCE + 10,175 WORDS COUNTER ====================
  window.registerScene('matsuoka_10175_words', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const countVal = Math.round(10175 * easeOutCubic(b1));
    const countStr = countVal.toLocaleString('en-US');
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.0);
    const eqHeights = [0, 1, 2, 3, 4, 5, 6].map((i) => 12 + Math.abs(Math.sin(lt * 5.2 + i * 0.9)) * 34 * (0.3 + 0.7 * b1));

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left Panel: Single-hand-to-ear recording stance (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="14" y="16" width="270" height="324" rx="22" fill="rgba(22,14,44,0.94)" stroke="#38BDF8" stroke-width="3"/>
        <rect x="34" y="30" width="230" height="32" rx="16" fill="#38BDF8"/>
        <text x="149" y="52" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">片手を耳にあてる収録術</text>

        <!-- Studio Mic on left of stance -->
        <line x1="66" y1="168" x2="66" y2="240" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
        <line x1="44" y1="240" x2="88" y2="240" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
        <rect x="54" y="130" width="24" height="38" rx="12" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="2.5"/>
        <!-- Pop filter -->
        <ellipse cx="94" cy="148" rx="4.5" ry="18" fill="rgba(56,189,248,0.45)" stroke="#7DD3FC" stroke-width="2"/>

        <!-- Stylized Voice Actor Silhouette with Right Hand Cupped to Ear -->
        <g transform="translate(178,136)">
          <!-- Head -->
          <circle cx="0" cy="0" r="30" fill="#1E293B" stroke="#7DD3FC" stroke-width="3"/>
          <!-- Ear on right side of head -->
          <path d="M28 -6 C36 -6 36 10 28 10" fill="none" stroke="#FDE68A" stroke-width="4" stroke-linecap="round"/>
          <!-- Torso -->
          <path d="M-34 94 C-34 52 -20 38 0 38 C20 38 34 52 34 94 Z" fill="#1E293B" stroke="#7DD3FC" stroke-width="3"/>
          <!-- Raised Arm & Cupped Hand right next to Ear! -->
          <path d="M24 62 Q64 46 44 2" fill="none" stroke="#FFDA4D" stroke-width="11" stroke-linecap="round"/>
          <circle cx="42" cy="-2" r="11" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
          <!-- Acoustic Feedback Arcs (Mouth -> Mic & Hand -> Ear) -->
          <path d="M-36 8 Q-54 12 -64 12" fill="none" stroke="#FB923C" stroke-width="3.5" stroke-dasharray="5 4"/>
          <path d="M52 -16 A24 24 0 0 1 52 16" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${pulse.toFixed(2)}"/>
          <path d="M62 -24 A34 34 0 0 1 62 24" fill="none" stroke="#38BDF8" stroke-width="2.5" opacity="${(pulse * 0.8).toFixed(2)}"/>
        </g>

        <rect x="30" y="254" width="238" height="68" rx="14" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.55)" stroke-width="2"/>
        <text x="149" y="282" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">自分の声の響きを聴く</text>
        <text x="149" y="307" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="800">細かなニュアンスを徹底追求</text>
      </g>

      <!-- Right Panel: Animated Counter Rising to 10,175 WORDS + Guinness Emblem (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}">
        <rect x="298" y="16" width="288" height="324" rx="22" fill="rgba(22,14,44,0.94)" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="326" y="30" width="232" height="32" rx="16" fill="#FFDA4D"/>
        <text x="442" y="52" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">2019 ギネス世界記録</text>

        <!-- Digital Counter Box -->
        <rect x="318" y="82" width="248" height="104" rx="18" fill="#0B1120" stroke="#FB923C" stroke-width="3"/>
        <text x="442" y="144" text-anchor="middle" fill="#FFDA4D" font-size="48" font-weight="900" letter-spacing="0.03em">${countStr}</text>
        <text x="442" y="172" text-anchor="middle" fill="#FB923C" font-size="17" font-weight="900">WORDS（セリフ収録）</text>

        <!-- Animated VU Equalizer Bars -->
        <g transform="translate(346,246)">
          ${eqHeights.map((h, i) => `<rect x="${i * 29}" y="${(-h).toFixed(1)}" width="18" height="${h.toFixed(1)}" rx="5" fill="${i % 2 === 0 ? '#FFDA4D' : '#FB923C'}"/>`).join('')}
        </g>

        <!-- Medal Plaque -->
        <g transform="translate(442,292) scale(${(0.84 + 0.16 * easeOutBack(b1)).toFixed(3)}) translate(-442,-292)">
          <rect x="322" y="264" width="240" height="58" rx="16" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="2.4"/>
          <text x="442" y="289" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">通常アニメ 2クール相当！</text>
          <text x="442" y="311" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">妥協なき情熱の結晶</text>
        </g>
      </g>

      <rect x="14" y="352" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">片手を耳にあてる職人スタイルが1万超ワードの勲章を生んだ</text>
    </svg>`;
  });

  // ==================== 4. OTANI IKUE: 4 EMOTIONS FROM LIMITED PIKACHU SOUNDS ====================
  window.registerScene('otani_pikachu_emotions', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.72 + 0.28 * Math.sin(lt * 5.6);

    const cards = [
      { x: 24, y: 26, title: '喜び・ワクワク', sub: '弾む高音リズム', col: '#FFDA4D', mode: 'joy', bp: beatProg(anim, 0, 0.0) },
      { x: 350, y: 26, title: '怒り・本気', sub: '鋭く力強い張り', col: '#FB7185', mode: 'anger', bp: beatProg(anim, 0, 0.12) },
      { x: 24, y: 204, title: '涙・悲しみ', sub: '震え落ちる抑揚', col: '#38BDF8', mode: 'sad', bp: beatProg(anim, 0, 0.24) },
      { x: 350, y: 204, title: '世界共通の感動', sub: '翻訳いらずの宝！', col: '#34D399', mode: 'global', bp: b1 },
    ];

    let quads = '';
    cards.forEach((c) => {
      let wave = '';
      if (c.mode === 'joy') wave = sineWavePath(c.x + 20, c.x + 206, c.y + 92, 16, 0.08, -lt * 7.2);
      else if (c.mode === 'anger') wave = jaggedWavePath(c.x + 20, c.x + 206, c.y + 92, 18, 0.10, -lt * 8.5);
      else if (c.mode === 'sad') wave = sineWavePath(c.x + 20, c.x + 206, c.y + 95, 9, 0.042, -lt * 3.0);
      else wave = sineWavePath(c.x + 20, c.x + 206, c.y + 92, 15, 0.055, -lt * 5.0);

      quads += `<g opacity="${(0.18 + 0.82 * c.bp).toFixed(3)}">
        <rect x="${c.x}" y="${c.y}" width="226" height="132" rx="18" fill="rgba(22,14,44,0.94)" stroke="${c.col}" stroke-width="${c.mode === 'global' ? 3.5 : 2.6}"/>
        <text x="${c.x + 113}" y="${c.y + 34}" text-anchor="middle" fill="${c.col}" font-size="18.5" font-weight="900">${esc(c.title)}</text>
        <text x="${c.x + 113}" y="${c.y + 58}" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="800">${esc(c.sub)}</text>
        <path d="${wave}" fill="none" stroke="${c.col}" stroke-width="4.2" stroke-linecap="round"/>
      </g>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="334" rx="22" fill="rgba(16,10,34,0.9)" stroke="rgba(255,218,77,0.42)" stroke-width="2.4"/>

      <!-- Radiating sound links from center -->
      <line x1="300" y1="180" x2="170" y2="112" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="6 5" opacity="${b0.toFixed(2)}"/>
      <line x1="300" y1="180" x2="430" y2="112" stroke="#FB7185" stroke-width="3.5" stroke-dasharray="6 5" opacity="${b0.toFixed(2)}"/>
      <line x1="300" y1="180" x2="170" y2="250" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="6 5" opacity="${b0.toFixed(2)}"/>
      <line x1="300" y1="180" x2="430" y2="250" stroke="#34D399" stroke-width="3.5" stroke-dasharray="6 5" opacity="${b1.toFixed(2)}"/>

      ${quads}

      <!-- Center Electric Voice Core -->
      <g transform="translate(300,180)">
        <circle cx="0" cy="0" r="${(54 + 6 * pulse).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.5" opacity="${(0.8 - 0.4 * pulse).toFixed(2)}"/>
        <circle cx="0" cy="0" r="50" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
        <polygon points="3,-34 -12,-6 1,-6 -4,16 14,-14 1,-14" fill="#FB923C" opacity="0.45"/>
        <text x="0" y="-4" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">限られた</text>
        <text x="0" y="18" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">鳴き声のみ</text>
      </g>

      <rect x="14" y="354" width="572" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">言葉を超えた抑揚で全感情を表現→世界共通の宝に！</text>
    </svg>`;
  });

  // ==================== 5. NAKAO RYUSEI: ACOUSTIC SLIDER (VILLAIN VS GENTLE PUPPET) ====================
  window.registerScene('nakao_voice_contrast', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const slideT = easeInOutCubic(b1);
    const knobX = 152 + (448 - 152) * slideT;

    const villainWave = jaggedWavePath(38, 266, 178, 28, 0.115, -lt * 8.2);
    const gentleWave = sineWavePath(334, 562, 178, 20, 0.044, -lt * 3.6);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="328" rx="22" fill="rgba(20,12,40,0.94)" stroke="rgba(192,132,252,0.5)" stroke-width="2.8"/>

      <!-- Left Acoustic Chamber: Menacing Villain Voice (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="28" y="28" width="256" height="214" rx="18" fill="rgba(168,85,247,0.16)" stroke="#C084FC" stroke-width="${b1 < 0.5 ? 3.5 : 2.2}"/>
        <rect x="58" y="42" width="196" height="30" rx="15" fill="#C084FC"/>
        <text x="156" y="63" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">最恐＆愛され2大悪役</text>
        <text x="156" y="100" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="900">フリーザ ＆ ばいきんまん</text>
        <text x="156" y="124" text-anchor="middle" fill="#E9D5FF" font-size="14" font-weight="800">甲高く鋭い高周波ボイス</text>
        <line x1="38" y1="178" x2="266" y2="178" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
        <path d="${villainWave}" fill="none" stroke="#FB7185" stroke-width="4.2" stroke-linecap="round"/>
      </g>

      <!-- Right Acoustic Chamber: Warm Gentle Puppet Voice (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="316" y="28" width="256" height="214" rx="18" fill="rgba(52,211,153,0.15)" stroke="#34D399" stroke-width="${b1 >= 0.5 ? 3.5 : 2.2}"/>
        <rect x="346" y="42" width="196" height="30" rx="15" fill="#34D399"/>
        <text x="444" y="63" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">心優しいねずみ役</text>
        <text x="444" y="100" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="900">ぽろり（にこにこぷん）</text>
        <text x="444" y="124" text-anchor="middle" fill="#A7F3D0" font-size="14" font-weight="800">丸く穏やかな癒やし波形</text>
        <line x1="334" y1="178" x2="562" y2="178" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
        <path d="${gentleWave}" fill="none" stroke="#34D399" stroke-width="4.5" stroke-linecap="round"/>
      </g>

      <!-- Bottom Acoustic Console Fader Slider -->
      <rect x="44" y="258" width="512" height="70" rx="18" fill="#0B1120" stroke="rgba(255,218,77,0.45)" stroke-width="2.2"/>
      <text x="72" y="282" fill="#E9D5FF" font-size="13.5" font-weight="900">極悪・甲高い</text>
      <text x="300" y="280" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">中尾隆聖 ボイスレンジ</text>
      <text x="528" y="282" text-anchor="end" fill="#A7F3D0" font-size="13.5" font-weight="900">優しく穏やか</text>

      <!-- Fader Groove & Glowing Sliding Knob -->
      <defs>
        <linearGradient id="nakaoFader" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#FB7185"/>
          <stop offset="50%" stop-color="#FFDA4D"/>
          <stop offset="100%" stop-color="#34D399"/>
        </linearGradient>
      </defs>
      <rect x="78" y="298" width="444" height="12" rx="6" fill="url(#nakaoFader)"/>
      <circle cx="${knobX.toFixed(1)}" cy="304" r="15" fill="#FFFFFF" stroke="#24231F" stroke-width="4"/>
      <circle cx="${knobX.toFixed(1)}" cy="304" r="5" fill="${b1 > 0.5 ? '#34D399' : '#FB7185'}"/>

      <rect x="14" y="352" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">同じ声から生まれる最恐の悪役と優しいねずみの衝撃差！</text>
    </svg>`;
  });

  // ==================== 6. YAMADERA KOICHI: 7-COLOR VOCAL PRISM ====================
  window.registerScene('yamadera_seven_voices', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 46) % 28).toFixed(1);
    const colors = ['#EF4444', '#FB923C', '#FFDA4D', '#34D399', '#38BDF8', '#818CF8', '#F472B6'];

    let rays = '';
    colors.forEach((col, i) => {
      const yEnd = 62 + i * 38;
      rays += `<path d="M222 176 L562 ${yEnd}" fill="none" stroke="${col}" stroke-width="${i === 1 || i === 2 || i === 4 ? 7 : 4.5}" stroke-dasharray="14 8" stroke-dashoffset="${dashOff}" opacity="${(0.35 + 0.65 * b0).toFixed(2)}"/>`;
    });

    const tags = [
      { y: 90, title: 'めいけんチーズ', sub: '愛嬌たっぷりの鳴き声', col: '#FB923C', bp: beatProg(anim, 0, 0.05) },
      { y: 174, title: '2代目ジャムおじさん', sub: '穏やかで温かい老人声', col: '#FFDA4D', bp: beatProg(anim, 0, 0.18) },
      { y: 258, title: '息遣い・間まで別人', sub: '同一人物と忘れる自然さ', col: '#38BDF8', bp: b1 },
    ];

    let tagCards = '';
    tags.forEach((t) => {
      tagCards += `<g transform="translate(${((1 - t.bp) * 20).toFixed(1)},0)" opacity="${(0.18 + 0.82 * t.bp).toFixed(3)}">
        <rect x="322" y="${t.y - 32}" width="246" height="64" rx="16" fill="rgba(16,12,34,0.95)" stroke="${t.col}" stroke-width="3"/>
        <text x="340" y="${t.y - 5}" fill="${t.col}" font-size="18.5" font-weight="900">${esc(t.title)}</text>
        <text x="340" y="${t.y + 19}" fill="#E2E8F0" font-size="14" font-weight="800">${esc(t.sub)}</text>
      </g>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="328" rx="22" fill="rgba(18,12,38,0.94)" stroke="rgba(56,189,248,0.45)" stroke-width="2.6"/>

      <!-- Incoming pure voice beam -->
      <line x1="32" y1="176" x2="176" y2="176" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
      <line x1="32" y1="176" x2="176" y2="176" stroke="#FFDA4D" stroke-width="4" stroke-dasharray="10 8" stroke-dashoffset="${dashOff}"/>
      <rect x="28" y="114" width="122" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="89" y="142" text-anchor="middle" fill="#24231F" font-size="18" font-weight="900">山寺宏一</text>
      <text x="89" y="206" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="900">同じパン工場で</text>
      <text x="89" y="226" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="900">同時演じ分け！</text>

      <!-- 7-color rainbow vocal rays -->
      ${rays}

      <!-- Glowing Crystal Vocal Prism -->
      <polygon points="204,104 148,236 260,236" fill="rgba(56,189,248,0.22)" stroke="#E0F2FE" stroke-width="4" stroke-linejoin="round"/>
      <text x="204" y="204" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">七色の声</text>

      ${tagCards}

      <rect x="14" y="352" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">高さ・息遣い・間まで変幻自在！同一現場でチーズとジャム</text>
    </svg>`;
  });

  // ==================== 7. IKEDA SHUICHI: RED TRINITY ORBITING VOICE HUB ====================
  window.registerScene('ikeda_red_trinity', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const baseAngle = lt * 0.28;
    const cx = 300, cy = 180, rx = 186, ry = 104;
    const pulse = 0.7 + 0.3 * Math.sin(lt * 4.5);

    const trinity = [
      { name: 'シャア', sub: '1979 赤い彗星', col: '#EF4444', deg: -90, bp: b0 },
      { name: 'シャンクス', sub: '赤髪の四皇', col: '#FB7185', deg: 24, bp: b1 },
      { name: '赤井秀一', sub: 'FBI・名の由来', col: '#DC2626', deg: 156, bp: b1 },
    ];

    const coords = trinity.map((item) => {
      const rad = (item.deg * Math.PI) / 180 + Math.sin(baseAngle) * 0.14;
      return { ...item, x: cx + Math.cos(rad) * rx, y: cy + Math.sin(rad) * ry };
    });

    const triPath = `M${coords[0].x.toFixed(1)},${coords[0].y.toFixed(1)} L${coords[1].x.toFixed(1)},${coords[1].y.toFixed(1)} L${coords[2].x.toFixed(1)},${coords[2].y.toFixed(1)} Z`;

    let badgesSvg = '';
    coords.forEach((c) => {
      const sc = 0.76 + 0.24 * easeOutBack(c.bp);
      badgesSvg += `<g transform="translate(${c.x.toFixed(1)},${c.y.toFixed(1)}) scale(${sc.toFixed(3)})" opacity="${(0.16 + 0.84 * c.bp).toFixed(3)}">
        <rect x="-86" y="-36" width="172" height="72" rx="18" fill="rgba(28,8,16,0.96)" stroke="${c.col}" stroke-width="3.4"/>
        <!-- Crimson Comet Star Badge -->
        <circle cx="-58" cy="0" r="18" fill="${c.col}" stroke="#FFDA4D" stroke-width="2.2"/>
        <polygon points="-58,-11 -55,-3 -47,-3 -53,2 -51,10 -58,5 -65,10 -63,2 -69,-3 -61,-3" fill="#FFDA4D"/>
        <text x="16" y="-4" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">${esc(c.name)}</text>
        <text x="16" y="19" text-anchor="middle" fill="#FCA5A5" font-size="13.5" font-weight="800">${esc(c.sub)}</text>
      </g>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="ikedaRedAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#EF4444" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="328" rx="22" fill="#180A16" stroke="#EF4444" stroke-width="2.8"/>
      <circle cx="${cx}" cy="${cy}" r="145" fill="url(#ikedaRedAura)"/>

      <!-- Crimson orbital ring & golden trinity triangle -->
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(239,68,68,0.45)" stroke-width="3" stroke-dasharray="10 7"/>
      <path d="${triPath}" fill="rgba(239,68,68,0.10)" stroke="#FFDA4D" stroke-width="2.4" stroke-dasharray="8 6" opacity="${b1.toFixed(2)}"/>

      <!-- Orbiting small comet sparks -->
      <circle cx="${(cx + Math.cos(lt * 1.4) * rx).toFixed(1)}" cy="${(cy + Math.sin(lt * 1.4) * ry).toFixed(1)}" r="6" fill="#FFDA4D"/>
      <circle cx="${(cx + Math.cos(lt * 1.4 + Math.PI) * rx).toFixed(1)}" cy="${(cy + Math.sin(lt * 1.4 + Math.PI) * ry).toFixed(1)}" r="5" fill="#FB7185"/>

      <!-- Central Iconic Red-Themed Voice Hub -->
      <circle cx="${cx}" cy="${cy}" r="${(58 + 7 * pulse).toFixed(1)}" fill="none" stroke="#EF4444" stroke-width="2.6" opacity="${(0.85 - 0.45 * pulse).toFixed(2)}"/>
      <circle cx="${cx}" cy="${cy}" r="54" fill="#B91C1C" stroke="#FFDA4D" stroke-width="4"/>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">池田秀一</text>
      <text x="${cx}" y="${cy + 20}" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">赤のカリスマ</text>

      ${badgesSvg}

      <rect x="14" y="352" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">1979年から令和まで3大超大作を繋ぐ「赤の象徴」</text>
    </svg>`;
  });

  // ==================== 8. INOUE KIKUKO: STAGE CALL & AUDIENCE RESPONSE ("17歳です♪" -> "おいおい！") ====================
  window.registerScene('inoue_17_call_response', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const bResp = beatProg(anim, 0, 0.34);
    const b1 = beatProg(anim, 1, 0);
    const noteBob = Math.sin(lt * 4.2) * 5;

    // Animated waving audience penlights
    let penlights = '';
    const lightCols = ['#F472B6', '#FFDA4D', '#38BDF8', '#FB923C', '#A78BFA', '#F472B6', '#FFDA4D'];
    for (let i = 0; i < 7; i++) {
      const px = 318 + i * 38;
      const sway = Math.sin(lt * 6.0 + i * 0.7) * 16;
      penlights += `<g transform="translate(${px},322) rotate(${sway.toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="-28" stroke="${lightCols[i]}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="0" cy="-28" r="5" fill="#FFFFFF"/>
        <circle cx="0" cy="8" r="10" fill="#1E1B4B" stroke="${lightCols[i]}" stroke-width="1.8"/>
      </g>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="328" rx="22" fill="rgba(26,14,48,0.94)" stroke="#F472B6" stroke-width="2.8"/>

      <!-- Stage Spotlight Cone -->
      <polygon points="96,16 24,336 240,336" fill="rgba(244,114,182,0.12)"/>

      <!-- Top-Right 17-sai-kyou Badge (Beat 1) -->
      <g transform="translate(474,64) scale(${(0.78 + 0.22 * easeOutBack(b1)).toFixed(3)}) translate(-474,-64)" opacity="${(0.18 + 0.82 * b1).toFixed(3)}">
        <rect x="382" y="30" width="184" height="68" rx="18" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="474" y="59" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">『17歳教』</text>
        <text x="474" y="84" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">後輩声優も続々入信！</text>
      </g>

      <!-- Stage Speaker & Speech Bubble (Beat 0) -->
      <g transform="translate(190,104) scale(${(0.8 + 0.2 * easeOutBack(b0)).toFixed(3)}) translate(-190,-104)" opacity="${(0.2 + 0.8 * b0).toFixed(3)}">
        <rect x="34" y="32" width="322" height="106" rx="24" fill="#FFFDF7" stroke="#F472B6" stroke-width="4"/>
        <polygon points="88,138 72,164 114,138" fill="#FFFDF7" stroke="#F472B6" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="52" y="44" width="144" height="24" rx="12" fill="#F472B6"/>
        <text x="124" y="61" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">ステージ自己紹介</text>
        <text x="195" y="108" text-anchor="middle" fill="#24231F" font-size="25" font-weight="900">井上喜久子、17歳です♪</text>
        <text x="334" y="${(54 + noteBob).toFixed(1)}" fill="#F472B6" font-size="24" font-weight="900">♪</text>
      </g>

      <!-- Stage Mic Silhouette on Bottom-Left -->
      <g transform="translate(96,246)">
        <circle cx="0" cy="-24" r="20" fill="#F472B6" stroke="#FFFFFF" stroke-width="3"/>
        <path d="M-24 22 C-24 2 -12 -4 0 -4 C12 -4 24 2 24 22 Z" fill="#F472B6" stroke="#FFFFFF" stroke-width="2.8"/>
        <line x1="34" y1="-20" x2="34" y2="66" stroke="#CBD5E1" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="26" y="-34" width="16" height="22" rx="8" fill="#FFDA4D" stroke="#24231F" stroke-width="2"/>
        <text x="8" y="54" text-anchor="middle" fill="#FDE68A" font-size="14.5" font-weight="900">井上喜久子</text>
      </g>

      <!-- Animated Curved Call-Response Arrow -->
      <path d="M236 146 Q278 196 312 196" fill="none" stroke="#FFDA4D" stroke-width="5" stroke-dasharray="8 6" opacity="${bResp.toFixed(2)}"/>
      <polygon points="322,196 304,185 304,207" fill="#FFDA4D" opacity="${bResp.toFixed(2)}"/>

      <!-- Audience Chorus Burst Bubble (Beat 0 delayed) -->
      <g transform="translate(444,210) scale(${(0.74 + 0.26 * easeOutBack(bResp)).toFixed(3)}) translate(-444,-210)" opacity="${(0.14 + 0.86 * bResp).toFixed(3)}">
        <rect x="322" y="150" width="246" height="106" rx="22" fill="#FFDA4D" stroke="#FB7185" stroke-width="4.5"/>
        <polygon points="444,256 432,276 462,256" fill="#FFDA4D" stroke="#FB7185" stroke-width="3.5"/>
        <text x="445" y="180" text-anchor="middle" fill="#9F1239" font-size="14.5" font-weight="900">客席全員の定番返し！</text>
        <text x="445" y="232" text-anchor="middle" fill="#24231F" font-size="40" font-weight="900">おいおい！</text>
      </g>

      <!-- Cheering Audience Penlights -->
      <g opacity="${(0.25 + 0.75 * bResp).toFixed(3)}">
        ${penlights}
      </g>

      <rect x="14" y="352" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">ステージと客席が笑顔で一体になる声優界のお約束コール！</text>
    </svg>`;
  });

  // ==================== 9. TANEZAKI ATSUMI: HISTORIC DOUBLE SEIYUU AWARD PODIUM ====================
  window.registerScene('tanezaki_double_award', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sway = Math.sin(lt * 1.9) * 8;
    const gleam = 0.65 + 0.35 * Math.sin(lt * 5.2);

    function drawTrophy(tx, ty, label, sub, col, bp) {
      const sc = 0.72 + 0.28 * easeOutBack(bp);
      return `<g transform="translate(${tx},${ty}) scale(${sc.toFixed(3)})" opacity="${(0.18 + 0.82 * bp).toFixed(3)}">
        <circle cx="0" cy="-22" r="56" fill="${col}" opacity="${(0.2 * gleam).toFixed(2)}"/>
        <!-- Handles -->
        <path d="M-28 -44 H-46 C-46 -18 -34 -8 -22 -8 M28 -44 H46 C46 -18 34 -8 22 -8" fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
        <!-- Cup -->
        <path d="M-30 -54 H30 V-22 C30 2 16 14 0 14 C-16 14 -30 2 -30 -22 Z" fill="${col}" stroke="#24231F" stroke-width="3.5"/>
        <!-- Star on cup -->
        <polygon points="0,-40 4,-29 15,-29 6,-22 9,-11 0,-18 -9,-11 -6,-22 -15,-29 -4,-29" fill="#FFFDF7"/>
        <!-- Stem & Base -->
        <rect x="-10" y="14" width="20" height="22" fill="#F59E0B" stroke="#24231F" stroke-width="2.5"/>
        <rect x="-34" y="34" width="68" height="14" rx="4" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <!-- Award Title Pill -->
        <rect x="-78" y="54" width="156" height="46" rx="14" fill="rgba(16,12,34,0.95)" stroke="${col}" stroke-width="2.8"/>
        <text x="0" y="75" text-anchor="middle" fill="${col}" font-size="18.5" font-weight="900">${esc(label)}</text>
        <text x="0" y="94" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="800">${esc(sub)}</text>
      </g>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="328" rx="22" fill="rgba(22,12,46,0.95)" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- Twin Sweeping Stage Spotlights -->
      <polygon points="100,16 ${(140 + sway).toFixed(1)},338 ${(250 + sway).toFixed(1)},338" fill="rgba(255,218,77,0.10)"/>
      <polygon points="500,16 ${(350 - sway).toFixed(1)},338 ${(460 - sway).toFixed(1)},338" fill="rgba(251,146,60,0.10)"/>

      <!-- Top Header Ribbon: Gender-Neutral Milestone (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="52" y="28" width="496" height="44" rx="22" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="2.5"/>
        <text x="300" y="56" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="900">2023年 第17回 声優アワード「男女区分 廃止」の記念回</text>
      </g>

      <!-- Historic Shared Podium -->
      <rect x="76" y="294" width="448" height="36" rx="10" fill="#3B1D60" stroke="#FFDA4D" stroke-width="3"/>
      <text x="300" y="319" text-anchor="middle" fill="#FFDA4D" font-size="17.5" font-weight="900">種﨑敦美 — 史上初のW受賞を達成！</text>

      <!-- Twin Golden Trophies Lighting Up Simultaneously (Beat 1) -->
      ${drawTrophy(184, 186, '主演声優賞', '男女枠を超えた頂点', '#FFDA4D', b1)}
      ${drawTrophy(416, 186, '助演声優賞', '同時受賞の歴史的快挙', '#FB923C', b1)}

      <!-- Center Glowing "史上初 2冠" Seal -->
      <g transform="translate(300,164) scale(${(0.7 + 0.3 * easeOutBack(b1)).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <circle cx="0" cy="0" r="38" fill="#FB7185" stroke="#FFFFFF" stroke-width="3.5"/>
        <text x="0" y="-4" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">史上初</text>
        <text x="0" y="18" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">W受賞</text>
      </g>

      <rect x="14" y="352" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">男女区分が廃止された節目の年に、前人未到の2冠を制覇！</text>
    </svg>`;
  });
})();
