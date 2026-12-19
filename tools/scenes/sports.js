// Bespoke animated SVG scenes for Sports
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Mitoma's 1.88mm: Side view (looks out!) vs Top-down vertical projection (overhangs white line = IN!)
  window.registerScene('mitoma_var_topdown', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.2);
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left panel: Side view (ground contact looks OUT!) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="16" y="18" width="272" height="314" rx="22" fill="#0B3B2E" stroke="#34D399" stroke-width="3"/>
        <rect x="52" y="32" width="200" height="32" rx="16" fill="#34D399"/>
        <text x="152" y="54" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">横から見た断面図</text>
        <!-- Pitch turf & white goal line -->
        <rect x="32" y="252" width="240" height="24" fill="#15803D"/>
        <rect x="54" y="252" width="76" height="10" fill="#FFFFFF"/>
        <text x="92" y="294" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">白線（ライン）</text>
        <!-- Vertical rule from right edge of white line -->
        <line x1="130" y1="90" x2="130" y2="262" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="7 5"/>
        <!-- Soccer ball sphere: ground contact is to the right of line, but left bulge overhangs! -->
        <circle cx="176" cy="196" r="56" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
        <polygon points="176,174 196,188 188,212 164,212 156,188" fill="#1E293B"/>
        <!-- Highlighted 1.88mm overhang zone -->
        <rect x="120" y="180" width="10" height="32" fill="#FFDA4D" opacity="${pulse.toFixed(2)}"/>
        <text x="152" y="114" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">球のふくらみが</text>
        <text x="152" y="136" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">1.88mm 残る！</text>
        <text x="208" y="294" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="800">接地点は外</text>
      </g>

      <!-- Right panel: Top-down VAR camera view -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="312" y="18" width="272" height="314" rx="22" fill="#0B3B2E" stroke="#FFDA4D" stroke-width="3.6"/>
        <rect x="348" y="32" width="200" height="32" rx="16" fill="#FFDA4D"/>
        <text x="448" y="54" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">真上からの判定（VAR）</text>
        <!-- Pitch & vertical white goal line -->
        <rect x="332" y="84" width="232" height="196" rx="14" fill="#15803D" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
        <rect x="364" y="84" width="58" height="196" fill="#FFFFFF"/>
        <text x="393" y="264" text-anchor="middle" fill="#0F172A" font-size="15" font-weight="900">ライン</text>
        <!-- Top-down ball projection slightly overlapping white line -->
        <circle cx="468" cy="176" r="56" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
        <polygon points="468,154 488,168 480,192 456,192 448,168" fill="#1E293B"/>
        <!-- Glowing overlap highlight -->
        <rect x="412" y="148" width="10" height="56" fill="#FB7185" opacity="${pulse.toFixed(2)}"/>
        <rect x="380" y="290" width="136" height="32" rx="16" fill="#16A34A" stroke="#FFF" stroke-width="2.5"/>
        <text x="448" y="312" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">IN PLAY !!</text>
      </g>

      <rect x="16" y="348" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">ルール：真上から見てボール全体が完全に越えて初めてアウト！</text>
    </svg>`;
  });

  // 2. Fosbury Flop Physics: Arched body clears the bar while Center of Mass passes UNDERNEATH!
  window.registerScene('fosbury_flop_com', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const floatY = Math.sin(lt * 2.8) * 3.5;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.6);
    const dashOff = (-(lt * 38) % 28).toFixed(1);
    // Traveling center-of-mass beacon along parabolic path peaking at (300, 198), BELOW bar at y=172!
    const tDot = (lt * 0.42) % 1;
    const dotX = (1 - tDot) * (1 - tDot) * 116 + 2 * (1 - tDot) * tDot * 300 + tDot * tDot * 484;
    const dotY = (1 - tDot) * (1 - tDot) * 308 + 2 * (1 - tDot) * tDot * 88 + tDot * tDot * 308;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="fosburyBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#09192B"/>
          <stop offset="100%" stop-color="#0F2942"/>
        </linearGradient>
        <radialGradient id="fosburyComGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FB7185" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Stadium blueprint canvas -->
      <rect x="14" y="14" width="572" height="328" rx="22" fill="url(#fosburyBg)" stroke="rgba(56,189,248,0.45)" stroke-width="2.6"/>
      <g opacity="0.14" stroke="#38BDF8" stroke-width="1">
        <line x1="18" y1="100" x2="582" y2="100"/>
        <line x1="18" y1="172" x2="582" y2="172"/>
        <line x1="18" y1="244" x2="582" y2="244"/>
        <line x1="150" y1="18" x2="150" y2="338"/>
        <line x1="300" y1="18" x2="300" y2="338"/>
        <line x1="450" y1="18" x2="450" y2="338"/>
      </g>

      <!-- Landing sponge mat -->
      <rect x="336" y="284" width="230" height="46" rx="12" fill="#0D9488" stroke="#5EEAD4" stroke-width="2.8"/>
      <rect x="348" y="292" width="206" height="12" rx="6" fill="rgba(255,255,255,0.22)"/>
      <text x="451" y="320" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">スポンジマット（安全着地）</text>

      <!-- High jump uprights & striped 2m24 crossbar -->
      <rect x="92" y="114" width="10" height="218" rx="4" fill="#94A3B8"/>
      <rect x="498" y="114" width="10" height="218" rx="4" fill="#94A3B8"/>
      <rect x="98" y="167" width="404" height="10" rx="5" fill="#FFFDF7" stroke="#24231F" stroke-width="2"/>
      <rect x="136" y="167" width="54" height="10" fill="#EF4444"/>
      <rect x="244" y="167" width="54" height="10" fill="#EF4444"/>
      <rect x="352" y="167" width="54" height="10" fill="#EF4444"/>
      <rect x="448" y="132" width="118" height="28" rx="12" fill="#EF4444" stroke="#FFF" stroke-width="2"/>
      <text x="507" y="151" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">バー 2m24</text>

      <!-- Beat 1: Parabolic trajectory of Center of Mass passing UNDER the bar! -->
      <g opacity="${(b1).toFixed(3)}">
        <path d="M116 308 Q300 88 484 308" fill="none" stroke="#FB7185" stroke-width="5" stroke-dasharray="10 7" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <circle cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="7" fill="#FFDA4D" stroke="#FB7185" stroke-width="2.5"/>
      </g>

      <!-- Beat 0: Arched Fosbury Flop Jumper clearing ABOVE the bar -->
      <g transform="translate(0,${floatY.toFixed(1)})" opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <!-- Jumper silhouette arched in inverted U -->
        <!-- Trailing bent legs (left side) -->
        <path d="M196 226 L220 174 L254 148" fill="none" stroke="#38BDF8" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Arched back / torso clearing well above y=167 -->
        <path d="M250 148 Q302 104 358 148" fill="none" stroke="#FFDA4D" stroke-width="24" stroke-linecap="round"/>
        <path d="M256 146 Q302 110 352 146" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
        <!-- Head & shoulders dropping over the right side -->
        <path d="M356 148 L382 178" fill="none" stroke="#38BDF8" stroke-width="15" stroke-linecap="round"/>
        <circle cx="394" cy="192" r="16" fill="#FDE68A" stroke="#0F172A" stroke-width="3"/>
        <!-- Arm tucked cleanly along torso -->
        <path d="M348 154 Q316 144 294 150" fill="none" stroke="#FDE68A" stroke-width="9" stroke-linecap="round"/>
        <!-- Arch indicator lines pointing to exterior Center of Mass -->
        <line x1="234" y1="168" x2="300" y2="198" stroke="rgba(251,113,133,0.75)" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="300" y1="132" x2="300" y2="198" stroke="rgba(251,113,133,0.75)" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="370" y1="168" x2="300" y2="198" stroke="rgba(251,113,133,0.75)" stroke-width="2" stroke-dasharray="4 4"/>
      </g>

      <!-- Glowing Center of Mass orb OUTSIDE body and UNDER the bar! -->
      <g opacity="${(0.2 + 0.8 * b0).toFixed(3)}">
        <circle cx="300" cy="198" r="${(26 + pulse * 10).toFixed(1)}" fill="url(#fosburyComGlow)"/>
        <circle cx="300" cy="198" r="13" fill="#FB7185" stroke="#FFDA4D" stroke-width="3.5"/>
        <circle cx="300" cy="198" r="4.5" fill="#FFFFFF"/>
      </g>

      <!-- Top Beat 0 callout badge -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="30" y="28" width="248" height="60" rx="16" fill="rgba(15,28,46,0.94)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="154" y="54" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">① 体を弓なりに反らす</text>
        <text x="154" y="77" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">重心が「体の外」へ移動！</text>
      </g>

      <!-- Beat 1 callout pointing to CoM underneath bar -->
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 10).toFixed(1)})">
        <line x1="252" y1="242" x2="291" y2="207" stroke="#FFDA4D" stroke-width="3"/>
        <rect x="34" y="236" width="276" height="72" rx="16" fill="rgba(251,113,133,0.22)" stroke="#FFDA4D" stroke-width="3.2"/>
        <text x="172" y="266" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">② 重心はバーの下を通過！</text>
        <text x="172" y="294" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="800">体だけバーの上を越えられる</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="352" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="381" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">物理学の優位：同じ跳躍力でもより高く跳べる革命！</text>
    </svg>`;
  });

  // 3. Barshim & Tamberi Tokyo 2020: Clean 2m37 tie matrix -> "Can we have two golds?" -> Dual Gold Medals!
  window.registerScene('barshim_tamberi_dual_gold', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const clink = easeOutBack(b1);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.0);
    const m1x = 188 + clink * 66;
    const m2x = 412 - clink * 66;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="barshimGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#FFDA4D" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Top Official High Jump Results Matrix -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="14" width="568" height="170" rx="20" fill="#0B1628" stroke="#38BDF8" stroke-width="3"/>
        <rect x="16" y="14" width="568" height="38" rx="16" fill="#1E3A5F"/>
        <text x="114" y="39" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">選手（決勝）</text>
        <text x="240" y="39" text-anchor="middle" fill="#CBD5E1" font-size="16" font-weight="900">2m19</text>
        <text x="328" y="39" text-anchor="middle" fill="#CBD5E1" font-size="16" font-weight="900">2m33</text>
        <text x="416" y="39" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">2m37</text>
        <text x="516" y="39" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">2m39</text>

        <!-- Row 1: Barshim -->
        <rect x="28" y="62" width="544" height="52" rx="12" fill="rgba(255,255,255,0.06)"/>
        <text x="42" y="95" fill="#FFFFFF" font-size="19" font-weight="900">バーシム (QAT)</text>
        <circle cx="240" cy="88" r="14" fill="none" stroke="#34D399" stroke-width="4.5"/>
        <circle cx="328" cy="88" r="14" fill="none" stroke="#34D399" stroke-width="4.5"/>
        <circle cx="416" cy="88" r="15" fill="rgba(52,211,153,0.22)" stroke="#34D399" stroke-width="5"/>
        <text x="516" y="95" text-anchor="middle" fill="#FB7185" font-size="22" font-weight="900">✕ ✕ ✕</text>

        <!-- Row 2: Tamberi -->
        <rect x="28" y="122" width="544" height="52" rx="12" fill="rgba(255,255,255,0.06)"/>
        <text x="42" y="155" fill="#FFFFFF" font-size="19" font-weight="900">タンベリ (ITA)</text>
        <circle cx="240" cy="148" r="14" fill="none" stroke="#34D399" stroke-width="4.5"/>
        <circle cx="328" cy="148" r="14" fill="none" stroke="#34D399" stroke-width="4.5"/>
        <circle cx="416" cy="148" r="15" fill="rgba(52,211,153,0.22)" stroke="#34D399" stroke-width="5"/>
        <text x="516" y="155" text-anchor="middle" fill="#FB7185" font-size="22" font-weight="900">✕ ✕ ✕</text>
      </g>

      <!-- Beat 1: Iconic Question + Two Gold Medals Clinking! -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <!-- Speech bubble -->
        <rect x="52" y="196" width="496" height="52" rx="26" fill="#FFFDF7" stroke="#24231F" stroke-width="3.6"/>
        <text x="300" y="229" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">「金メダルを2つもらえますか？」</text>

        <!-- Radiating golden light -->
        <circle cx="300" cy="306" r="${(74 + pulse * 14).toFixed(1)}" fill="url(#barshimGlow)"/>

        <!-- Left Gold Medal (Barshim) -->
        <g transform="translate(${m1x.toFixed(1)},304)">
          <polygon points="-24,-50 -8,-14 -20,-14 -36,-50" fill="#FB7185"/>
          <polygon points="24,-50 8,-14 20,-14 36,-50" fill="#38BDF8"/>
          <circle cx="0" cy="4" r="36" fill="#FFDA4D" stroke="#24231F" stroke-width="3.8"/>
          <circle cx="0" cy="4" r="27" fill="none" stroke="#B45309" stroke-width="2"/>
          <text x="0" y="12" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">金</text>
          <text x="-58" y="12" text-anchor="end" fill="#FFFFFF" font-size="16" font-weight="900">バーシム</text>
        </g>

        <!-- Right Gold Medal (Tamberi) -->
        <g transform="translate(${m2x.toFixed(1)},304)">
          <polygon points="-24,-50 -8,-14 -20,-14 -36,-50" fill="#34D399"/>
          <polygon points="24,-50 8,-14 20,-14 36,-50" fill="#FB7185"/>
          <circle cx="0" cy="4" r="36" fill="#FFDA4D" stroke="#24231F" stroke-width="3.8"/>
          <circle cx="0" cy="4" r="27" fill="none" stroke="#B45309" stroke-width="2"/>
          <text x="0" y="12" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">金</text>
          <text x="58" y="12" text-anchor="start" fill="#FFFFFF" font-size="16" font-weight="900">タンベリ</text>
        </g>

        <!-- Spark star at center -->
        <polygon points="300,256 305,270 319,274 305,278 300,292 295,278 281,274 295,270" fill="#FFFFFF" opacity="${pulse.toFixed(2)}"/>
      </g>

      <!-- Bottom Banner -->
      <rect x="16" y="354" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">延長戦を選ばず即座に抱擁！東京五輪・感動のW金メダル</text>
    </svg>`;
  });

  // 4. Usain Bolt's 41 Strides & 44.7 km/h: 2-lane sprint track + live stride comparison + speedometer
  window.registerScene('bolt_41_steps', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const runP = clamp(b0 * 0.92 + 0.08 * (0.5 + 0.5 * Math.sin(lt * 2.2)), 0, 1);
    const boltX = 82 + runP * 462;
    const avgX = 82 + runP * 412;
    const speedRatio = easeOutCubic(b1) * 0.88;
    const ang = Math.PI + Math.PI * speedRatio;
    const nx = 442 + Math.cos(ang) * 52;
    const ny = 336 + Math.sin(ang) * 52;

    // Build stride arcs for Average Sprinter (14 visible steps) vs Bolt (10 giant leaps)
    let avgArcs = '';
    for (let i = 0; i < 14; i++) {
      const sx = 82 + i * 29.4;
      if (sx > avgX) break;
      const ex = Math.min(avgX, sx + 29.4);
      avgArcs += `<path d="M${sx.toFixed(1)} 124 Q${((sx + ex) / 2).toFixed(1)} 102 ${ex.toFixed(1)} 124" fill="none" stroke="#7DD3FC" stroke-width="2.6" opacity="0.85"/>`;
    }
    let boltArcs = '';
    for (let i = 0; i < 10; i++) {
      const sx = 82 + i * 46.2;
      if (sx > boltX) break;
      const ex = Math.min(boltX, sx + 46.2);
      boltArcs += `<path d="M${sx.toFixed(1)} 214 Q${((sx + ex) / 2).toFixed(1)} 178 ${ex.toFixed(1)} 214" fill="none" stroke="#FFDA4D" stroke-width="4" opacity="0.95"/>
        <circle cx="${ex.toFixed(1)}" cy="214" r="3.5" fill="#FFDA4D"/>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Track frame -->
      <rect x="16" y="16" width="568" height="232" rx="22" fill="#7F1D1D" stroke="#FFDA4D" stroke-width="3.2"/>
      <!-- Lane divider & distance ticks -->
      <line x1="24" y1="142" x2="576" y2="142" stroke="rgba(255,255,255,0.75)" stroke-width="3"/>
      ${[0, 25, 50, 75, 100].map((m, i) => {
        const tx = 82 + i * 115.5;
        return `<line x1="${tx.toFixed(1)}" y1="42" x2="${tx.toFixed(1)}" y2="238" stroke="rgba(255,255,255,${m === 100 ? 0.85 : 0.25})" stroke-width="${m === 100 ? 5 : 1.6}" ${m < 100 ? 'stroke-dasharray="6 5"' : ''}/>
          <text x="${tx.toFixed(1)}" y="36" text-anchor="middle" fill="${m === 100 ? '#FFDA4D' : '#FECACA'}" font-size="13.5" font-weight="900">${m}m</text>`;
      }).join('')}

      <!-- Top Lane: Average Elite Sprinter (45-46 steps) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="30" y="52" width="194" height="30" rx="15" fill="rgba(15,23,42,0.88)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="127" y="72" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">他選手：44〜46歩</text>
        ${avgArcs}
        <circle cx="${avgX.toFixed(1)}" cy="116" r="13" fill="#38BDF8" stroke="#FFF" stroke-width="2.8"/>
        <text x="${avgX.toFixed(1)}" y="121" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="900">他</text>
      </g>

      <!-- Bottom Lane: Usain Bolt (41 giant strides!) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="30" y="152" width="218" height="32" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <text x="139" y="173" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">ボルト：わずか41歩！</text>
        ${boltArcs}
        <line x1="${Math.max(82, boltX - 42).toFixed(1)}" y1="204" x2="${boltX.toFixed(1)}" y2="204" stroke="#FFDA4D" stroke-width="5" opacity="0.7"/>
        <circle cx="${boltX.toFixed(1)}" cy="204" r="16" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <polygon points="${(boltX + 2).toFixed(1)},193 ${(boltX - 7).toFixed(1)},205 ${(boltX).toFixed(1)},205 ${(boltX - 2).toFixed(1)},215 ${(boltX + 7).toFixed(1)},203 ${(boltX).toFixed(1)},203" fill="#24231F"/>
      </g>

      <!-- Bottom Data Deck: Left Stride Card (Beat 0) + Right Speedometer (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="262" width="272" height="132" rx="20" fill="#0C1B2E" stroke="#38BDF8" stroke-width="3"/>
        <text x="152" y="294" text-anchor="middle" fill="#7DD3FC" font-size="16.5" font-weight="900">1歩あたりの異次元ストライド</text>
        <text x="152" y="340" text-anchor="middle" fill="#FFDA4D" font-size="38" font-weight="900">約 2.44 m</text>
        <text x="152" y="374" text-anchor="middle" fill="#E2E8F0" font-size="15.5" font-weight="800">他選手より約4〜5歩少ない！</text>
      </g>

      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="304" y="262" width="280" height="132" rx="20" fill="#0C1B2E" stroke="#FFDA4D" stroke-width="3.4"/>
        <text x="444" y="288" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">トップスピード（最高時速）</text>
        <!-- Semicircle speedometer -->
        <path d="M 380 338 A 62 62 0 0 1 504 338" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="14" stroke-linecap="round"/>
        <path d="M 380 338 A 62 62 0 0 1 ${(442 + Math.cos(ang) * 62).toFixed(1)} ${(338 + Math.sin(ang) * 62).toFixed(1)}" fill="none" stroke="#FB7185" stroke-width="14" stroke-linecap="round"/>
        <line x1="442" y1="338" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="442" cy="338" r="7" fill="#FFDA4D"/>
        <text x="444" y="378" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="900">時速 <tspan fill="#FFDA4D">44.7 km</tspan></text>
      </g>
    </svg>`;
  });

  // 5. Oda Pole 15.21m: Horizontal triple-jump arcs rotate 90° upright into National Stadium's iconic flagpole!
  window.registerScene('oda_pole_15m21', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const poleRise = easeOutCubic(b0);
    const poleTopY = 312 - poleRise * 254; // rises from y=312 to y=58 (15.21m tall!)
    const wave1 = Math.sin(lt * 5.2) * 5;
    const wave2 = Math.cos(lt * 5.2) * 4;
    const dashOff = (-(lt * 32) % 24).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="odaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B1B34"/>
          <stop offset="100%" stop-color="#193457"/>
        </linearGradient>
      </defs>

      <!-- Sky & National Stadium silhouette -->
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#odaSky)" stroke="#38BDF8" stroke-width="2.6"/>
      <path d="M22 308 L22 266 Q180 236 364 268 L364 308 Z" fill="rgba(15,23,42,0.58)" stroke="rgba(148,163,184,0.35)" stroke-width="2"/>
      <rect x="18" y="304" width="564" height="32" rx="10" fill="#1E293B"/>

      <!-- Left horizontal triple jump (Hop - Step - Jump = 15m21) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <line x1="42" y1="304" x2="348" y2="304" stroke="#FFDA4D" stroke-width="4"/>
        <path d="M46 302 Q96 236 146 302" fill="none" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M146 302 Q196 254 246 302" fill="none" stroke="#34D399" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M246 302 Q296 226 346 302" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-linecap="round"/>
        <text x="96" y="254" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="900">ホップ</text>
        <text x="196" y="264" text-anchor="middle" fill="#6EE7B7" font-size="14" font-weight="900">ステップ</text>
        <text x="296" y="246" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">ジャンプ</text>
        <rect x="108" y="309" width="174" height="24" rx="10" fill="#FFDA4D"/>
        <text x="195" y="326" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">三段跳 15m 21</text>

        <!-- Curved 90-degree rotation arrow lifting horizontal 15.21m into vertical pole! -->
        <path d="M352 292 Q396 236 410 156" fill="none" stroke="#FFDA4D" stroke-width="4" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}"/>
        <polygon points="412,144 401,160 419,163" fill="#FFDA4D"/>
        <text x="342" y="198" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">そのまま</text>
        <text x="342" y="218" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">高さに！</text>
      </g>

      <!-- Vertical Oda Pole (15.21m) rising on the right -->
      <g>
        <!-- Pedestal -->
        <rect x="424" y="294" width="38" height="18" rx="4" fill="#94A3B8" stroke="#0F172A" stroke-width="2"/>
        <!-- Gleaming flagpole -->
        <rect x="439" y="${poleTopY.toFixed(1)}" width="8" height="${(312 - poleTopY).toFixed(1)}" rx="3" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
        <circle cx="443" cy="${poleTopY.toFixed(1)}" r="7" fill="#FFDA4D" stroke="#24231F" stroke-width="2"/>

        <!-- Animated waving flag at summit -->
        <g opacity="${clamp(poleRise * 1.4 - 0.3, 0, 1).toFixed(2)}">
          <path d="M447 ${(poleTopY + 6).toFixed(1)} Q482 ${(poleTopY + 2 + wave1).toFixed(1)} 522 ${(poleTopY + 8 + wave2).toFixed(1)} L522 ${(poleTopY + 46 + wave2).toFixed(1)} Q482 ${(poleTopY + 40 + wave1).toFixed(1)} 447 ${(poleTopY + 44).toFixed(1)} Z" fill="#FFFDF7" stroke="#24231F" stroke-width="2"/>
          <circle cx="484" cy="${(poleTopY + 25 + wave1 * 0.5).toFixed(1)}" r="11" fill="#DC2626"/>
        </g>

        <!-- Height ruler & tiny human silhouette for scale -->
        <line x1="540" y1="58" x2="540" y2="306" stroke="#38BDF8" stroke-width="2.4"/>
        <line x1="532" y1="58" x2="548" y2="58" stroke="#FFDA4D" stroke-width="3"/>
        <line x1="534" y1="142" x2="546" y2="142" stroke="#38BDF8" stroke-width="2"/>
        <line x1="534" y1="224" x2="546" y2="224" stroke="#38BDF8" stroke-width="2"/>
        <text x="552" y="64" fill="#FFDA4D" font-size="13.5" font-weight="900">15.2m</text>
        <text x="552" y="147" fill="#94A3B8" font-size="12.5" font-weight="800">10m</text>
        <text x="552" y="229" fill="#94A3B8" font-size="12.5" font-weight="800">5m</text>

        <!-- Tiny 1.7m person next to pole base -->
        <circle cx="484" cy="282" r="4" fill="#34D399"/>
        <line x1="484" y1="286" x2="484" y2="298" stroke="#34D399" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="484" y1="298" x2="480" y2="306" stroke="#34D399" stroke-width="2.5"/>
        <line x1="484" y1="298" x2="488" y2="306" stroke="#34D399" stroke-width="2.5"/>
        <text x="488" y="324" text-anchor="middle" fill="#6EE7B7" font-size="12.5" font-weight="800">人(1.7m)</text>

        <!-- Pole title tag -->
        <rect x="372" y="106" width="144" height="32" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5" opacity="${b0.toFixed(2)}"/>
        <text x="444" y="127" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">織田ポール 15m21</text>
      </g>

      <!-- Beat 0 & Beat 1 Top-Left Legacy Plaques -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="30" y="28" width="292" height="62" rx="16" fill="rgba(15,28,46,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="176" y="54" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">1964 東京五輪・国立競技場</text>
        <text x="176" y="78" text-anchor="middle" fill="#E2E8F0" font-size="15" font-weight="800">約5階建てビル相当の掲揚ポール！</text>
      </g>
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 12).toFixed(1)})">
        <rect x="30" y="102" width="292" height="60" rx="16" fill="rgba(52,211,153,0.18)" stroke="#34D399" stroke-width="2.8"/>
        <text x="176" y="128" text-anchor="middle" fill="#6EE7B7" font-size="17" font-weight="900">毎年開催「織田記念陸上」</text>
        <text x="176" y="151" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">今も日本陸上界の原点として継承</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">日本人初の金15m21は「織田ポール」として永遠の象徴に</text>
    </svg>`;
  });

  // 6. Bob Beamon 8m90 Leap: Soars right past the 8m60 optical rail limit -> measured by analog tape!
  window.registerScene('beamon_8m90_leap', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const jumpP = easeOutCubic(b0);
    const pulse = 0.6 + 0.4 * Math.sin(lt * 6.4);
    // Parabolic flight from takeoff (118, 224) over peak (328, 72) to landing (534, 232)
    const jx = (1 - jumpP) * (1 - jumpP) * 118 + 2 * (1 - jumpP) * jumpP * 328 + jumpP * jumpP * 534;
    const jy = (1 - jumpP) * (1 - jumpP) * 224 + 2 * (1 - jumpP) * jumpP * 20 + jumpP * jumpP * 232;
    const tapeW = 416 * easeOutCubic(b1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="beamonSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0A1B30"/>
          <stop offset="100%" stop-color="#173250"/>
        </linearGradient>
      </defs>

      <!-- Arena background -->
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#beamonSky)" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Runway & takeoff board -->
      <rect x="18" y="232" width="106" height="44" fill="#991B1B"/>
      <rect x="114" y="232" width="12" height="14" fill="#FFFFFF"/>
      <text x="68" y="260" text-anchor="middle" fill="#FECACA" font-size="14" font-weight="900">助走路</text>
      <text x="120" y="294" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">0m</text>

      <!-- Long jump sand pit -->
      <rect x="126" y="232" width="452" height="44" rx="4" fill="#D9A05B" stroke="#92400E" stroke-width="2"/>

      <!-- Old World Record marker (8m35 at x=422) -->
      <line x1="422" y1="192" x2="422" y2="276" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="5 4"/>
      <text x="422" y="184" text-anchor="middle" fill="#CBD5E1" font-size="13.5" font-weight="900">旧世界新 8m35</text>

      <!-- Optical Measuring Rail stopping at 8m60 (x=472)! -->
      <rect x="126" y="274" width="346" height="10" rx="4" fill="#0284C7" stroke="#7DD3FC" stroke-width="1.5"/>
      <!-- Red limit bumper at 8m60 -->
      <rect x="468" y="220" width="8" height="68" rx="3" fill="#EF4444" stroke="#FFFFFF" stroke-width="1.5"/>
      <rect x="372" y="96" width="188" height="58" rx="14" fill="rgba(220,38,38,0.9)" stroke="#FFDA4D" stroke-width="2.5" opacity="${(0.4 + 0.6 * pulse * b0).toFixed(2)}"/>
      <text x="466" y="121" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">⚠ 光学式 測定不能！</text>
      <text x="466" y="143" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">上限 8m60 を突破！</text>
      <line x1="472" y1="154" x2="472" y2="218" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="4 4" opacity="${b0.toFixed(2)}"/>

      <!-- Beamon's 8m90 soaring golden arc! -->
      <path d="M118 224 Q328 20 534 232" fill="none" stroke="#FFDA4D" stroke-width="5.5" stroke-dasharray="12 7" opacity="${b0.toFixed(3)}"/>
      <!-- Flying jumper icon -->
      <circle cx="${jx.toFixed(1)}" cy="${jy.toFixed(1)}" r="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <!-- Sand splash burst at 8m90 landing (x=534) -->
      <g opacity="${clamp(b0 * 1.5 - 0.5, 0, 1).toFixed(2)}">
        <circle cx="534" cy="232" r="${(10 + pulse * 14).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3"/>
        <circle cx="534" cy="232" r="8" fill="#FB7185" stroke="#FFF" stroke-width="2.5"/>
        <circle cx="520" cy="216" r="3.5" fill="#FDE68A"/>
        <circle cx="548" cy="212" r="4" fill="#FDE68A"/>
        <circle cx="556" cy="222" r="3" fill="#FFDA4D"/>
      </g>

      <!-- Top-left title chip -->
      <rect x="30" y="28" width="234" height="58" rx="16" fill="rgba(15,28,46,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
      <text x="147" y="54" text-anchor="middle" fill="#FFDA4D" font-size="22" font-weight="900">8m 90（＋55cm）</text>
      <text x="147" y="76" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">21世紀のジャンプ！</text>

      <!-- Beat 1: Analog Tape Measure unrolling from 0m to 8m90! -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="118" y="298" width="${tapeW.toFixed(1)}" height="24" rx="6" fill="#FFDA4D" stroke="#24231F" stroke-width="2.4"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => {
          const tx = 118 + k * 46;
          return tx <= 118 + tapeW ? `<line x1="${tx}" y1="298" x2="${tx}" y2="309" stroke="#24231F" stroke-width="2"/>` : '';
        }).join('')}
        <text x="326" y="316" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">急きょアナログの「巻尺」で計測 → 8m90 確定！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">最新マシンの想定を超えた大跳躍にメキシコ会場が揺れた！</text>
    </svg>`;
  });

  // 7. Nadia Comaneci 1976 Montreal: Retro 3-digit Omega scoreboard flashes "1.00" -> reveals "10.00"!
  window.registerScene('comaneci_scoreboard_100', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const blink = 0.72 + 0.28 * Math.sin(lt * 7.5);
    const beamX = Math.sin(lt * 1.4) * 32;
    const isTen = b1 > 0.35;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="comaneciBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#FFDA4D" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Arena dark backdrop + subtle sweeping spotlight -->
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#070D19" stroke="#334155" stroke-width="2.5"/>
      <polygon points="${(160 + beamX).toFixed(1)},16 60,390 290,390" fill="url(#comaneciBeam)"/>
      <polygon points="${(440 - beamX).toFixed(1)},16 310,390 540,390" fill="url(#comaneciBeam)"/>

      <!-- Retro 1976 Montreal OMEGA Scoreboard Frame -->
      <rect x="34" y="28" width="532" height="248" rx="18" fill="#1E293B" stroke="#64748B" stroke-width="3.6"/>
      <rect x="46" y="40" width="508" height="224" rx="12" fill="#060A12" stroke="#0F172A" stroke-width="2"/>

      <!-- Header strip -->
      <rect x="54" y="48" width="492" height="34" rx="6" fill="#B91C1C"/>
      <text x="72" y="71" fill="#FFFFFF" font-size="16" font-weight="900" letter-spacing="0.06em">MONTREAL 1976</text>
      <text x="528" y="71" text-anchor="end" fill="#FFDA4D" font-size="16" font-weight="900" letter-spacing="0.08em">Ω OMEGA</text>

      <!-- Athlete identifier -->
      <text x="72" y="110" fill="#94A3B8" font-size="16" font-weight="800" font-family="monospace">073  COMANECI  (ROU)</text>
      <text x="528" y="110" text-anchor="end" fill="#38BDF8" font-size="15.5" font-weight="900">段違い平行棒</text>

      <!-- Digit Slots! Hardware only has 3 digit slots (X.XX), plus Beat 1 virtual 4th slot -->
      <!-- Virtual 4th digit slot popping on Beat 1 -->
      <g opacity="${b1.toFixed(3)}" transform="translate(${((1 - b1) * -18).toFixed(1)},0)">
        <rect x="116" y="128" width="84" height="114" rx="10" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="7 5"/>
        <text x="158" y="208" text-anchor="middle" fill="#FFDA4D" font-size="78" font-weight="900" font-family="monospace">1</text>
      </g>

      <!-- Hardware Slot 1 (displays '1' on Beat 0, becomes '0' of 10.00 on Beat 1!) -->
      <rect x="212" y="128" width="84" height="114" rx="10" fill="#111827" stroke="${isTen ? '#FFDA4D' : '#F97316'}" stroke-width="3"/>
      <text x="254" y="208" text-anchor="middle" fill="${isTen ? '#FFDA4D' : '#FB923C'}" font-size="78" font-weight="900" font-family="monospace" opacity="${(isTen ? 1 : blink).toFixed(2)}">${isTen ? '0' : '1'}</text>

      <!-- Decimal Dot -->
      <circle cx="312" cy="212" r="9" fill="${isTen ? '#FFDA4D' : '#FB923C'}"/>

      <!-- Hardware Slot 2 -->
      <rect x="328" y="128" width="84" height="114" rx="10" fill="#111827" stroke="${isTen ? '#FFDA4D' : '#F97316'}" stroke-width="3"/>
      <text x="370" y="208" text-anchor="middle" fill="${isTen ? '#FFDA4D' : '#FB923C'}" font-size="78" font-weight="900" font-family="monospace" opacity="${(isTen ? 1 : blink).toFixed(2)}">0</text>

      <!-- Hardware Slot 3 -->
      <rect x="424" y="128" width="84" height="114" rx="10" fill="#111827" stroke="${isTen ? '#FFDA4D' : '#F97316'}" stroke-width="3"/>
      <text x="466" y="208" text-anchor="middle" fill="${isTen ? '#FFDA4D' : '#FB923C'}" font-size="78" font-weight="900" font-family="monospace" opacity="${(isTen ? 1 : blink).toFixed(2)}">0</text>

      <!-- Beat 0 badge: 3-digit limitation -->
      <g opacity="${(b0 * (1 - b1 * 0.65)).toFixed(3)}">
        <rect x="64" y="150" width="132" height="68" rx="14" fill="rgba(251,113,133,0.22)" stroke="#FB7185" stroke-width="2.5"/>
        <text x="130" y="179" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">3桁仕様！？</text>
        <text x="130" y="204" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">最大 9.99 想定</text>
      </g>

      <!-- Bottom explanation banner syncing Beat 0 -> Beat 1 -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="34" y="292" width="532" height="44" rx="14" fill="rgba(251,146,60,0.16)" stroke="#FB923C" stroke-width="2.4"/>
        <text x="300" y="320" text-anchor="middle" fill="#FED7AA" font-size="17.5" font-weight="900">「10点は出ない」想定で3桁設計 → 「1.00」と表示された！</text>
      </g>
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 10).toFixed(1)})">
        <rect x="34" y="344" width="532" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">正体は五輪史上初の 10.00 満点！会場が熱狂の渦に！</text>
      </g>
    </svg>`;
  });

  // 8. Mijain Lopez Paris 2024: Wrestling boots gently placed at center of Olympic mat under spotlight!
  window.registerScene('lopez_shoes_mat', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const bootDrop = (1 - easeOutCubic(b0)) * 56;
    const glow = 0.65 + 0.35 * Math.sin(lt * 3.8);
    const years = [
      { y: "'08 北京", x: 112, cy: 92 },
      { y: "'12 倫敦", x: 204, cy: 58 },
      { y: "'16 リオ", x: 300, cy: 46 },
      { y: "'20 東京", x: 396, cy: 58 },
      { y: "'24 パリ", x: 488, cy: 92 }
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="lopezSpot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#FFDA4D" stop-opacity="0.02"/>
        </linearGradient>
      </defs>

      <!-- Arena dark canvas -->
      <rect x="14" y="14" width="572" height="328" rx="22" fill="#090E1E" stroke="rgba(255,218,77,0.45)" stroke-width="2.6"/>

      <!-- Volumetric overhead stadium spotlight -->
      <polygon points="244,16 356,16 490,320 110,320" fill="url(#lopezSpot)"/>

      <!-- 5-Peat Golden Olympic Stars Arc -->
      ${years.map((item, idx) => {
        const starGlow = 0.72 + 0.28 * Math.sin(lt * 3.6 + idx * 0.9);
        return `<g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
          <circle cx="${item.x}" cy="${item.cy}" r="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="2" opacity="${starGlow.toFixed(2)}"/>
          <polygon points="${item.x},${item.cy - 11} ${item.x + 3},${item.cy - 3} ${item.x + 11},${item.cy - 3} ${item.x + 5},${item.cy + 2} ${item.x + 7},${item.cy + 10} ${item.x},${item.cy + 5} ${item.x - 7},${item.cy + 10} ${item.x - 5},${item.cy + 2} ${item.x - 11},${item.cy - 3} ${item.x - 3},${item.cy - 3}" fill="#FFDA4D"/>
          <text x="${item.x}" y="${item.cy + 32}" text-anchor="middle" fill="#FDE68A" font-size="13" font-weight="900">${item.y}</text>
        </g>`;
      }).join('')}

      <!-- Perspective Olympic Wrestling Mat -->
      <ellipse cx="300" cy="238" rx="248" ry="86" fill="#1D4ED8" stroke="#60A5FA" stroke-width="3"/>
      <ellipse cx="300" cy="238" rx="188" ry="64" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
      <ellipse cx="300" cy="238" rx="152" ry="50" fill="#F59E0B" stroke="#FEF08A" stroke-width="2.5"/>
      <ellipse cx="300" cy="238" rx="46" ry="16" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="6 4"/>

      <!-- Soft golden halo pulse under boots -->
      <ellipse cx="300" cy="238" rx="${(58 + glow * 14).toFixed(1)}" ry="${(20 + glow * 5).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${(glow * b0).toFixed(2)}"/>

      <!-- Pair of Iconic Red & Gold Wrestling Boots lowered onto Mat Center -->
      <g transform="translate(300,${(226 - bootDrop).toFixed(1)})" opacity="${b0.toFixed(3)}">
        <!-- Left Boot -->
        <g transform="translate(-40,-24)">
          <path d="M8 6 H30 L34 32 C42 34 50 38 50 44 H4 V10 Z" fill="#B91C1C" stroke="#FFFDF7" stroke-width="2.8" stroke-linejoin="round"/>
          <line x1="28" y1="14" x2="34" y2="14" stroke="#FFDA4D" stroke-width="2.5"/>
          <line x1="29" y1="22" x2="35" y2="22" stroke="#FFDA4D" stroke-width="2.5"/>
          <line x1="30" y1="30" x2="37" y2="30" stroke="#FFDA4D" stroke-width="2.5"/>
          <rect x="4" y="42" width="46" height="6" rx="3" fill="#24231F"/>
        </g>
        <!-- Right Boot -->
        <g transform="translate(8,-18)">
          <path d="M8 6 H30 L34 32 C42 34 50 38 50 44 H4 V10 Z" fill="#DC2626" stroke="#FFFDF7" stroke-width="2.8" stroke-linejoin="round"/>
          <line x1="28" y1="14" x2="34" y2="14" stroke="#FFDA4D" stroke-width="2.5"/>
          <line x1="29" y1="22" x2="35" y2="22" stroke="#FFDA4D" stroke-width="2.5"/>
          <line x1="30" y1="30" x2="37" y2="30" stroke="#FFDA4D" stroke-width="2.5"/>
          <rect x="4" y="42" width="46" height="6" rx="3" fill="#24231F"/>
        </g>
      </g>

      <!-- Beat 1 Tribute Overlay Pill -->
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 10).toFixed(1)})">
        <rect x="134" y="290" width="332" height="38" rx="19" fill="rgba(15,23,42,0.94)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="300" y="315" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">41歳・前人未到の5連覇で静かに引退</text>
      </g>

      <rect x="16" y="352" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="381" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">マット中央に靴を脱いで置く＝レスリング王者の美しい引き際</text>
    </svg>`;
  });

  // 9. Suzuki Daichi 1988 Seoul Basaro 30m+: Side cross-section of pool showing 30m+ dive vs 15m rule limit!
  window.registerScene('suzuki_basaro_30m', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const swimP = easeOutCubic(b0);
    const kick = Math.sin(lt * 10) * 6;
    const waveShift = (lt * 24) % 40;
    // Swimmer glides underwater from 0m (x=54) to 32m (x=384) then surfaces toward x=420!
    const sx = 56 + swimP * 336;
    const sy = swimP < 0.85 ? 228 + Math.sin(swimP * Math.PI) * 18 : 228 - ((swimP - 0.85) / 0.15) * 92;

    // Animated water surface sine wave
    let surfD = '';
    for (let x = 22; x <= 578; x += 12) {
      const y = 114 + Math.sin((x + waveShift) * 0.12) * 4.5;
      surfD += (x === 22 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="suzukiWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284C7"/>
          <stop offset="100%" stop-color="#0C4A6E"/>
        </linearGradient>
      </defs>

      <!-- Pool outer frame -->
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#0B192C" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Pool water cross-section -->
      <rect x="22" y="114" width="556" height="206" rx="8" fill="url(#suzukiWater)"/>
      <path d="${surfD}" fill="none" stroke="#BAE6FD" stroke-width="4" stroke-linecap="round"/>
      <!-- Pool floor -->
      <rect x="22" y="314" width="556" height="16" rx="4" fill="#1E293B"/>

      <!-- Top distance ruler: 0m (56), 15m (212), 30m (368), 50m (556) -->
      ${[
        { m: '0m', x: 56, col: '#CBD5E1' },
        { m: '15m', x: 212, col: '#FB7185' },
        { m: '30m', x: 368, col: '#FFDA4D' },
        { m: '50m', x: 552, col: '#CBD5E1' }
      ].map(t => `
        <line x1="${t.x}" y1="78" x2="${t.x}" y2="114" stroke="${t.col}" stroke-width="2.5"/>
        <text x="${t.x}" y="70" text-anchor="middle" fill="${t.col}" font-size="16" font-weight="900">${t.m}</text>
      `).join('')}

      <!-- Starting block on left -->
      <rect x="22" y="88" width="32" height="26" rx="4" fill="#94A3B8" stroke="#FFF" stroke-width="2"/>

      <!-- Surface drag note vs Underwater advantage -->
      <rect x="314" y="124" width="246" height="28" rx="12" fill="rgba(15,23,42,0.72)"/>
      <text x="437" y="143" text-anchor="middle" fill="#BAE6FD" font-size="13.5" font-weight="800">水面付近：波の抵抗が大きい</text>
      <text x="134" y="294" text-anchor="middle" fill="#6EE7B7" font-size="14.5" font-weight="900">水中：抵抗が少ない！</text>

      <!-- Beat 0: Suzuki Daichi 30m+ golden bubble dive trail + streamlined swimmer -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <path d="M56 130 Q84 240 212 246 T368 230 Q390 220 404 134" fill="none" stroke="#FFDA4D" stroke-width="5.5" stroke-dasharray="10 7" stroke-linecap="round"/>
        <!-- Streamlined dolphin-kick swimmer -->
        <g transform="translate(${sx.toFixed(1)},${sy.toFixed(1)})">
          <!-- Torpedo arms forward -->
          <line x1="8" y1="0" x2="34" y2="0" stroke="#FFDA4D" stroke-width="7" stroke-linecap="round"/>
          <!-- Head -->
          <circle cx="8" cy="0" r="8" fill="#FFFDF7" stroke="#0F172A" stroke-width="2"/>
          <!-- Torso + undulating dolphin kick legs -->
          <path d="M0 0 Q-16 ${(kick * 0.4).toFixed(1)} -38 ${kick.toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="10" stroke-linecap="round"/>
          <!-- Bubbles -->
          <circle cx="-46" cy="${(kick - 4).toFixed(1)}" r="4" fill="#E0F2FE" opacity="0.8"/>
          <circle cx="-58" cy="${(-kick * 0.5).toFixed(1)}" r="3" fill="#E0F2FE" opacity="0.65"/>
        </g>

        <!-- 30m+ Achievement Badge -->
        <rect x="278" y="266" width="218" height="36" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <text x="387" y="290" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">鈴木大地：30m超の潜水！</text>
      </g>

      <!-- Beat 1: Post-1988 FINA 15m Limit Buoy Curtain! -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Restricted underwater zone past 15m -->
        <rect x="212" y="114" width="184" height="200" fill="rgba(239,68,68,0.22)"/>
        <!-- Vertical red laser line at 15m -->
        <line x1="212" y1="106" x2="212" y2="316" stroke="#FB7185" stroke-width="5.5" stroke-dasharray="9 6"/>
        <!-- Floating 15m red buoy -->
        <circle cx="212" cy="114" r="10" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.8"/>
        <!-- Rule change callout badge -->
        <rect x="196" y="22" width="286" height="44" rx="16" fill="#DC2626" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="339" y="50" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">ルール改正：潜水は15mまで！</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">強すぎて国際ルールまで書き換えた伝説のバサロ泳法！</text>
    </svg>`;
  });
})();
