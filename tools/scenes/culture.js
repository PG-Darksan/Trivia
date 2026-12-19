// Bespoke animated SVG scenes for Culture & Language
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Letter 'A' rotating smoothly from an upside-down Phoenician Ox Head (Aleph) into 'A'! (PRESERVED)
  window.registerScene('aleph_ox_morph', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const rot = 180 * easeInOutCubic(b1);
    const morphCol = b1 > 0.55 ? '#FFDA4D' : '#FDBA74';
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="314" rx="24" fill="rgba(34,20,16,0.92)" stroke="#F5C451" stroke-width="3.2"/>
      <!-- Left label: Original Ox Head -->
      <rect x="36" y="36" width="176" height="62" rx="14" fill="rgba(255,255,255,0.08)" stroke="#FDBA74" stroke-width="2.4"/>
      <text x="124" y="64" text-anchor="middle" fill="#FDBA74" font-size="16" font-weight="900">① 紀元前の文字</text>
      <text x="124" y="88" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900">アレフ（牛の顔）</text>

      <!-- Right label: Rotated 180° = A -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="388" y="36" width="176" height="62" rx="14" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="476" y="64" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">② 180°回転！</text>
        <text x="476" y="88" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900">現在の「A」</text>
      </g>

      <!-- Rotating Ox Head / Letter A vector -->
      <g transform="translate(300,192)">
        <circle cx="0" cy="0" r="106" fill="rgba(245,196,81,0.12)" stroke="rgba(245,196,81,0.45)" stroke-width="2.5" stroke-dasharray="10 7"/>
        <g transform="rotate(${rot.toFixed(1)})">
          <!-- Two horns + V snout + brow crossbar -->
          <path d="M-66,-86 L0,86 L66,-86" fill="none" stroke="${morphCol}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="-44" y1="-26" x2="44" y2="-26" stroke="${morphCol}" stroke-width="16" stroke-linecap="round"/>
          <!-- Subtle ox eyes that fade out as it becomes letter A -->
          <g opacity="${(1 - b1 * 0.92).toFixed(2)}">
            <circle cx="-18" cy="6" r="6" fill="#FFFFFF"/>
            <circle cx="18" cy="6" r="6" fill="#FFFFFF"/>
          </g>
        </g>
        <!-- Rotation indicator arc -->
        <text x="0" y="128" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">${b1 > 0.55 ? '角が足になって「A」が完成！' : '角が上向きの「牛の顔」'}</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="20" font-weight="900">逆さまにすると「牛の2本の角と顔」がそのまま見える！</text>
    </svg>`;
  });

  // 2. Ampersand '&': Latin letters 'E' and 't' sliding together and morphing into cursive '&'!
  window.registerScene('ampersand_et_ligature', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const merge = easeInOutCubic(b1);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.2);

    // E slides right from -58 toward -12; t slides left from +58 toward +18, then fades into stylized Et-ligature '&'
    const ex = -64 + merge * 48;
    const tx = 64 - merge * 44;
    const separateOp = clamp(1 - merge * 1.35, 0, 1);
    const ligatureOp = clamp((merge - 0.25) / 0.75, 0, 1);
    const dashOff = (-(lt * 36) % 24).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="314" rx="24" fill="rgba(34,20,16,0.92)" stroke="#F5C451" stroke-width="3.2"/>
      <!-- Parchment calligraphy guide lines -->
      <line x1="48" y1="126" x2="552" y2="126" stroke="rgba(245,196,81,0.18)" stroke-width="1.5" stroke-dasharray="6 6"/>
      <line x1="48" y1="242" x2="552" y2="242" stroke="rgba(245,196,81,0.28)" stroke-width="1.8"/>

      <!-- Top step pills -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="34" y="32" width="172" height="58" rx="14" fill="rgba(56,189,248,0.15)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="120" y="57" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">① ラテン語「そして」</text>
        <text x="120" y="80" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">E ＋ t（エット）</text>
      </g>

      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="394" y="32" width="172" height="58" rx="14" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="480" y="57" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">② 続け書きで合体！</text>
        <text x="480" y="80" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">合字「&amp;」に変化</text>
      </g>

      <!-- Center Morph Stage -->
      <g transform="translate(300,192)">
        <circle cx="0" cy="0" r="102" fill="rgba(245,196,81,0.10)" stroke="rgba(245,196,81,0.42)" stroke-width="2.4" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}"/>

        <!-- Stage A: Separate 'E' (cyan) and 't' (rose) sliding together -->
        <g opacity="${separateOp.toFixed(3)}">
          <g transform="translate(${ex.toFixed(1)},0)">
            <path d="M24,-54 C-22,-54 -36,-22 -24,0 C-38,24 -22,52 28,48 M-20,-2 L18,-2" fill="none" stroke="#38BDF8" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="0" y="82" text-anchor="middle" fill="#7DD3FC" font-size="18" font-weight="900">E</text>
          </g>
          <g transform="translate(${tx.toFixed(1)},0)">
            <path d="M-4,-58 L-4,28 C-4,48 16,52 34,36 M-26,-16 L24,-16" fill="none" stroke="#FB7185" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="4" y="82" text-anchor="middle" fill="#FDA4AF" font-size="18" font-weight="900">t</text>
          </g>
        </g>

        <!-- Stage B: Cursive Italic '&' showing 'E' loop in cyan + 't' stroke in rose + golden ligature glow -->
        <g opacity="${ligatureOp.toFixed(3)}" transform="scale(${(0.84 + 0.16 * easeOutBack(ligatureOp)).toFixed(3)})">
          <!-- Soft golden halo -->
          <path d="M10,-52 C-24,-54 -38,-28 -18,-6 C-48,14 -44,54 -6,54 C24,54 44,24 56,-6 M-18,-6 L56,52" fill="none" stroke="rgba(255,218,77,0.32)" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- 'E' skeleton (upper & lower bowls) -->
          <path d="M18,-44 C-14,-64 -38,-36 -18,-8 C-48,14 -40,56 -2,54 C24,52 38,34 48,10" fill="none" stroke="#38BDF8" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- 't' skeleton (diagonal stem & crossbar) -->
          <path d="M-18,-8 L54,50" fill="none" stroke="#FB7185" stroke-width="14" stroke-linecap="round"/>
          <path d="M22,6 L64,6" fill="none" stroke="#FB7185" stroke-width="11" stroke-linecap="round"/>
          <!-- Golden joining crest -->
          <circle cx="-18" cy="-8" r="7" fill="#FFDA4D" opacity="${pulse.toFixed(2)}"/>
        </g>

        <!-- Color legend pills inside card -->
        <g opacity="${ligatureOp.toFixed(3)}">
          <rect x="-252" y="42" width="122" height="34" rx="12" fill="rgba(14,165,233,0.22)" stroke="#38BDF8" stroke-width="2"/>
          <text x="-191" y="64" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">青＝Eの丸み</text>
          <rect x="130" y="42" width="122" height="34" rx="12" fill="rgba(251,113,133,0.22)" stroke="#FB7185" stroke-width="2"/>
          <text x="191" y="64" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="900">赤＝tの交差</text>
        </g>

        <text x="0" y="122" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">${b1 > 0.45 ? '斜体フォントだと「Eとt」がくっきり見える！' : '急いで書くうち2文字がつながった'}</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="20" font-weight="900">「&amp;」はラテン語「et（そして）」の続け書き！</text>
    </svg>`;
  });

  // 3. 1891 Basketball Peach Basket at 3.05m balcony + ladder retrieval vs modern open net!
  window.registerScene('basketball_peach_basket', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Animated shot arc into peach basket on beat 0
    const shotP = clamp(b0 * 1.15, 0, 1);
    const bx = 76 + shotP * 144;
    const by = 224 - Math.sin(shotP * Math.PI) * 142 - shotP * 86;
    const ladderSlide = easeOutCubic(b1);
    const climbY = 278 - ladderSlide * 116 + Math.sin(lt * 5) * 3 * b1;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left Panel: 1891 Peach Basket + Ladder -->
      <rect x="16" y="16" width="356" height="316" rx="22" fill="rgba(34,20,16,0.94)" stroke="#F5C451" stroke-width="3"/>
      <rect x="32" y="30" width="174" height="32" rx="16" fill="#F59E0B"/>
      <text x="119" y="51" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">1891年 初代ゴール</text>

      <!-- Gym floor & balcony wall -->
      <line x1="28" y1="306" x2="360" y2="306" stroke="#D97706" stroke-width="3.5"/>
      <rect x="274" y="106" width="84" height="24" rx="4" fill="#78350F" stroke="#FDE68A" stroke-width="2"/>
      <rect x="280" y="70" width="76" height="36" fill="none" stroke="#D97706" stroke-width="3"/>
      <line x1="300" y1="70" x2="300" y2="106" stroke="#D97706" stroke-width="2.5"/>
      <line x1="322" y1="70" x2="322" y2="106" stroke="#D97706" stroke-width="2.5"/>
      <line x1="344" y1="70" x2="344" y2="106" stroke="#D97706" stroke-width="2.5"/>

      <!-- Height dimension arrow: 3.05m (10ft) -->
      <line x1="336" y1="134" x2="336" y2="300" stroke="#FFDA4D" stroke-width="2.5" stroke-dasharray="5 4"/>
      <polygon points="336,130 330,142 342,142" fill="#FFDA4D"/>
      <polygon points="336,304 330,292 342,292" fill="#FFDA4D"/>
      <rect x="284" y="198" width="80" height="44" rx="10" fill="rgba(15,23,42,0.92)" stroke="#FFDA4D" stroke-width="2"/>
      <text x="324" y="217" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">3.05m</text>
      <text x="324" y="234" text-anchor="middle" fill="#CBD5E1" font-size="12" font-weight="800">(10ft)</text>

      <!-- Shot trajectory dashed curve -->
      <path d="M76,224 Q148,54 220,138" fill="none" stroke="rgba(251,146,60,0.55)" stroke-width="3" stroke-dasharray="6 5"/>

      <!-- Flying / Seated Basketball -->
      <g transform="translate(${bx.toFixed(1)},${by.toFixed(1)})">
        <circle cx="0" cy="0" r="17" fill="#EA580C" stroke="#24231F" stroke-width="2.8"/>
        <path d="M-16,0 H16 M0,-16 V16 M-11,-11 Q0,0 -11,11 M11,-11 Q0,0 11,11" fill="none" stroke="#24231F" stroke-width="1.6"/>
      </g>

      <!-- Wooden Peach Basket nailed to balcony (SOLID BOTTOM!) -->
      <g transform="translate(220,138)">
        <polygon points="-28,-12 28,-12 21,36 -21,36" fill="#D97706" stroke="#FFFDF7" stroke-width="2.6"/>
        <!-- Woven horizontal bands -->
        <line x1="-26" y1="2" x2="26" y2="2" stroke="#78350F" stroke-width="2.5"/>
        <line x1="-24" y1="16" x2="24" y2="16" stroke="#78350F" stroke-width="2.5"/>
        <!-- Solid bottom highlight -->
        <rect x="-22" y="33" width="44" height="8" rx="3" fill="#FB7185" stroke="#FFFFFF" stroke-width="1.8"/>
        <text x="0" y="59" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="900">底あり（詰まる!）</text>
      </g>

      <!-- Wooden Ladder sliding in on Beat 1 to retrieve the ball! -->
      <g opacity="${ladderSlide.toFixed(3)}" transform="translate(${((1 - ladderSlide) * -45).toFixed(1)},0)">
        <line x1="128" y1="306" x2="184" y2="146" stroke="#FDE68A" stroke-width="6" stroke-linecap="round"/>
        <line x1="158" y1="306" x2="214" y2="146" stroke="#FDE68A" stroke-width="6" stroke-linecap="round"/>
        ${[0, 1, 2, 3, 4, 5].map(k => {
          const t = (k + 0.6) / 6.2;
          const x1 = 128 + (184 - 128) * t;
          const y1 = 306 + (146 - 306) * t;
          return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${(x1 + 30).toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>`;
        }).join('')}
        <!-- Climber badge moving up -->
        <g transform="translate(${(152 + ladderSlide * 36).toFixed(1)},${climbY.toFixed(1)})">
          <circle cx="0" cy="-12" r="9" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M-10,12 C-10,-1 10,-1 10,12 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
        </g>
        <rect x="28" y="246" width="136" height="44" rx="12" fill="rgba(14,165,233,0.9)" stroke="#FFFFFF" stroke-width="2"/>
        <text x="96" y="265" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">得点ごとに</text>
        <text x="96" y="283" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">はしごで回収!</text>
      </g>

      <!-- Right Panel: Modern Open-Bottom Hoop -->
      <g opacity="${(0.3 + 0.7 * b1).toFixed(3)}">
        <rect x="386" y="16" width="198" height="316" rx="22" fill="rgba(14,28,46,0.92)" stroke="#34D399" stroke-width="3"/>
        <rect x="404" y="30" width="162" height="32" rx="16" fill="#34D399"/>
        <text x="485" y="51" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">現代のネット式</text>
        <!-- Backboard + Hoop + Open Net -->
        <rect x="430" y="84" width="110" height="70" rx="6" fill="rgba(255,255,255,0.12)" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="462" y="114" width="46" height="32" fill="none" stroke="#FB7185" stroke-width="2.5"/>
        <ellipse cx="485" cy="148" rx="30" ry="7" fill="none" stroke="#EA580C" stroke-width="5"/>
        <path d="M457,150 L468,202 M513,150 L502,202 M470,152 L476,202 M500,152 L494,202 M460,168 L510,168 M465,186 L505,186" stroke="#E2E8F0" stroke-width="2.2" fill="none"/>
        <!-- Falling ball straight through! -->
        <circle cx="485" cy="${(166 + ((lt * 70) % 92)).toFixed(1)}" r="15" fill="#EA580C" stroke="#FFFFFF" stroke-width="2.2"/>
        <text x="485" y="290" text-anchor="middle" fill="#34D399" font-size="17" font-weight="900">底をくり抜き</text>
        <text x="485" y="314" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="800">試合が止まらない！</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">桃のかごの底をくり抜いたことで今のネットへ進化！</text>
    </svg>`;
  });

  // 4. Rembrandt's Night Watch: Animated cleaning wipe scrubbing dark yellowed varnish to reveal daytime sun!
  window.registerScene('night_watch_varnish', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Cleaning wipe sweeps across canvas from x=46 to x=430 on beat 1 (with slight gentle breathing)
    const wipeP = easeInOutCubic(b1);
    const wipeX = 52 + wipeP * 372 + (b1 > 0.9 ? Math.sin(lt * 2.2) * 8 : 0);

    // Stylized Night Watch composition (Captain Cocq in black+red sash, Lt. Ruytenburch in golden coat, spears, arch)
    const paintingArt = (isClean) => `
      <!-- Background archway & sky/daylight -->
      <rect x="44" y="42" width="512" height="258" fill="${isClean ? '#5C4426' : '#18110A'}"/>
      <!-- Golden daytime sunbeam streaming diagonally through arch -->
      <polygon points="102,42 292,42 426,300 184,300" fill="${isClean ? 'rgba(254,240,138,0.34)' : 'rgba(120,90,30,0.08)'}"/>
      <!-- Archway stone -->
      <path d="M168,300 V132 A92,82 0 0 1 352,132 V300" fill="none" stroke="${isClean ? '#A8895E' : '#2C2115'}" stroke-width="18"/>
      <!-- Militia Pikes / Lances -->
      <g stroke="${isClean ? '#D6B98C' : '#3E2F1E'}" stroke-width="4" stroke-linecap="round">
        <line x1="114" y1="286" x2="176" y2="54"/>
        <line x1="146" y1="286" x2="210" y2="52"/>
        <line x1="422" y1="286" x2="366" y2="56"/>
        <line x1="464" y1="286" x2="412" y2="58"/>
      </g>
      <!-- Banner flag -->
      <path d="M192,62 Q232,76 254,116 Q216,120 182,102 Z" fill="${isClean ? '#B45309' : '#2D1B0E'}" opacity="0.88"/>
      <!-- Background militia silhouettes -->
      <g fill="${isClean ? '#4A3520' : '#140E08'}">
        <circle cx="136" cy="176" r="16"/><rect x="116" y="194" width="40" height="96" rx="12"/>
        <circle cx="446" cy="178" r="16"/><rect x="426" y="196" width="40" height="94" rx="12"/>
      </g>
      <!-- Captain Frans Banninck Cocq (left-center, black cloak + bright crimson sash) -->
      <g transform="translate(242,174)">
        <ellipse cx="0" cy="-22" rx="28" ry="8" fill="${isClean ? '#1C1917' : '#090705'}"/>
        <circle cx="0" cy="-12" r="17" fill="${isClean ? '#FDBA74' : '#6B4C32'}"/>
        <path d="M-28,12 L28,12 L34,116 L-34,116 Z" fill="${isClean ? '#292524' : '#0C0A09'}"/>
        <!-- White lace collar -->
        <polygon points="-16,12 16,12 0,30" fill="${isClean ? '#FFFDF7' : '#574B3E'}"/>
        <!-- Iconic Red Sash -->
        <path d="M-24,22 L28,62 L20,76 L-30,36 Z" fill="${isClean ? '#DC2626' : '#451212'}"/>
      </g>
      <!-- Lieutenant Willem van Ruytenburch (right-center, bright golden doublet!) -->
      <g transform="translate(342,184)">
        <ellipse cx="0" cy="-22" rx="26" ry="7" fill="${isClean ? '#EAB308' : '#423210'}"/>
        <circle cx="0" cy="-12" r="16" fill="${isClean ? '#FED7AA' : '#6B4C32'}"/>
        <path d="M-26,10 L26,10 L32,106 L-32,106 Z" fill="${isClean ? '#FACC15' : '#4A3A15'}"/>
        <!-- White sash -->
        <path d="M-22,22 L24,52 L18,64 L-28,34 Z" fill="${isClean ? '#FFFBEB' : '#524634'}"/>
      </g>
      <!-- Sunburst icon in clean daytime mode -->
      ${isClean ? `<g transform="translate(106,86)">
        <circle cx="0" cy="0" r="18" fill="#FFDA4D" opacity="0.92"/>
        <circle cx="0" cy="0" r="28" fill="#FFDA4D" opacity="0.25"/>
      </g>` : ''}
    `;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="nwCleanClip"><rect x="44" y="42" width="${Math.max(0, wipeX - 44).toFixed(1)}" height="258"/></clipPath>
        <clipPath id="nwDarkClip"><rect x="${wipeX.toFixed(1)}" y="42" width="${Math.max(0, 556 - wipeX).toFixed(1)}" height="258"/></clipPath>
      </defs>

      <!-- Ornate museum gold picture frame -->
      <rect x="20" y="18" width="560" height="306" rx="18" fill="#451A03" stroke="#F5C451" stroke-width="5"/>
      <rect x="34" y="32" width="532" height="278" rx="10" fill="#1C1917" stroke="#FDE68A" stroke-width="2.5"/>

      <!-- Right side: Dark yellowed varnished version -->
      <g clip-path="url(#nwDarkClip)">${paintingArt(false)}</g>
      <!-- Left side: Cleaned sunlit daytime version -->
      <g clip-path="url(#nwCleanClip)">${paintingArt(true)}</g>

      <!-- Animated restoration wipe bar + cloth icon -->
      <line x1="${wipeX.toFixed(1)}" y1="36" x2="${wipeX.toFixed(1)}" y2="306" stroke="#FFDA4D" stroke-width="5"/>
      <g transform="translate(${wipeX.toFixed(1)},170)">
        <circle cx="0" cy="0" r="22" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="0" y="7" text-anchor="middle" fill="#24231F" font-size="18" font-weight="900">⇄</text>
      </g>

      <!-- Clean vs Dark labels -->
      <g opacity="${clamp(b1 * 1.4, 0, 1).toFixed(3)}">
        <rect x="56" y="246" width="176" height="42" rx="12" fill="rgba(255,218,77,0.94)" stroke="#24231F" stroke-width="2.5"/>
        <text x="144" y="273" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">☀ 修復後：昼の光！</text>
      </g>
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="372" y="54" width="172" height="42" rx="12" fill="rgba(15,23,42,0.88)" stroke="#94A3B8" stroke-width="2.2"/>
        <text x="458" y="81" text-anchor="middle" fill="#CBD5E1" font-size="15.5" font-weight="900">変色したワニス層</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">黒ずんだワニスを落とすと、明るい昼間の光が現れた！</text>
    </svg>`;
  });

  // 5. Edo Townhouse 'Udatsu' Fire Wall stopping fire sparks from spreading to the neighboring roof!
  window.registerScene('udatsu_fire_wall', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const wallRise = easeOutBack(b1);
    const flicker = 0.88 + 0.12 * Math.sin(lt * 11);

    // Animated flying fire sparks originating from left roof and bouncing/stopping at x=284 when udatsu rises!
    let sparks = '';
    for (let i = 0; i < 7; i++) {
      const p = (lt * 0.85 + i * 0.145) % 1;
      const blockedX = 110 + p * 176;
      const passX = 110 + p * 340;
      const sx = b1 > 0.3 ? Math.min(blockedX, 274) : passX;
      const bounceY = (b1 > 0.3 && blockedX > 256) ? (128 - (blockedX - 256) * 1.4) : (154 - Math.sin(p * Math.PI) * 58 + (i % 3) * 14);
      const op = (1 - p) * (b0 > 0.1 ? 0.95 : 0);
      sparks += `<circle cx="${sx.toFixed(1)}" cy="${bounceY.toFixed(1)}" r="${(4 + (i % 3) * 1.6).toFixed(1)}" fill="${i % 2 === 0 ? '#FFDA4D' : '#FB923C'}" opacity="${op.toFixed(2)}"/>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Night Edo sky backdrop -->
      <rect x="16" y="16" width="568" height="316" rx="22" fill="#18121E" stroke="#F5C451" stroke-width="3"/>

      <!-- Left Townhouse (Catching fire!) -->
      <g>
        <rect x="38" y="220" width="232" height="106" fill="#44291E" stroke="#78350F" stroke-width="2.5"/>
        <!-- Lattice windows glowing red -->
        <rect x="64" y="246" width="56" height="48" rx="4" fill="#DC2626" stroke="#FDBA74" stroke-width="2"/>
        <rect x="148" y="246" width="56" height="48" rx="4" fill="#EA580C" stroke="#FDBA74" stroke-width="2"/>
        <!-- Sloped tiled roof -->
        <polygon points="24,224 274,224 260,164 46,164" fill="#374151" stroke="#9CA3AF" stroke-width="2.5"/>
        <!-- Animated flames on left roof -->
        <g transform="translate(128,168) scale(${flicker.toFixed(3)})" opacity="${b0.toFixed(3)}">
          <path d="M-46,0 C-54,-42 -24,-66 -12,-92 C2,-66 26,-52 20,-18 C36,-46 58,-34 52,0 Z" fill="#EA580C"/>
          <path d="M-26,0 C-30,-28 -10,-46 0,-64 C12,-40 24,-24 18,0 Z" fill="#FFDA4D"/>
        </g>
        <rect x="44" y="34" width="166" height="36" rx="14" fill="rgba(220,38,38,0.9)" stroke="#FFFFFF" stroke-width="2"/>
        <text x="127" y="58" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">🔥 隣家で火災発生!</text>
      </g>

      <!-- Right Townhouse (Protected merchant house!) -->
      <g>
        <rect x="328" y="220" width="232" height="106" fill="#FFFDF7" stroke="#24231F" stroke-width="2.5"/>
        <rect x="352" y="248" width="68" height="78" fill="#78350F" stroke="#24231F" stroke-width="2"/>
        <rect x="446" y="246" width="84" height="44" rx="4" fill="#FDE68A" stroke="#78350F" stroke-width="2.5"/>
        <!-- Lattice lines -->
        <line x1="468" y1="246" x2="468" y2="290" stroke="#78350F" stroke-width="2"/>
        <line x1="490" y1="246" x2="490" y2="290" stroke="#78350F" stroke-width="2"/>
        <line x1="512" y1="246" x2="512" y2="290" stroke="#78350F" stroke-width="2"/>
        <!-- Sloped roof -->
        <polygon points="322,224 574,224 556,164 334,164" fill="#1F2937" stroke="#CBD5E1" stroke-width="2.5"/>
        <rect x="410" y="34" width="154" height="36" rx="14" fill="rgba(16,185,129,0.92)" stroke="#FFFFFF" stroke-width="2" opacity="${b1.toFixed(3)}"/>
        <text x="487" y="58" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">✓ 延焼をブロック!</text>
      </g>

      <!-- Flying fire sparks -->
      ${sparks}

      <!-- Raised 'UDATSU' (卯建) Fire Barrier Wall rising between the two roofs! -->
      <g transform="translate(300,224) scale(1,${(0.2 + 0.8 * clamp(wallRise, 0, 1.08)).toFixed(3)}) translate(-300,-224)" opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <!-- Thick white plaster fire-wall -->
        <rect x="276" y="102" width="48" height="224" fill="#FFFDF7" stroke="#FFDA4D" stroke-width="3.5"/>
        <!-- Mini tiled cap roof on top of udatsu -->
        <polygon points="256,108 300,74 344,108" fill="#1E293B" stroke="#FFDA4D" stroke-width="3"/>
        <circle cx="300" cy="74" r="7" fill="#FFDA4D"/>
        <!-- Vertical Japanese label -->
        <rect x="242" y="28" width="116" height="36" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
        <text x="300" y="52" text-anchor="middle" fill="#24231F" font-size="17" font-weight="900">うだつ（卯建）</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">屋根の両端に築く防火壁が「富と成功の証」になった！</text>
    </svg>`;
  });

  // 6. 1999 NTT Docomo 12x12 Emoji Pixel Matrix displayed in a MoMA frame!
  window.registerScene('emoji_docomo_12x12', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);

    // Three iconic 12x12 pixel patterns (Heart, Sun, Umbrella) cycling smoothly with lt!
    const HEART = [
      '............',
      '..XXX..XXX..',
      '.XXXXX.XXXX.',
      '.XXXXXXXXXX.',
      '.XXXXXXXXXX.',
      '.XXXXXXXXXX.',
      '..XXXXXXXX..',
      '...XXXXXX...',
      '....XXXX....',
      '.....XX.....',
      '............',
      '............'
    ];
    const SUN = [
      '.....XX.....',
      '.X...XX...X.',
      '..X......X..',
      '....XXXX....',
      '...XXXXXX...',
      'XX.XXXXXX.XX',
      'XX.XXXXXX.XX',
      '...XXXXXX...',
      '....XXXX....',
      '..X......X..',
      '.X...XX...X.',
      '.....XX.....'
    ];
    const UMBRELLA = [
      '.....XX.....',
      '...XXXXXX...',
      '..XXXXXXXX..',
      '.XXXXXXXXXX.',
      'XXXXXXXXXXXX',
      'XX..XXXX..XX',
      '.....XX.....',
      '.....XX.....',
      '.....XX.....',
      '...X.XX.....',
      '...XXXX.....',
      '....XX......'
    ];
    const glyphs = [
      { grid: HEART, col: '#FB7185', name: 'ハート' },
      { grid: SUN, col: '#FFDA4D', name: '晴れ（太陽）' },
      { grid: UMBRELLA, col: '#38BDF8', name: '雨（傘）' },
    ];
    const gIdx = Math.floor(lt / 2.2) % glyphs.length;
    const cur = glyphs[gIdx];

    const gx0 = 76, gy0 = 78, cell = 17;
    let pixels = '';
    const revealCount = Math.floor(b0 * 144);
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 12; c++) {
        const idx = r * 12 + c;
        const on = cur.grid[r][c] === 'X' && idx <= revealCount;
        pixels += `<rect x="${gx0 + c * cell}" y="${gy0 + r * cell}" width="${cell - 2}" height="${cell - 2}" rx="2.5" fill="${on ? cur.col : 'rgba(255,255,255,0.06)'}" stroke="rgba(255,255,255,0.12)" stroke-width="0.8"/>`;
      }
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="316" rx="22" fill="rgba(22,18,24,0.95)" stroke="#F5C451" stroke-width="3"/>

      <!-- Left: Museum Gallery Frame holding the 12x12 Pixel Matrix -->
      <rect x="44" y="34" width="268" height="282" rx="14" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
      <rect x="64" y="66" width="228" height="228" rx="10" fill="#111827" stroke="#334155" stroke-width="2.5"/>
      <text x="178" y="56" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">12 × 12 DOT MATRIX</text>
      ${pixels}
      <text x="178" y="308" text-anchor="middle" fill="#78350F" font-size="14.5" font-weight="900">表示中：${cur.name}</text>

      <!-- Right: Info Plaques synced to beats -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="334" y="38" width="232" height="122" rx="18" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="2.6"/>
        <rect x="354" y="50" width="118" height="26" rx="13" fill="#38BDF8"/>
        <text x="413" y="68" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">1999年 日本発</text>
        <text x="354" y="108" fill="#FFFFFF" font-size="24" font-weight="900">初代 176種類</text>
        <text x="354" y="138" fill="#CBD5E1" font-size="15.5" font-weight="800">わずか144マスに感情を凝縮</text>
      </g>

      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="334" y="178" width="232" height="134" rx="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="3"/>
        <rect x="354" y="192" width="144" height="28" rx="14" fill="#FFDA4D"/>
        <text x="426" y="211" text-anchor="middle" fill="#24231F" font-size="14" font-weight="900">2016年 永久収蔵</text>
        <text x="354" y="252" fill="#FFDA4D" font-size="25" font-weight="900">NY近代美術館</text>
        <text x="354" y="284" fill="#FFFFFF" font-size="16" font-weight="800">MoMAが認めた現代アート！</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">12×12ドットの極小デザインが世界の視覚言語になった！</text>
    </svg>`;
  });

  // 7. Yose Lettering: Bold strokes expanding to fill every white gap inside signboard frame = "満員御礼"!
  window.registerScene('yose_lettering_bold', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const swell = easeInOutCubic(b1);
    const sw = 8 + swell * 22; // Stroke expands from thin 8px -> ultra-bold 30px!
    const tilt = -swell * 4.5; // Classic upward-right rise (右上がり)
    const glow = 0.65 + 0.35 * Math.sin(lt * 4.5);

    // Kanji 「大」「入」 or bold 「寄席」 motif — let's render crisp geometric kanji 「大入」 strokes so expansion is unmistakable!
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="316" rx="22" fill="rgba(34,20,16,0.94)" stroke="#F5C451" stroke-width="3"/>

      <!-- Traditional Wooden Yose Signboard (めくり / 看板) -->
      <rect x="40" y="34" width="286" height="280" rx="12" fill="#FFFDF7" stroke="#78350F" stroke-width="8"/>
      <rect x="52" y="46" width="262" height="256" rx="6" fill="none" stroke="#DC2626" stroke-width="3"/>

      <!-- Faint "empty seat" dots in white gaps that disappear as bold strokes swell! -->
      <g opacity="${((1 - swell) * 0.72 * b0).toFixed(3)}" fill="#94A3B8">
        <circle cx="96" cy="96" r="10"/><circle cx="270" cy="96" r="10"/>
        <circle cx="96" cy="252" r="10"/><circle cx="270" cy="252" r="10"/>
        <text x="183" y="290" text-anchor="middle" fill="#DC2626" font-size="14" font-weight="900">白いすき間＝空席（NG!）</text>
      </g>

      <!-- Expanding Bold Kanji 「大」+「入」 stylized Yose brush strokes -->
      <g transform="translate(183,174) rotate(${tilt.toFixed(1)})" stroke="#18181B" stroke-width="${sw.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <!-- Upper 「大」 -->
        <path d="M-86,-52 L86,-64"/>
        <path d="M0,-96 C-4,-42 -34,-4 -84,22"/>
        <path d="M4,-36 C30,-4 60,12 88,18"/>
        <!-- Lower 「入」 -->
        <path d="M-12,26 C-34,62 -64,86 -88,98"/>
        <path d="M-28,22 C12,38 48,74 86,96"/>
      </g>

      <!-- Red Stamp 「満員御礼」 popping on Beat 1 -->
      <g transform="translate(278,266) rotate(-12) scale(${(0.3 + 0.7 * easeOutBack(b1)).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <rect x="-46" y="-22" width="92" height="44" rx="8" fill="#DC2626" stroke="#FFFDF7" stroke-width="3"/>
        <text x="0" y="7" text-anchor="middle" fill="#FFFDF7" font-size="18" font-weight="900">満員御礼</text>
      </g>

      <!-- Right Side Explanation Cards -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="348" y="42" width="218" height="114" rx="18" fill="rgba(148,163,184,0.14)" stroke="#94A3B8" stroke-width="2.4"/>
        <text x="457" y="76" text-anchor="middle" fill="#CBD5E1" font-size="16" font-weight="900">① 細い文字だと…</text>
        <text x="457" y="108" text-anchor="middle" fill="#FDA4AF" font-size="21" font-weight="900">白い余白＝空席</text>
        <text x="457" y="138" text-anchor="middle" fill="#94A3B8" font-size="14.5" font-weight="800">お客が少なく見えて不吉</text>
      </g>

      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="348" y="176" width="218" height="134" rx="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="457" y="210" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">② 極太の寄席文字！</text>
        <text x="457" y="244" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">すき間なく黒々</text>
        <text x="457" y="274" text-anchor="middle" fill="#FDE68A" font-size="15.5" font-weight="800">右上がりで客足も上昇！</text>
        <circle cx="546" cy="196" r="6" fill="#FFDA4D" opacity="${glow.toFixed(2)}"/>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">看板の余白を極太の墨で埋める「客席満員」の願掛け！</text>
    </svg>`;
  });

  // 8. Gojuon / Sanskrit Vocal Tract Articulation Order: Throat (a-ka) -> Palate (sa-ta-na) -> Lips (ha-ma)!
  window.registerScene('gojuon_mouth_order', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Smooth traveling phonetic pulse from back (throat) -> middle (palate) -> front (lips)
    const phase = (lt * 0.55) % 1;
    const activeZone = phase < 0.33 ? 0 : phase < 0.66 ? 1 : 2;
    const dashOff = (-(lt * 38) % 24).toFixed(1);

    const zones = [
      { cx: 144, cy: 204, label: '① 喉の奥', kana: 'ア・カ行', col: '#FB7185' },
      { cx: 214, cy: 158, label: '② 舌・歯ぐき', kana: 'サ・タ・ナ行', col: '#38BDF8' },
      { cx: 288, cy: 184, label: '③ 唇（前）', kana: 'ハ・マ行', col: '#FFDA4D' },
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="316" rx="22" fill="rgba(18,22,36,0.95)" stroke="#F5C451" stroke-width="3"/>

      <!-- Left: Stylized Vocal Tract Side-Profile (Facing Right) -->
      <g transform="translate(0,4)">
        <!-- Head outline facing right -->
        <path d="M72,312 V146 C72,64 148,38 222,48 C272,56 292,98 290,130 L312,158 L292,168 C294,178 294,186 286,192 C294,198 290,210 278,214 L274,244 C268,266 238,274 202,276 V312 Z" fill="rgba(255,255,255,0.08)" stroke="#94A3B8" stroke-width="3"/>
        <!-- Inner oral & throat cavity -->
        <path d="M132,306 V206 C132,158 176,136 226,142 C258,146 278,162 292,184 C272,202 238,212 188,214 C172,216 164,234 164,306 Z" fill="rgba(251,113,133,0.14)" stroke="rgba(255,218,77,0.5)" stroke-width="2.2"/>

        <!-- Animated back-to-front progression arc -->
        <path d="M144,204 Q182,148 214,158 Q254,162 288,184" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}"/>

        <!-- 3 Articulation Zone Nodes -->
        ${zones.map((z, i) => {
          const isHot = activeZone === i;
          return `<g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
            ${isHot ? `<circle cx="${z.cx}" cy="${z.cy}" r="26" fill="${z.col}" opacity="0.28"/>` : ''}
            <circle cx="${z.cx}" cy="${z.cy}" r="${isHot ? 14 : 11}" fill="${z.col}" stroke="#FFFFFF" stroke-width="2.8"/>
            <text x="${z.cx}" y="${z.cy + 5}" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="900">${i + 1}</text>
          </g>`;
        }).join('')}

        <text x="184" y="296" text-anchor="middle" fill="#FDE68A" font-size="15.5" font-weight="900">発音位置：奥 ➔ 前へ移動！</text>
      </g>

      <!-- Right: 3 Synchronized Phonetic Cards -->
      ${zones.map((z, i) => {
        const y = 36 + i * 94;
        const isHot = activeZone === i;
        const bp = beatProg(anim, i < 2 ? 0 : 1, i * 0.12);
        return `<g opacity="${(0.28 + 0.72 * bp).toFixed(3)}">
          <rect x="336" y="${y}" width="232" height="80" rx="16" fill="${isHot ? 'rgba(255,218,77,0.18)' : 'rgba(255,255,255,0.06)'}" stroke="${isHot ? '#FFDA4D' : z.col}" stroke-width="${isHot ? 3.5 : 2.2}"/>
          <rect x="352" y="${y + 12}" width="112" height="24" rx="12" fill="${z.col}"/>
          <text x="408" y="${y + 29}" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">${z.label}</text>
          <text x="354" y="${y + 66}" fill="#FFFFFF" font-size="24" font-weight="900">${z.kana}</text>
        </g>`;
      }).join('')}

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">古代インドの音声学が導いた「喉→舌→唇」の科学配列！</text>
    </svg>`;
  });

  // 9. Palais Garnier Opera House Cross-Section: Grand Opera above + Real Underground Groundwater Lake below!
  window.registerScene('cul_garnier_underground_lake', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const waveShift = Math.sin(lt * 2.6) * 14;
    const beamAng = Math.sin(lt * 1.8) * 10;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="gnWaterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284C7"/>
          <stop offset="100%" stop-color="#082F49"/>
        </linearGradient>
      </defs>

      <!-- Frame -->
      <rect x="16" y="16" width="568" height="316" rx="22" fill="#0F172A" stroke="#F5C451" stroke-width="3"/>

      <!-- Upper Half: Paris Sky & Palais Garnier Opera House -->
      <rect x="20" y="20" width="560" height="142" rx="18" fill="#1E1B4B"/>
      <!-- Opera Dome (Copper Green) -->
      <path d="M222,94 C222,34 378,34 378,94 Z" fill="#10B981" stroke="#FFDA4D" stroke-width="2.5"/>
      <circle cx="300" cy="40" r="6" fill="#FFDA4D"/>
      <!-- Ornate Belle Epoque Facade -->
      <rect x="152" y="92" width="296" height="70" fill="#FDE68A" stroke="#78350F" stroke-width="2.5"/>
      ${[176, 218, 260, 302, 344, 386].map(x => `<rect x="${x}" y="106" width="26" height="44" rx="12" fill="#451A03"/>`).join('')}
      <!-- Golden chandelier silhouette inside center arch -->
      <circle cx="300" cy="116" r="10" fill="#FFDA4D" opacity="0.9"/>

      <rect x="34" y="34" width="152" height="34" rx="14" fill="rgba(255,218,77,0.92)" stroke="#24231F" stroke-width="2"/>
      <text x="110" y="57" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">パリ・ガルニエ宮</text>

      <!-- Ground line -->
      <rect x="20" y="160" width="560" height="16" fill="#78350F" stroke="#24231F" stroke-width="2"/>

      <!-- Underground Brick Vaulted Cistern -->
      <rect x="20" y="176" width="560" height="152" rx="14" fill="#3B2314"/>
      <!-- Brick Arches -->
      <path d="M46,324 V216 A52,32 0 0 1 150,216 V324 M168,324 V216 A52,32 0 0 1 272,216 V324 M290,324 V216 A52,32 0 0 1 394,216 V324 M412,324 V216 A52,32 0 0 1 516,216 V324" fill="#0C4A6E" stroke="#B45309" stroke-width="6"/>

      <!-- Shimmering Animated Underground Lake Water -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <path d="M22,248 Q${(120 + waveShift).toFixed(1)},236 220,248 T420,248 T578,248 V328 H22 Z" fill="url(#gnWaterGrad)" opacity="0.92"/>
        <path d="M22,248 Q${(120 + waveShift).toFixed(1)},236 220,248 T420,248 T578,248" fill="none" stroke="#7DD3FC" stroke-width="3.5"/>
        <!-- Subtle flashlight beam from firefighter diver training -->
        <g transform="translate(260,286) rotate(${beamAng.toFixed(1)})" opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
          <polygon points="0,0 130,-22 130,22" fill="rgba(255,218,77,0.22)"/>
          <circle cx="0" cy="0" r="7" fill="#FFDA4D"/>
        </g>
      </g>

      <!-- Upward hydrostatic stability arrows (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        ${[130, 300, 470].map(x => `<line x1="${x}" y1="238" x2="${x}" y2="188" stroke="#34D399" stroke-width="4" stroke-dasharray="6 4"/>
          <polygon points="${x},182 ${x - 7},194 ${x + 7},194" fill="#34D399"/>`).join('')}
        <rect x="34" y="264" width="212" height="48" rx="12" fill="rgba(8,47,73,0.92)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="140" y="285" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">① 水圧で建物を安定化</text>
        <text x="140" y="304" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">大量の湧き水を逆利用!</text>

        <rect x="356" y="264" width="210" height="48" rx="12" fill="rgba(8,47,73,0.92)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="461" y="285" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">② 防火用水＆潜水訓練</text>
        <text x="461" y="304" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">150年後の今も現役！</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">小説の「地下湖」は建築家ガルニエが築いた実在の貯水池！</text>
    </svg>`;
  });

  // 10. Othello Board: Center 4-disc cross standard + Animated Black↔White Reversal Wave + Shakespeare Naming!
  window.registerScene('cul_othello_flip_board', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);

    // 4x4 zoom on center of 8x8 emerald board
    const bx0 = 48, by0 = 56, cs = 62;
    let grid = '';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        grid += `<rect x="${bx0 + c * cs}" y="${by0 + r * cs}" width="${cs}" height="${cs}" fill="#059669" stroke="#064E3B" stroke-width="2.5"/>`;
      }
    }

    // Center 4 discs + dramatic animated flip row on beat 1!
    const discs = [
      { r: 1, c: 1, baseWhite: true, flipDelay: 0.0 },
      { r: 1, c: 2, baseWhite: false, flipDelay: 0.18 },
      { r: 2, c: 1, baseWhite: false, flipDelay: 0.36 },
      { r: 2, c: 2, baseWhite: true, flipDelay: 0.54 },
    ];
    let discSvg = '';
    for (const d of discs) {
      const cx = bx0 + d.c * cs + cs / 2;
      const cy = by0 + d.r * cs + cs / 2;
      // Continuous periodic flip on beat 1 to showcase dramatic black-white reversal!
      const wave = b1 > 0.1 ? ((lt * 0.7 + d.flipDelay) % 2) : 0;
      const flipCos = b1 > 0.1 ? Math.cos(clamp(wave, 0, 1) * Math.PI) : 1;
      const sx = Math.max(0.12, Math.abs(flipCos));
      const isWhite = flipCos >= 0 ? d.baseWhite : !d.baseWhite;
      discSvg += `<g transform="translate(${cx},${cy}) scale(${sx.toFixed(3)},1)">
        <circle cx="0" cy="0" r="23" fill="${isWhite ? '#FFFDF7' : '#18181B'}" stroke="${isWhite ? '#94A3B8' : '#64748B'}" stroke-width="3"/>
      </g>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="316" rx="22" fill="rgba(14,32,26,0.95)" stroke="#34D399" stroke-width="3"/>

      <!-- Left: Emerald Othello Center 4x4 Grid -->
      <rect x="${bx0 - 8}" y="${by0 - 8}" width="${cs * 4 + 16}" height="${cs * 4 + 16}" rx="12" fill="#064E3B" stroke="#FFDA4D" stroke-width="3"/>
      ${grid}
      ${discSvg}
      <text x="${bx0 + cs * 2}" y="42" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">中央4石のクロス初期配置</text>

      <!-- Right: Rule Standardization + Shakespeare Naming -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="330" y="42" width="234" height="122" rx="18" fill="rgba(52,211,153,0.14)" stroke="#34D399" stroke-width="2.6"/>
        <rect x="348" y="54" width="128" height="26" rx="13" fill="#34D399"/>
        <text x="412" y="72" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">リバーシとの違い</text>
        <text x="348" y="110" fill="#FFFFFF" font-size="21" font-weight="900">中央4石を統一！</text>
        <text x="348" y="140" fill="#CBD5E1" font-size="15" font-weight="800">緑の盤＋黒白石も日本発</text>
      </g>

      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="330" y="180" width="234" height="132" rx="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="3"/>
        <rect x="348" y="194" width="138" height="26" rx="13" fill="#FFDA4D"/>
        <text x="417" y="212" text-anchor="middle" fill="#24231F" font-size="13.5" font-weight="900">シェイクスピア由来</text>
        <text x="348" y="252" fill="#FFDA4D" font-size="22" font-weight="900">黒と白の大逆転劇</text>
        <text x="348" y="284" fill="#FFFFFF" font-size="15" font-weight="800">父・四郎氏が戯曲から命名!</text>
      </g>

      <rect x="16" y="346" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">日本独自のルール統一と「大逆転の劇」が名を生んだ！</text>
    </svg>`;
  });
})();
