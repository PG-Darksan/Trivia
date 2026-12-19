// Bespoke animated SVG scenes for category: comedy (お笑い・賞レース)
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1) 2002 1st R-1 Grand Prix: Yose backdrop + R=Rakugo emblem + comedian standing on a red rakugo zabuton!
  window.registerScene('r1_zabuton_stage', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sway = Math.sin(lt * 2.6) * 3.5;
    const pulse = 0.62 + 0.38 * Math.sin(lt * 4.5);
    const spotAngle = Math.sin(lt * 1.4) * 3.5;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="zabGoldFold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#451A03"/>
          <stop offset="20%" stop-color="#78350F"/>
          <stop offset="40%" stop-color="#451A03"/>
          <stop offset="60%" stop-color="#78350F"/>
          <stop offset="80%" stop-color="#451A03"/>
          <stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
        <linearGradient id="zabSpot" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#FFDA4D" stop-opacity="0.02"/>
        </linearGradient>
      </defs>

      <!-- Stage frame & gold folding screen (byobu) -->
      <rect x="14" y="14" width="572" height="320" rx="22" fill="#1A0F2E" stroke="#FFDA4D" stroke-width="3"/>
      <rect x="30" y="34" width="540" height="206" rx="12" fill="url(#zabGoldFold)" opacity="0.62" stroke="#D97706" stroke-width="2"/>
      ${[120, 210, 300, 390, 480].map(x => `<line x1="${x}" y1="34" x2="${x}" y2="240" stroke="rgba(255,218,77,0.28)" stroke-width="2"/>`).join('')}

      <!-- Wooden Yose stage floor -->
      <rect x="20" y="238" width="560" height="90" rx="10" fill="#7C4A22" stroke="#451A03" stroke-width="2.5"/>
      <line x1="22" y1="266" x2="578" y2="266" stroke="rgba(255,230,180,0.2)" stroke-width="1.5"/>
      <line x1="22" y1="296" x2="578" y2="296" stroke="rgba(255,230,180,0.16)" stroke-width="1.5"/>

      <!-- Swaying red-gold chouchin lanterns -->
      <g transform="translate(76,34) rotate(${sway.toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="14" stroke="#FFDA4D" stroke-width="3"/>
        <ellipse cx="0" cy="36" rx="22" ry="26" fill="#DC2626" stroke="#FFDA4D" stroke-width="2.5"/>
        <line x1="-18" y1="26" x2="18" y2="26" stroke="#991B1B" stroke-width="2"/>
        <line x1="-20" y1="36" x2="20" y2="36" stroke="#991B1B" stroke-width="2"/>
        <line x1="-18" y1="46" x2="18" y2="46" stroke="#991B1B" stroke-width="2"/>
        <text x="0" y="42" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">寄</text>
      </g>
      <g transform="translate(524,34) rotate(${(-sway).toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="14" stroke="#FFDA4D" stroke-width="3"/>
        <ellipse cx="0" cy="36" rx="22" ry="26" fill="#DC2626" stroke="#FFDA4D" stroke-width="2.5"/>
        <line x1="-18" y1="26" x2="18" y2="26" stroke="#991B1B" stroke-width="2"/>
        <line x1="-20" y1="36" x2="20" y2="36" stroke="#991B1B" stroke-width="2"/>
        <line x1="-18" y1="46" x2="18" y2="46" stroke="#991B1B" stroke-width="2"/>
        <text x="0" y="42" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">席</text>
      </g>

      <!-- Beat 0: R = Rakugo golden header plaque -->
      <g transform="translate(300,66) scale(${(0.75 + 0.25 * easeOutBack(b0)).toFixed(3)})" opacity="${b0.toFixed(3)}">
        <rect x="-152" y="-26" width="304" height="52" rx="16" fill="#16102B" stroke="#FFDA4D" stroke-width="3.2"/>
        <text x="0" y="8" text-anchor="middle" fill="#FFDA4D" font-size="23" font-weight="900">R ＝ 落語（Rakugo）</text>
      </g>

      <!-- Beat 1: Stage spotlight + Red Zabuton Cushion + Comedian with Flipboard -->
      <g opacity="${(0.15 + 0.85 * b1).toFixed(3)}">
        <!-- Animated spotlight cone -->
        <g transform="translate(300,14) rotate(${spotAngle.toFixed(1)})">
          <polygon points="-24,0 24,0 165,305 -165,305" fill="url(#zabSpot)"/>
        </g>

        <!-- Glowing rule boundary ring around zabuton -->
        <ellipse cx="300" cy="284" rx="116" ry="30" fill="none" stroke="#FFDA4D" stroke-width="3.2" stroke-dasharray="10 6" opacity="${pulse.toFixed(2)}"/>

        <!-- Plush Crimson Rakugo Zabuton Cushion -->
        <g transform="translate(300,280) scale(${(0.7 + 0.3 * easeOutBack(b1)).toFixed(3)})">
          <!-- Shadow -->
          <ellipse cx="0" cy="14" rx="96" ry="20" fill="rgba(0,0,0,0.45)"/>
          <!-- Cushion body -->
          <path d="M-86,-6 Q0,-22 86,-6 L96,8 Q0,24 -96,8 Z" fill="#B91C1C" stroke="#FFDA4D" stroke-width="3"/>
          <path d="M-82,-6 Q0,-19 82,-6 Q0,8 -82,-6 Z" fill="#EF4444"/>
          <!-- Center stitch tuft -->
          <circle cx="0" cy="-4" r="4" fill="#FFDA4D"/>
          <!-- 4 Gold corner tassels gently swaying -->
          <path d="M-92,7 Q${(-98 + sway * 0.6).toFixed(1)},16 ${(-94 + sway).toFixed(1)},22" fill="none" stroke="#FFDA4D" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M92,7 Q${(98 - sway * 0.6).toFixed(1)},16 ${(94 - sway).toFixed(1)},22" fill="none" stroke="#FFDA4D" stroke-width="3.5" stroke-linecap="round"/>
        </g>

        <!-- Comedian silhouette standing on the zabuton holding a white flipboard -->
        <g transform="translate(300,${(272 - (1 - b1) * 28).toFixed(1)})">
          <!-- Legs & shoes -->
          <line x1="-14" y1="-44" x2="-18" y2="-4" stroke="#1E1B4B" stroke-width="11" stroke-linecap="round"/>
          <line x1="14" y1="-44" x2="18" y2="-4" stroke="#1E1B4B" stroke-width="11" stroke-linecap="round"/>
          <!-- Torso -->
          <path d="M-24,-108 Q0,-116 24,-108 L28,-42 L-28,-42 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.5"/>
          <!-- Head -->
          <circle cx="0" cy="-134" r="20" fill="#FDE68A" stroke="#1E1B4B" stroke-width="2.5"/>
          <path d="M-20,-136 Q0,-158 20,-136 Q18,-148 0,-150 Q-18,-148 -20,-136 Z" fill="#1E1B4B"/>
          <!-- Stand mic in front -->
          <line x1="-42" y1="-98" x2="-42" y2="-4" stroke="#E2E8F0" stroke-width="3.5"/>
          <rect x="-47" y="-108" width="10" height="16" rx="5" fill="#94A3B8" stroke="#FFFFFF" stroke-width="1.5"/>
          <!-- Flipboard held in right hand -->
          <g transform="translate(36,-92) rotate(${(Math.sin(lt * 3) * 4).toFixed(1)})">
            <rect x="0" y="0" width="66" height="48" rx="6" fill="#FFFDF7" stroke="#24231F" stroke-width="3"/>
            <line x1="10" y1="16" x2="56" y2="16" stroke="#24231F" stroke-width="3" stroke-linecap="round"/>
            <line x1="10" y1="28" x2="46" y2="28" stroke="#FB7185" stroke-width="3" stroke-linecap="round"/>
            <line x1="10" y1="39" x2="38" y2="39" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Callout badge pointing to zabuton -->
        <g transform="translate(464,218)">
          <rect x="-88" y="-22" width="176" height="44" rx="14" fill="#DC2626" stroke="#FFDA4D" stroke-width="2.8"/>
          <text x="0" y="-2" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">第1回独自ルール</text>
          <text x="0" y="16" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">座布団の上で披露!</text>
        </g>
        <line x1="392" y1="240" x2="364" y2="268" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="5 4"/>
      </g>

      <!-- Bottom takeaway marquee -->
      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">2002年 第1回だけの「座布団1枚」から歴史が始まった！</text>
    </svg>`;
  });

  // 2) M-1 Repechage Climb (Intro Hero 600x370): Wildcard outdoor stage surging straight to the Grand Final Trophy!
  window.registerScene('m1_repechage_climb', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const climb = easeOutCubic(clamp(lt / 1.4, 0, 1));
    const dashOff = (-(lt * 46) % 28).toFixed(1);
    const pulse = 0.72 + 0.28 * Math.sin(lt * 5);

    return `<svg viewBox="0 0 600 370" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="repBg" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1E1038"/>
          <stop offset="100%" stop-color="#3B1254"/>
        </linearGradient>
        <linearGradient id="repTrail" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="55%" stop-color="#FB923C"/>
          <stop offset="100%" stop-color="#FFDA4D"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="346" rx="22" fill="url(#repBg)" stroke="#FFDA4D" stroke-width="3.2"/>

      <!-- Stepped tournament tiers (background grid) -->
      <rect x="34" y="252" width="164" height="74" rx="16" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" stroke-width="2.8"/>
      <text x="116" y="282" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">屋外・敗者復活戦</text>
      <text x="116" y="308" text-anchor="middle" fill="#FFFFFF" font-size="18.5" font-weight="900">1枠だけの切符</text>

      <!-- Middle tier: 9 Finalists -->
      <rect x="218" y="156" width="164" height="72" rx="16" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.34)" stroke-width="2.4"/>
      <text x="300" y="186" text-anchor="middle" fill="#CBD5E1" font-size="15.5" font-weight="900">M-1 決勝ステージ</text>
      <text x="300" y="212" text-anchor="middle" fill="#FB923C" font-size="18" font-weight="900">強豪9組をごぼう抜き</text>

      <!-- Top tier: Grand Final Trophy -->
      <g transform="translate(486,90) scale(${(0.85 + 0.15 * easeOutBack(climb)).toFixed(3)})">
        <circle cx="0" cy="0" r="64" fill="#FFDA4D" opacity="${(0.16 * pulse).toFixed(2)}"/>
        <rect x="-86" y="-56" width="172" height="112" rx="20" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="3.6"/>
        <!-- Golden Trophy Icon -->
        <path d="M-20,-36 H20 V-20 C20,-8 10,0 0,0 C-10,0 -20,-8 -20,-20 Z" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <path d="M-20,-32 H-30 C-30,-20 -25,-14 -20,-14 M20,-32 H30 C30,-20 25,-14 20,-14" fill="none" stroke="#FB923C" stroke-width="3.5"/>
        <rect x="-5" y="0" width="10" height="10" fill="#FB923C"/>
        <rect x="-18" y="10" width="36" height="7" rx="3" fill="#FFDA4D"/>
        <text x="0" y="42" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">M-1 優勝！</text>
      </g>

      <!-- Surging diagonal arrow trail from Wildcard -> Trophy -->
      <path d="M126 248 Q226 244 294 164 T404 94" fill="none" stroke="url(#repTrail)" stroke-width="9" stroke-dasharray="14 8" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
      <polygon points="416,88 394,82 402,106" fill="#FFDA4D"/>

      <!-- Two Historic Champions Badges -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="34" y="34" width="332" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="200" y="63" text-anchor="middle" fill="#24231F" font-size="20" font-weight="900">下剋上Vは史上たった2組！</text>

        <rect x="34" y="92" width="166" height="52" rx="14" fill="rgba(251,146,60,0.22)" stroke="#FB923C" stroke-width="2.6"/>
        <text x="117" y="114" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">2007年 第7回</text>
        <text x="117" y="135" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">サンドウィッチマン</text>

        <rect x="394" y="256" width="174" height="68" rx="14" fill="rgba(244,114,182,0.22)" stroke="#F472B6" stroke-width="2.6"/>
        <text x="481" y="282" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">2015年 第11回</text>
        <text x="481" y="308" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">トレンディエンジェル</text>
      </g>
    </svg>`;
  });

  // 3) Kanji of the Year "金" 5 times: Kiyomizu-dera wooden frame + bold brushed 金 + 5 Olympic golden years!
  window.registerScene('kanji_kin_5times', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const shimmer = 0.72 + 0.28 * Math.sin(lt * 3.8);
    const years = ['2000', '2012', '2016', '2021', '2024'];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="kinGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="50%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
      </defs>

      <!-- Dark marquee stage backdrop -->
      <rect x="14" y="14" width="572" height="320" rx="22" fill="#1A102B" stroke="#F59E0B" stroke-width="3"/>

      <!-- Left: Kyoto Kiyomizu-dera Wooden Calligraphy Stand & Washi Paper -->
      <g transform="translate(32,28)">
        <!-- Wooden frame pillars -->
        <rect x="0" y="0" width="234" height="292" rx="12" fill="#78350F" stroke="#D97706" stroke-width="3"/>
        <!-- White Washi calligraphy sheet -->
        <rect x="14" y="14" width="206" height="264" rx="6" fill="#FFFBEB" stroke="#B45309" stroke-width="2"/>
        <!-- Subtle golden radiance behind calligraphy -->
        <circle cx="117" cy="146" r="82" fill="#F59E0B" opacity="${(0.16 * shimmer).toFixed(3)}"/>

        <!-- Bold brushed Kanji 「金」 -->
        <g transform="translate(117,148) scale(${(0.75 + 0.25 * easeOutBack(b0)).toFixed(3)})" opacity="${b0.toFixed(3)}">
          <!-- Roof strokes (人) -->
          <path d="M0,-82 C-24,-54 -52,-30 -78,-14" fill="none" stroke="#1C1917" stroke-width="15" stroke-linecap="round"/>
          <path d="M-4,-80 C24,-54 54,-28 80,-12" fill="none" stroke="#1C1917" stroke-width="16" stroke-linecap="round"/>
          <!-- Top horizontal bar -->
          <path d="M-42,-16 Q0,-22 44,-16" fill="none" stroke="#1C1917" stroke-width="13" stroke-linecap="round"/>
          <!-- Middle horizontal bar -->
          <path d="M-56,18 Q0,13 58,18" fill="none" stroke="#1C1917" stroke-width="13" stroke-linecap="round"/>
          <!-- Center vertical pillar -->
          <path d="M0,-16 L0,76" fill="none" stroke="#1C1917" stroke-width="15" stroke-linecap="round"/>
          <!-- Two side dots -->
          <path d="M-38,38 L-24,60" fill="none" stroke="#1C1917" stroke-width="12" stroke-linecap="round"/>
          <path d="M40,36 L24,60" fill="none" stroke="#1C1917" stroke-width="12" stroke-linecap="round"/>
          <!-- Bottom wide horizontal bar -->
          <path d="M-70,78 Q0,70 72,78" fill="none" stroke="#1C1917" stroke-width="16" stroke-linecap="round"/>
        </g>

        <!-- Red Hanko Seal -->
        <rect x="168" y="218" width="40" height="48" rx="5" fill="#DC2626" opacity="${b0.toFixed(3)}"/>
        <text x="188" y="239" text-anchor="middle" fill="#FFFBEB" font-size="14" font-weight="900">最多</text>
        <text x="188" y="258" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">5回</text>
      </g>

      <!-- Right Top (Beat 0): Dominance vs Runners-up -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="284" y="30" width="286" height="114" rx="16" fill="rgba(255,255,255,0.07)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="302" y="56" fill="#FFDA4D" font-size="16.5" font-weight="900">ダントツの歴代最多！</text>
        <!-- Bar: 金 5回 -->
        <text x="302" y="88" fill="#FFFFFF" font-size="17" font-weight="900">金</text>
        <rect x="334" y="71" width="${(175 * b0).toFixed(1)}" height="22" rx="8" fill="url(#kinGold)"/>
        <text x="518" y="88" fill="#FFDA4D" font-size="17" font-weight="900">5回</text>
        <!-- Bar: 戦・災・税 2回 -->
        <text x="302" y="124" fill="#CBD5E1" font-size="15.5" font-weight="800">戦/災/税</text>
        <rect x="378" y="108" width="${(70 * b0).toFixed(1)}" height="20" rx="8" fill="#38BDF8"/>
        <text x="458" y="124" fill="#7DD3FC" font-size="16" font-weight="900">各2回</text>
      </g>

      <!-- Right Bottom (Beat 1): All 5 Olympic Golden Years lighting up! -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="284" y="158" width="286" height="162" rx="16" fill="rgba(245,158,11,0.14)" stroke="#F59E0B" stroke-width="2.6"/>
        <text x="427" y="186" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">全5回すべて夏季五輪年！</text>
        ${years.map((yr, i) => {
          const col = i < 3 ? 334 + i * 92 : 380 + (i - 3) * 94;
          const row = i < 3 ? 226 : 284;
          const activeGlow = ((Math.floor(lt * 2.2) % 5) === i) ? 1 : 0.72;
          return `<g transform="translate(${col},${row})" opacity="${activeGlow}">
            <circle cx="0" cy="0" r="26" fill="url(#kinGold)" stroke="#FFFBEB" stroke-width="2.4"/>
            <text x="0" y="6" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">${yr}</text>
          </g>`;
        }).join('')}
      </g>

      <!-- Bottom banner -->
      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">五輪メダルラッシュの歓喜が「金」へ票を集中させた！</text>
    </svg>`;
  });

  // 4) M-1 Top Batter Jinx: 10-slot draw order bar highlighting Slot #1 + 22-year wall broken by Reiwa Roman!
  window.registerScene('m1_top_batter_jinx', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.2);
    const crack = easeOutBack(b1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="320" rx="22" fill="#16102B" stroke="#FFDA4D" stroke-width="3"/>

      <!-- Header: 10-slot M-1 Draw Order Bar -->
      <text x="300" y="44" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">M-1 決勝 出番順スロット（全10組）</text>
      ${Array.from({ length: 10 }, (_, idx) => {
        const x = 32 + idx * 54;
        const isFirst = idx === 0;
        return `<g>
          ${isFirst ? `<rect x="${x - 3}" y="53" width="52" height="54" rx="12" fill="#FB7185" opacity="${(0.35 * pulse).toFixed(2)}"/>` : ''}
          <rect x="${x}" y="56" width="46" height="48" rx="10" fill="${isFirst ? '#FFDA4D' : 'rgba(255,255,255,0.1)'}" stroke="${isFirst ? '#FB7185' : 'rgba(255,255,255,0.28)'}" stroke-width="${isFirst ? 3.4 : 1.8}"/>
          <text x="${x + 23}" y="87" text-anchor="middle" fill="${isFirst ? '#24231F' : '#CBD5E1'}" font-size="${isFirst ? 22 : 18}" font-weight="900">${idx + 1}</text>
        </g>`;
      }).join('')}
      <!-- Pointer from Slot #1 -->
      <polygon points="55,112 45,126 65,126" fill="#FFDA4D"/>

      <!-- Beat 0: 2001 Nakagawake + 22-year Unbroken Wall -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="30" y="136" width="144" height="176" rx="18" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" stroke-width="3"/>
        <rect x="44" y="148" width="116" height="28" rx="14" fill="#38BDF8"/>
        <text x="102" y="167" text-anchor="middle" fill="#0F172A" font-size="15" font-weight="900">2001 第1回</text>
        <text x="102" y="218" text-anchor="middle" fill="#FFFFFF" font-size="23" font-weight="900">中川家</text>
        <text x="102" y="248" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">1番手 初代V!</text>
        <text x="102" y="286" text-anchor="middle" fill="#94A3B8" font-size="13.5" font-weight="800">伝説の幕開け</text>

        <!-- 22-year thick wall -->
        <rect x="190" y="136" width="194" height="176" rx="18" fill="#2A1636" stroke="#FB7185" stroke-width="3" stroke-dasharray="8 5"/>
        <text x="287" y="176" text-anchor="middle" fill="#FDA4AF" font-size="15.5" font-weight="900">2002 〜 2022年</text>
        <text x="287" y="224" text-anchor="middle" fill="#FB7185" font-size="36" font-weight="900">22年間</text>
        <text x="287" y="258" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">1番手王者ゼロ！</text>
        <text x="287" y="290" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">厚すぎるジンクスの壁</text>
      </g>

      <!-- Beat 1: Reiwa Roman shatters the wall with back-to-back titles! -->
      <g transform="translate(485,224) scale(${(0.75 + 0.25 * crack).toFixed(3)}) translate(-485,-224)" opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="400" y="136" width="170" height="176" rx="18" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="3.8"/>
        <rect x="414" y="148" width="142" height="28" rx="14" fill="#FFDA4D"/>
        <text x="485" y="167" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">2023・2024年</text>
        <text x="485" y="216" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">令和ロマン</text>
        <text x="485" y="250" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">2年連続 1番手V</text>
        <text x="485" y="286" text-anchor="middle" fill="#FDE68A" font-size="14.5" font-weight="900">壁を完全突破!!</text>
      </g>

      <!-- Lightning shatter bolt between wall & Reiwa Roman -->
      <g opacity="${b1.toFixed(3)}">
        <polygon points="396,192 378,224 392,224 384,256 410,218 395,218" fill="#FFDA4D" stroke="#24231F" stroke-width="2"/>
      </g>

      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">20年超のM-1史で1番手王者は中川家と令和ロマンのみ！</text>
    </svg>`;
  });

  // 5) Milkboy Historic 681/700 M-1 7-Judge Scoring Display!
  window.registerScene('milkboy_681_score', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const tally = Math.round(681 * easeOutCubic(clamp(b0 * 1.15, 0, 1)));
    const scores = [97, 99, 97, 97, 96, 97, 98]; // Official 2019 M-1 Milkboy 7 judges = 681!
    const swing = Math.sin(lt * 3.8) * 16;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Broadcast marquee scoreboard frame -->
      <rect x="14" y="14" width="572" height="320" rx="22" fill="#120B24" stroke="#FFDA4D" stroke-width="3.6"/>

      <!-- Marquee chase bulbs along top bar -->
      ${Array.from({ length: 15 }, (_, i) => {
        const bx = 42 + i * 37;
        const on = ((Math.floor(lt * 6) + i) % 3) === 0;
        return `<circle cx="${bx}" cy="30" r="5" fill="${on ? '#FFDA4D' : '#581C87'}"/>`;
      }).join('')}

      <text x="300" y="62" text-anchor="middle" fill="#FDE68A" font-size="17" font-weight="900">2019 M-1 審査員7人制 歴代最高得点</text>

      <!-- Main Giant Score Display (Beat 0 tallying up to 681!) -->
      <g transform="translate(300,132) scale(${(0.84 + 0.16 * easeOutBack(b0)).toFixed(3)})">
        <rect x="-188" y="-54" width="376" height="106" rx="20" fill="#1F1038" stroke="#FFDA4D" stroke-width="3.5"/>
        <text x="-18" y="24" text-anchor="middle" fill="#FFDA4D" font-size="74" font-weight="900" letter-spacing="0.04em">${tally}</text>
        <text x="112" y="20" text-anchor="middle" fill="#CBD5E1" font-size="26" font-weight="900">/ 700点</text>
      </g>

      <!-- 7 Individual Judge Score Pods (All 96+!) -->
      ${scores.map((sc, i) => {
        const x = 32 + i * 78;
        const jp = beatProg(anim, 0, i * 0.05);
        const hi = sc >= 98;
        return `<g transform="translate(${x + 34},232) scale(${(0.75 + 0.25 * easeOutBack(jp)).toFixed(3)}) translate(${-(x + 34)},-232)" opacity="${jp.toFixed(3)}">
          <rect x="${x}" y="200" width="68" height="64" rx="12" fill="${hi ? 'rgba(255,218,77,0.24)' : 'rgba(56,189,248,0.16)'}" stroke="${hi ? '#FFDA4D' : '#38BDF8'}" stroke-width="2.5"/>
          <text x="${x + 34}" y="220" text-anchor="middle" fill="#CBD5E1" font-size="12.5" font-weight="800">審査員${i + 1}</text>
          <text x="${x + 34}" y="252" text-anchor="middle" fill="${hi ? '#FFDA4D' : '#FFFFFF'}" font-size="25" font-weight="900">${sc}</text>
        </g>`;
      }).join('')}

      <!-- Beat 1: Average 97.3 + Mini Swinging Pendulum Emblem -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="34" y="276" width="282" height="44" rx="14" fill="#FB923C" stroke="#24231F" stroke-width="2.5"/>
        <text x="175" y="305" text-anchor="middle" fill="#24231F" font-size="20" font-weight="900">全員96点以上・平均97.3点!</text>

        <rect x="332" y="276" width="236" height="44" rx="14" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="424" y="304" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">行ったり来たり爆笑</text>
        <g transform="translate(534,282) rotate(${swing.toFixed(1)})">
          <line x1="0" y1="0" x2="0" y2="22" stroke="#FFDA4D" stroke-width="3"/>
          <circle cx="0" cy="24" r="6" fill="#FB7185" stroke="#FFF" stroke-width="1.5"/>
        </g>
      </g>

      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">「コーンフレーク」1本でM-1の歴史を塗り替えた夜！</text>
    </svg>`;
  });

  // 6) Milkboy "行ったり来たり漫才" Animated Swinging Pendulum!
  window.registerScene('comedy_milkboy_pendulum', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const phase = Math.sin(lt * 3.1);
    const deg = phase * 42;
    const leftActive = phase < -0.15;
    const rightActive = phase > 0.15;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="320" rx="22" fill="#16102B" stroke="#FB923C" stroke-width="3"/>

      <!-- Left Stage Card: ほなコーンフレークやないか！ -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="28" y="88" width="214" height="156" rx="20" fill="${leftActive ? 'rgba(255,218,77,0.24)' : 'rgba(255,255,255,0.06)'}" stroke="${leftActive ? '#FFDA4D' : '#64748B'}" stroke-width="${leftActive ? 4 : 2.2}"/>
        <rect x="52" y="102" width="166" height="30" rx="15" fill="${leftActive ? '#FFDA4D' : '#334155'}"/>
        <text x="135" y="123" text-anchor="middle" fill="${leftActive ? '#24231F' : '#CBD5E1'}" font-size="15.5" font-weight="900">あるある的中 ◎</text>
        <text x="135" y="168" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">ほなコーンフレーク</text>
        <text x="135" y="196" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">やないか！！</text>
        <text x="135" y="226" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">特徴ドンピシャで確信</text>
      </g>

      <!-- Right Stage Card: ほな違うか〜！ -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="358" y="88" width="214" height="156" rx="20" fill="${rightActive ? 'rgba(244,114,182,0.24)' : 'rgba(255,255,255,0.06)'}" stroke="${rightActive ? '#F472B6' : '#64748B'}" stroke-width="${rightActive ? 4 : 2.2}"/>
        <rect x="382" y="102" width="166" height="30" rx="15" fill="${rightActive ? '#F472B6' : '#334155'}"/>
        <text x="465" y="123" text-anchor="middle" fill="${rightActive ? '#0F172A' : '#CBD5E1'}" font-size="15.5" font-weight="900">矛盾ツッコミ ✕</text>
        <text x="465" y="168" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">ほなコーンフレークと</text>
        <text x="465" y="196" text-anchor="middle" fill="#F472B6" font-size="21" font-weight="900">ちゃうか〜！！</text>
        <text x="465" y="226" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">意外な一言で急反転</text>
      </g>

      <!-- Pendulum Pivot & Dashed Swing Arc -->
      <path d="M210 180 A142 142 0 0 0 390 180" fill="none" stroke="rgba(255,218,77,0.35)" stroke-width="4" stroke-dasharray="8 6"/>
      <circle cx="300" cy="48" r="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <g transform="translate(300,48) rotate(${deg.toFixed(1)})">
        <line x1="0" y1="0" x2="0" y2="148" stroke="#FFDA4D" stroke-width="6" stroke-linecap="round"/>
        <circle cx="0" cy="152" r="24" fill="${leftActive ? '#FFDA4D' : rightActive ? '#F472B6' : '#38BDF8'}" stroke="#FFFFFF" stroke-width="3.5"/>
        <text x="0" y="158" text-anchor="middle" fill="#0F172A" font-size="15" font-weight="900">往復</text>
      </g>

      <!-- Beat 1: Audience Laugh Wave Meter -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="34" y="264" width="532" height="54" rx="14" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="54" y="297" fill="#7DD3FC" font-size="17" font-weight="900">会場の爆笑メーター</text>
        ${Array.from({ length: 14 }, (_, i) => {
          const h = 14 + Math.abs(Math.sin(lt * 5.2 + i * 0.65)) * 22;
          return `<rect x="${228 + i * 23}" y="${(308 - h).toFixed(1)}" width="15" height="${h.toFixed(1)}" rx="4" fill="${i > 9 ? '#FFDA4D' : '#38BDF8'}"/>`;
        }).join('')}
      </g>

      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">大発明「行ったり来たり漫才」で4分間ずっと爆笑！</text>
    </svg>`;
  });

  // 7) Waraimeshi "W-Boke" Dynamic Dual-Spotlight Alternating Ping-Pong Rally!
  window.registerScene('waraimeshi_w_boke', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const flip = Math.sin(lt * 2.5) >= 0; // alternates smoothly every ~1.25s
    const dashOff = (-(lt * 52) % 24).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="wmSpotL" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#FB923C" stop-opacity="${flip ? '0.46' : '0.14'}"/>
          <stop offset="100%" stop-color="#FB923C" stop-opacity="0.02"/>
        </linearGradient>
        <linearGradient id="wmSpotR" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="${!flip ? '0.46' : '0.14'}"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.02"/>
        </linearGradient>
      </defs>

      <rect x="14" y="14" width="572" height="320" rx="22" fill="#16102B" stroke="#FFDA4D" stroke-width="3"/>

      <!-- Alternating Stage Spotlight Cones -->
      <polygon points="150,18 190,18 270,322 50,322" fill="url(#wmSpotL)"/>
      <polygon points="410,18 450,18 550,322 330,322" fill="url(#wmSpotR)"/>

      <!-- Top Header Comparison (Beat 1 highlight) -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <rect x="116" y="28" width="368" height="38" rx="19" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="300" y="53" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">従来：役割固定 ➔ 笑い飯：Wボケ革命！</text>
      </g>

      <!-- Center Classic 38 (Sanpachi) Stand Microphone -->
      <line x1="300" y1="158" x2="300" y2="308" stroke="#E2E8F0" stroke-width="5"/>
      <ellipse cx="300" cy="308" rx="26" ry="7" fill="#64748B" stroke="#E2E8F0" stroke-width="2"/>
      <rect x="291" y="138" width="18" height="28" rx="9" fill="#CBD5E1" stroke="#FFFFFF" stroke-width="2"/>

      <!-- Animated Ping-Pong Volley Arrows over the Mic -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M188 150 Q300 90 412 150" fill="none" stroke="${flip ? '#FFDA4D' : '#38BDF8'}" stroke-width="5.5" stroke-dasharray="10 7" stroke-dashoffset="${dashOff}"/>
        <polygon points="418,153 402,140 400,160" fill="${flip ? '#FFDA4D' : '#38BDF8'}"/>
        <path d="M412 198 Q300 256 188 198" fill="none" stroke="${!flip ? '#FFDA4D' : '#F472B6'}" stroke-width="5.5" stroke-dasharray="10 7" stroke-dashoffset="${dashOff}"/>
        <polygon points="182,195 198,188 198,208" fill="${!flip ? '#FFDA4D' : '#F472B6'}"/>
      </g>

      <!-- Left Comedian (西田) -->
      <g transform="translate(132,206)" opacity="${b0.toFixed(3)}">
        <rect x="-74" y="-114" width="148" height="40" rx="20" fill="${flip ? '#FFDA4D' : '#38BDF8'}" stroke="#24231F" stroke-width="3"/>
        <text x="0" y="-88" text-anchor="middle" fill="#0F172A" font-size="20" font-weight="900">${flip ? 'ボケ！！' : 'ツッコミ！'}</text>
        <circle cx="0" cy="-32" r="28" fill="#FDE68A" stroke="${flip ? '#FFDA4D' : '#FFFFFF'}" stroke-width="3.5"/>
        <path d="M-38,56 C-38,14 -24,2 0,2 C24,2 38,14 38,56 Z" fill="#FB923C" stroke="#FFFFFF" stroke-width="2.5"/>
        <rect x="-54" y="66" width="108" height="32" rx="12" fill="rgba(12,18,32,0.9)" stroke="#FB923C" stroke-width="2"/>
        <text x="0" y="88" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">西田幸治</text>
      </g>

      <!-- Right Comedian (哲夫) -->
      <g transform="translate(468,206)" opacity="${b0.toFixed(3)}">
        <rect x="-74" y="-114" width="148" height="40" rx="20" fill="${!flip ? '#FFDA4D' : '#F472B6'}" stroke="#24231F" stroke-width="3"/>
        <text x="0" y="-88" text-anchor="middle" fill="#0F172A" font-size="20" font-weight="900">${!flip ? 'ボケ！！' : 'ツッコミ！'}</text>
        <circle cx="0" cy="-32" r="28" fill="#FDE68A" stroke="${!flip ? '#FFDA4D' : '#FFFFFF'}" stroke-width="3.5"/>
        <path d="M-38,56 C-38,14 -24,2 0,2 C24,2 38,14 38,56 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.5"/>
        <rect x="-54" y="66" width="108" height="32" rx="12" fill="rgba(12,18,32,0.9)" stroke="#38BDF8" stroke-width="2"/>
        <text x="0" y="88" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">哲夫</text>
      </g>

      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">役割を瞬時に入れ替える予測不能のボケ応酬！</text>
    </svg>`;
  });

  // 8) 2013 Ryukogo 4-Quadrant Broadcast Marquee Grid!
  window.registerScene('comedy_ryukogo_2013_quad', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.78 + 0.22 * Math.sin(lt * 4.5);
    const quads = [
      { x: 28, y: 28, word: '今でしょ!', tag: 'CM・予備校', col: '#38BDF8', delay: 0.0 },
      { x: 308, y: 28, word: 'お・も・て・な・し', tag: '東京五輪招致', col: '#F472B6', delay: 0.1 },
      { x: 28, y: 186, word: 'じぇじぇじぇ', tag: '朝ドラ『あまちゃん』', col: '#34D399', delay: 0.2 },
      { x: 308, y: 186, word: '倍返し', tag: '日曜劇場『半沢直樹』', col: '#FFDA4D', delay: 0.3 },
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="320" rx="22" fill="#16102B" stroke="#FFDA4D" stroke-width="3"/>

      ${quads.map((q, i) => {
        const qp = beatProg(anim, i < 2 ? 0 : 0, q.delay);
        const hi = ((Math.floor(lt * 2.4) % 4) === i);
        return `<g transform="translate(${q.x + 132},${q.y + 70}) scale(${(0.84 + 0.16 * easeOutBack(qp)).toFixed(3)}) translate(${-(q.x + 132)},${-(q.y + 70)})" opacity="${qp.toFixed(3)}">
          <rect x="${q.x}" y="${q.y}" width="264" height="138" rx="18" fill="${hi ? 'rgba(255,218,77,0.16)' : 'rgba(255,255,255,0.06)'}" stroke="${q.col}" stroke-width="${hi ? 4 : 2.8}"/>
          <rect x="${q.x + 18}" y="${q.y + 14}" width="160" height="28" rx="14" fill="${q.col}"/>
          <text x="${q.x + 98}" y="${q.y + 33}" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">${esc(q.tag)}</text>
          <text x="${q.x + 132}" y="${q.y + 98}" text-anchor="middle" fill="#FFFFFF" font-size="${q.word.length > 7 ? 24 : 33}" font-weight="900">${esc(q.word)}</text>
        </g>`;
      }).join('')}

      <!-- Center golden medallion bursting in on Beat 1 -->
      <g transform="translate(300,174) scale(${(0.5 + 0.5 * easeOutBack(b1) * (0.96 + 0.04 * pulse)).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <circle cx="0" cy="0" r="56" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
        <text x="0" y="-10" text-anchor="middle" fill="#9A3412" font-size="14.5" font-weight="900">2013年</text>
        <text x="0" y="14" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">史上最多</text>
        <text x="0" y="36" text-anchor="middle" fill="#DC2626" font-size="17" font-weight="900">4語大賞!</text>
      </g>

      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">どの1語も単独で大賞級！空前の当たり年2013年</text>
    </svg>`;
  });

  // 9) Kukikaidan Historic 486/500 KOC 5-Judge Firelight Stage!
  window.registerScene('comedy_koc_486_stage', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const tally = Math.round(486 * easeOutCubic(clamp(b0 * 1.15, 0, 1)));
    const flicker = Math.sin(lt * 7.5) * 4;
    const judges = [
      { label: '審査員 A', ratio: 0.96 },
      { label: '審査員 B', ratio: 0.97 },
      { label: '審査員 C', ratio: 0.98 },
      { label: '審査員 D', ratio: 0.98 },
      { label: '審査員 E', ratio: 0.97 },
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="kocFireGlow" cx="50%" cy="62%" r="54%">
          <stop offset="0%" stop-color="#FB923C" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#16102B" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect x="14" y="14" width="572" height="320" rx="22" fill="#180D24" stroke="#FB923C" stroke-width="3.4"/>
      <rect x="14" y="14" width="572" height="320" rx="22" fill="url(#kocFireGlow)"/>

      <!-- Subtle stylized stage flame accents on left & right -->
      <path d="M56 320 C40 278 60 250 76 ${(216 + flicker).toFixed(1)} C92 252 108 278 92 320 Z" fill="#FB923C" opacity="0.28"/>
      <path d="M508 320 C492 278 512 250 528 ${(216 - flicker).toFixed(1)} C544 252 560 278 544 320 Z" fill="#EF4444" opacity="0.28"/>

      <!-- Header -->
      <rect x="150" y="28" width="300" height="34" rx="17" fill="#FB923C"/>
      <text x="300" y="51" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">コント「火事」1st歴代最高得点</text>

      <!-- Giant 486 / 500 Display -->
      <g transform="translate(300,126) scale(${(0.84 + 0.16 * easeOutBack(b0)).toFixed(3)})">
        <rect x="-188" y="-50" width="376" height="98" rx="20" fill="rgba(18,10,32,0.92)" stroke="#FFDA4D" stroke-width="3.6"/>
        <text x="-20" y="22" text-anchor="middle" fill="#FFDA4D" font-size="72" font-weight="900">${tally}</text>
        <text x="112" y="18" text-anchor="middle" fill="#CBD5E1" font-size="25" font-weight="900">/ 500点</text>
      </g>

      <!-- 5 Judge Heat Meters surging past the 97.2pt Average Gold Line (Beat 1) -->
      ${judges.map((j, i) => {
        const x = 62 + i * 98;
        const jp = beatProg(anim, 1, i * 0.08);
        const h = Math.round(j.ratio * 84 * (0.25 + 0.75 * jp));
        return `<g opacity="${(0.3 + 0.7 * jp).toFixed(3)}">
          <rect x="${x}" y="194" width="76" height="106" rx="14" fill="rgba(255,255,255,0.07)" stroke="#FB923C" stroke-width="2.4"/>
          <rect x="${x + 12}" y="${282 - h}" width="52" height="${h}" rx="8" fill="${i === 2 ? '#FFDA4D' : '#FB923C'}" opacity="0.88"/>
          <polygon points="${x + 38},212 ${x + 42},223 ${x + 53},224 ${x + 44},231 ${x + 47},242 ${x + 38},235 ${x + 29},242 ${x + 32},231 ${x + 23},224 ${x + 34},223" fill="#FFFDF7"/>
          <text x="${x + 38}" y="294" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="900">${j.label}</text>
        </g>`;
      }).join('')}

      <!-- Dashed 97.2pt average gold line across all 5 judges -->
      <g opacity="${b1.toFixed(3)}">
        <line x1="46" y1="204" x2="554" y2="204" stroke="#FFDA4D" stroke-width="2.8" stroke-dasharray="8 5"/>
        <rect x="206" y="304" width="188" height="24" rx="12" fill="#FFDA4D"/>
        <text x="300" y="321" text-anchor="middle" fill="#24231F" font-size="14" font-weight="900">5人平均 97.2点!!</text>
      </g>

      <rect x="14" y="348" width="572" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">審査員5人の平均は驚異の97点超え！圧巻の王座戴冠</text>
    </svg>`;
  });
})();
