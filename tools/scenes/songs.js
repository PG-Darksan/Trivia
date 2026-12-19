// Bespoke animated SVG scenes for category: songs (有名曲)
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Sukiyaki: 1963 Billboard Hot 100 climb to #1 for 3 consecutive weeks + Japanese melody wave
  window.registerScene('sukiyaki_billboard_climb', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const climb = easeOutCubic(b0);
    const spin = (lt * 55) % 360;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.0);

    // Chart polyline from #73 up to #1 summit and 3-week plateau
    const pts = [
      [82, 294], [126, 266], [170, 212], [214, 152], [258, 108],
      [304, 108], [350, 108]
    ];
    // Interpolate along first 5 segments for beat 0 climb to #1
    const climbPts = pts.slice(0, 5);
    const segTotal = climbPts.length - 1;
    const fIdx = climb * segTotal;
    const idx = Math.min(segTotal - 1, Math.floor(fIdx));
    const frac = fIdx - idx;
    const curX = climbPts[idx][0] + (climbPts[idx + 1][0] - climbPts[idx][0]) * frac;
    const curY = climbPts[idx][1] + (climbPts[idx + 1][1] - climbPts[idx][1]) * frac;
    let climbD = `M${climbPts[0][0]},${climbPts[0][1]}`;
    for (let i = 1; i <= idx; i++) climbD += ` L${climbPts[i][0]},${climbPts[i][1]}`;
    climbD += ` L${curX.toFixed(1)},${curY.toFixed(1)}`;

    // 3-week plateau path on beat 1
    const platEnd = 258 + (350 - 258) * easeOutCubic(b1);
    const waveOff = lt * 4.5;
    let melodyD = '';
    for (let x = 398; x <= 558; x += 6) {
      const y = 248 + Math.sin((x - 398) * 0.085 - waveOff) * 14;
      melodyD += (x === 398 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="sukiBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#140A26"/><stop offset="100%" stop-color="#231242"/>
        </linearGradient>
        <linearGradient id="sukiLine" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#F472B6"/><stop offset="100%" stop-color="#FFDA4D"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#sukiBg)" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- Header Banner -->
      <rect x="30" y="28" width="336" height="36" rx="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="2"/>
      <text x="198" y="52" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">1963 全米 Billboard Hot 100</text>

      <!-- Chart Grid -->
      <g stroke="rgba(255,255,255,0.12)" stroke-width="1.4" stroke-dasharray="5 5">
        <line x1="74" y1="108" x2="368" y2="108"/>
        <line x1="74" y1="168" x2="368" y2="168"/>
        <line x1="74" y1="228" x2="368" y2="228"/>
        <line x1="74" y1="294" x2="368" y2="294"/>
      </g>
      <!-- #1 Golden Band -->
      <rect x="74" y="92" width="294" height="32" rx="8" fill="rgba(255,218,77,0.14)"/>
      <text x="64" y="114" text-anchor="end" fill="#FFDA4D" font-size="18" font-weight="900">#1</text>
      <text x="64" y="174" text-anchor="end" fill="#94A3B8" font-size="14" font-weight="800">#10</text>
      <text x="64" y="234" text-anchor="end" fill="#94A3B8" font-size="14" font-weight="800">#50</text>
      <text x="64" y="299" text-anchor="end" fill="#94A3B8" font-size="14" font-weight="800">#73</text>

      <!-- Axes -->
      <line x1="74" y1="84" x2="74" y2="306" stroke="#CBD5E1" stroke-width="2.5"/>
      <line x1="74" y1="306" x2="372" y2="306" stroke="#CBD5E1" stroke-width="2.5"/>
      <text x="100" y="326" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">5月</text>
      <text x="258" y="326" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">6/15</text>
      <text x="304" y="326" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">6/22</text>
      <text x="350" y="326" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">6/29</text>

      <!-- Climb Curve -->
      <path d="${climbD}" fill="none" stroke="url(#sukiLine)" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="9" fill="#FFDA4D" stroke="#FFF" stroke-width="3"/>

      <!-- 3-Week #1 Crown Plateau (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <line x1="258" y1="108" x2="${platEnd.toFixed(1)}" y2="108" stroke="#FFDA4D" stroke-width="8" stroke-linecap="round"/>
        ${[258, 304, 350].map((px, i) => `
          <circle cx="${px}" cy="108" r="${(7 + (i === 1 ? 2 * pulse : 0)).toFixed(1)}" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        `).join('')}
        <rect x="218" y="68" width="144" height="28" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.4"/>
        <text x="290" y="87" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">★ 3週連続 1位！</text>
      </g>

      <!-- Right Panel: Gold Record + Japanese Lyrics & Whistling Wave -->
      <rect x="386" y="28" width="184" height="296" rx="18" fill="rgba(10,16,32,0.72)" stroke="rgba(244,114,182,0.55)" stroke-width="2.4"/>
      <g transform="translate(478,118) rotate(${spin.toFixed(1)})">
        <circle cx="0" cy="0" r="62" fill="#18181B" stroke="#FFDA4D" stroke-width="3"/>
        <circle cx="0" cy="0" r="48" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.6"/>
        <circle cx="0" cy="0" r="36" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.4"/>
        <circle cx="0" cy="0" r="24" fill="#F472B6"/>
        <circle cx="0" cy="0" r="5" fill="#FFDA4D"/>
        <path d="M-36 -30 A48 48 0 0 1 12 -46" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="5" stroke-linecap="round"/>
      </g>
      <rect x="404" y="192" width="148" height="28" rx="14" fill="#F472B6"/>
      <text x="478" y="211" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">日本語のまま歌唱</text>

      <!-- Animated Whistling Melody Wave -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <path d="${melodyD}" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
        <text x="478" y="294" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">♪ 口笛と旋律</text>
        <text x="478" y="314" text-anchor="middle" fill="#E2E8F0" font-size="13.5" font-weight="800">国境を越え世界カバー</text>
      </g>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">英語訳ゼロ！日本語の歌のまま全米の頂点に立った奇跡</text>
    </svg>`;
  });

  // 2. Tsubasa wo Kudasai: Spinning 7-inch vinyl flipping from Side A to Side B!
  window.registerScene('tsubasa_vinyl_flip', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const flip = easeInOutCubic(b1);
    const isSideB = flip >= 0.5;
    const scaleX = Math.max(0.06, Math.abs(Math.cos(flip * Math.PI)));
    const spin = (lt * 48) % 360;
    const wingLift = Math.sin(lt * 3.0) * 6;
    const noteFloat = (lt * 22) % 34;

    const labelCol = isSideB ? '#FFDA4D' : '#FB7185';
    const labelTextCol = isSideB ? '#24231F' : '#FFFFFF';
    const sideTitle = isSideB ? 'SIDE B' : 'SIDE A';
    const songName = isSideB ? '翼をください' : '竹田の子守唄';

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="tsuGlow" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stop-color="${isSideB ? '#FFDA4D' : '#FB7185'}" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#140A26" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#150B29" stroke="${isSideB ? '#FFDA4D' : '#F472B6'}" stroke-width="3"/>
      <circle cx="300" cy="176" r="158" fill="url(#tsuGlow)"/>

      <!-- Golden Wings spreading behind record once flipped to Side B -->
      <g opacity="${(isSideB ? clamp((flip - 0.5) * 2, 0, 1) : 0).toFixed(3)}" transform="translate(300,${(176 + wingLift).toFixed(1)})">
        <path d="M-112 8 C-178 -48 -238 -40 -258 -8 C-214 6 -178 24 -132 42 C-182 48 -216 66 -234 90 C-180 86 -140 72 -106 46 Z" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="2.8"/>
        <path d="M112 8 C178 -48 238 -40 258 -8 C214 6 178 24 132 42 C182 48 216 66 234 90 C180 86 140 72 106 46 Z" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="2.8"/>
      </g>

      <!-- Left badge: Side A origin -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="28" y="30" width="168" height="62" rx="14" fill="rgba(251,113,133,0.16)" stroke="#FB7185" stroke-width="2.4"/>
        <text x="112" y="55" text-anchor="middle" fill="#FDA4AF" font-size="14" font-weight="900">1971年 発売時</text>
        <text x="112" y="80" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">A面：竹田の子守唄</text>
      </g>

      <!-- Right badge: Side B triumph -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="404" y="30" width="168" height="62" rx="14" fill="rgba(255,218,77,0.2)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="488" y="55" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">1976年 教科書へ</text>
        <text x="488" y="80" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">B面が大逆転！</text>
      </g>

      <!-- Flipping 7-inch Vinyl Disc -->
      <g transform="translate(300,182) scale(${scaleX.toFixed(3)},1)">
        <g transform="rotate(${spin.toFixed(1)})">
          <circle cx="0" cy="0" r="108" fill="#141418" stroke="#E2E8F0" stroke-width="3.2"/>
          <circle cx="0" cy="0" r="94" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1.6"/>
          <circle cx="0" cy="0" r="80" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.6"/>
          <circle cx="0" cy="0" r="66" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.6"/>
          <path d="M-74 -44 A86 86 0 0 1 18 -84" fill="none" stroke="rgba(255,255,255,0.26)" stroke-width="7" stroke-linecap="round"/>
          <path d="M74 44 A86 86 0 0 1 -18 84" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="6" stroke-linecap="round"/>
        </g>
        <!-- Crisp Center Label (stays readable while record grooves spin!) -->
        <circle cx="0" cy="0" r="52" fill="${labelCol}" stroke="#24231F" stroke-width="3"/>
        <text x="0" y="-20" text-anchor="middle" fill="${labelTextCol}" font-size="14" font-weight="900">${sideTitle}</text>
        <text x="0" y="24" text-anchor="middle" fill="${labelTextCol}" font-size="14.5" font-weight="900">${songName}</text>
        <circle cx="0" cy="0" r="9" fill="#150B29" stroke="#24231F" stroke-width="2.5"/>
      </g>

      <!-- Floating music notes when Side B is revealed -->
      <g opacity="${(isSideB ? 0.9 : 0).toFixed(2)}" fill="#FFDA4D" font-size="24" font-weight="900">
        <text x="166" y="${(272 - noteFloat).toFixed(1)}">♪</text>
        <text x="424" y="${(264 - noteFloat * 0.8).toFixed(1)}">♫</text>
      </g>

      <!-- Bottom Flip Status Pill -->
      <rect x="172" y="294" width="256" height="32" rx="16" fill="${isSideB ? '#FFDA4D' : 'rgba(255,255,255,0.12)'}" stroke="${isSideB ? '#24231F' : '#F472B6'}" stroke-width="2.2"/>
      <text x="300" y="315" text-anchor="middle" fill="${isSideB ? '#24231F' : '#FFFFFF'}" font-size="15.5" font-weight="900">${isSideB ? '★ 裏面『翼をください』が国民曲に' : 'レコードを裏返すと…'}</text>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">音楽の教科書掲載を機にB面から大逆転ヒット！</text>
    </svg>`;
  });

  // 3. Get Wild: 2-hour furious studio clock + neon synth EQ bars + anime ending fade-in timeline!
  window.registerScene('get_wild_two_hours', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sweepMin = (lt * 210) % 360;
    const sweepHr = ((lt * 35) % 60); // sweeping across the 2-hour wedge (60 deg)
    const playhead = 46 + ((lt * 95) % 496);

    // 10 animated synth bars
    const eqBars = Array.from({ length: 10 }, (_, i) => {
      const h = 24 + Math.abs(Math.sin(lt * 7.2 + i * 0.72)) * 74;
      const x = 312 + i * 24;
      const col = i % 3 === 0 ? '#38BDF8' : i % 3 === 1 ? '#F472B6' : '#FFDA4D';
      return `<rect x="${x}" y="${(166 - h).toFixed(1)}" width="16" height="${h.toFixed(1)}" rx="5" fill="${col}"/>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="gwBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#110724"/><stop offset="100%" stop-color="#1E0E3B"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#gwBg)" stroke="#38BDF8" stroke-width="2.8"/>

      <!-- Top-Left: 2-Hour Studio Deadline Clock -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="28" y="28" width="248" height="168" rx="18" fill="rgba(15,23,42,0.88)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="152" y="54" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">締切ギリギリ！編曲2時間</text>
        <g transform="translate(96,124)">
          <circle cx="0" cy="0" r="52" fill="#0B1224" stroke="#38BDF8" stroke-width="3.5"/>
          <!-- 2-hour glowing pie wedge (12 o'clock to 2 o'clock) -->
          <path d="M0,0 L0,-48 A48,48 0 0,1 41.6,-24 Z" fill="rgba(244,114,182,0.55)"/>
          <line x1="0" y1="0" x2="${(Math.sin(sweepHr * Math.PI / 180) * 30).toFixed(1)}" y2="${(-Math.cos(sweepHr * Math.PI / 180) * 30).toFixed(1)}" stroke="#FFDA4D" stroke-width="5" stroke-linecap="round"/>
          <line x1="0" y1="0" x2="${(Math.sin(sweepMin * Math.PI / 180) * 42).toFixed(1)}" y2="${(-Math.cos(sweepMin * Math.PI / 180) * 42).toFixed(1)}" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="5" fill="#F472B6"/>
        </g>
        <text x="210" y="114" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="900">約2h</text>
        <text x="210" y="142" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="800">超スピード</text>
        <text x="210" y="162" text-anchor="middle" fill="#F472B6" font-size="14" font-weight="800">神アレンジ</text>
      </g>

      <!-- Top-Right: Glowing 80s Synth Equalizer Bars -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="292" y="28" width="280" height="168" rx="18" fill="rgba(15,23,42,0.88)" stroke="#F472B6" stroke-width="2.6"/>
        <text x="432" y="54" text-anchor="middle" fill="#F472B6" font-size="16" font-weight="900">シンセ1台が生んだ名イントロ</text>
        ${eqBars}
        <rect x="312" y="172" width="240" height="12" rx="4" fill="#E2E8F0"/>
        ${[330, 354, 390, 414, 438, 474, 498, 522].map(kx => `<rect x="${kx}" y="172" width="12" height="7" fill="#0F172A"/>`).join('')}
      </g>

      <!-- Bottom: Anime Ending Credits Fade-in Timeline ("神演出" Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="28" y="210" width="544" height="114" rx="18" fill="rgba(10,18,34,0.94)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="46" y="236" fill="#FFDA4D" font-size="16" font-weight="900">アニメ史屈指の神演出：本編ラストにイントロが重なる！</text>

        <!-- Video Track -->
        <rect x="46" y="248" width="326" height="28" rx="8" fill="#1D4ED8" stroke="#93C5FD" stroke-width="1.8"/>
        <text x="209" y="267" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">本編クライマックス（余韻のシーン）</text>
        <rect x="376" y="248" width="178" height="28" rx="8" fill="#4C1D95" stroke="#C4B5FD" stroke-width="1.8"/>
        <text x="465" y="267" text-anchor="middle" fill="#EDE9FE" font-size="14.5" font-weight="900">静止画＆EDクレジット</text>

        <!-- Overlapping Audio Track (Get Wild Intro enters early!) -->
        <rect x="242" y="284" width="312" height="28" rx="8" fill="rgba(244,114,182,0.28)" stroke="#F472B6" stroke-width="2.4"/>
        <text x="398" y="303" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">♪ Get Wild イントロ突入（フライング再生！）</text>

        <!-- Glowing Overlap Bracket & Animated Playhead -->
        <rect x="242" y="244" width="130" height="72" rx="8" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="${playhead.toFixed(1)}" y1="242" x2="${playhead.toFixed(1)}" y2="318" stroke="#38BDF8" stroke-width="3"/>
        <polygon points="${playhead.toFixed(1)},242 ${(playhead - 6).toFixed(1)},234 ${(playhead + 6).toFixed(1)},234" fill="#38BDF8"/>
      </g>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">かっこいい余韻のまま終わる構成が視聴者の心に刻印！</text>
    </svg>`;
  });

  // 4. Christmas Eve: Pachelbel's Canon 8-chord arc intertwining with multi-track acapella waves!
  window.registerScene('christmas_eve_canon', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const chords = ['D', 'A', 'Bm', 'F#m', 'G', 'D', 'G', 'A'];
    const activeChord = Math.floor(lt * 2.2) % chords.length;

    // Gentle snow particles
    const snow = [
      [68, 52], [148, 36], [244, 62], [358, 40], [468, 58], [536, 86],
      [92, 168], [520, 178], [186, 286], [422, 294]
    ].map(([sx, sy], i) => {
      const y = 26 + ((sy + lt * (16 + (i % 3) * 7)) % 300);
      const x = sx + Math.sin(lt * 1.6 + i) * 8;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2.2 + (i % 3)}" fill="#E0F2FE" opacity="0.58"/>`;
    }).join('');

    // Chord arc positions
    const chordNodes = chords.map((ch, i) => {
      const t = i / (chords.length - 1);
      const cx = 66 + t * 468;
      const cy = 148 - Math.sin(t * Math.PI) * 58;
      const isAct = i === activeChord;
      return `<g>
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isAct ? 25 : 21}" fill="${isAct ? '#FFDA4D' : 'rgba(15,28,54,0.92)'}" stroke="${isAct ? '#FFFFFF' : '#38BDF8'}" stroke-width="${isAct ? 3.5 : 2.4}"/>
        <text x="${cx.toFixed(1)}" y="${(cy + 6).toFixed(1)}" text-anchor="middle" fill="${isAct ? '#0F172A' : '#FFFFFF'}" font-size="${ch.length > 2 ? 14 : 17}" font-weight="900">${ch}</text>
      </g>`;
    }).join('');

    // Multi-track acapella vocal sine layers (Beat 1)
    const tracks = [
      { col: '#FFDA4D', amp: 16, freq: 0.036, ph: lt * 3.8, y0: 256 },
      { col: '#F472B6', amp: 13, freq: 0.044, ph: lt * 4.4 + 1.1, y0: 268 },
      { col: '#38BDF8', amp: 11, freq: 0.052, ph: lt * 3.2 + 2.3, y0: 280 },
      { col: '#A78BFA', amp: 9, freq: 0.060, ph: lt * 5.0 + 3.4, y0: 292 },
    ];
    const wavePaths = tracks.map(tr => {
      let d = '';
      for (let x = 44; x <= 556; x += 8) {
        const y = tr.y0 + Math.sin((x - 44) * tr.freq - tr.ph) * tr.amp;
        d += (x === 44 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
      }
      return `<path d="${d}" fill="none" stroke="${tr.col}" stroke-width="3.4" stroke-linecap="round" opacity="0.88"/>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="xmasBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B132B"/><stop offset="100%" stop-color="#22123A"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#xmasBg)" stroke="#FFDA4D" stroke-width="2.8"/>
      ${snow}

      <!-- Top Badge: Baroque Canon -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="144" y="26" width="312" height="34" rx="17" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="300" y="49" text-anchor="middle" fill="#E0F2FE" font-size="16" font-weight="900">パッヘルベル『カノン』8和音進行</text>

        <!-- Glowing Chord Arc -->
        <path d="M66,148 Q300,32 534,148" fill="none" stroke="rgba(255,218,77,0.45)" stroke-width="5" stroke-dasharray="10 6"/>
        ${chordNodes}
      </g>

      <!-- Connecting Sparkle Down -->
      <polygon points="300,206 288,186 312,186" fill="#FFDA4D" opacity="${b1.toFixed(3)}"/>

      <!-- Lower Section: Yamashita Tatsuro Multi-Track Acapella Interlude (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="30" y="212" width="540" height="112" rx="18" fill="rgba(12,18,38,0.84)" stroke="#F472B6" stroke-width="2.6"/>
        <text x="48" y="236" fill="#FFDA4D" font-size="15.5" font-weight="900">山下達郎・一人多重コーラス（間奏にカノン旋律が重なる！）</text>
        ${wavePaths}
        <text x="554" y="314" text-anchor="end" fill="#FBCFE8" font-size="13.5" font-weight="800">声の重なり × バロックの気品</text>
      </g>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">クラシックの気品とポップスが融合した聖夜の魔法！</text>
    </svg>`;
  });

  // 5. Touch Tax Ruling: Split legal balance scale tipping from "童謡(非課税0%)" to "若者向け(物品税課税)"!
  window.registerScene('touch_tax_ruling', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const tilt = -11 + 22 * easeInOutCubic(b1); // tilts from -11deg (left down) to +11deg (right down)
    const stampPop = easeOutBack(b1);
    const rad = tilt * Math.PI / 180;
    const armLen = 152;
    const lx = 300 - Math.cos(rad) * armLen;
    const ly = 148 - Math.sin(rad) * armLen;
    const rx = 300 + Math.cos(rad) * armLen;
    const ry = 148 + Math.sin(rad) * armLen;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#140C26" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- Scale Pillar & Base -->
      <rect x="292" y="114" width="16" height="196" rx="6" fill="#CBD5E1"/>
      <rect x="234" y="300" width="132" height="18" rx="9" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
      <polygon points="300,98 286,120 314,120" fill="#FFDA4D"/>

      <!-- Tilting Balance Beam -->
      <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#FFDA4D" stroke-width="9" stroke-linecap="round"/>
      <circle cx="300" cy="148" r="13" fill="#FFFDF7" stroke="#24231F" stroke-width="3.5"/>

      <!-- Left Pan: 童謡 (Non-taxable 0%) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${(lx - 42).toFixed(1)}" y2="${(ly + 62).toFixed(1)}" stroke="#94A3B8" stroke-width="2.5"/>
        <line x1="${lx.toFixed(1)}" y1="${ly.toFixed(1)}" x2="${(lx + 42).toFixed(1)}" y2="${(ly + 62).toFixed(1)}" stroke="#94A3B8" stroke-width="2.5"/>
        <rect x="${(lx - 102).toFixed(1)}" y="${(ly + 56).toFixed(1)}" width="204" height="84" rx="16" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" stroke-width="3"/>
        <text x="${lx.toFixed(1)}" y="${(ly + 82).toFixed(1)}" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">1985年 発売当初</text>
        <text x="${lx.toFixed(1)}" y="${(ly + 107).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">童謡扱い</text>
        <text x="${lx.toFixed(1)}" y="${(ly + 130).toFixed(1)}" text-anchor="middle" fill="#34D399" font-size="15.5" font-weight="900">物品税 非課税 0%</text>
      </g>

      <!-- Right Pan: 歌謡曲・若者向け (Taxable!) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx - 42).toFixed(1)}" y2="${(ry + 62).toFixed(1)}" stroke="#FFDA4D" stroke-width="2.5"/>
        <line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx + 42).toFixed(1)}" y2="${(ry + 62).toFixed(1)}" stroke="#FFDA4D" stroke-width="2.5"/>
        <rect x="${(rx - 102).toFixed(1)}" y="${(ry + 56).toFixed(1)}" width="204" height="84" rx="16" fill="rgba(251,113,133,0.22)" stroke="#FB7185" stroke-width="3.4"/>
        <text x="${rx.toFixed(1)}" y="${(ry + 82).toFixed(1)}" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">1986年 判定覆る！</text>
        <text x="${rx.toFixed(1)}" y="${(ry + 107).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900">若者向けの曲</text>
        <text x="${rx.toFixed(1)}" y="${(ry + 130).toFixed(1)}" text-anchor="middle" fill="#FDA4AF" font-size="15.5" font-weight="900">物品税 課税対象！</text>
      </g>

      <!-- Official Tokyo Tax Bureau Stamp Slam (Beat 1) -->
      <g transform="translate(448,74) rotate(-8) scale(${(0.4 + 0.6 * stampPop).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <rect x="-112" y="-32" width="224" height="64" rx="14" fill="#DC2626" stroke="#FFDA4D" stroke-width="3.5"/>
        <text x="0" y="-4" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">東京国税局 1986認定</text>
        <text x="0" y="20" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">「独立した名曲！」</text>
      </g>

      <!-- Left Top Title -->
      <rect x="30" y="34" width="234" height="44" rx="14" fill="rgba(255,255,255,0.08)" stroke="#38BDF8" stroke-width="2"/>
      <text x="147" y="62" text-anchor="middle" fill="#E0F2FE" font-size="17" font-weight="900">『タッチ』の税制判定</text>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">高すぎる完成度が思わぬ形で国税局のお墨付きに！</text>
    </svg>`;
  });

  // 6. Love Machine 999: Glowing 1999/9/9 calendar + 8 member silhouettes + Goto Maki center spotlight!
  window.registerScene('love_machine_999', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const shimmer = 0.68 + 0.32 * Math.sin(lt * 5.2);
    const beamPulse = 0.26 + 0.12 * Math.sin(lt * 3.8);

    // 8 active member positions (center slot i=3 is Goto Maki!) + 9th dashed vacant slot on far right
    const memberXs = [68, 126, 184, 242, 300, 358, 416, 474];
    const membersSvg = memberXs.map((mx, i) => {
      const isGoto = i === 4; // Center spotlight!
      const bob = Math.sin(lt * 4.2 + i * 0.6) * (isGoto ? 5 : 2.5);
      const col = isGoto ? '#FFDA4D' : (i % 2 === 0 ? '#F472B6' : '#38BDF8');
      const sc = isGoto ? (1.0 + 0.18 * easeOutBack(b1)) : 0.92;
      return `<g transform="translate(${mx},${(262 + bob).toFixed(1)}) scale(${sc.toFixed(3)})">
        <circle cx="0" cy="-34" r="${isGoto ? 15 : 12}" fill="${col}" stroke="#FFFFFF" stroke-width="${isGoto ? 3 : 1.8}"/>
        <path d="M-16,12 C-16,-12 -9,-18 0,-18 C9,-18 16,-12 16,12 Z" fill="${col}" stroke="#FFFFFF" stroke-width="${isGoto ? 2.8 : 1.6}"/>
        ${isGoto ? `<text x="0" y="-58" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">★</text>` : ''}
      </g>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="lmBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#19082E"/><stop offset="100%" stop-color="#2E0F4E"/>
        </linearGradient>
        <linearGradient id="lmSpot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="${(beamPulse * 1.4).toFixed(2)}"/>
          <stop offset="100%" stop-color="#FFDA4D" stop-opacity="0.04"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#lmBg)" stroke="#F472B6" stroke-width="3"/>

      <!-- Glowing Digital Calendar Header: 1999 / 9 / 9 木曜 -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="44" y="28" width="512" height="72" rx="18" fill="#0A0618" stroke="#FFDA4D" stroke-width="3"/>
        <text x="242" y="75" text-anchor="middle" fill="#FFDA4D" font-size="38" font-weight="900" letter-spacing="0.06em">1999 / 9 / 9</text>
        <rect x="406" y="42" width="132" height="44" rx="14" fill="#F472B6"/>
        <text x="472" y="71" text-anchor="middle" fill="#0F172A" font-size="22" font-weight="900">木曜発売</text>
      </g>

      <!-- Overhead Golden Spotlight Cone on Center Goto Maki (Beat 1) -->
      <polygon points="300,104 220,312 380,312" fill="url(#lmSpot)" opacity="${b1.toFixed(3)}"/>

      <!-- Stage Floor -->
      <rect x="30" y="274" width="540" height="50" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,218,77,0.35)" stroke-width="2"/>

      <!-- 8 Member Silhouettes -->
      ${membersSvg}

      <!-- 9th Planned Slot Faded Out ("2人予定→1人のみ合格!") -->
      <g transform="translate(534,262)" opacity="${(0.85 - 0.35 * b1).toFixed(2)}">
        <circle cx="0" cy="-34" r="12" fill="none" stroke="#94A3B8" stroke-width="2.4" stroke-dasharray="4 3"/>
        <path d="M-15,12 C-15,-12 -8,-18 0,-18 C8,-18 15,-12 15,12 Z" fill="none" stroke="#94A3B8" stroke-width="2.4" stroke-dasharray="4 3"/>
        <line x1="-14" y1="-44" x2="14" y2="6" stroke="#FB7185" stroke-width="3.5" opacity="${b1.toFixed(2)}"/>
        <text x="0" y="34" text-anchor="middle" fill="#FDA4AF" font-size="13" font-weight="900">9人目なし</text>
      </g>

      <!-- Callout Pills -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="36" y="118" width="192" height="52" rx="14" fill="rgba(15,23,42,0.9)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="132" y="140" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="900">追加オーディション</text>
        <text x="132" y="161" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">1人だけ別格の衝撃!</text>
      </g>
      <g opacity="${b1.toFixed(3)}">
        <rect x="372" y="118" width="192" height="52" rx="14" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="468" y="140" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">単独合格＆センター</text>
        <text x="468" y="161" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">後藤真希（8人体制）</text>
      </g>

      <!-- Stage Label -->
      <text x="300" y="306" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900" opacity="${shimmer.toFixed(2)}">★ 新加入でいきなりセンター大抜擢！ ★</text>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">9人企画から8人体制への英断が伝説の幕を開けた！</text>
    </svg>`;
  });

  // 7. Everything Salt MV: Yokohama Red Brick Warehouse + tons of shimmering salt creating winter magic!
  window.registerScene('songs_everything_salt_set', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const saltSpread = easeOutCubic(b1);

    // Sparkling salt/snow flakes drifting
    const flakes = [
      [54, 48], [132, 82], [218, 44], [312, 74], [412, 42], [496, 78], [546, 52],
      [92, 168], [268, 152], [386, 162], [514, 174], [164, 212], [442, 208]
    ].map(([fx, fy], i) => {
      const y = 26 + ((fy + lt * (20 + (i % 3) * 8)) % 256);
      const x = fx + Math.sin(lt * 2.0 + i) * 7;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2.2 + (i % 2) * 1.4}" fill="#FFFFFF" opacity="${(0.65 * b1).toFixed(2)}"/>`;
    }).join('');

    // Warm lit warehouse arched windows
    const windows = [132, 186, 240, 314, 368, 422].map(wx => `
      <rect x="${wx}" y="138" width="28" height="36" rx="14" fill="#FDE68A" stroke="#7C2D12" stroke-width="2.5"/>
      <rect x="${wx}" y="192" width="28" height="36" rx="4" fill="#FBBF24" stroke="#7C2D12" stroke-width="2.5"/>
    `).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="evSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B132B"/><stop offset="100%" stop-color="#1D2A4A"/>
        </linearGradient>
        <linearGradient id="evSalt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#BAE6FD"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#evSky)" stroke="#38BDF8" stroke-width="2.8"/>

      <!-- Autumn Loc Badge (Beat 0) -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="30" y="28" width="206" height="44" rx="14" fill="rgba(251,146,60,0.22)" stroke="#FB923C" stroke-width="2.4"/>
        <text x="133" y="56" text-anchor="middle" fill="#FED7AA" font-size="16.5" font-weight="900">2000年10月 秋ロケ</text>
      </g>

      <!-- Yokohama Red Brick Warehouse Silhouette -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <!-- Roof & Gables -->
        <polygon points="94,114 300,72 506,114" fill="#475569" stroke="#CBD5E1" stroke-width="2.2"/>
        <rect x="108" y="114" width="384" height="148" fill="#9A3412" stroke="#FDBA74" stroke-width="2.5"/>
        <!-- Center triangular pediment -->
        <polygon points="266,114 300,82 334,114" fill="#B45309" stroke="#FDBA74" stroke-width="2.2"/>
        <rect x="278" y="190" width="44" height="72" rx="20" fill="#451A03" stroke="#FDBA74" stroke-width="2.5"/>
        ${windows}
        <rect x="218" y="76" width="164" height="26" rx="13" fill="rgba(15,23,42,0.88)" stroke="#FDBA74" stroke-width="1.8"/>
        <text x="300" y="94" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">横浜赤レンガ倉庫</text>
      </g>

      <!-- Studio Cinema Spotlights -->
      <polygon points="48,266 240,148 268,266" fill="rgba(255,218,77,0.12)" opacity="${b1.toFixed(2)}"/>
      <polygon points="552,266 360,148 332,266" fill="rgba(56,189,248,0.14)" opacity="${b1.toFixed(2)}"/>

      <!-- Tons of Shimmering Salt Blanket spreading across the ground (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M18,268 Q150,${(258 - 14 * saltSpread).toFixed(1)} 300,${(264 - 10 * saltSpread).toFixed(1)} T582,266 L582,334 L18,334 Z" fill="url(#evSalt)"/>
        <!-- Shimmering Salt Crystal Diamonds -->
        ${[[112, 294], [218, 286], [344, 296], [468, 286], [532, 304]].map(([cx, cy], i) => {
          const sp = 0.55 + 0.45 * Math.sin(lt * 6 + i * 1.4);
          return `<polygon points="${cx},${cy - 8} ${cx + 6},${cy} ${cx},${cy + 8} ${cx - 6},${cy}" fill="#38BDF8" opacity="${sp.toFixed(2)}"/>`;
        }).join('')}
        <rect x="150" y="282" width="300" height="42" rx="21" fill="#0F172A" stroke="#FFDA4D" stroke-width="3"/>
        <text x="300" y="310" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">何トンもの「塩」で銀世界！</text>
      </g>

      ${flakes}

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">雪の降らない秋に大量の塩で冬の魔法を演出した！</text>
    </svg>`;
  });

  // 8. Billie Jean Moonwalk: 1983 Motown 25 spotlight + animated backward-gliding loafers & white glove!
  window.registerScene('songs_billie_jean_moonwalk', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Smooth cyclic backward slide (right -> left)
    const cycle = (lt * 0.55) % 1;
    const slideX = 396 - cycle * 190 * b1;
    const stepPhase = Math.sin(lt * 6.5);
    const leftToe = Math.max(0, stepPhase) * -22;
    const rightToe = Math.max(0, -stepPhase) * -22;
    const gloveSpark = 0.55 + 0.45 * Math.sin(lt * 7.5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="mjSpot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#0A0918" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- Iconic Motown 25 Overhead Spotlight -->
      <polygon points="300,18 110,310 490,310" fill="url(#mjSpot)"/>

      <!-- Top Left: Black Hat + Jacket Badge (Beat 0) -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="30" y="28" width="186" height="68" rx="15" fill="rgba(255,255,255,0.08)" stroke="#CBD5E1" stroke-width="2.2"/>
        <!-- Fedora Hat Silhouette -->
        <ellipse cx="72" cy="66" rx="26" ry="7" fill="#1E293B" stroke="#FFFFFF" stroke-width="2"/>
        <path d="M54,64 L60,44 Q72,48 84,44 L90,64 Z" fill="#1E293B" stroke="#FFFFFF" stroke-width="2"/>
        <text x="150" y="58" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">1983年特番</text>
        <text x="150" y="80" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">黒衣装で登場</text>
      </g>

      <!-- Top Right: Sparkling White Sequin Glove (Beat 0) -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="384" y="28" width="186" height="68" rx="15" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="2.4"/>
        <g transform="translate(414,42) scale(0.76)">
          <path d="M16 32 V14 A3 3 0 0 1 22 14 V26 V10 A3 3 0 0 1 28 10 V26 V12 A3 3 0 0 1 34 12 V26 V17 A3 3 0 0 1 40 17 V36 C40 46 34 52 25 52 C17 52 10 46 10 36 V30 A3 3 0 0 1 16 30 Z" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2.5"/>
          <circle cx="24" cy="34" r="3" fill="#FFDA4D" opacity="${gloveSpark.toFixed(2)}"/>
        </g>
        <text x="506" y="58" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="900">象徴アイテム</text>
        <text x="506" y="80" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">輝く白い手袋</text>
      </g>

      <!-- Stage Floor Perspective Grid -->
      <rect x="34" y="264" width="532" height="54" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,218,77,0.4)" stroke-width="2"/>
      ${[110, 190, 270, 350, 430, 510].map(gx => `<line x1="${gx}" y1="264" x2="${gx}" y2="318" stroke="rgba(255,255,255,0.14)" stroke-width="1.6"/>`).join('')}

      <!-- Animated Moonwalk Legs, White Socks & Black Loafers gliding backwards! -->
      <g transform="translate(${slideX.toFixed(1)},236)">
        <!-- Back Leg / Foot -->
        <g transform="translate(-26,0) rotate(${leftToe.toFixed(1)}, 12, 26)">
          <rect x="-10" y="-66" width="22" height="58" rx="6" fill="#18181B" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="-8" y="-12" width="18" height="24" rx="4" fill="#FFFFFF"/>
          <path d="M-12,10 H24 C32,10 34,26 24,26 H-12 Z" fill="#111827" stroke="#FFDA4D" stroke-width="2.4"/>
        </g>
        <!-- Front Leg / Foot -->
        <g transform="translate(26,0) rotate(${rightToe.toFixed(1)}, 12, 26)">
          <rect x="-10" y="-66" width="22" height="58" rx="6" fill="#18181B" stroke="#CBD5E1" stroke-width="2"/>
          <rect x="-8" y="-12" width="18" height="24" rx="4" fill="#FFFFFF"/>
          <path d="M-12,10 H24 C32,10 34,26 24,26 H-12 Z" fill="#111827" stroke="#FFFFFF" stroke-width="2.4"/>
        </g>
      </g>

      <!-- Motion Illusion Arrows (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Looks like walking FORWARD (right) -->
        <line x1="210" y1="134" x2="394" y2="134" stroke="#38BDF8" stroke-width="4.5" stroke-dasharray="8 6"/>
        <polygon points="404,134 388,125 388,143" fill="#38BDF8"/>
        <rect x="216" y="102" width="174" height="26" rx="13" fill="rgba(14,165,233,0.9)"/>
        <text x="303" y="120" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">足の動き：前へ歩く</text>

        <!-- Actual glide BACKWARD (left) -->
        <line x1="420" y1="292" x2="180" y2="292" stroke="#FFDA4D" stroke-width="5.5"/>
        <polygon points="168,292 186,282 186,302" fill="#FFDA4D"/>
        <rect x="208" y="278" width="188" height="28" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.4"/>
        <text x="302" y="297" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">← 体は後ろへ滑る！</text>
      </g>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">世界が総立ちで大熱狂した伝説のムーンウォーク！</text>
    </svg>`;
  });

  // 9. Ii Hi Tabidachi: Hidden sponsors "日旅" (日本旅行) & "日立" (日立製作所) glowing inside the song title!
  window.registerScene('songs_iihi_hidden_sponsors', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.8);
    const chars = ['い', 'い', '日', '旅', '立', 'ち'];
    const startX = 62;
    const stepX = 82;

    const tiles = chars.map((ch, i) => {
      const cx = startX + i * stepX;
      const isHi = i === 2;
      const isTabi = i === 3;
      const isTachi = i === 4;
      let fill = 'rgba(255,255,255,0.08)';
      let stroke = 'rgba(255,255,255,0.28)';
      let tCol = '#CBD5E1';
      if (isHi) {
        fill = b1 > 0.4 ? 'rgba(255,218,77,0.34)' : 'rgba(56,189,248,0.3)';
        stroke = '#FFDA4D';
        tCol = '#FFFFFF';
      } else if (isTabi && b0 > 0.1) {
        fill = 'rgba(56,189,248,0.28)';
        stroke = '#38BDF8';
        tCol = '#FFFFFF';
      } else if (isTachi && b1 > 0.1) {
        fill = 'rgba(255,218,77,0.28)';
        stroke = '#FFDA4D';
        tCol = '#FFFFFF';
      }
      return `<g>
        <rect x="${cx - 32}" y="142" width="64" height="78" rx="16" fill="${fill}" stroke="${stroke}" stroke-width="${(isHi || isTabi || isTachi) ? 3.6 : 2}"/>
        <text x="${cx}" y="195" text-anchor="middle" fill="${tCol}" font-size="40" font-weight="900">${ch}</text>
      </g>`;
    }).join('');

    const hiX = startX + 2 * stepX;     // 226
    const tabiX = startX + 3 * stepX;   // 308
    const tachiX = startX + 4 * stepX;  // 390

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#170C2A" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- Upper Bracket: 日 + 旅 = 日本旅行 (Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M${hiX},136 L${hiX},108 L${tabiX},108 L${tabiX},136" fill="none" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="${(hiX + tabiX) / 2}" y1="108" x2="${(hiX + tabiX) / 2}" y2="90" stroke="#38BDF8" stroke-width="4"/>
        <rect x="128" y="34" width="278" height="58" rx="16" fill="rgba(14,165,233,0.24)" stroke="#38BDF8" stroke-width="3"/>
        <text x="267" y="59" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">① 協賛「日旅」</text>
        <text x="267" y="83" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">日本旅行 が隠れる！</text>
      </g>

      <!-- 6 Luminous Song Title Tiles -->
      ${tiles}
      <!-- Shared Kanji Sparkle on 「日」 -->
      <circle cx="${hiX}" cy="142" r="${(7 + 3 * pulse).toFixed(1)}" fill="#FFDA4D" opacity="${b1.toFixed(2)}"/>

      <!-- Lower Arc Bracket: 日 + 立 = 日立製作所 (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M${hiX},226 L${hiX},254 L${tachiX},254 L${tachiX},226" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="${(hiX + tachiX) / 2}" y1="254" x2="${(hiX + tachiX) / 2}" y2="270" stroke="#FFDA4D" stroke-width="4"/>
        <rect x="166" y="270" width="284" height="56" rx="16" fill="rgba(255,218,77,0.24)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="308" y="293" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">② 協賛「日立」</text>
        <text x="308" y="317" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">日立製作所 も合体！</text>
      </g>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">自然な日本語に協賛2社の名前を溶け込ませた神技！</text>
    </svg>`;
  });

  // 10. Kabutomushi: Armored rhinoceros beetle shell opening softly to reveal a tender pulsing heart in winter snow!
  window.registerScene('songs_kabutomushi_armor', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const openDeg = 32 * easeInOutCubic(b1);
    const heartBeat = 1 + 0.08 * Math.sin(lt * 5.6);

    const snow = [
      [54, 46], [134, 86], [228, 38], [384, 52], [478, 38], [546, 92],
      [78, 256], [522, 248], [164, 304], [438, 298]
    ].map(([sx, sy], i) => {
      const y = 24 + ((sy + lt * (16 + (i % 3) * 6)) % 304);
      const x = sx + Math.sin(lt * 1.8 + i) * 7;
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${2.4 + (i % 2) * 1.4}" fill="#E0F2FE" opacity="0.58"/>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="kabuGlow" cx="50%" cy="54%" r="44%">
          <stop offset="0%" stop-color="#F472B6" stop-opacity="${(0.14 + 0.32 * b1).toFixed(2)}"/>
          <stop offset="100%" stop-color="#160D28" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#150C2A" stroke="#F472B6" stroke-width="2.8"/>
      <circle cx="300" cy="196" r="146" fill="url(#kabuGlow)"/>
      ${snow}

      <!-- Left Callout: Hard Armor (Beat 0) -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="28" y="42" width="174" height="72" rx="16" fill="rgba(251,146,60,0.18)" stroke="#FB923C" stroke-width="2.6"/>
        <text x="115" y="70" text-anchor="middle" fill="#FDBA74" font-size="15" font-weight="900">外側の硬い甲羅</text>
        <text x="115" y="97" text-anchor="middle" fill="#FFFFFF" font-size="18.5" font-weight="900">強がる自分</text>
      </g>

      <!-- Right Callout: Tender Heart Inside (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="398" y="42" width="174" height="72" rx="16" fill="rgba(244,114,182,0.22)" stroke="#F472B6" stroke-width="2.8"/>
        <text x="485" y="70" text-anchor="middle" fill="#FBCFE8" font-size="15" font-weight="900">甲羅の下の内側</text>
        <text x="485" y="97" text-anchor="middle" fill="#FFFFFF" font-size="18.5" font-weight="900">脆く切ない恋心</text>
      </g>

      <!-- Stylized Rhinoceros Beetle Centerpiece -->
      <g transform="translate(300,192)">
        <!-- Beetle Legs -->
        <g stroke="#B45309" stroke-width="5" stroke-linecap="round" fill="none">
          <path d="M-42,-16 L-76,-34 L-90,-18"/>
          <path d="M42,-16 L76,-34 L90,-18"/>
          <path d="M-50,18 L-86,24 L-96,46"/>
          <path d="M50,18 L86,24 L96,46"/>
          <path d="M-40,56 L-72,82 L-64,102"/>
          <path d="M40,56 L72,82 L64,102"/>
        </g>

        <!-- Head & Iconic Horn -->
        <path d="M0,-128 L-14,-114 L-6,-106 L-6,-84 L6,-84 L6,-106 L14,-114 Z" fill="#F59E0B" stroke="#FFFDF7" stroke-width="2.2"/>
        <ellipse cx="0" cy="-64" rx="38" ry="26" fill="#78350F" stroke="#FDBA74" stroke-width="2.8"/>

        <!-- Tender Glowing Heart sheltered inside (revealed as wing cases open on Beat 1!) -->
        <g transform="translate(0,22) scale(${(heartBeat * (0.55 + 0.45 * b1)).toFixed(3)})" opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
          <path d="M0,40 C-36,14 -44,-14 -28,-30 C-14,-44 0,-28 0,-18 C0,-28 14,-44 28,-30 C44,-14 36,14 0,40 Z" fill="#F472B6" stroke="#FFFFFF" stroke-width="3.5"/>
        </g>

        <!-- Left Wing-Case (Armored Shell) opening smoothly outward -->
        <g transform="rotate(${openDeg.toFixed(1)}, 0, -40)">
          <path d="M0,-44 C-48,-44 -60,24 -44,82 C-30,104 -8,108 0,98 Z" fill="#92400E" stroke="#FDBA74" stroke-width="3"/>
          <path d="M-16,-24 C-32,8 -34,44 -20,76" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="4" stroke-linecap="round"/>
        </g>
        <!-- Right Wing-Case (Armored Shell) opening smoothly outward -->
        <g transform="rotate(${(-openDeg).toFixed(1)}, 0, -40)">
          <path d="M0,-44 C48,-44 60,24 44,82 C30,104 8,108 0,98 Z" fill="#92400E" stroke="#FDBA74" stroke-width="3"/>
          <path d="M16,-24 C32,8 34,44 20,76" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>

      <!-- Footer -->
      <rect x="14" y="350" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">強い甲羅の下に隠れた恋心をカブトムシに投影した！</text>
    </svg>`;
  });
})();
