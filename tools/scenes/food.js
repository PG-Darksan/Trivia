// Bespoke animated SVG scenes for category: food
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Tofu coagulation: negatively charged soy proteins repelling vs Mg2+ ions bridging into tofu gel network
  window.registerScene('tofu_nigari_coagulate', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const jiggle = Math.sin(lt * 3.8) * 2.2;
    const floatA = Math.sin(lt * 2.4) * 5;
    const floatB = Math.cos(lt * 2.1) * 5;
    const pulse = 1 + 0.08 * Math.sin(lt * 5.2);

    const leftPts = [
      [82, 134 + floatA], [202, 126 - floatB],
      [142, 190 + floatB * 0.7], [78, 250 - floatA * 0.8],
      [212, 246 + floatA * 0.6],
    ];
    const rightBase = [
      [388, 138], [508, 138],
      [448, 196], [388, 252],
      [508, 252],
    ];
    const spread = 1 - easeInOutCubic(b1);
    const rightPts = rightBase.map(([bx, by], i) => {
      const dx = (bx - 448) * spread * 0.34 + (i % 2 === 0 ? jiggle : -jiggle) * (1 - spread);
      const dy = (by - 196) * spread * 0.34 + (i % 2 === 0 ? -jiggle * 0.7 : jiggle * 0.7) * (1 - spread);
      return [bx + dx, by + dy];
    });
    const bridges = [
      [0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4], [0, 3], [1, 4],
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left Card: Repelling Soy Proteins -->
      <g opacity="${(0.28 + 0.72 * b0).toFixed(3)}">
        <rect x="16" y="18" width="258" height="318" rx="22" fill="rgba(12,30,44,0.92)" stroke="#38BDF8" stroke-width="3.2"/>
        <rect x="44" y="32" width="202" height="34" rx="17" fill="#38BDF8"/>
        <text x="145" y="55" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">① サラサラ豆乳</text>
        <!-- Repulsion dashed lines -->
        <line x1="${leftPts[0][0].toFixed(1)}" y1="${leftPts[0][1].toFixed(1)}" x2="${leftPts[2][0].toFixed(1)}" y2="${leftPts[2][1].toFixed(1)}" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.75"/>
        <line x1="${leftPts[1][0].toFixed(1)}" y1="${leftPts[1][1].toFixed(1)}" x2="${leftPts[2][0].toFixed(1)}" y2="${leftPts[2][1].toFixed(1)}" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.75"/>
        <line x1="${leftPts[3][0].toFixed(1)}" y1="${leftPts[3][1].toFixed(1)}" x2="${leftPts[2][0].toFixed(1)}" y2="${leftPts[2][1].toFixed(1)}" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.75"/>
        <line x1="${leftPts[4][0].toFixed(1)}" y1="${leftPts[4][1].toFixed(1)}" x2="${leftPts[2][0].toFixed(1)}" y2="${leftPts[2][1].toFixed(1)}" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.75"/>
        ${leftPts.map(([x, y]) => `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22" fill="#FFFDF7" stroke="#38BDF8" stroke-width="3.5"/>
          <text x="${x.toFixed(1)}" y="${(y + 8).toFixed(1)}" text-anchor="middle" fill="#0284C7" font-size="26" font-weight="900">−</text>
        `).join('')}
        <rect x="36" y="284" width="218" height="38" rx="12" fill="rgba(251,113,133,0.22)" stroke="#FB7185" stroke-width="2"/>
        <text x="145" y="309" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">マイナス同士で反発！</text>
      </g>

      <!-- Center: Mg2+ Injection Arrow -->
      <g transform="translate(296,174) scale(${(0.75 + 0.25 * easeOutBack(b1) * pulse).toFixed(3)})" opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <circle cx="0" cy="0" r="30" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="0" y="-3" text-anchor="middle" fill="#24231F" font-size="14" font-weight="900">にがり</text>
        <text x="0" y="16" text-anchor="middle" fill="#B45309" font-size="16.5" font-weight="900">Mg²⁺</text>
      </g>

      <!-- Right Card: Coagulated Tofu Gel Network -->
      <g opacity="${(0.24 + 0.76 * b1).toFixed(3)}">
        <rect x="326" y="18" width="258" height="318" rx="22" fill="rgba(16,42,36,0.92)" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="354" y="32" width="202" height="34" rx="17" fill="#FFDA4D"/>
        <text x="455" y="55" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">② プルプル豆腐</text>
        <!-- Soft tofu gel backdrop emerging on beat 1 -->
        <rect x="352" y="100" width="206" height="176" rx="24" fill="rgba(255,253,247,0.14)" stroke="rgba(255,218,77,0.45)" stroke-width="2" opacity="${b1.toFixed(2)}"/>
        <!-- Mg2+ Bridges -->
        ${bridges.map(([a, b]) => {
          const [x1, y1] = rightPts[a], [x2, y2] = rightPts[b];
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          return `<g opacity="${b1.toFixed(3)}">
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#34D399" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="10.5" fill="#FFDA4D" stroke="#24231F" stroke-width="2"/>
            <text x="${mx.toFixed(1)}" y="${(my + 4.5).toFixed(1)}" text-anchor="middle" fill="#24231F" font-size="13" font-weight="900">＋</text>
          </g>`;
        }).join('')}
        ${rightPts.map(([x, y]) => `
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20" fill="#FFFDF7" stroke="#34D399" stroke-width="3.5"/>
          <text x="${x.toFixed(1)}" y="${(y + 7).toFixed(1)}" text-anchor="middle" fill="#059669" font-size="24" font-weight="900">−</text>
        `).join('')}
        <rect x="346" y="284" width="218" height="38" rx="12" fill="rgba(52,211,153,0.22)" stroke="#34D399" stroke-width="2"/>
        <text x="455" y="309" text-anchor="middle" fill="#A7F3D0" font-size="16" font-weight="900">網目状に結合→凝固！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">Mg²⁺の橋渡しで豆乳たんぱく質が網目状に固まる！</text>
    </svg>`;
  });

  // 2. Velcro / Burdock burr hooks catching fabric loops under microscope
  window.registerScene('velcro_burdock_hooks', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const latchY = easeInOutCubic(b1) * 44;
    const microBob = Math.sin(lt * 3.2) * 2.5;
    const sparkOp = clamp((b1 - 0.55) / 0.45, 0, 1) * (0.6 + 0.4 * Math.sin(lt * 6.5));

    const hookSpines = [];
    for (let deg = 0; deg < 360; deg += 30) {
      const r = deg * Math.PI / 180;
      const x1 = 122 + Math.cos(r) * 44, y1 = 186 + Math.sin(r) * 44;
      const x2 = 122 + Math.cos(r) * 66, y2 = 186 + Math.sin(r) * 66;
      const hx = x2 + Math.cos(r + 1.1) * 9, hy = y2 + Math.sin(r + 1.1) * 9;
      hookSpines.push(`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} Q${hx.toFixed(1)} ${hy.toFixed(1)} ${(x2 + Math.cos(r + 2.1) * 6).toFixed(1)} ${(y2 + Math.sin(r + 2.1) * 6).toFixed(1)}" fill="none" stroke="#FBBF24" stroke-width="3.2" stroke-linecap="round"/>`);
    }

    const hookXs = [312, 372, 432, 492, 540];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left: Burdock seed burr -->
      <g opacity="${(0.28 + 0.72 * b0).toFixed(3)}">
        <rect x="16" y="18" width="212" height="318" rx="22" fill="rgba(14,34,28,0.92)" stroke="#34D399" stroke-width="3"/>
        <rect x="34" y="32" width="176" height="34" rx="17" fill="#34D399"/>
        <text x="122" y="55" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">ゴボウの実</text>
        <g transform="translate(0,${microBob.toFixed(1)})">
          ${hookSpines.join('')}
          <circle cx="122" cy="186" r="46" fill="#78350F" stroke="#FDE68A" stroke-width="3"/>
          <circle cx="108" cy="174" r="9" fill="#92400E"/>
          <circle cx="136" cy="198" r="11" fill="#92400E"/>
          <circle cx="134" cy="172" r="7" fill="#B45309"/>
        </g>
        <text x="122" y="294" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">顕微鏡で拡大！</text>
        <text x="122" y="318" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="700">1941年 スイス</text>
      </g>

      <!-- Zoom connector lines -->
      <line x1="186" y1="142" x2="262" y2="52" stroke="#FFDA4D" stroke-width="2.5" stroke-dasharray="6 5" opacity="${b0.toFixed(2)}"/>
      <line x1="186" y1="230" x2="262" y2="306" stroke="#FFDA4D" stroke-width="2.5" stroke-dasharray="6 5" opacity="${b0.toFixed(2)}"/>

      <!-- Right: Microscopic Hook & Loop Interlock -->
      <rect x="256" y="18" width="328" height="318" rx="22" fill="#081C24" stroke="#FFDA4D" stroke-width="3.5"/>
      <rect x="294" y="30" width="252" height="32" rx="16" fill="rgba(255,218,77,0.2)" stroke="#FFDA4D" stroke-width="2"/>
      <text x="420" y="52" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">顕微鏡ズーム：かぎ × 輪の構造</text>

      <!-- Top Hook Strip descending into Loops on Beat 1 -->
      <g transform="translate(0,${latchY.toFixed(1)})">
        <rect x="276" y="76" width="288" height="24" rx="10" fill="#B45309" stroke="#FDE68A" stroke-width="2.5"/>
        <text x="420" y="93" text-anchor="middle" fill="#FFFDF7" font-size="13.5" font-weight="900">かぎ状のトゲ（フック面）</text>
        ${hookXs.map(x => `
          <path d="M${x} 100 L${x} 152 C${x} 174, ${x - 24} 174, ${x - 22} 154" fill="none" stroke="#FFDA4D" stroke-width="6.5" stroke-linecap="round"/>
        `).join('')}
      </g>

      <!-- Bottom Fabric Loop Strip -->
      <g>
        <rect x="276" y="286" width="288" height="28" rx="10" fill="#0369A1" stroke="#7DD3FC" stroke-width="2.5"/>
        <text x="420" y="306" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">布・犬の毛の輪（ループ面）</text>
        ${hookXs.map(x => `
          <path d="M${x - 32} 286 C${x - 42} 198, ${x + 12} 194, ${x + 8} 286" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round"/>
        `).join('')}
      </g>

      <!-- Interlock Spark highlights -->
      <g opacity="${sparkOp.toFixed(3)}">
        ${[302, 362, 422, 482].map(x => `
          <circle cx="${x}" cy="206" r="14" fill="rgba(255,218,77,0.32)" stroke="#FFDA4D" stroke-width="2.5"/>
        `).join('')}
        <rect x="348" y="232" width="144" height="32" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <text x="420" y="254" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">ガッチリ絡む！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">かぎ状のトゲと輪が絡む仕組みをナイロンで再現！</text>
    </svg>`;
  });

  // 3. Shrimp astaxanthin heat denaturation: gray protein-wrapped pigment -> heated -> bright red released
  window.registerScene('shrimp_astaxanthin_heat', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const heatShift = Math.sin(lt * 6.0) * 6;
    const split = easeOutCubic(b1) * 46;
    const glowR = 54 + Math.sin(lt * 5.0) * 7;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="shrimpRedGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FB7185" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Left: Raw Shrimp Molecule (Protein Wrapped) -->
      <g opacity="${(0.28 + 0.72 * b0).toFixed(3)}">
        <rect x="16" y="18" width="246" height="318" rx="22" fill="rgba(18,28,42,0.94)" stroke="#64748B" stroke-width="3.2"/>
        <rect x="46" y="32" width="186" height="34" rx="17" fill="#64748B"/>
        <text x="139" y="55" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">① 生のエビ・カニ</text>
        <!-- Hidden red pigment inside -->
        <path d="M98 182 L114 166 L130 182 L146 166 L162 182 L178 166" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>
        <!-- Protein clamping shells wrapping it tightly -->
        <path d="M74 174 C76 116, 202 116, 204 174 Z" fill="#475569" fill-opacity="0.88" stroke="#94A3B8" stroke-width="3.5"/>
        <path d="M74 182 C76 240, 202 240, 204 182 Z" fill="#334155" fill-opacity="0.88" stroke="#94A3B8" stroke-width="3.5"/>
        <text x="139" y="156" text-anchor="middle" fill="#E2E8F0" font-size="15.5" font-weight="900">たんぱく質</text>
        <text x="139" y="208" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">赤色素を包み込む</text>
        <rect x="34" y="270" width="210" height="48" rx="14" fill="rgba(100,116,139,0.28)" stroke="#94A3B8" stroke-width="2"/>
        <text x="139" y="292" text-anchor="middle" fill="#E2E8F0" font-size="15.5" font-weight="900">青黒く・茶色に見える</text>
        <text x="139" y="311" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="700">（海での保護色）</text>
      </g>

      <!-- Center: Boiling Heat Waves -->
      <g>
        <path d="M276 132 Q${(284 + heatShift).toFixed(1)} 114 276 96" fill="none" stroke="#FB923C" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M300 128 Q${(308 - heatShift).toFixed(1)} 108 300 88" fill="none" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>
        <path d="M324 132 Q${(332 + heatShift).toFixed(1)} 114 324 96" fill="none" stroke="#FB923C" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="266" y="150" width="68" height="62" rx="16" fill="#EF4444" stroke="#FFDA4D" stroke-width="3"/>
        <text x="300" y="177" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">加熱</text>
        <text x="300" y="201" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">100℃</text>
        <polygon points="334,240 314,226 314,254" fill="#FFDA4D"/>
        <line x1="270" y1="240" x2="318" y2="240" stroke="#FFDA4D" stroke-width="6" stroke-linecap="round"/>
      </g>

      <!-- Right: Heated & Denatured -> Vivid Red Astaxanthin Freed -->
      <g opacity="${(0.24 + 0.76 * b1).toFixed(3)}">
        <rect x="338" y="18" width="246" height="318" rx="22" fill="rgba(46,16,24,0.94)" stroke="#FB7185" stroke-width="3.5"/>
        <rect x="368" y="32" width="186" height="34" rx="17" fill="#FB7185"/>
        <text x="461" y="55" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">② ゆでた後</text>

        <!-- Glowing freed Astaxanthin core -->
        <circle cx="461" cy="178" r="${glowR.toFixed(1)}" fill="url(#shrimpRedGlow)" opacity="${b1.toFixed(2)}"/>
        <g transform="translate(461,178) scale(${(0.8 + 0.25 * easeOutBack(b1)).toFixed(3)})">
          <circle cx="-42" cy="0" r="14" fill="#EF4444" stroke="#FFDA4D" stroke-width="3"/>
          <circle cx="42" cy="0" r="14" fill="#EF4444" stroke="#FFDA4D" stroke-width="3"/>
          <path d="M-28 0 L-16 -12 L-4 10 L8 -12 L20 10 L28 0" fill="none" stroke="#FFDA4D" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- Denatured protein pieces separating up & down -->
        <g transform="translate(0,${(-split).toFixed(1)}) rotate(${(-14 * b1).toFixed(1)} 461 150)" opacity="${(0.9 - 0.25 * b1).toFixed(2)}">
          <path d="M406 164 Q461 124 516 164 Q461 150 406 164 Z" fill="#64748B" stroke="#CBD5E1" stroke-width="2.5"/>
          <text x="461" y="144" text-anchor="middle" fill="#CBD5E1" font-size="12.5" font-weight="900">熱変性で分離！</text>
        </g>
        <g transform="translate(0,${split.toFixed(1)}) rotate(${(14 * b1).toFixed(1)} 461 206)" opacity="${(0.9 - 0.25 * b1).toFixed(2)}">
          <path d="M406 192 Q461 232 516 192 Q461 206 406 192 Z" fill="#64748B" stroke="#CBD5E1" stroke-width="2.5"/>
        </g>

        <rect x="356" y="270" width="210" height="48" rx="14" fill="rgba(239,68,68,0.28)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="461" y="292" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">アスタキサンチン解放</text>
        <text x="461" y="311" text-anchor="middle" fill="#FFE4E6" font-size="13.5" font-weight="800">本来の鮮やかな赤色へ！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">熱でたんぱく質が外れ、隠れていた赤色が現れる！</text>
    </svg>`;
  });

  // 4. Tactile Paving (Tenji Blocks): Linear Guidance vs Dotted Warning
  window.registerScene('food_tenji_blocks_pattern', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const stepOff = ((lt * 46) % 44);
    const warnPulse = 1 + 0.08 * Math.sin(lt * 6.2);

    let dots = '';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const cx = 372 + c * 32;
        const cy = 114 + r * 32;
        dots += `<circle cx="${cx}" cy="${cy + 3}" r="10" fill="#B45309"/>
          <circle cx="${cx}" cy="${cy}" r="9.5" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>`;
      }
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left: Linear Guidance Block -->
      <g opacity="${(0.28 + 0.72 * b0).toFixed(3)}">
        <rect x="16" y="18" width="272" height="318" rx="22" fill="rgba(14,28,42,0.94)" stroke="#38BDF8" stroke-width="3.2"/>
        <rect x="44" y="32" width="216" height="34" rx="17" fill="#38BDF8"/>
        <text x="152" y="55" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">① 線状（誘導）ブロック</text>

        <!-- Yellow Tile Base -->
        <rect x="64" y="84" width="176" height="176" rx="14" fill="#EAB308" stroke="#24231F" stroke-width="4"/>
        ${[86, 122, 158, 194].map(x => `
          <rect x="${x}" y="98" width="18" height="148" rx="9" fill="#B45309"/>
          <rect x="${x}" y="95" width="18" height="144" rx="9" fill="#FEF08A" stroke="#CA8A04" stroke-width="2"/>
        `).join('')}

        <!-- Animated directional walking arrows -->
        <g transform="translate(152,${(212 - stepOff).toFixed(1)})" opacity="0.92">
          <polygon points="0,-24 -16,0 16,0" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="2.5"/>
        </g>

        <text x="152" y="290" text-anchor="middle" fill="#7DD3FC" font-size="19" font-weight="900">線の向き ＝ 進行方向</text>
        <text x="152" y="316" text-anchor="middle" fill="#CBD5E1" font-size="15" font-weight="700">足裏や白杖でまっすぐ案内</text>
      </g>

      <!-- Right: Dotted Warning Block -->
      <g opacity="${(0.24 + 0.76 * b1).toFixed(3)}">
        <rect x="312" y="18" width="272" height="318" rx="22" fill="rgba(40,18,28,0.94)" stroke="#FB7185" stroke-width="3.4"/>
        <rect x="340" y="32" width="216" height="34" rx="17" fill="#FB7185"/>
        <text x="448" y="55" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">② 点状（警告）ブロック</text>

        <!-- Pulsing Alert Halo -->
        <g transform="translate(448,172) scale(${warnPulse.toFixed(3)}) translate(-448,-172)">
          <rect x="354" y="78" width="188" height="188" rx="18" fill="none" stroke="#FB7185" stroke-width="3.5" stroke-dasharray="8 6"/>
        </g>
        <!-- Yellow Tile Base with 5x5 Domes -->
        <rect x="360" y="84" width="176" height="176" rx="14" fill="#EAB308" stroke="#24231F" stroke-width="4"/>
        ${dots}

        <text x="448" y="290" text-anchor="middle" fill="#FDA4AF" font-size="19" font-weight="900">丸い突起 ＝ 止まれ・注意</text>
        <text x="448" y="316" text-anchor="middle" fill="#E2E8F0" font-size="15" font-weight="700">交差点・階段・ホームの端</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">「線＝進む」「点＝注意」の2模様が世界基準に！</text>
    </svg>`;
  });

  // 5. Snap-off Cutter Blade inspired by Chocolate Bar Grooves + Broken Glass
  window.registerScene('cutter_snap_blade', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const snap = easeInOutCubic(b1);
    const chocTilt = Math.sin(lt * 2.5) * 4 + 8 * b0;
    const gleam = 0.5 + 0.5 * Math.sin(lt * 7);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Top Row: Two Everyday Inspirations -->
      <g opacity="${(0.28 + 0.72 * b0).toFixed(3)}">
        <!-- Chocolate Bar -->
        <rect x="16" y="16" width="262" height="148" rx="18" fill="rgba(44,24,14,0.92)" stroke="#F59E0B" stroke-width="3"/>
        <text x="147" y="44" text-anchor="middle" fill="#FDE68A" font-size="17" font-weight="900">① 板チョコの溝</text>
        <!-- Main bar -->
        <rect x="44" y="62" width="132" height="74" rx="6" fill="#78350F" stroke="#FDE68A" stroke-width="2.5"/>
        <line x1="88" y1="62" x2="88" y2="136" stroke="#451A03" stroke-width="4"/>
        <line x1="132" y1="62" x2="132" y2="136" stroke="#451A03" stroke-width="4"/>
        <line x1="44" y1="99" x2="176" y2="99" stroke="#451A03" stroke-width="4"/>
        <!-- Snapping chocolate piece -->
        <g transform="translate(182,99) rotate(${chocTilt.toFixed(1)})">
          <rect x="2" y="-37" width="44" height="74" rx="6" fill="#92400E" stroke="#FFDA4D" stroke-width="2.5"/>
          <line x1="2" y1="0" x2="46" y2="0" stroke="#451A03" stroke-width="4"/>
        </g>
        <text x="234" y="152" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">パキッ！</text>

        <!-- Plus Circle -->
        <circle cx="300" cy="90" r="22" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="98" text-anchor="middle" fill="#24231F" font-size="26" font-weight="900">＋</text>

        <!-- Broken Glass Shard -->
        <rect x="322" y="16" width="262" height="148" rx="18" fill="rgba(12,32,48,0.92)" stroke="#38BDF8" stroke-width="3"/>
        <text x="453" y="44" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">② 割れたガラス片</text>
        <polygon points="366,132 456,64 532,96 488,136" fill="rgba(186,230,253,0.45)" stroke="#E0F2FE" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="366" y1="132" x2="456" y2="64" stroke="#FFFFFF" stroke-width="4.5"/>
        <circle cx="456" cy="64" r="7" fill="#FFDA4D" opacity="${gleam.toFixed(2)}"/>
        <text x="453" y="152" text-anchor="middle" fill="#BAE6FD" font-size="14.5" font-weight="800">割れた断面が抜群に鋭い！</text>
      </g>

      <!-- Downward Merge Arrow -->
      <polygon points="300,192 284,170 316,170" fill="#FFDA4D"/>

      <!-- Bottom Section: OLFA Snap-off Cutter Blade -->
      <g opacity="${(0.28 + 0.72 * b1).toFixed(3)}">
        <rect x="16" y="196" width="568" height="142" rx="20" fill="rgba(14,24,36,0.95)" stroke="#FFDA4D" stroke-width="3.4"/>
        <text x="300" y="224" text-anchor="middle" fill="#FFDA4D" font-size="17.5" font-weight="900">世界初の「折る刃式カッター」誕生！</text>

        <!-- Yellow Cutter Handle -->
        <rect x="38" y="246" width="182" height="58" rx="14" fill="#FACC15" stroke="#24231F" stroke-width="4"/>
        <rect x="108" y="263" width="54" height="24" rx="6" fill="#24231F"/>
        <text x="72" y="281" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">OLFA</text>

        <!-- Intact Silver Blade with 59-deg Score Lines -->
        <polygon points="220,254 432,254 406,298 220,298" fill="#CBD5E1" stroke="#FFFFFF" stroke-width="3"/>
        <polygon points="220,288 412,288 406,298 220,298" fill="#F8FAFC"/>
        ${[260, 302, 344, 386].map(x => `<line x1="${x}" y1="254" x2="${x - 24}" y2="298" stroke="#475569" stroke-width="2.5" stroke-dasharray="4 3"/>`).join('')}

        <!-- Fresh Sharp Tip Sparkle -->
        <g transform="translate(424,254)" opacity="${clamp(snap * 1.4 - 0.3, 0, 1).toFixed(2)}">
          <path d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4 Z" fill="#FFDA4D" opacity="${gleam.toFixed(2)}"/>
          <rect x="-12" y="-44" width="120" height="26" rx="13" fill="#34D399"/>
          <text x="48" y="-26" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">新品の鋭さ！</text>
        </g>

        <!-- Snapped-off Dull Tip Falling Away on Beat 1 -->
        <g transform="translate(${(snap * 36).toFixed(1)},${(snap * 22).toFixed(1)}) rotate(${(snap * 28).toFixed(1)} 452 276)">
          <polygon points="434,254 476,254 450,298 408,298" fill="#94A3B8" stroke="#FB7185" stroke-width="2.8" stroke-dasharray="5 3"/>
          <text x="444" y="281" text-anchor="middle" fill="#1E293B" font-size="12" font-weight="900">旧刃</text>
        </g>
        <text x="530" y="324" text-anchor="middle" fill="#FDA4AF" font-size="14" font-weight="900" opacity="${snap.toFixed(2)}">折って交換！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">板チョコ×ガラスのひらめきで日本発の世界標準へ！</text>
    </svg>`;
  });

  // 6. Aluminum Foil 2-sheet stacked rolling mill: shiny roller faces vs matte inner faces
  window.registerScene('aluminum_foil_rollers', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const rot = (lt * 85) % 360;
    const flow = (-(lt * 46) % 24).toFixed(1);
    const shine = 0.55 + 0.45 * Math.sin(lt * 6.0);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="steelRoller" cx="38%" cy="34%" r="64%">
          <stop offset="0%" stop-color="#F8FAFC"/>
          <stop offset="55%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#334155"/>
        </radialGradient>
      </defs>

      <rect x="16" y="16" width="568" height="322" rx="22" fill="rgba(10,22,36,0.94)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Left: 2 Stacked Aluminum Sheets Entering -->
      <rect x="28" y="156" width="190" height="17" fill="#CBD5E1" stroke="#475569" stroke-width="2"/>
      <rect x="28" y="173" width="190" height="17" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
      <line x1="36" y1="173" x2="210" y2="173" stroke="#FFDA4D" stroke-width="2.5" stroke-dasharray="8 6" stroke-dashoffset="${flow}"/>
      <rect x="26" y="114" width="132" height="30" rx="12" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="2"/>
      <text x="92" y="134" text-anchor="middle" fill="#BAE6FD" font-size="14" font-weight="900">2枚重ねて投入</text>

      <!-- Top & Bottom Polished Steel Rollers -->
      <g transform="translate(232,108)">
        <circle cx="0" cy="0" r="56" fill="url(#steelRoller)" stroke="#FFFFFF" stroke-width="3.5"/>
        <g transform="rotate(${rot.toFixed(1)})" stroke="#1E293B" stroke-width="3" opacity="0.55">
          <line x1="-42" y1="0" x2="42" y2="0"/><line x1="0" y1="-42" x2="0" y2="42"/>
        </g>
        <circle cx="0" cy="0" r="14" fill="#1E293B" stroke="#FFDA4D" stroke-width="2.5"/>
      </g>
      <g transform="translate(232,238)">
        <circle cx="0" cy="0" r="56" fill="url(#steelRoller)" stroke="#FFFFFF" stroke-width="3.5"/>
        <g transform="rotate(${(-rot).toFixed(1)})" stroke="#1E293B" stroke-width="3" opacity="0.55">
          <line x1="-42" y1="0" x2="42" y2="0"/><line x1="0" y1="-42" x2="0" y2="42"/>
        </g>
        <circle cx="0" cy="0" r="14" fill="#1E293B" stroke="#FFDA4D" stroke-width="2.5"/>
      </g>
      <text x="232" y="38" text-anchor="middle" fill="#E2E8F0" font-size="15" font-weight="900">磨かれた鋼鉄ローラー</text>

      <!-- Right: Peeling into 2 Ultra-Thin Sheets -->
      <!-- Upper sheet -->
      <path d="M232 170 Q320 164 384 114 L560 98" fill="none" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>
      <!-- Lower sheet -->
      <path d="M232 176 Q320 182 384 232 L560 248" fill="none" stroke="#F8FAFC" stroke-width="7" stroke-linecap="round"/>

      <!-- Beat 0: Outer Shiny Surfaces -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M392 104 L556 89" fill="none" stroke="#FFDA4D" stroke-width="4" stroke-linecap="round" opacity="${shine.toFixed(2)}"/>
        <path d="M392 242 L556 257" fill="none" stroke="#FFDA4D" stroke-width="4" stroke-linecap="round" opacity="${shine.toFixed(2)}"/>
        <rect x="366" y="30" width="204" height="50" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="468" y="52" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">外側：光沢面（ツヤ）</text>
        <text x="468" y="72" text-anchor="middle" fill="#78350F" font-size="13" font-weight="800">ローラー接触で鏡のように平滑</text>
      </g>

      <!-- Beat 1: Inner Matte Surfaces (Diffuse Scattering) -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Jagged micro-texture on inner faces -->
        <path d="M390 120 l8 4 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5" fill="none" stroke="#38BDF8" stroke-width="3"/>
        <path d="M390 226 l8 -4 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5" fill="none" stroke="#38BDF8" stroke-width="3"/>
        <rect x="356" y="144" width="214" height="60" rx="14" fill="rgba(15,23,42,0.95)" stroke="#38BDF8" stroke-width="3"/>
        <text x="463" y="170" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">内側：つや消し面</text>
        <text x="463" y="193" text-anchor="middle" fill="#E2E8F0" font-size="13" font-weight="700">アルミ同士の微細凹凸で乱反射</text>
      </g>

      <!-- Bottom Callout -->
      <rect x="330" y="282" width="236" height="40" rx="12" fill="rgba(52,211,153,0.18)" stroke="#34D399" stroke-width="2"/>
      <text x="448" y="308" text-anchor="middle" fill="#A7F3D0" font-size="14.5" font-weight="900">延ばした後に2枚へ剥がす！</text>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">極薄アルミを破らず延ばす「2枚重ね製法」の副産物！</text>
    </svg>`;
  });

  // 7. Japanese Milk Carton Tactile Notch (切欠き) on one side -> Opening Spout on Opposite Side
  window.registerScene('milk_carton_notch', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulseR = 12 + ((lt * 1.4) % 1) * 24;
    const pulseOp = (1 - ((lt * 1.4) % 1)) * 0.85;
    const arrowBob = Math.sin(lt * 4.5) * 6;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="322" rx="22" fill="rgba(10,26,38,0.92)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Stylized Japanese Milk Carton Top (Front-Gable View) -->
      <g>
        <!-- Body -->
        <rect x="210" y="176" width="180" height="148" rx="8" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
        <rect x="210" y="214" width="180" height="58" fill="#0284C7"/>
        <text x="300" y="242" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">牛 乳</text>
        <text x="300" y="263" text-anchor="middle" fill="#BAE6FD" font-size="13" font-weight="800">生乳 100%</text>

        <!-- Sloped Gable Roof -->
        <polygon points="210,176 238,116 362,116 390,176" fill="#E0F2FE" stroke="#24231F" stroke-width="4" stroke-linejoin="round"/>
        <line x1="300" y1="116" x2="300" y2="176" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="5 4"/>

        <!-- Top Sealed Fin WITH Semicircular Notch on Left! -->
        <path d="M238 116 L238 80 L256 80 A16 16 0 0 0 288 80 L362 80 L362 116 Z" fill="#FFFDF7" stroke="#24231F" stroke-width="4" stroke-linejoin="round"/>
      </g>

      <!-- Beat 0: Highlighting the Semicircular Tactile Notch (Left Side) -->
      <g opacity="${(0.28 + 0.72 * b0).toFixed(3)}">
        <circle cx="272" cy="84" r="${pulseR.toFixed(1)}" fill="none" stroke="#34D399" stroke-width="3" opacity="${pulseOp.toFixed(2)}"/>
        <circle cx="272" cy="84" r="14" fill="rgba(52,211,153,0.34)" stroke="#34D399" stroke-width="3"/>
        <polyline points="256,82 192,82 192,98" fill="none" stroke="#34D399" stroke-width="3.2" stroke-dasharray="5 4"/>
        <rect x="28" y="42" width="166" height="94" rx="16" fill="rgba(12,42,36,0.96)" stroke="#34D399" stroke-width="3.2"/>
        <text x="111" y="72" text-anchor="middle" fill="#34D399" font-size="16.5" font-weight="900">① 半円形の切欠き</text>
        <text x="111" y="99" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">指で触るだけで</text>
        <text x="111" y="121" text-anchor="middle" fill="#A7F3D0" font-size="14.5" font-weight="800">「牛乳」と識別！</text>
      </g>

      <!-- Beat 1: Opposite Side is ALWAYS the Opening Spout (Right Side) -->
      <g opacity="${(0.24 + 0.76 * b1).toFixed(3)}">
        <!-- Highlight Spout Triangle on Right Side -->
        <polygon points="348,116 362,116 390,176 346,176" fill="rgba(255,218,77,0.45)" stroke="#FFDA4D" stroke-width="3.5"/>
        <!-- Animated Opening Arrow -->
        <g transform="translate(${arrowBob.toFixed(1)},0)">
          <line x1="364" y1="146" x2="404" y2="146" stroke="#FFDA4D" stroke-width="5" stroke-linecap="round"/>
          <polygon points="414,146 398,136 398,156" fill="#FFDA4D"/>
        </g>
        <polyline points="384,126 406,96 416,96" fill="none" stroke="#FFDA4D" stroke-width="3.2" stroke-dasharray="5 4"/>
        <rect x="406" y="42" width="166" height="94" rx="16" fill="rgba(44,34,12,0.96)" stroke="#FFDA4D" stroke-width="3.4"/>
        <text x="489" y="72" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">② 反対側が開け口</text>
        <text x="489" y="99" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">目で見なくても</text>
        <text x="489" y="121" text-anchor="middle" fill="#FDE68A" font-size="14.5" font-weight="800">開ける側が分かる!</text>

        <!-- Bottom Left/Right Direction Legend -->
        <rect x="412" y="186" width="154" height="114" rx="16" fill="rgba(255,255,255,0.08)" stroke="rgba(255,218,77,0.6)" stroke-width="2.2"/>
        <text x="489" y="216" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">覚えやすいルール</text>
        <text x="489" y="246" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">切欠きを左に持つ</text>
        <text x="489" y="270" text-anchor="middle" fill="#34D399" font-size="16" font-weight="900">↓</text>
        <text x="489" y="290" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">右側が必ず開け口</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">「識別」と「開け口の向き」を1つのくぼみで両立！</text>
    </svg>`;
  });

  // 8. Corrugated Cardboard Arch Strength Cross-Section
  window.registerScene('food_corrugated_arch', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 38) % 24).toFixed(1);
    const pressY = Math.sin(lt * 3.0) * 4;

    // Build continuous sinusoidal flute path across x=54..546 (5 arches!)
    let fluteD = '';
    for (let x = 54; x <= 546; x += 4) {
      const t = (x - 54) / 492;
      const y = 212 - Math.cos(t * Math.PI * 10) * 46;
      fluteD += (x === 54 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="322" rx="22" fill="rgba(16,24,36,0.94)" stroke="#F59E0B" stroke-width="3"/>

      <!-- Heavy Weight / Impact Pushing Down from Top -->
      <g transform="translate(0,${pressY.toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="168" y="32" width="264" height="44" rx="14" fill="#FB7185" stroke="#FFFFFF" stroke-width="2.8"/>
        <text x="300" y="61" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">上からの重み・衝撃！</text>
        ${[152, 250, 348, 446].map(x => `
          <line x1="${x}" y1="80" x2="${x}" y2="128" stroke="#FB7185" stroke-width="5.5" stroke-linecap="round"/>
          <polygon points="${x},140 ${x - 9},124 ${x + 9},124" fill="#FB7185"/>
        `).join('')}
      </g>

      <!-- Corrugated Cardboard Sandwich Cross-Section -->
      <rect x="44" y="144" width="512" height="20" rx="6" fill="#D99B52" stroke="#24231F" stroke-width="3"/>
      <rect x="44" y="260" width="512" height="20" rx="6" fill="#D99B52" stroke="#24231F" stroke-width="3"/>

      <!-- Continuous Arch Flute Core -->
      <path d="${fluteD}" fill="none" stroke="#92400E" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${fluteD}" fill="none" stroke="#F59E0B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>

      <!-- Animated Force Dispersion Flowing Along the Arches -->
      <path d="${fluteD}" fill="none" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="10 14" stroke-dashoffset="${dashOff}" opacity="${b0.toFixed(2)}"/>

      <!-- Bottom Annotations -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="36" y="290" width="246" height="36" rx="12" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2"/>
        <text x="159" y="314" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">中身が空洞 → 驚くほど軽い</text>
      </g>
      <g opacity="${b1.toFixed(3)}">
        <rect x="318" y="290" width="246" height="36" rx="12" fill="rgba(52,211,153,0.2)" stroke="#34D399" stroke-width="2"/>
        <text x="441" y="314" text-anchor="middle" fill="#A7F3D0" font-size="15.5" font-weight="900">橋と同じ連続アーチで高強度</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">平紙×波形アーチが衝撃を左右へ逃がす最強構造！</text>
    </svg>`;
  });

  // 9. Carbonated PET Bottle 5-Petal Petaloid Base vs Flat Base Bulging Out
  window.registerScene('pet_bottle_petaloid', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const rock = Math.sin(lt * 3.4) * 7;
    const pWave = 0.65 + 0.35 * Math.sin(lt * 5.2);

    // Build 5 petaloid lobes around cx=438, cy=182
    let petals = '';
    for (let i = 0; i < 5; i++) {
      const deg = -90 + i * 72;
      const rad = deg * Math.PI / 180;
      const px = 438 + Math.cos(rad) * 58;
      const py = 182 + Math.sin(rad) * 58;
      const ax1 = 438 + Math.cos(rad) * 24, ay1 = 182 + Math.sin(rad) * 24;
      const ax2 = 438 + Math.cos(rad) * 76, ay2 = 182 + Math.sin(rad) * 76;
      petals += `<g>
        <ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="32" ry="26" transform="rotate(${deg} ${px.toFixed(1)} ${py.toFixed(1)})" fill="rgba(56,189,248,0.34)" stroke="#7DD3FC" stroke-width="3.2"/>
        <line x1="${ax1.toFixed(1)}" y1="${ay1.toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="#FFDA4D" stroke-width="3.5" opacity="${pWave.toFixed(2)}"/>
        <circle cx="${ax2.toFixed(1)}" cy="${ay2.toFixed(1)}" r="5" fill="#FFDA4D"/>
      </g>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left Card: Flat bottom fails under CO2 gas pressure -->
      <g opacity="${(0.28 + 0.72 * b0).toFixed(3)}">
        <rect x="16" y="18" width="248" height="318" rx="22" fill="rgba(42,16,26,0.94)" stroke="#FB7185" stroke-width="3.2"/>
        <rect x="44" y="32" width="192" height="34" rx="17" fill="#FB7185"/>
        <text x="140" y="55" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">✕ 平らな底だと…</text>

        <!-- Tilting bulging bottle -->
        <g transform="translate(140,218) rotate(${rock.toFixed(1)})">
          <rect x="-20" y="-124" width="40" height="16" rx="4" fill="#FB7185"/>
          <path d="M-20 -108 L-44 -76 L-44 26 Q0 58 44 26 L44 -76 L20 -108 Z" fill="rgba(56,189,248,0.24)" stroke="#BAE6FD" stroke-width="3.5"/>
          <!-- CO2 outward arrows -->
          <line x1="0" y1="-22" x2="0" y2="30" stroke="#FFDA4D" stroke-width="4.5"/>
          <polygon points="0,38 -8,24 8,24" fill="#FFDA4D"/>
          <line x1="-8" y1="-20" x2="-32" y2="14" stroke="#FFDA4D" stroke-width="3.5"/>
          <line x1="8" y1="-20" x2="32" y2="14" stroke="#FFDA4D" stroke-width="3.5"/>
          <text x="0" y="-42" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">ガス圧</text>
        </g>
        <!-- Ground line -->
        <line x1="44" y1="266" x2="236" y2="266" stroke="#94A3B8" stroke-width="3" stroke-dasharray="6 5"/>
        <text x="140" y="294" text-anchor="middle" fill="#FDA4AF" font-size="16.5" font-weight="900">底が膨らんでグラグラ！</text>
        <text x="140" y="318" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="700">自立できなくなる</text>
      </g>

      <!-- Right Card: 5-Petal Petaloid Base (Bottom View) -->
      <g opacity="${(0.24 + 0.76 * b1).toFixed(3)}">
        <rect x="282" y="18" width="302" height="318" rx="22" fill="rgba(10,30,44,0.94)" stroke="#38BDF8" stroke-width="3.4"/>
        <rect x="312" y="32" width="242" height="34" rx="17" fill="#34D399"/>
        <text x="433" y="55" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">◎ ペタロイド底（真下図）</text>

        <!-- Outer circular rim -->
        <circle cx="438" cy="182" r="96" fill="rgba(14,165,233,0.12)" stroke="#38BDF8" stroke-width="3" stroke-dasharray="8 6"/>
        ${petals}
        <!-- Center hemispherical dome -->
        <circle cx="438" cy="182" r="30" fill="#0F172A" stroke="#FFDA4D" stroke-width="3.5"/>
        <text x="438" y="179" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">球面</text>
        <text x="438" y="196" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800">高圧吸収</text>

        <text x="433" y="302" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">5本足で均等分散＆自立！</text>
        <text x="433" y="324" text-anchor="middle" fill="#BAE6FD" font-size="13.5" font-weight="700">数気圧の炭酸ガスにも負けない</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">圧力に強い「球面」と自立する「5本足」の融合！</text>
    </svg>`;
  });

  // 10. Tonic Water UV Blacklight Quinine Fluorescence
  window.registerScene('food_tonic_uv_glow', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const uvDash = (-(lt * 52) % 24).toFixed(1);
    const glowOp = (0.2 + 0.8 * b1) * (0.82 + 0.18 * Math.sin(lt * 5.4));
    const bub1 = 278 - ((lt * 38) % 130);
    const bub2 = 278 - ((lt * 32 + 45) % 130);
    const bub3 = 278 - ((lt * 44 + 85) % 130);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="tonicBlueGlow" cx="50%" cy="54%" r="54%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.92"/>
          <stop offset="58%" stop-color="#0EA5E9" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Dark Bar Atmosphere -->
      <rect x="16" y="16" width="568" height="322" rx="22" fill="#070C1F" stroke="#818CF8" stroke-width="3"/>

      <!-- Left: Blacklight UV Lamp -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="34" y="96" width="44" height="162" rx="14" fill="#1E1B4B" stroke="#A855F7" stroke-width="3.5"/>
        <rect x="52" y="114" width="18" height="126" rx="8" fill="#C084FC"/>
        <text x="56" y="78" text-anchor="middle" fill="#D8B4FE" font-size="15.5" font-weight="900">UVライト</text>

        <!-- Invisible UV Rays shooting right into the glass -->
        ${[132, 166, 200, 234].map(y => `
          <line x1="82" y1="${y}" x2="232" y2="${y + 6}" stroke="#A855F7" stroke-width="4.5" stroke-dasharray="9 7" stroke-dashoffset="${uvDash}" stroke-linecap="round"/>
        `).join('')}
        <rect x="92" y="256" width="124" height="46" rx="12" fill="rgba(88,28,135,0.86)" stroke="#C084FC" stroke-width="2"/>
        <text x="154" y="276" text-anchor="middle" fill="#E9D5FF" font-size="14" font-weight="900">紫外線（不可視）</text>
        <text x="154" y="294" text-anchor="middle" fill="#C084FC" font-size="12.5" font-weight="800">ブラックライト照射</text>
      </g>

      <!-- Center: Glowing Tonic Water Glass -->
      <circle cx="312" cy="198" r="126" fill="url(#tonicBlueGlow)" opacity="${glowOp.toFixed(3)}"/>
      <g>
        <!-- Glass outline -->
        <polygon points="244,74 380,74 366,304 258,304" fill="rgba(255,255,255,0.08)" stroke="#E0F2FE" stroke-width="4" stroke-linejoin="round"/>
        <!-- Liquid inside turning bright fluorescent cyan on beat 1 -->
        <polygon points="249,118 375,118 364,296 260,296" fill="${b1 > 0.05 ? '#38BDF8' : '#64748B'}" fill-opacity="${(0.28 + 0.54 * b1).toFixed(2)}"/>
        <!-- Ice cubes -->
        <rect x="272" y="132" width="38" height="34" rx="7" transform="rotate(-10 291 149)" fill="rgba(255,255,255,0.4)" stroke="#BAE6FD" stroke-width="2"/>
        <rect x="318" y="148" width="36" height="34" rx="7" transform="rotate(14 336 165)" fill="rgba(255,255,255,0.36)" stroke="#BAE6FD" stroke-width="2"/>
        <!-- Rising fizzy bubbles -->
        <circle cx="286" cy="${bub1.toFixed(1)}" r="5" fill="#E0F2FE" opacity="0.85"/>
        <circle cx="322" cy="${bub2.toFixed(1)}" r="4" fill="#E0F2FE" opacity="0.8"/>
        <circle cx="342" cy="${bub3.toFixed(1)}" r="6" fill="#E0F2FE" opacity="0.75"/>
        <text x="312" y="242" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900" opacity="${(0.35 + 0.65 * b1).toFixed(2)}">キニーネ発光!</text>
      </g>

      <!-- Right Callout Cards -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="406" y="48" width="162" height="106" rx="16" fill="rgba(30,27,75,0.92)" stroke="#C084FC" stroke-width="2.8"/>
        <text x="487" y="78" text-anchor="middle" fill="#D8B4FE" font-size="15.5" font-weight="900">① 紫外線を吸収</text>
        <text x="487" y="106" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">キニーネ分子が</text>
        <text x="487" y="128" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">エネルギー受取</text>
      </g>
      <g opacity="${b1.toFixed(3)}">
        <rect x="406" y="176" width="162" height="114" rx="16" fill="rgba(8,47,73,0.94)" stroke="#38BDF8" stroke-width="3.2"/>
        <text x="487" y="206" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">② 青白く再発光</text>
        <text x="487" y="234" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">可視光へ変換し</text>
        <text x="487" y="256" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">神秘的に輝く！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">見えない紫外線を「青白い可視光」へ変える蛍光性！</text>
    </svg>`;
  });

  // 11. Dewar Vacuum Flask Cutaway: Blocking Conduction, Convection, and Radiation
  window.registerScene('dewar_vacuum_flask', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const wave = Math.sin(lt * 3.4) * 4;
    const bounceDash = (-(lt * 40) % 24).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="dewarSilver" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#E2E8F0"/>
          <stop offset="50%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#94A3B8"/>
        </linearGradient>
      </defs>

      <rect x="16" y="16" width="568" height="322" rx="22" fill="rgba(10,20,34,0.94)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Left: Cutaway Thermos / Dewar Flask -->
      <g>
        <!-- Stopper Cap -->
        <rect x="132" y="32" width="76" height="36" rx="10" fill="#475569" stroke="#CBD5E1" stroke-width="3"/>
        <!-- Outer Metal/Glass Wall -->
        <path d="M136 68 L136 92 C92 104, 72 134, 72 174 L72 296 A24 24 0 0 0 96 320 L244 320 A24 24 0 0 0 268 296 L268 174 C268 134, 248 104, 204 92 L204 68 Z" fill="#060D1A" stroke="#94A3B8" stroke-width="5"/>
        <!-- Vacuum Gap subtle dots -->
        <circle cx="88" cy="176" r="2" fill="#38BDF8" opacity="0.6"/>
        <circle cx="86" cy="240" r="2" fill="#38BDF8" opacity="0.6"/>
        <circle cx="252" cy="186" r="2" fill="#38BDF8" opacity="0.6"/>
        <circle cx="250" cy="260" r="2" fill="#38BDF8" opacity="0.6"/>
        <circle cx="170" cy="306" r="2" fill="#38BDF8" opacity="0.6"/>

        <!-- Inner Silver Mirror Wall -->
        <path d="M148 68 L148 102 C114 114, 102 140, 102 174 L102 284 A12 12 0 0 0 114 296 L226 296 A12 12 0 0 0 238 284 L238 174 C238 140, 226 114, 192 102 L192 68 Z" fill="#1E293B" stroke="url(#dewarSilver)" stroke-width="6"/>

        <!-- Hot Liquid Inside -->
        <path d="M107 176 Q140 ${(170 + wave).toFixed(1)} 170 176 T233 176 L233 284 A8 8 0 0 1 225 292 L115 292 A8 8 0 0 1 107 284 Z" fill="#EA580C" fill-opacity="0.82"/>
        <text x="170" y="238" text-anchor="middle" fill="#FFFDF7" font-size="17" font-weight="900">中身を保温</text>
        <text x="170" y="262" text-anchor="middle" fill="#FDE68A" font-size="13.5" font-weight="800">（熱い／極低温）</text>

        <!-- Vacuum Label Badge -->
        <rect x="26" y="198" width="60" height="32" rx="10" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="2"/>
        <text x="56" y="219" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">真空</text>

        <!-- Beat 0: Conduction/Convection Blocked at Vacuum Gap -->
        <g opacity="${b0.toFixed(3)}">
          <line x1="298" y1="128" x2="256" y2="128" stroke="#FB7185" stroke-width="5" stroke-dasharray="7 5" stroke-dashoffset="${bounceDash}"/>
          <circle cx="256" cy="128" r="12" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
          <text x="256" y="133" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">✕</text>
        </g>

        <!-- Beat 1: Radiation Reflected off Silver Coating -->
        <g opacity="${b1.toFixed(3)}">
          <polyline points="196,204 234,186 200,168" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="8 6" stroke-dashoffset="${bounceDash}" stroke-linecap="round" stroke-linejoin="round"/>
          <polygon points="192,164 206,162 201,175" fill="#FFDA4D"/>
        </g>
      </g>

      <!-- Right: 3 Heat-Transfer Barriers -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="308" y="34" width="260" height="88" rx="16" fill="rgba(14,34,54,0.95)" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="326" y="64" fill="#7DD3FC" font-size="17" font-weight="900">① 伝導・② 対流を遮断</text>
        <text x="326" y="90" fill="#E2E8F0" font-size="14.5" font-weight="700">二重壁の「真空層」には空気なし</text>
        <text x="326" y="111" fill="#94A3B8" font-size="13.5" font-weight="700">熱を運ぶ分子が存在しない！</text>
      </g>
      <g opacity="${b1.toFixed(3)}">
        <rect x="308" y="136" width="260" height="88" rx="16" fill="rgba(42,32,12,0.95)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="326" y="166" fill="#FFDA4D" font-size="17" font-weight="900">③ 放射（赤外線）を反射</text>
        <text x="326" y="192" fill="#FFFFFF" font-size="14.5" font-weight="700">内壁の「銀メッキ鏡面」が</text>
        <text x="326" y="213" fill="#FDE68A" font-size="13.5" font-weight="800">熱の光をピタッと跳ね返す！</text>
      </g>
      <g opacity="${b1.toFixed(3)}">
        <rect x="308" y="238" width="260" height="82" rx="16" fill="rgba(12,42,34,0.95)" stroke="#34D399" stroke-width="2.8"/>
        <text x="438" y="268" text-anchor="middle" fill="#34D399" font-size="16.5" font-weight="900">熱の3ルートを完全封鎖</text>
        <text x="438" y="298" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">極低温科学が毎日の水筒へ！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">水筒の中に「宇宙の真空」と「鏡」を閉じ込めた仕組み！</text>
    </svg>`;
  });
})();
