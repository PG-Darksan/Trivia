// Bespoke animated SVG scenes for category: history
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // Helper: mathematically crisp involute-style gear polygon path
  function gearPath(cx, cy, rOuter, rInner, teeth) {
    let d = '';
    const step = (Math.PI * 2) / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.22;
      const a2 = a0 + step * 0.34;
      const a3 = a0 + step * 0.66;
      const a4 = a0 + step * 0.78;
      const pts = [
        [cx + Math.cos(a0) * rInner, cy + Math.sin(a0) * rInner],
        [cx + Math.cos(a1) * rInner, cy + Math.sin(a1) * rInner],
        [cx + Math.cos(a2) * rOuter, cy + Math.sin(a2) * rOuter],
        [cx + Math.cos(a3) * rOuter, cy + Math.sin(a3) * rOuter],
        [cx + Math.cos(a4) * rInner, cy + Math.sin(a4) * rInner],
      ];
      pts.forEach(([x, y], idx) => {
        d += (i === 0 && idx === 0 ? 'M' : 'L') + `${x.toFixed(1)},${y.toFixed(1)} `;
      });
    }
    return d + 'Z';
  }

  // 1. National Treasure Gold Seal: 2.35cm true-ratio scale vs 100-yen coin + 95.1% gold weight (108.7g)
  window.registerScene('history_gold_seal_scale', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sheenX = -60 + ((lt * 75) % 240);
    const weightBar = (176 * 0.951 * easeOutCubic(b1)).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="gs_gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="45%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
        <radialGradient id="gs_silver" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#F8FAFC"/>
          <stop offset="65%" stop-color="#CBD5E1"/>
          <stop offset="100%" stop-color="#64748B"/>
        </radialGradient>
        <clipPath id="gs_sealClip">
          <rect x="194" y="138" width="112" height="112" rx="8"/>
        </clipPath>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#1A1310" stroke="#F5C451" stroke-width="3"/>

      <!-- Left half: 1:1 Scale Comparison (100-yen coin 2.26cm vs Gold Seal 2.35cm) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="26" y="26" width="296" height="304" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(245,196,81,0.45)" stroke-width="2"/>
        <rect x="74" y="38" width="200" height="30" rx="15" fill="#F5C451"/>
        <text x="174" y="59" text-anchor="middle" fill="#1A1310" font-size="16" font-weight="900">実物サイズ比較（1:1比率）</text>

        <!-- 100-yen coin (diameter 108px = 2.26cm) -->
        <circle cx="102" cy="194" r="54" fill="url(#gs_silver)" stroke="#E2E8F0" stroke-width="3"/>
        <circle cx="102" cy="194" r="46" fill="none" stroke="#64748B" stroke-width="1.6" stroke-dasharray="3 3"/>
        <text x="102" y="203" text-anchor="middle" fill="#1E293B" font-size="30" font-weight="900">100</text>
        <text x="102" y="274" text-anchor="middle" fill="#CBD5E1" font-size="16" font-weight="900">100円玉</text>
        <line x1="48" y1="292" x2="156" y2="292" stroke="#94A3B8" stroke-width="2.2"/>
        <text x="102" y="314" text-anchor="middle" fill="#94A3B8" font-size="14.5" font-weight="800">直径 2.26 cm</text>

        <!-- Curled snake handle (蛇鈕) above seal -->
        <path d="M222 136 C222 104 242 94 252 106 C260 116 268 102 278 112 C286 120 282 136 274 136" fill="none" stroke="url(#gs_gold)" stroke-width="11" stroke-linecap="round"/>
        <circle cx="230" cy="109" r="3" fill="#1A1310"/>
        <text x="250" y="92" text-anchor="middle" fill="#FDE68A" font-size="13.5" font-weight="900">ヘビ形のツマミ</text>

        <!-- Gold Seal (112x112px = 2.35cm square) -->
        <rect x="194" y="138" width="112" height="112" rx="8" fill="url(#gs_gold)" stroke="#FEF9C3" stroke-width="3"/>
        <g clip-path="url(#gs_sealClip)">
          <rect x="${(194 + sheenX).toFixed(1)}" y="128" width="28" height="140" fill="#FFFFFF" opacity="0.26" transform="skewX(-22)"/>
        </g>
        <!-- Carved seal-script characters (3 vertical columns: 漢 / 委奴 / 國王) -->
        <g fill="#5C2D0C" font-size="25" font-weight="900" text-anchor="middle">
          <text x="282" y="184">漢</text>
          <text x="250" y="176">委</text>
          <text x="250" y="224">奴</text>
          <text x="218" y="176">國</text>
          <text x="218" y="224">王</text>
        </g>
        <text x="250" y="274" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">国宝・金印</text>
        <line x1="194" y1="292" x2="306" y2="292" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="250" y="314" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">一辺 約2.35 cm</text>
      </g>

      <!-- Right half: Beat 1 — 95.1% Gold Purity & 108.7g Heavy Weight -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="336" y="26" width="238" height="304" rx="18" fill="rgba(245,158,11,0.12)" stroke="#FFDA4D" stroke-width="2.8"/>
        <rect x="366" y="38" width="178" height="30" rx="15" fill="#FB7185"/>
        <text x="455" y="59" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">小さいのに超ずっしり！</text>

        <text x="455" y="106" text-anchor="middle" fill="#FDE68A" font-size="16" font-weight="800">金の純度</text>
        <text x="455" y="148" text-anchor="middle" fill="#FFDA4D" font-size="42" font-weight="900">95.1%</text>
        <rect x="367" y="160" width="176" height="16" rx="8" fill="rgba(255,255,255,0.14)"/>
        <rect x="367" y="160" width="${weightBar}" height="16" rx="8" fill="url(#gs_gold)"/>

        <line x1="360" y1="194" x2="550" y2="194" stroke="rgba(245,196,81,0.35)" stroke-width="1.5"/>

        <text x="455" y="224" text-anchor="middle" fill="#FDE68A" font-size="16" font-weight="800">重さはなんと</text>
        <text x="455" y="266" text-anchor="middle" fill="#FFFFFF" font-size="38" font-weight="900">108.7 g</text>
        <rect x="354" y="282" width="202" height="34" rx="12" fill="rgba(15,23,42,0.85)" stroke="#38BDF8" stroke-width="2"/>
        <text x="455" y="304" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">100円玉 約22枚分の重さ！</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">100円玉とほぼ同サイズに純度95%の黄金が凝縮！</text>
    </svg>`;
  });

  // 2. Antikythera Mechanism: Mathematically meshing bronze gears predicting eclipses & 4-yr Olympics
  window.registerScene('history_antikythera_gears', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const deg1 = (lt * 34) % 360;
    const deg2 = -(deg1 * 18 / 12) + 15;
    const deg3 = -(deg1 * 18 / 10) + 18;
    const moonPhaseX = Math.sin(lt * 1.4) * 20;
    const olymAng = ((lt * 48) % 360);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="ak_bronze" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#F5C451"/>
          <stop offset="60%" stop-color="#B45309"/>
          <stop offset="100%" stop-color="#78350F"/>
        </radialGradient>
        <radialGradient id="ak_patina" cx="40%" cy="40%" r="65%">
          <stop offset="0%" stop-color="#5EEAD4"/>
          <stop offset="65%" stop-color="#0F766E"/>
          <stop offset="100%" stop-color="#134E4A"/>
        </radialGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#0F1822" stroke="#D97706" stroke-width="3"/>

      <!-- Left Bronze Mechanism Chassis -->
      <rect x="26" y="28" width="298" height="304" rx="18" fill="rgba(120,53,15,0.22)" stroke="rgba(245,196,81,0.5)" stroke-width="2.2"/>
      <text x="175" y="56" text-anchor="middle" fill="#FDE68A" font-size="17" font-weight="900">紀元前の青銅歯車（30枚超）</text>

      <!-- Hand crank shaft on left -->
      <line x1="48" y1="208" x2="112" y2="208" stroke="#CBD5E1" stroke-width="7" stroke-linecap="round"/>
      <g transform="translate(56,208) rotate(${(deg1 * 1.8).toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="-32" stroke="#FFDA4D" stroke-width="6" stroke-linecap="round"/>
        <circle cx="0" cy="-32" r="9" fill="#FB7185" stroke="#FFF" stroke-width="2"/>
      </g>
      <text x="64" y="268" text-anchor="middle" fill="#CBD5E1" font-size="13.5" font-weight="900">ハンドル</text>

      <!-- Meshing Gear 1 (18 teeth, center 168,208) -->
      <g transform="translate(168,208) rotate(${deg1.toFixed(1)})">
        <path d="${gearPath(0, 0, 62, 50, 18)}" fill="url(#ak_bronze)" stroke="#FEF08A" stroke-width="2"/>
        <circle cx="0" cy="0" r="34" fill="#131B26" stroke="#F5C451" stroke-width="2.5"/>
        <line x1="-34" y1="0" x2="34" y2="0" stroke="#F5C451" stroke-width="5"/>
        <line x1="0" y1="-34" x2="0" y2="34" stroke="#F5C451" stroke-width="5"/>
        <circle cx="0" cy="0" r="10" fill="#FFDA4D"/>
      </g>

      <!-- Meshing Gear 2 (12 teeth, center 246,155) -->
      <g transform="translate(246,155) rotate(${deg2.toFixed(1)})">
        <path d="${gearPath(0, 0, 42, 33, 12)}" fill="url(#ak_patina)" stroke="#99F6E4" stroke-width="2"/>
        <circle cx="0" cy="0" r="19" fill="#131B26" stroke="#5EEAD4" stroke-width="2.2"/>
        <line x1="-19" y1="0" x2="19" y2="0" stroke="#5EEAD4" stroke-width="4"/>
        <circle cx="0" cy="0" r="6" fill="#FFDA4D"/>
      </g>

      <!-- Meshing Gear 3 (10 teeth, center 240,260) -->
      <g transform="translate(240,260) rotate(${deg3.toFixed(1)})">
        <path d="${gearPath(0, 0, 36, 27, 10)}" fill="url(#ak_bronze)" stroke="#FEF08A" stroke-width="2"/>
        <circle cx="0" cy="0" r="14" fill="#131B26" stroke="#F5C451" stroke-width="2"/>
        <circle cx="0" cy="0" r="5" fill="#FB7185"/>
      </g>

      <!-- Connecting signal lines to right dials -->
      <line x1="288" y1="138" x2="342" y2="102" stroke="#38BDF8" stroke-width="3" stroke-dasharray="6 4" opacity="${b0.toFixed(2)}"/>
      <line x1="276" y1="260" x2="342" y2="260" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="6 4" opacity="${b1.toFixed(2)}"/>

      <!-- Right Top Dial (Beat 0): Solar & Lunar Eclipses -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="342" y="28" width="232" height="142" rx="18" fill="rgba(14,32,54,0.94)" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="458" y="56" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">① 天体の未来を予測</text>
        <!-- Sun + passing Moon eclipse -->
        <circle cx="406" cy="112" r="28" fill="#FB923C" stroke="#FFDA4D" stroke-width="3"/>
        <circle cx="${(406 + moonPhaseX).toFixed(1)}" cy="112" r="23" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
        <text x="506" y="104" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">日食・月食</text>
        <text x="506" y="130" text-anchor="middle" fill="#94A3B8" font-size="14.5" font-weight="800">月の満ち欠けも表示</text>
      </g>

      <!-- Right Bottom Dial (Beat 1): 4-Year Ancient Olympics Cycle -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 12).toFixed(1)})">
        <rect x="342" y="186" width="232" height="146" rx="18" fill="rgba(245,158,11,0.16)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="458" y="214" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">② 4年周期ダイヤル</text>
        <g transform="translate(402,272)">
          <circle cx="0" cy="0" r="38" fill="#131B26" stroke="#FFDA4D" stroke-width="3"/>
          <line x1="-38" y1="0" x2="38" y2="0" stroke="rgba(255,218,77,0.45)" stroke-width="1.8"/>
          <line x1="0" y1="-38" x2="0" y2="38" stroke="rgba(255,218,77,0.45)" stroke-width="1.8"/>
          <text x="16" y="-12" text-anchor="middle" fill="#FFDA4D" font-size="12" font-weight="900">五輪</text>
          <text x="16" y="20" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="800">2年</text>
          <text x="-16" y="20" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="800">3年</text>
          <text x="-16" y="-12" text-anchor="middle" fill="#94A3B8" font-size="11" font-weight="800">4年</text>
          <g transform="rotate(${olymAng.toFixed(1)})">
            <line x1="0" y1="0" x2="0" y2="-30" stroke="#FB7185" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="4.5" fill="#FFDA4D"/>
          </g>
        </g>
        <text x="510" y="266" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="900">古代五輪</text>
        <text x="510" y="292" text-anchor="middle" fill="#FDE68A" font-size="14" font-weight="800">開催年まで計算！</text>
      </g>

      <rect x="26" y="346" width="548" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">ハンドル1つで天体と五輪の周期を計算できた！</text>
    </svg>`;
  });

  // 3. British Window Tax House: Windows get bricked up on Beat 0 -> sunlight & air blocked on Beat 1
  window.registerScene('history_window_tax_house', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const smokeOff = Math.sin(lt * 2.2) * 5;
    const brickProg = easeInOutCubic(clamp((b0 - 0.15) / 0.75, 0, 1));
    const dashOff = (-(lt * 34) % 24).toFixed(1);

    // 8 townhouse windows: 6 get bricked up (idx 0,1,2,3,5,7), only 2 stay open (idx 4,6)
    const wins = [
      { x: 74, y: 122, brick: true, d: 0.0 },
      { x: 158, y: 122, brick: true, d: 0.12 },
      { x: 242, y: 122, brick: true, d: 0.24 },
      { x: 74, y: 196, brick: true, d: 0.36 },
      { x: 158, y: 196, brick: false, d: 0 },
      { x: 242, y: 196, brick: true, d: 0.48 },
      { x: 74, y: 266, brick: false, d: 0 },
      { x: 242, y: 266, brick: true, d: 0.6 },
    ];
    let winSvg = '';
    let brickCount = 0;
    wins.forEach((w) => {
      const p = w.brick ? clamp((brickProg - w.d * 0.5) / 0.5, 0, 1) : 0;
      if (p > 0.5) brickCount++;
      const bh = (46 * p).toFixed(1);
      winSvg += `<g>
        <rect x="${w.x}" y="${w.y}" width="44" height="46" rx="4" fill="${w.brick && p > 0.6 ? '#261A16' : '#FDE68A'}" stroke="#F5F5F4" stroke-width="3"/>
        <line x1="${w.x + 22}" y1="${w.y}" x2="${w.x + 22}" y2="${w.y + 46}" stroke="#78716C" stroke-width="2"/>
        <line x1="${w.x}" y1="${w.y + 23}" x2="${w.x + 44}" y2="${w.y + 23}" stroke="#78716C" stroke-width="2"/>
        ${w.brick && p > 0.02 ? `<rect x="${w.x}" y="${(w.y + 46 - 46 * p).toFixed(1)}" width="44" height="${bh}" fill="#9A3412" stroke="#451A03" stroke-width="2"/>
          <line x1="${w.x}" y1="${(w.y + 34).toFixed(1)}" x2="${w.x + 44}" y2="${(w.y + 34).toFixed(1)}" stroke="#FDBA74" stroke-width="1.2" opacity="${p.toFixed(2)}"/>
          <line x1="${w.x}" y1="${(w.y + 20).toFixed(1)}" x2="${w.x + 44}" y2="${(w.y + 20).toFixed(1)}" stroke="#FDBA74" stroke-width="1.2" opacity="${p.toFixed(2)}"/>
          <line x1="${w.x + 22}" y1="${(w.y + 20).toFixed(1)}" x2="${w.x + 22}" y2="${(w.y + 34).toFixed(1)}" stroke="#FDBA74" stroke-width="1.2" opacity="${p.toFixed(2)}"/>` : ''}
      </g>`;
    });

    const openCount = 8 - brickCount;
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#131926" stroke="#F5C451" stroke-width="3"/>

      <!-- Georgian British Townhouse -->
      <rect x="78" y="34" width="24" height="36" fill="#7C2D12" stroke="#24231F" stroke-width="2"/>
      <circle cx="${(90 + smokeOff).toFixed(1)}" cy="26" r="7" fill="#94A3B8" opacity="0.45"/>
      <polygon points="34,102 180,44 326,102" fill="#334155" stroke="#CBD5E1" stroke-width="2.5"/>
      <rect x="46" y="102" width="268" height="228" fill="#B45309" stroke="#FDE68A" stroke-width="2.5"/>
      <!-- Georgian front door -->
      <path d="M158 330 V272 A22 22 0 0 1 202 272 V330 Z" fill="#1E293B" stroke="#F5F5F4" stroke-width="3"/>
      <circle cx="192" cy="304" r="3" fill="#FFDA4D"/>
      ${winSvg}

      <!-- Sunbeam bouncing off bricked wall on Beat 1 -->
      <g opacity="${b1.toFixed(3)}">
        <circle cx="348" cy="64" r="20" fill="#FFDA4D"/>
        <path d="M332 82 L292 134 L334 148" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="8 5" stroke-dashoffset="${dashOff}" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="292" cy="134" r="13" fill="#DC2626" stroke="#FFF" stroke-width="2"/>
        <text x="292" y="139" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">✕</text>
      </g>

      <!-- Right Top Card: Window Tax Counter (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="372" y="28" width="202" height="134" rx="18" fill="rgba(15,23,42,0.94)" stroke="#F59E0B" stroke-width="2.8"/>
        <text x="473" y="56" text-anchor="middle" fill="#FDE68A" font-size="15.5" font-weight="900">節税のためれんが封鎖</text>
        <text x="473" y="108" text-anchor="middle" fill="${openCount <= 3 ? '#FB7185' : '#FFDA4D'}" font-size="38" font-weight="900">窓 ${openCount} 枚</text>
        <text x="473" y="142" text-anchor="middle" fill="#CBD5E1" font-size="14.5" font-weight="800">8枚 → 封鎖して節税！</text>
      </g>

      <!-- Right Bottom Card: Health Crisis (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="372" y="178" width="202" height="152" rx="18" fill="rgba(220,38,38,0.18)" stroke="#FB7185" stroke-width="3"/>
        <rect x="394" y="192" width="158" height="28" rx="14" fill="#FB7185"/>
        <text x="473" y="211" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">深刻な衛生問題！</text>
        <text x="473" y="248" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">光も風も消えた部屋</text>
        <text x="473" y="276" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="800">採光悪化 ＆ 換気不良</text>
        <text x="473" y="310" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">「光と空気への課税」</text>
      </g>

      <rect x="26" y="346" width="548" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">窓を減らす節税ブームが街の健康危機を招いた！</text>
    </svg>`;
  });

  // 4. Dujiangyan Fish Mouth (魚嘴): Top-down Min River splitting naturally without any dam!
  window.registerScene('history_dujiangyan_fishmouth', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 44) % 28).toFixed(1);

    // Animated silt particles curving outward into Outer River (外江) on Beat 1
    let siltSvg = '';
    for (let i = 0; i < 6; i++) {
      const p = (lt * 0.42 + i / 6) % 1;
      const sx = 64 + p * 485;
      const sy = p < 0.35
        ? 188 - Math.sin(p / 0.35 * Math.PI * 0.5) * 32
        : 156 - Math.sin((p - 0.35) / 0.65 * Math.PI * 0.6) * 58;
      siltSvg += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(4.5 + (i % 2) * 2).toFixed(1)}" fill="#D97706" stroke="#FEF3C7" stroke-width="1.2" opacity="${(b1 * 0.92).toFixed(2)}"/>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#0F2420" stroke="#F5C451" stroke-width="3"/>

      <!-- Green Chengdu farmland on bottom right -->
      <rect x="378" y="256" width="196" height="78" rx="14" fill="#166534" stroke="#4ADE80" stroke-width="2.2" opacity="${(0.35 + 0.65 * b1).toFixed(2)}"/>
      <g stroke="#4ADE80" stroke-width="1.4" opacity="0.45">
        <line x1="418" y1="260" x2="418" y2="330"/><line x1="468" y1="260" x2="468" y2="330"/><line x1="518" y1="260" x2="518" y2="330"/>
        <line x1="384" y1="294" x2="568" y2="294"/>
      </g>
      <text x="476" y="324" text-anchor="middle" fill="#DCFCE7" font-size="14.5" font-weight="900">成都平原の農地へ</text>

      <!-- Main incoming Min River + Outer Flood River (外江) -->
      <path d="M24 202 Q130 206 218 172 Q325 102 574 96" fill="none" stroke="#0284C7" stroke-width="62" stroke-linecap="round"/>
      <path d="M24 202 Q130 206 218 172 Q325 102 574 96" fill="none" stroke="#7DD3FC" stroke-width="4.5" stroke-dasharray="14 14" stroke-dashoffset="${dashOff}"/>

      <!-- Inner Clean Irrigation Channel (内江) -->
      <path d="M214 198 Q315 248 424 236 L574 234" fill="none" stroke="#06B6D4" stroke-width="40" stroke-linecap="round"/>
      <path d="M214 198 Q315 248 424 236 L574 234" fill="none" stroke="#CFFAFE" stroke-width="4" stroke-dasharray="12 12" stroke-dashoffset="${dashOff}"/>

      <!-- Fish Mouth Stone Levee Island (魚嘴) splitting the river -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <path d="M196 184 C236 144 338 144 396 176 C336 208 236 212 196 184 Z" fill="#D6D3D1" stroke="#FFDA4D" stroke-width="4"/>
        <path d="M222 184 L366 177" stroke="#78716C" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="292" y="185" text-anchor="middle" fill="#1C1917" font-size="19" font-weight="900">魚嘴（分水堤）</text>
      </g>

      <!-- Animated silt particles moving along outer bend -->
      ${siltSvg}

      <!-- Beat 0 Labels -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="28" y="34" width="170" height="58" rx="14" fill="rgba(12,24,36,0.92)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="113" y="59" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">暴れ川・岷江</text>
        <text x="113" y="81" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">ダムで塞がない！</text>
      </g>

      <!-- Beat 1 Callouts: Centrifugal silt separation -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="330" y="28" width="240" height="44" rx="14" fill="rgba(180,83,9,0.94)" stroke="#FDE68A" stroke-width="2.4"/>
        <text x="450" y="56" text-anchor="middle" fill="#FEF3C7" font-size="15.5" font-weight="900">外江：泥・石は遠心力で外へ</text>

        <rect x="34" y="268" width="256" height="52" rx="14" fill="rgba(8,145,178,0.94)" stroke="#CFFAFE" stroke-width="2.4"/>
        <text x="162" y="291" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">内江：澄んだ水だけ導水！</text>
        <text x="162" y="311" text-anchor="middle" fill="#CFFAFE" font-size="13.5" font-weight="800">曲がり角の遠心力を応用</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">川と戦わず流れを分ける！古代中国・秦の天才設計</text>
    </svg>`;
  });

  // 5. Tokyo Station Octagonal Dome Ceiling: 8 Zodiac reliefs vs 4 missing cardinal animals (子卯午酉)
  window.registerScene('history_tokyo_station_zodiac', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 204, cy = 186;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 3.8);

    // Octagon vertices
    const octPts = [];
    for (let k = 0; k < 8; k++) {
      const a = (k * 45 + 22.5) * Math.PI / 180;
      octPts.push(`${(cx + Math.cos(a) * 144).toFixed(1)},${(cy + Math.sin(a) * 144).toFixed(1)}`);
    }

    // 8 present zodiacs at the 8 non-cardinal bearings
    const present = [
      { deg: -60, char: '丑' }, { deg: -30, char: '寅' },
      { deg: 30, char: '辰' },  { deg: 60, char: '巳' },
      { deg: 120, char: '未' }, { deg: 150, char: '申' },
      { deg: -150, char: '戌' },{ deg: -120, char: '亥' },
    ];
    // 4 missing cardinal zodiacs (N/E/S/W)
    const missing = [
      { deg: -90, char: '子', dir: '北' },
      { deg: 0,   char: '卯', dir: '東' },
      { deg: 90,  char: '午', dir: '南' },
      { deg: 180, char: '酉', dir: '西' },
    ];

    let presSvg = '';
    present.forEach((z, idx) => {
      const rad = z.deg * Math.PI / 180;
      const zx = cx + Math.cos(rad) * 106;
      const zy = cy + Math.sin(rad) * 106;
      const p = beatProg(anim, 0, idx * 0.04);
      presSvg += `<g opacity="${(0.2 + 0.8 * p).toFixed(3)}">
        <line x1="${cx}" y1="${cy}" x2="${zx.toFixed(1)}" y2="${zy.toFixed(1)}" stroke="rgba(245,196,81,0.35)" stroke-width="2"/>
        <circle cx="${zx.toFixed(1)}" cy="${zy.toFixed(1)}" r="20" fill="#F5C451" stroke="#FFFDF7" stroke-width="2.5"/>
        <text x="${zx.toFixed(1)}" y="${(zy + 7).toFixed(1)}" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">${z.char}</text>
      </g>`;
    });

    let missSvg = '';
    missing.forEach((z) => {
      const rad = z.deg * Math.PI / 180;
      const zx = cx + Math.cos(rad) * 116;
      const zy = cy + Math.sin(rad) * 116;
      missSvg += `<g opacity="${(b1 * pulse).toFixed(3)}">
        <circle cx="${zx.toFixed(1)}" cy="${zy.toFixed(1)}" r="21" fill="rgba(220,38,38,0.28)" stroke="#FB7185" stroke-width="3" stroke-dasharray="5 3"/>
        <text x="${zx.toFixed(1)}" y="${(zy + 6).toFixed(1)}" text-anchor="middle" fill="#FDA4AF" font-size="18" font-weight="900">${z.char}?</text>
      </g>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#1D1412" stroke="#F5C451" stroke-width="3"/>

      <!-- Octagonal Dome Vault -->
      <polygon points="${octPts.join(' ')}" fill="#2E211A" stroke="#F5C451" stroke-width="4"/>
      <circle cx="${cx}" cy="${cy}" r="52" fill="rgba(245,196,81,0.18)" stroke="#F5C451" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">八角形</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" fill="#FFFDF7" font-size="15" font-weight="900">ドーム天井</text>
      ${presSvg}
      ${missSvg}

      <!-- Right Side Explanation Cards -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="378" y="34" width="194" height="136" rx="18" fill="rgba(245,196,81,0.15)" stroke="#F5C451" stroke-width="2.6"/>
        <rect x="404" y="48" width="142" height="28" rx="14" fill="#F5C451"/>
        <text x="475" y="67" text-anchor="middle" fill="#1D1412" font-size="15" font-weight="900">東京駅にある8干支</text>
        <text x="475" y="106" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">8つの角に配置</text>
        <text x="475" y="136" text-anchor="middle" fill="#FDE68A" font-size="14.5" font-weight="800">丑・寅・辰・巳</text>
        <text x="475" y="156" text-anchor="middle" fill="#FDE68A" font-size="14.5" font-weight="800">未・申・戌・亥</text>
      </g>

      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="378" y="186" width="194" height="146" rx="18" fill="rgba(220,38,38,0.2)" stroke="#FB7185" stroke-width="3"/>
        <rect x="404" y="200" width="142" height="28" rx="14" fill="#FB7185"/>
        <text x="475" y="219" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">消えた東西南北</text>
        <text x="475" y="258" text-anchor="middle" fill="#FFDA4D" font-size="26" font-weight="900">子・卯・午・酉</text>
        <text x="475" y="288" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="800">真北・真東・真南・真西</text>
        <text x="475" y="314" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">4干支が省かれた！</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">八角形の角に方位を合わせた結果、8種類だけになった！</text>
    </svg>`;
  });

  // 6. Takanawa Sea Railway: 1872 Steam Locomotive racing on 2.7km stone embankment over Tokyo Bay!
  window.registerScene('history_takanawa_sea_railway', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const wave = Math.sin(lt * 2.6) * 4;
    const trainX = 110 + ((lt * 38) % 210);
    const wheelAng = (lt * 260) % 360;
    const puff1 = (lt * 0.9) % 1;
    const puff2 = (lt * 0.9 + 0.5) % 1;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="tk_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E293B"/>
          <stop offset="55%" stop-color="#9A3412"/>
          <stop offset="100%" stop-color="#FDBA74"/>
        </linearGradient>
        <clipPath id="tk_clip">
          <rect x="16" y="16" width="568" height="320" rx="18"/>
        </clipPath>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#181210" stroke="#F5C451" stroke-width="3"/>

      <g clip-path="url(#tk_clip)">
        <!-- Meiji Sunset Sky -->
        <rect x="16" y="16" width="568" height="200" fill="url(#tk_sky)"/>
        <!-- Distant Mt. Fuji -->
        <polygon points="40,192 128,118 216,192" fill="#334155" opacity="0.72"/>
        <polygon points="104,138 128,118 152,138 140,144 128,136 116,144" fill="#F8FAFC" opacity="0.88"/>

        <!-- Far Tokyo Bay Water (behind embankment!) -->
        <rect x="16" y="192" width="568" height="44" fill="#0C4A6E"/>
        <path d="M24 210 Q84 ${(206 + wave).toFixed(1)} 144 210 T264 210 T384 210 T504 210 T580 210" fill="none" stroke="#7DD3FC" stroke-width="2.2" opacity="0.5"/>
        <!-- Edo sailboat in background -->
        <polygon points="484,198 484,158 506,192" fill="#FFFDF7" opacity="0.9"/>
        <path d="M472 198 H514 L506 206 H480 Z" fill="#78350F"/>

        <!-- Stone Embankment (高輪築堤) cutting straight across the sea -->
        <rect x="16" y="232" width="568" height="46" fill="#78716C" stroke="#292524" stroke-width="2.5"/>
        <g stroke="#44403C" stroke-width="1.6">
          <line x1="16" y1="248" x2="584" y2="248"/><line x1="16" y1="264" x2="584" y2="264"/>
          ${[60,115,170,225,280,335,390,445,500,555].map(x => `<line x1="${x}" y1="232" x2="${x}" y2="278"/>`).join('')}
        </g>
        <!-- Steel railway track -->
        <rect x="16" y="227" width="568" height="5" fill="#CBD5E1"/>

        <!-- Animated 1872 Steam Locomotive + Carriages -->
        <g transform="translate(${trainX.toFixed(1)},0)" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <!-- Billowing steam puffs -->
          <circle cx="${(108 - puff1 * 48).toFixed(1)}" cy="${(166 - puff1 * 44).toFixed(1)}" r="${(8 + puff1 * 14).toFixed(1)}" fill="#F8FAFC" opacity="${((1 - puff1) * 0.78).toFixed(2)}"/>
          <circle cx="${(108 - puff2 * 48).toFixed(1)}" cy="${(166 - puff2 * 44).toFixed(1)}" r="${(8 + puff2 * 14).toFixed(1)}" fill="#F8FAFC" opacity="${((1 - puff2) * 0.78).toFixed(2)}"/>
          <!-- Wooden passenger coach -->
          <rect x="-118" y="184" width="102" height="36" rx="5" fill="#92400E" stroke="#FDE68A" stroke-width="2"/>
          <rect x="-108" y="192" width="18" height="14" rx="2" fill="#FEF08A"/>
          <rect x="-82" y="192" width="18" height="14" rx="2" fill="#FEF08A"/>
          <rect x="-56" y="192" width="18" height="14" rx="2" fill="#FEF08A"/>
          <circle cx="-96" cy="222" r="7" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
          <circle cx="-38" cy="222" r="7" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
          <!-- Coupler -->
          <line x1="-16" y1="212" x2="2" y2="212" stroke="#CBD5E1" stroke-width="4"/>
          <!-- Locomotive Engine -->
          <rect x="2" y="176" width="38" height="44" rx="4" fill="#1E293B" stroke="#F5C451" stroke-width="2"/>
          <rect x="10" y="184" width="20" height="14" rx="2" fill="#FDE68A"/>
          <rect x="40" y="188" width="76" height="30" rx="5" fill="#0F172A" stroke="#F5C451" stroke-width="2"/>
          <rect x="96" y="162" width="14" height="28" rx="2" fill="#0F172A" stroke="#F5C451" stroke-width="2"/>
          <circle cx="62" cy="184" r="9" fill="#F59E0B"/>
          <!-- Spinning red wheels -->
          ${[22, 62, 98].map(wx => `<g transform="translate(${wx},220) rotate(${wheelAng.toFixed(1)})">
            <circle cx="0" cy="0" r="10" fill="#DC2626" stroke="#FFDA4D" stroke-width="2.2"/>
            <line x1="-8" y1="0" x2="8" y2="0" stroke="#FFF" stroke-width="1.6"/>
            <line x1="0" y1="-8" x2="0" y2="8" stroke="#FFF" stroke-width="1.6"/>
          </g>`).join('')}
        </g>

        <!-- Near Tokyo Bay Water (in front of embankment!) -->
        <rect x="16" y="278" width="568" height="58" fill="#0369A1"/>
        <path d="M24 298 Q84 ${(292 - wave).toFixed(1)} 144 298 T264 298 T384 298 T504 298 T580 298" fill="none" stroke="#BAE6FD" stroke-width="3" opacity="0.65"/>
        <path d="M24 320 Q84 ${(326 + wave).toFixed(1)} 144 320 T264 320 T384 320 T504 320 T580 320" fill="none" stroke="#7DD3FC" stroke-width="2.5" opacity="0.45"/>

        <!-- Floating Badges -->
        <g opacity="${b0.toFixed(3)}">
          <rect x="28" y="28" width="212" height="52" rx="14" fill="rgba(15,23,42,0.9)" stroke="#38BDF8" stroke-width="2.4"/>
          <text x="134" y="51" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">1872年・日本初の鉄道</text>
          <text x="134" y="72" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">両側が東京湾の海上！</text>
        </g>

        <!-- Ukiyo-e Cartouche Badge (Beat 1) -->
        <g opacity="${b1.toFixed(3)}">
          <rect x="404" y="28" width="166" height="62" rx="12" fill="#FFFDF7" stroke="#DC2626" stroke-width="3.5"/>
          <text x="487" y="54" text-anchor="middle" fill="#DC2626" font-size="15.5" font-weight="900">浮世絵の名所に！</text>
          <text x="487" y="78" text-anchor="middle" fill="#24231F" font-size="15" font-weight="900">文明開化の象徴</text>
        </g>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">海を割って走る蒸気機関車が明治の大絶景になった！</text>
    </svg>`;
  });

  // 7. Meiji Payphone Bell & Coins: 5-sen hits flat gong vs 10-sen hits spiral chime -> operator ear!
  window.registerScene('history_payphone_bell_coins', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const drop5 = (lt * 0.75) % 1;
    const drop10 = (lt * 0.75 + 0.5) % 1;
    const c5y = 84 + Math.min(1, drop5 * 1.8) * 124;
    const c10y = 84 + Math.min(1, drop10 * 1.8) * 124;
    const ring5 = drop5 > 0.52 ? (drop5 - 0.52) / 0.48 : 0;
    const ring10 = drop10 > 0.52 ? (drop10 - 0.52) / 0.48 : 0;
    const dashOff = (-(lt * 40) % 24).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#1B1310" stroke="#F5C451" stroke-width="3"/>

      <!-- Meiji Payphone Wooden Cutaway Box -->
      <rect x="28" y="28" width="328" height="304" rx="18" fill="#2C1D15" stroke="#D97706" stroke-width="3"/>
      <text x="192" y="54" text-anchor="middle" fill="#FDE68A" font-size="16.5" font-weight="900">1900年「自働電話」の内部構造</text>

      <!-- Left Chute: 5-sen Coin -> Flat Dome Gong (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="74" y="68" width="76" height="24" rx="8" fill="#38BDF8"/>
        <text x="112" y="85" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">5銭 投入口</text>
        <rect x="102" y="92" width="20" height="122" fill="rgba(255,255,255,0.1)" stroke="#94A3B8" stroke-width="1.8"/>
        <!-- Falling 5-sen coin -->
        <circle cx="112" cy="${c5y.toFixed(1)}" r="12" fill="#E2E8F0" stroke="#38BDF8" stroke-width="2.5"/>
        <text x="112" y="${(c5y + 4).toFixed(1)}" text-anchor="middle" fill="#0F172A" font-size="10.5" font-weight="900">5銭</text>
        <!-- Flat Dome Gong -->
        <path d="M74 252 A38 28 0 0 1 150 252 Z" fill="#94A3B8" stroke="#E2E8F0" stroke-width="2.8"/>
        <text x="112" y="278" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">ゴング</text>
        <text x="112" y="300" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">「カーン！」</text>
        ${ring5 > 0 ? `<circle cx="112" cy="232" r="${(24 + ring5 * 36).toFixed(1)}" fill="none" stroke="#38BDF8" stroke-width="3" opacity="${(1 - ring5).toFixed(2)}"/>` : ''}
      </g>

      <!-- Right Chute: 10-sen Coin -> Spiral Chime (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="234" y="68" width="80" height="24" rx="8" fill="#FFDA4D"/>
        <text x="274" y="85" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">10銭 投入口</text>
        <rect x="264" y="92" width="20" height="122" fill="rgba(255,255,255,0.1)" stroke="#F5C451" stroke-width="1.8"/>
        <!-- Falling 10-sen coin -->
        <circle cx="274" cy="${c10y.toFixed(1)}" r="14" fill="#FFDA4D" stroke="#B45309" stroke-width="2.5"/>
        <text x="274" y="${(c10y + 4).toFixed(1)}" text-anchor="middle" fill="#24231F" font-size="10" font-weight="900">10銭</text>
        <!-- Spiral Chime Coil -->
        <path d="M274 236 m-3,0 a6,6 0 1,0 12,0 a11,11 0 1,0 -22,0 a16,16 0 1,0 32,0 a21,21 0 1,0 -42,0" fill="none" stroke="#F5C451" stroke-width="3.6" stroke-linecap="round"/>
        <text x="274" y="278" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">らせん鐘</text>
        <text x="274" y="300" text-anchor="middle" fill="#FDE68A" font-size="14" font-weight="800">「チリーン♪」</text>
        ${ring10 > 0 ? `<circle cx="274" cy="236" r="${(24 + ring10 * 36).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${(1 - ring10).toFixed(2)}"/>` : ''}
      </g>

      <!-- Sound transmission wire to Operator -->
      <path d="M356 184 Q374 184 388 184" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="6 4" stroke-dashoffset="${dashOff}"/>

      <!-- Right Panel: Human Operator Ear Verification -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="384" y="28" width="188" height="304" rx="18" fill="rgba(15,28,44,0.94)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="478" y="58" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">電話の向こうの交換係</text>
        <!-- Stylized Operator Headset + Ear -->
        <circle cx="478" cy="126" r="42" fill="rgba(255,218,77,0.14)" stroke="#F5C451" stroke-width="2.5"/>
        <path d="M466 112 C466 96 492 94 494 114 C496 128 484 134 482 144 C480 152 468 152 466 144" fill="none" stroke="#FDBA74" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M473 114 C473 108 484 108 484 118 C484 126 476 128 475 136" fill="none" stroke="#FB7185" stroke-width="3.2" stroke-linecap="round"/>

        <rect x="400" y="186" width="156" height="44" rx="12" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2"/>
        <text x="478" y="214" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">ゴング → 5銭確認！</text>

        <rect x="400" y="242" width="156" height="44" rx="12" fill="rgba(255,218,77,0.2)" stroke="#FFDA4D" stroke-width="2"/>
        <text x="478" y="270" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">らせん → 10銭確認！</text>

        <text x="478" y="314" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">耳で聞き分け手動接続</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">電子センサーがない時代、2つの鐘の音色で料金判別！</text>
    </svg>`;
  });

  // 8. Angkor Wat Sacred Cosmos Plan: 5 Lotus Towers (Mt. Meru) + Ocean Moat + Gallery Reliefs
  window.registerScene('history_angkor_meru_plan', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const glow = 0.65 + 0.35 * Math.sin(lt * 2.5);
    const dashOff = (-(lt * 24) % 24).toFixed(1);
    const cx = 198, cy = 186;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#0F1F1C" stroke="#F5C451" stroke-width="3"/>

      <!-- Vast Outer Moat (= Cosmic Ocean) -->
      <rect x="38" y="34" width="320" height="300" rx="16" fill="#0C4A6E" stroke="#38BDF8" stroke-width="3"/>
      <rect x="46" y="42" width="304" height="284" rx="12" fill="none" stroke="#7DD3FC" stroke-width="2" stroke-dasharray="10 14" stroke-dashoffset="${dashOff}" opacity="0.65"/>

      <!-- West Entrance Causeway -->
      <rect x="36" y="170" width="56" height="32" fill="#D6D3D1" stroke="#F5C451" stroke-width="2"/>
      <text x="64" y="160" text-anchor="middle" fill="#FFDA4D" font-size="13" font-weight="900">西参道</text>

      <!-- Concentric Temple Galleries (回廊) -->
      <rect x="76" y="70" width="244" height="228" rx="10" fill="#292524" stroke="${b1 > 0.4 ? '#FFDA4D' : '#A8A29E'}" stroke-width="${b1 > 0.4 ? 4 : 2.5}"/>
      <rect x="108" y="102" width="180" height="164" rx="8" fill="#44403C" stroke="#F5C451" stroke-width="2.5"/>

      <!-- 5 Sacred Towers (須弥山 = Center + 4 Corners) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        ${[[136,130],[260,130],[136,238],[260,238]].map(([tx, ty]) => `
          <circle cx="${tx}" cy="${ty}" r="22" fill="rgba(245,196,81,0.22)" stroke="#F5C451" stroke-width="2.5"/>
          <polygon points="${tx},${ty - 16} ${tx + 12},${ty + 10} ${tx - 12},${ty + 10}" fill="#F5C451" stroke="#292524" stroke-width="1.8"/>
        `).join('')}
        <!-- Tall Central Sanctuary Tower -->
        <circle cx="${cx}" cy="${cy}" r="${(36 + glow * 4).toFixed(1)}" fill="rgba(255,218,77,0.24)"/>
        <circle cx="${cx}" cy="${cy}" r="30" fill="#B45309" stroke="#FFDA4D" stroke-width="3.5"/>
        <polygon points="${cx},${cy - 22} ${cx + 16},${cy + 14} ${cx - 16},${cy + 14}" fill="#FFDA4D" stroke="#292524" stroke-width="2"/>
        <text x="${cx}" y="${cy + 36}" text-anchor="middle" fill="#FFFDF7" font-size="13" font-weight="900">須弥山（中央塔）</text>
      </g>

      <!-- Right Callout Cards -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="380" y="38" width="192" height="90" rx="16" fill="rgba(245,196,81,0.16)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="476" y="68" text-anchor="middle" fill="#FFDA4D" font-size="17.5" font-weight="900">5本の聖なる塔</text>
        <text x="476" y="96" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">神々が住む「須弥山」</text>
        <text x="476" y="118" text-anchor="middle" fill="#FDE68A" font-size="13.5" font-weight="700">中央＋四隅に配置</text>
      </g>

      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="380" y="140" width="192" height="90" rx="16" fill="rgba(14,165,233,0.18)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="476" y="170" text-anchor="middle" fill="#7DD3FC" font-size="17.5" font-weight="900">周囲の広大な堀</text>
        <text x="476" y="198" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">宇宙を取り巻く大海</text>
        <text x="476" y="220" text-anchor="middle" fill="#BAE6FD" font-size="13.5" font-weight="700">寺院全体で宇宙を再現</text>

        <rect x="380" y="242" width="192" height="90" rx="16" fill="rgba(251,113,133,0.16)" stroke="#FB7185" stroke-width="2.6"/>
        <text x="476" y="272" text-anchor="middle" fill="#FDA4AF" font-size="17.5" font-weight="900">回廊の壁面彫刻</text>
        <text x="476" y="300" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">ヒンドゥー神話の物語</text>
        <text x="476" y="322" text-anchor="middle" fill="#FFE4E6" font-size="13.5" font-weight="700">今も壁一面に残る名彫刻</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">5基の塔と広大な堀で「ヒンドゥーの宇宙」を具現化！</text>
    </svg>`;
  });

  // 9. Niepce 8-Hour Exposure Solar Arc: Sun moves East -> West lighting BOTH sides of buildings!
  window.registerScene('history_niepce_sun_arc', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Sun smoothly sweeps along arc from East (t=0) to West (t=1)
    const sweep = b1 > 0.05 ? clamp(0.2 + 0.8 * easeInOutCubic(b1), 0, 1) : (0.12 + 0.25 * b0);
    const sunT = sweep;
    // Quadratic Bezier M86,184 Q300,18 514,184
    const sunX = (1 - sunT) * (1 - sunT) * 86 + 2 * (1 - sunT) * sunT * 300 + sunT * sunT * 514;
    const sunY = (1 - sunT) * (1 - sunT) * 184 + 2 * (1 - sunT) * sunT * 18 + sunT * sunT * 184;
    const hrs = (sunT * 8).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="np_sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#141320"/>
          <stop offset="100%" stop-color="#31241E"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#np_sky)" stroke="#F5C451" stroke-width="3"/>

      <!-- Solar Arc Path East -> West -->
      <path d="M86 184 Q300 18 514 184" fill="none" stroke="rgba(255,218,77,0.45)" stroke-width="3.5" stroke-dasharray="10 7"/>
      <text x="64" y="206" text-anchor="middle" fill="#FDE68A" font-size="16" font-weight="900">東（朝）</text>
      <text x="536" y="206" text-anchor="middle" fill="#FB923C" font-size="16" font-weight="900">西（夕）</text>

      <!-- Moving Sun & Light Rays -->
      <line x1="${sunX.toFixed(1)}" y1="${sunY.toFixed(1)}" x2="210" y2="254" stroke="#FFDA4D" stroke-width="2.5" opacity="0.38" stroke-dasharray="6 5"/>
      <line x1="${sunX.toFixed(1)}" y1="${sunY.toFixed(1)}" x2="390" y2="254" stroke="#FFDA4D" stroke-width="2.5" opacity="0.38" stroke-dasharray="6 5"/>
      <circle cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="24" fill="#FFDA4D" opacity="0.25"/>
      <circle cx="${sunX.toFixed(1)}" cy="${sunY.toFixed(1)}" r="15" fill="#FFDA4D" stroke="#FFFDF7" stroke-width="2.5"/>

      <!-- Exposure Timer Bar -->
      <rect x="192" y="26" width="216" height="44" rx="14" fill="rgba(15,23,42,0.9)" stroke="#FFDA4D" stroke-width="2.4"/>
      <text x="300" y="54" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">露光時間：約 ${hrs} 時間</text>

      <!-- Le Gras Courtyard Buildings (iconic Niepce frame) -->
      <rect x="64" y="294" width="472" height="36" fill="#292524"/>
      <!-- Left Wing (lit on Beat 0 by East sun!) -->
      <polygon points="88,294 88,214 196,244 196,294" fill="#57534E" stroke="#FDE68A" stroke-width="2.5"/>
      <polygon points="184,242 196,244 196,294 184,294" fill="#FFDA4D" opacity="${(0.35 + 0.65 * b0).toFixed(2)}"/>
      <!-- Central Dovecote Tower -->
      <rect x="264" y="218" width="72" height="76" fill="#44403C" stroke="#A8A29E" stroke-width="2.5"/>
      <polygon points="258,218 300,192 342,218" fill="#78716C"/>
      <!-- Left face of tower lit by East sun, Right face lit by West sun! -->
      <rect x="264" y="218" width="16" height="76" fill="#FDE68A" opacity="${(0.3 + 0.7 * b0).toFixed(2)}"/>
      <rect x="320" y="218" width="16" height="76" fill="#FB923C" opacity="${(0.95 * b1).toFixed(2)}"/>
      <!-- Right Wing (lit on Beat 1 by West sun!) -->
      <polygon points="404,294 404,244 512,214 512,294" fill="#57534E" stroke="#FB923C" stroke-width="2.5"/>
      <polygon points="404,244 416,242 416,294 404,294" fill="#FB923C" opacity="${(0.95 * b1).toFixed(2)}"/>

      <!-- Left & Right Sunlight Badges -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="44" y="114" width="144" height="38" rx="12" fill="rgba(245,158,11,0.92)"/>
        <text x="116" y="139" text-anchor="middle" fill="#1A1310" font-size="15" font-weight="900">← 左側も日光！</text>
      </g>
      <g opacity="${b1.toFixed(3)}">
        <rect x="412" y="114" width="144" height="38" rx="12" fill="rgba(251,146,60,0.94)"/>
        <text x="484" y="139" text-anchor="middle" fill="#1A1310" font-size="15" font-weight="900">右側も日光！ →</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">約8時間の超長時間露光で左右両側から光が当たった！</text>
    </svg>`;
  });

  // 10. Iwajuku Strata Cross-Section: Red Kanto Loam + Obsidian Spearhead shattering academic dogma!
  window.registerScene('history_iwajuku_strata', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const spark = 0.6 + 0.4 * Math.sin(lt * 5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#191311" stroke="#F5C451" stroke-width="3"/>

      <!-- Layer 1: Topsoil (Jomon Era) -->
      <rect x="26" y="28" width="548" height="92" rx="14" fill="#3F332B" stroke="#A8A29E" stroke-width="2"/>
      <rect x="26" y="28" width="548" height="16" rx="8" fill="#15803D"/>
      <text x="46" y="76" fill="#FDE68A" font-size="21" font-weight="900">表土（縄文時代の地層）</text>
      <text x="46" y="104" fill="#CBD5E1" font-size="15" font-weight="700">土器が見つかる「人類あり」の層</text>

      <!-- Layer 2: Thick Red Kanto Loam (Old Stone Age) -->
      <rect x="26" y="128" width="548" height="204" rx="14" fill="#8C3B1E" stroke="#F59E0B" stroke-width="2.5"/>
      <!-- Subtle geological strata lines -->
      <path d="M36 184 Q180 176 320 186 T564 180" fill="none" stroke="rgba(255,237,213,0.18)" stroke-width="2.5"/>
      <path d="M36 254 Q200 264 360 250 T564 258" fill="none" stroke="rgba(255,237,213,0.18)" stroke-width="2.5"/>

      <text x="46" y="170" fill="#FFFDF7" font-size="22" font-weight="900">関東ローム層（赤土）</text>
      <text x="46" y="198" fill="#FED7AA" font-size="15.5" font-weight="800">縄文より数万年古い火山灰の地層</text>

      <!-- Academic Dogma Boundary Stamp (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <line x1="26" y1="124" x2="574" y2="124" stroke="#FB7185" stroke-width="4" stroke-dasharray="10 6"/>
        <rect x="44" y="224" width="240" height="84" rx="16" fill="rgba(15,23,42,0.88)" stroke="#FB7185" stroke-width="2.8"/>
        <text x="164" y="255" text-anchor="middle" fill="#FDA4AF" font-size="15.5" font-weight="900">当時の学界の常識</text>
        <text x="164" y="286" text-anchor="middle" fill="#FFFFFF" font-size="18.5" font-weight="900">「赤土に人類はいない」</text>
        ${b1 > 0.45 ? `<line x1="60" y1="296" x2="268" y2="236" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>` : ''}
      </g>

      <!-- Beat 1: Magnifying lens revealing Obsidian Stone Tool inside Red Loam! -->
      <g opacity="${b1.toFixed(3)}" transform="translate(432,232) scale(${(0.75 + 0.25 * easeOutBack(b1)).toFixed(3)})">
        <circle cx="0" cy="0" r="72" fill="#1C1917" stroke="#FFDA4D" stroke-width="5"/>
        <circle cx="0" cy="0" r="82" fill="none" stroke="#FFDA4D" stroke-width="2.5" stroke-dasharray="8 6" opacity="${spark.toFixed(2)}"/>
        <!-- Faceted Black Obsidian Spearhead (黒曜石の石器) -->
        <polygon points="0,-44 22,2 14,42 -14,42 -22,2" fill="#0F172A" stroke="#7DD3FC" stroke-width="2.8"/>
        <polygon points="0,-44 10,2 0,42 -10,2" fill="#334155" opacity="0.8"/>
        <line x1="0" y1="-42" x2="0" y2="40" stroke="#BAE6FD" stroke-width="2"/>
        <!-- Label pill -->
        <rect x="-102" y="-102" width="204" height="32" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <text x="0" y="-81" text-anchor="middle" fill="#24231F" font-size="15" font-weight="900">相沢忠洋が打製石器を発見！</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">納豆行商人が赤土の崖から発見！学界の常識を覆す</text>
    </svg>`;
  });
})();
