// Bespoke animated SVG scenes for Geography
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Diomede Islands: Zoomed Bering Strait schematic showing 3.8km gap + Date Line + Yesterday/Tomorrow
  window.registerScene('diomede_strait_zoom', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const wave = Math.sin(lt * 2.4) * 5;
    const dashOff = (-(lt * 34) % 28).toFixed(1);
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="beringSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B3B59"/><stop offset="100%" stop-color="#061D2E"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#beringSea)" stroke="#38BDF8" stroke-width="3"/>
      <!-- Sea wave lines -->
      <path d="M36 286 Q96 ${(278 + wave).toFixed(1)} 156 286 T276 286 T396 286 T516 286 T564 286" fill="none" stroke="rgba(125,211,252,0.22)" stroke-width="3"/>
      <path d="M36 318 Q96 ${(326 - wave).toFixed(1)} 156 318 T276 318 T396 318 T516 318 T564 318" fill="none" stroke="rgba(125,211,252,0.16)" stroke-width="3"/>

      <!-- West: Big Diomede (Russia) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <path d="M52 276 C60 198 112 162 174 176 C214 185 232 222 238 276 Z" fill="#F43F5E" fill-opacity="0.88" stroke="#FFF" stroke-width="3.5"/>
        <path d="M84 218 L114 190 L146 212 L176 196 L208 228" fill="none" stroke="#FFE4E6" stroke-width="2.5" opacity="0.6"/>
        <rect x="34" y="34" width="214" height="82" rx="16" fill="rgba(15,23,42,0.92)" stroke="#FB7185" stroke-width="3"/>
        <text x="141" y="64" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">西側・ロシア領</text>
        <text x="141" y="96" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">ビッグ島</text>
        <rect x="52" y="294" width="182" height="40" rx="20" fill="#FB7185" opacity="${b1.toFixed(2)}"/>
        <text x="143" y="321" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900" opacity="${b1.toFixed(2)}">明日の島（＋21h）</text>
      </g>

      <!-- East: Little Diomede (USA) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <path d="M368 276 C378 216 416 192 466 202 C504 210 528 238 538 276 Z" fill="#38BDF8" fill-opacity="0.88" stroke="#FFF" stroke-width="3.5"/>
        <rect x="352" y="34" width="214" height="82" rx="16" fill="rgba(15,23,42,0.92)" stroke="#38BDF8" stroke-width="3"/>
        <text x="459" y="64" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">東側・アメリカ領</text>
        <text x="459" y="96" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">リトル島</text>
        <rect x="366" y="294" width="182" height="40" rx="20" fill="#38BDF8" opacity="${b1.toFixed(2)}"/>
        <text x="457" y="321" text-anchor="middle" fill="#0F172A" font-size="20" font-weight="900" opacity="${b1.toFixed(2)}">昨日の島</text>
      </g>

      <!-- Animated International Date Line slicing right down the center on Beat 1! -->
      <g opacity="${b1.toFixed(3)}">
        <line x1="300" y1="22" x2="300" y2="${(22 + 318 * b1).toFixed(1)}" stroke="#FFDA4D" stroke-width="5.5" stroke-dasharray="12 8" stroke-dashoffset="${dashOff}"/>
        <rect x="212" y="130" width="176" height="36" rx="18" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="300" y="154" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">国境 ＆ 日付変更線</text>
      </g>

      <!-- Distance Ruler: 3.8km (drawn on top of Date Line!) -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="238" y1="242" x2="368" y2="242" stroke="#FFDA4D" stroke-width="4.5"/>
        <polygon points="238,242 252,234 252,250" fill="#FFDA4D"/>
        <polygon points="368,242 354,234 354,250" fill="#FFDA4D"/>
        <rect x="242" y="198" width="116" height="34" rx="17" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="221" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">約 3.8 km</text>
      </g>

      <rect x="34" y="346" width="532" height="40" rx="14" fill="rgba(10,20,34,0.92)" stroke="#FFDA4D" stroke-width="2.2"/>
      <text x="300" y="372" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">肉眼で相手の島が見える距離に「明日」と「昨日」！</text>
    </svg>`;
  });

  // 2. Mariana Trench: 10,900m bathymetric cross-section submerging Mount Everest (8,849m) with >2,000m water above!
  window.registerScene('geo_mariana_depth_everest', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const wave = Math.sin(lt * 2.8) * 4;
    // Scale: Sea level y=62 (0m) -> Trench bottom y=332 (10,920m) => 270px for 10,920m (1000m = 24.7px)
    // Everest 8,849m tall -> 219px tall -> summit sits at y = 332 - 219 = 113!
    // Remaining water above Everest summit: y=62 to y=113 (51px = 2,071m!)
    const subY = 76 + 228 * easeOutCubic(b0);
    const everestDrop = (1 - easeOutCubic(b1)) * -80;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="marOcean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0EA5E9"/>
          <stop offset="28%" stop-color="#0369A1"/>
          <stop offset="68%" stop-color="#0B2545"/>
          <stop offset="100%" stop-color="#020817"/>
        </linearGradient>
        <linearGradient id="marEverest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E2E8F0"/>
          <stop offset="32%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <clipPath id="marClip"><rect x="16" y="16" width="568" height="322" rx="20"/></clipPath>
      </defs>

      <!-- Sky & Deep Ocean Canvas -->
      <rect x="16" y="16" width="568" height="322" rx="20" fill="#0B192E" stroke="#38BDF8" stroke-width="3"/>
      <g clip-path="url(#marClip)">
        <rect x="16" y="62" width="568" height="278" fill="url(#marOcean)"/>
        <!-- Sea surface wave -->
        <path d="M16 62 Q76 ${(56 + wave).toFixed(1)} 136 62 T256 62 T376 62 T496 62 T584 62" fill="none" stroke="#BAE6FD" stroke-width="4"/>

        <!-- Depth grid ticks on left -->
        ${[
          { m: '0m', y: 62 },
          { m: '-2,000m', y: 112 },
          { m: '-5,000m', y: 186 },
          { m: '-8,000m', y: 260 },
          { m: '-10,900m', y: 330 },
        ].map(g => `<line x1="88" y1="${g.y}" x2="572" y2="${g.y}" stroke="rgba(186,230,253,0.16)" stroke-width="1.4" stroke-dasharray="5 5"/>
          <text x="82" y="${g.y + 5}" text-anchor="end" fill="#94A3B8" font-size="12.5" font-weight="800">${g.m}</text>`).join('')}

        <!-- Trench rocky walls -->
        <path d="M16 146 L112 162 L176 238 L228 332 L386 332 L438 236 L504 164 L584 148 L584 342 L16 342 Z" fill="#1E293B" stroke="#475569" stroke-width="3"/>

        <!-- Mount Everest submerged inside trench on Beat 1! -->
        <g opacity="${b1.toFixed(3)}" transform="translate(0,${everestDrop.toFixed(1)})">
          <polygon points="196,332 308,113 422,332" fill="url(#marEverest)" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Snow cap -->
          <polygon points="308,113 280,168 296,158 308,172 320,156 337,168" fill="#FFFFFF"/>
          <rect x="228" y="226" width="160" height="50" rx="12" fill="rgba(15,23,42,0.9)" stroke="#CBD5E1" stroke-width="2"/>
          <text x="308" y="248" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">エベレスト</text>
          <text x="308" y="268" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="800">標高 8,849 m</text>
        </g>

        <!-- Glowing >2,000m remaining water zone above Everest summit -->
        <g opacity="${b1.toFixed(3)}">
          <rect x="278" y="64" width="60" height="48" fill="rgba(255,218,77,${(0.24 * pulse).toFixed(2)})"/>
          <line x1="308" y1="64" x2="308" y2="111" stroke="#FFDA4D" stroke-width="4"/>
          <polygon points="308,64 301,75 315,75" fill="#FFDA4D"/>
          <polygon points="308,111 301,100 315,100" fill="#FFDA4D"/>
          <rect x="352" y="70" width="214" height="44" rx="12" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
          <text x="459" y="98" text-anchor="middle" fill="#24231F" font-size="17" font-weight="900">まだ 2,000m以上 の水！</text>
        </g>

        <!-- Diving depth marker on Beat 0 -->
        <g opacity="${b0.toFixed(3)}">
          <line x1="142" y1="64" x2="142" y2="${subY.toFixed(1)}" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="6 4"/>
          <circle cx="142" cy="${subY.toFixed(1)}" r="10" fill="#FFDA4D" stroke="#0F172A" stroke-width="2.5"/>
          <rect x="26" y="18" width="232" height="34" rx="12" fill="rgba(15,23,42,0.92)" stroke="#38BDF8" stroke-width="2.2"/>
          <text x="142" y="40" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">チャレンジャー海淵 約10,900m</text>
        </g>

        <text x="564" y="42" text-anchor="end" fill="#BAE6FD" font-size="15" font-weight="900">海面（0m）</text>
      </g>

      <!-- Bottom Takeaway Banner -->
      <rect x="16" y="348" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">世界最高峰を丸ごと沈めても、まだ2km以上の深海が残る！</text>
    </svg>`;
  });

  // 3. Panama Canal Locks: Side elevation showing ship lifted 26m through locks to Gatun Lake and lowered to Pacific!
  window.registerScene('geo_panama_locks_elevation', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Ship glides smoothly across 3 stages: Atlantic (0m) -> rising locks -> Gatun Lake (+26m) -> descending locks -> Pacific (0m)
    const cycle = (lt * 0.22) % 1;
    let shipX, shipY;
    if (b1 < 0.25) {
      // Hold near Atlantic / ascending entrance on beat 0
      shipX = 76 + 86 * easeOutCubic(b0);
      shipY = 256 - 24 * easeOutCubic(b0);
    } else {
      // Continuous animated crossing over Gatun Lake!
      shipX = 76 + 448 * cycle;
      if (shipX < 130) shipY = 256;
      else if (shipX < 180) shipY = 224;
      else if (shipX < 230) shipY = 192;
      else if (shipX < 370) shipY = 158;
      else if (shipX < 420) shipY = 192;
      else if (shipX < 470) shipY = 224;
      else shipY = 256;
    }
    const bob = Math.sin(lt * 4.0) * 2.2;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="panSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B2239"/><stop offset="100%" stop-color="#133A5C"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#panSky)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Mountain / Isthmus silhouette behind Gatun Lake -->
      <path d="M126 278 L188 118 L244 148 L356 148 L412 118 L474 278 Z" fill="#1E3A2F" opacity="0.72"/>

      <!-- Water Steps: Atlantic (0m) -> Lock 1 -> Lock 2 -> Gatun Lake (26m) -> Lock 3 -> Lock 4 -> Pacific (0m) -->
      <rect x="22" y="258" width="108" height="72" fill="#0284C7"/>
      <rect x="130" y="226" width="50" height="104" fill="#0EA5E9"/>
      <rect x="180" y="194" width="50" height="136" fill="#38BDF8"/>
      <rect x="230" y="160" width="140" height="170" fill="#22D3EE"/>
      <rect x="370" y="194" width="50" height="136" fill="#38BDF8"/>
      <rect x="420" y="226" width="50" height="104" fill="#0EA5E9"/>
      <rect x="470" y="258" width="108" height="72" fill="#0284C7"/>

      <!-- Concrete Lock Gates & Ground Bedrock -->
      <rect x="22" y="302" width="556" height="32" fill="#334155"/>
      <rect x="128" y="222" width="6" height="80" fill="#F8FAFC"/>
      <rect x="178" y="190" width="6" height="112" fill="#F8FAFC"/>
      <rect x="228" y="156" width="6" height="146" fill="#F8FAFC"/>
      <rect x="368" y="156" width="6" height="146" fill="#F8FAFC"/>
      <rect x="418" y="190" width="6" height="112" fill="#F8FAFC"/>
      <rect x="468" y="222" width="6" height="80" fill="#F8FAFC"/>

      <!-- Sea & Lake Labels -->
      <text x="74" y="290" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">大西洋 (0m)</text>
      <text x="524" y="290" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">太平洋 (0m)</text>

      <!-- Gatun Lake Elevation Callout (Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="300" y1="162" x2="300" y2="256" stroke="#0F172A" stroke-width="3" stroke-dasharray="5 4"/>
        <rect x="218" y="40" width="164" height="58" rx="14" fill="rgba(15,23,42,0.92)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="300" y="65" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">ガトゥン湖</text>
        <text x="300" y="88" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">海抜 ＋26 m！</text>
        <line x1="300" y1="98" x2="300" y2="152" stroke="#FFDA4D" stroke-width="3"/>
      </g>

      <!-- Lock Staircase Callouts (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M108 212 L152 172 L202 140" fill="none" stroke="#FFDA4D" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="208,136 194,136 202,148" fill="#FFDA4D"/>
        <rect x="34" y="114" width="144" height="44" rx="12" fill="rgba(15,23,42,0.92)" stroke="#34D399" stroke-width="2.4"/>
        <text x="106" y="134" text-anchor="middle" fill="#34D399" font-size="15" font-weight="900">閘門（こうもん）</text>
        <text x="106" y="151" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">水を入れて上昇！</text>

        <path d="M398 140 L448 172 L492 212" fill="none" stroke="#FB7185" stroke-width="3.5" stroke-linecap="round"/>
        <polygon points="498,217 492,204 484,214" fill="#FB7185"/>
        <rect x="422" y="114" width="144" height="44" rx="12" fill="rgba(15,23,42,0.92)" stroke="#FB7185" stroke-width="2.4"/>
        <text x="494" y="134" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">階段状に下降</text>
        <text x="494" y="151" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">水を抜いて太平洋へ</text>
      </g>

      <!-- Animated Cargo Ship gliding over the water staircase! -->
      <g transform="translate(${shipX.toFixed(1)},${(shipY + bob).toFixed(1)})">
        <polygon points="-24,0 24,0 18,12 -18,12" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>
        <rect x="-15" y="-11" width="12" height="11" fill="#F59E0B" stroke="#0F172A" stroke-width="1.5"/>
        <rect x="-2" y="-11" width="12" height="11" fill="#38BDF8" stroke="#0F172A" stroke-width="1.5"/>
        <rect x="10" y="-16" width="8" height="16" fill="#FFFDF7" stroke="#0F172A" stroke-width="1.5"/>
      </g>

      <rect x="14" y="348" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">水のエレベーター（閘門）で船を26m持ち上げて山を越える！</text>
    </svg>`;
  });

  // 4. Salar de Uyuni: 100km span with only 50cm height variation -> ultra-thin rainwater film -> Sky Mirror!
  window.registerScene('geo_uyuni_flat_mirror', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cloudX = (lt * 14) % 90;
    const shimmer = 0.72 + 0.28 * Math.sin(lt * 3.2);
    const rainShift = (lt * 75) % 44;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="uyuSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284C7"/><stop offset="100%" stop-color="#7DD3FC"/>
        </linearGradient>
        <linearGradient id="uyuRef" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7DD3FC"/><stop offset="100%" stop-color="#0284C7"/>
        </linearGradient>
        <clipPath id="uyuBox"><rect x="16" y="16" width="568" height="320" rx="22"/></clipPath>
      </defs>

      <rect x="16" y="16" width="568" height="320" rx="22" fill="#0B192E" stroke="#38BDF8" stroke-width="3"/>
      <g clip-path="url(#uyuBox)">
        <!-- Upper Sky -->
        <rect x="16" y="16" width="568" height="172" fill="url(#uyuSky)"/>
        <!-- Sun -->
        <circle cx="486" cy="72" r="24" fill="#FEF08A" opacity="0.92"/>
        <!-- Drifting Fluffy Clouds -->
        <g transform="translate(${(-20 + cloudX).toFixed(1)},0)" fill="#FFFFFF" opacity="0.92">
          <ellipse cx="140" cy="84" rx="46" ry="18"/><ellipse cx="172" cy="74" rx="34" ry="18"/>
          <ellipse cx="340" cy="96" rx="52" ry="18"/><ellipse cx="372" cy="86" rx="32" ry="16"/>
        </g>

        <!-- Raindrops falling gently on Beat 1 -->
        <g opacity="${(b1 * 0.65).toFixed(2)}" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round">
          ${[90,150,210,270,330,390,450,510].map((x, idx) => {
            const y = 30 + ((rainShift + idx * 19) % 140);
            return `<line x1="${x}" y1="${y.toFixed(1)}" x2="${x - 3}" y2="${(y + 12).toFixed(1)}"/>`;
          }).join('')}
        </g>

        <!-- Salt Crust (Dry base before Beat 1, Mirror water on Beat 1!) -->
        <rect x="16" y="188" width="568" height="148" fill="#E2E8F0"/>
        <!-- Mirrored Sky Reflection appears on Beat 1 -->
        <g opacity="${b1.toFixed(3)}">
          <rect x="16" y="190" width="568" height="146" fill="url(#uyuRef)" opacity="${shimmer.toFixed(2)}"/>
          <circle cx="486" cy="296" r="24" fill="#FEF08A" opacity="0.72"/>
          <g transform="translate(${(-20 + cloudX).toFixed(1)},0)" fill="#FFFFFF" opacity="0.72">
            <ellipse cx="140" cy="284" rx="46" ry="18"/><ellipse cx="172" cy="294" rx="34" ry="18"/>
            <ellipse cx="340" cy="272" rx="52" ry="18"/><ellipse cx="372" cy="282" rx="32" ry="16"/>
          </g>
          <!-- Thin glowing water surface line -->
          <line x1="16" y1="189" x2="584" y2="189" stroke="#FFFFFF" stroke-width="4"/>
          <rect x="184" y="214" width="232" height="44" rx="14" fill="rgba(10,22,38,0.88)" stroke="#FFDA4D" stroke-width="2.8"/>
          <text x="300" y="242" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">薄い水膜 → 天空の鏡！</text>
        </g>

        <!-- 100km Flatness Dimension Ruler (Beat 0) -->
        <g opacity="${b0.toFixed(3)}">
          <line x1="48" y1="164" x2="552" y2="164" stroke="#FFDA4D" stroke-width="4.5"/>
          <polygon points="48,164 62,156 62,172" fill="#FFDA4D"/>
          <polygon points="552,164 538,156 538,172" fill="#FFDA4D"/>
          <rect x="128" y="114" width="344" height="42" rx="14" fill="rgba(15,23,42,0.92)" stroke="#FFDA4D" stroke-width="2.8"/>
          <text x="300" y="142" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">100km四方で高低差わずか約50cm！</text>
        </g>
      </g>

      <rect x="16" y="348" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">世界で最も平らな大地だから雨水が均一に溜まり鏡になる！</text>
    </svg>`;
  });

  // 5. Hiyoriyama (3m) vs Human (1.7m) vs Tenpozan (4.53m) vs Bentenzan (6.1m) visual height comparison
  window.registerScene('geo_hiyoriyama_height_compare', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Ground line y=302; 1m = 34px!
    // Human 1.7m = 58px -> top y=244
    // Hiyoriyama 3.0m = 102px -> top y=200
    // Tenpozan 4.53m = 154px -> top y=148
    // Bentenzan 6.1m = 207px -> top y=95
    const hHiyo = 102 * easeOutBack(b0);
    const hTenpo = 154 * easeOutCubic(b0);
    const hBenten = 207 * easeOutCubic(b1);
    const bob = Math.sin(lt * 3.0) * 3;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#0B1F33" stroke="#38BDF8" stroke-width="3"/>

      <!-- Height Scale Grid (0m to 6m) -->
      ${[0, 2, 4, 6].map(m => {
        const y = 302 - m * 34;
        return `<line x1="62" y1="${y}" x2="566" y2="${y}" stroke="rgba(148,163,184,0.22)" stroke-width="1.5" stroke-dasharray="5 5"/>
          <text x="54" y="${y + 5}" text-anchor="end" fill="#94A3B8" font-size="14" font-weight="900">${m}m</text>`;
      }).join('')}

      <!-- Ground line -->
      <rect x="24" y="302" width="552" height="24" rx="8" fill="#1E293B"/>

      <!-- Human reference (1.7m) -->
      <g opacity="${b0.toFixed(3)}">
        <circle cx="96" cy="254" r="8" fill="#BAE6FD"/>
        <line x1="96" y1="262" x2="96" y2="286" stroke="#BAE6FD" stroke-width="5" stroke-linecap="round"/>
        <line x1="86" y1="272" x2="106" y2="272" stroke="#BAE6FD" stroke-width="4" stroke-linecap="round"/>
        <line x1="96" y1="286" x2="89" y2="302" stroke="#BAE6FD" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="96" y1="286" x2="103" y2="302" stroke="#BAE6FD" stroke-width="4.5" stroke-linecap="round"/>
        <text x="96" y="236" text-anchor="middle" fill="#BAE6FD" font-size="13.5" font-weight="900">人 1.7m</text>
      </g>

      <!-- 1) Hiyoriyama (3.0m) - Lowest overall! -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M138 302 Q196 ${(302 - hHiyo * 1.45).toFixed(1)} 254 302 Z" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="3"/>
        <g transform="translate(196,${(176 + bob).toFixed(1)})">
          <rect x="-64" y="-42" width="128" height="44" rx="12" fill="#FFDA4D" stroke="#24231F" stroke-width="2.6"/>
          <text x="0" y="-22" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">仙台・日和山</text>
          <text x="0" y="-4" text-anchor="middle" fill="#9A3412" font-size="17" font-weight="900">3.0 m（最小！）</text>
        </g>
        <text x="196" y="320" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">地形図 日本一</text>
      </g>

      <!-- 2) Tenpozan (4.53m) - Former #1 -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M276 302 Q342 ${(302 - hTenpo * 1.45).toFixed(1)} 408 302 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="278" y="88" width="128" height="44" rx="12" fill="rgba(15,23,42,0.92)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="342" y="107" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">大阪・天保山</text>
        <text x="342" y="125" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">4.53 m（旧1位）</text>
        <text x="342" y="320" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="900">人工の築山</text>
      </g>

      <!-- 3) Bentenzan (6.1m) - Lowest natural mountain (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M428 302 Q498 ${(302 - hBenten * 1.45).toFixed(1)} 568 302 Z" fill="#34D399" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="434" y="30" width="128" height="46" rx="12" fill="rgba(15,23,42,0.92)" stroke="#34D399" stroke-width="2.6"/>
        <text x="498" y="50" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">徳島・弁天山</text>
        <text x="498" y="69" text-anchor="middle" fill="#6EE7B7" font-size="16" font-weight="900">6.1 m（自然1位）</text>
        <text x="498" y="320" text-anchor="middle" fill="#6EE7B7" font-size="14" font-weight="900">自然の山 日本一</text>
      </g>

      <rect x="14" y="348" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">部門別に日本一が存在！日和山は人の背の約1.8倍</text>
    </svg>`;
  });

  // 6. Three-Prefecture Border: Old Watarase River diverted during Meiji-Taisho leaving dry walkable tripoint!
  window.registerScene('geo_three_pref_old_river', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const flowOff = (-(lt * 38) % 28).toFixed(1);
    const pulse = 8 + ((lt * 1.6) % 1) * 20;
    const pulseOp = (1 - ((lt * 1.6) % 1)) * 0.8 * b1;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="triClip"><rect x="16" y="16" width="568" height="320" rx="22"/></clipPath>
      </defs>
      <rect x="16" y="16" width="568" height="320" rx="22" fill="#0B1F33" stroke="#38BDF8" stroke-width="3"/>
      <g clip-path="url(#triClip)">
        <!-- 3 Prefectures Land Blocks -->
        <!-- Gunma (Top-Left) -->
        <polygon points="16,16 300,16 300,178 16,216" fill="#1E3A5F"/>
        <!-- Tochigi (Top-Right) -->
        <polygon points="300,16 584,16 584,216 300,178" fill="#78350F"/>
        <!-- Saitama (Bottom) -->
        <polygon points="16,216 300,178 584,216 584,336 16,336" fill="#064E3B"/>

        <!-- Prefecture labels -->
        <text x="116" y="88" text-anchor="middle" fill="#BAE6FD" font-size="22" font-weight="900">群馬県</text>
        <text x="484" y="88" text-anchor="middle" fill="#FEF08A" font-size="22" font-weight="900">栃木県</text>
        <text x="300" y="302" text-anchor="middle" fill="#A7F3D0" font-size="22" font-weight="900">埼玉県</text>

        <!-- Old Watarase River flowing along border on Beat 0, fading to ghost riverbed on Beat 1! -->
        <g opacity="${(0.18 + 0.82 * (1 - b1 * 0.78)).toFixed(3)}">
          <path d="M16 216 Q160 198 300 178 Q440 198 584 216" fill="none" stroke="#0EA5E9" stroke-width="34" stroke-linecap="round"/>
          <path d="M16 216 Q160 198 300 178 Q440 198 584 216" fill="none" stroke="#BAE6FD" stroke-width="4" stroke-dasharray="12 16" stroke-dashoffset="${flowOff}"/>
          <path d="M300 16 L300 178" fill="none" stroke="#0EA5E9" stroke-width="24"/>
        </g>

        <!-- New Diverted River shifted North-East on Beat 1! -->
        <g opacity="${b1.toFixed(3)}">
          <path d="M16 144 Q210 92 400 112 Q500 124 584 156" fill="none" stroke="#0284C7" stroke-width="24" stroke-linecap="round"/>
          <path d="M16 144 Q210 92 400 112 Q500 124 584 156" fill="none" stroke="#E0F2FE" stroke-width="3.5" stroke-dasharray="10 14" stroke-dashoffset="${flowOff}"/>
          <rect x="336" y="72" width="160" height="30" rx="15" fill="#0284C7" stroke="#FFFFFF" stroke-width="2"/>
          <text x="416" y="92" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">改修後の新しい川</text>
        </g>

        <!-- Crisp Golden County Border Lines remaining on dry land -->
        <path d="M300 16 L300 178 M16 216 L300 178 L584 216" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="9 6"/>

        <!-- Beat 0 Badge: Old River -->
        <g opacity="${(b0 * (1 - b1 * 0.6)).toFixed(3)}">
          <rect x="196" y="34" width="208" height="36" rx="14" fill="rgba(15,23,42,0.92)" stroke="#38BDF8" stroke-width="2.4"/>
          <text x="300" y="58" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">昔は「渡良瀬川」の中！</text>
        </g>

        <!-- Beat 1 Highlight: Dry Walkable Tripoint! -->
        <g opacity="${b1.toFixed(3)}">
          <circle cx="300" cy="178" r="${pulse.toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${pulseOp.toFixed(3)}"/>
          <circle cx="300" cy="178" r="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
          <rect x="172" y="218" width="256" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
          <text x="300" y="246" text-anchor="middle" fill="#24231F" font-size="18" font-weight="900">元の県境だけ陸地に残った！</text>
        </g>
      </g>

      <rect x="16" y="348" width="568" height="46" rx="14" fill="rgba(12,20,34,0.94)" stroke="#FFDA4D" stroke-width="2.8"/>
      <text x="300" y="378" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">明治〜大正の河川改修が「歩ける平地の三県境」を生んだ！</text>
    </svg>`;
  });

  // 7. Chimborazo vs Everest: Oblate Earth equatorial bulge (+21km) making Chimborazo farther from Earth's center!
  window.registerScene('geo_chimborazo_equatorial_bulge', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 290, cy = 186;
    const bulge = 26 * easeInOutCubic(b0); // Visual exaggeration of oblate Earth
    const rx = 112 + bulge, ry = 104 - bulge * 0.25;
    const arrowPulse = Math.sin(lt * 4.2) * 5;
    // Chimborazo sits near Equator (right edge): x = cx + rx, y = cy + 6
    const chX = cx + rx, chY = cy + 4;
    // Everest sits at ~28°N (upper right): angle -28°
    const evAng = -34 * Math.PI / 180;
    const evBaseX = cx + Math.cos(evAng) * rx;
    const evBaseY = cy + Math.sin(evAng) * ry;
    const evTipX = evBaseX + Math.cos(evAng) * 26;
    const evTipY = evBaseY + Math.sin(evAng) * 26;
    const chTipX = chX + 19;
    const chTipY = chY;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="chimEarth" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#0EA5E9"/><stop offset="70%" stop-color="#0369A1"/><stop offset="100%" stop-color="#0B2545"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="#061124" stroke="#38BDF8" stroke-width="3"/>

      <!-- Perfect sphere reference dashed circle -->
      <circle cx="${cx}" cy="${cy}" r="112" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="6 5"/>

      <!-- Oblate Earth bulging at Equator -->
      <ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="url(#chimEarth)" stroke="#7DD3FC" stroke-width="3"/>
      <!-- Equator Line -->
      <line x1="${(cx - rx).toFixed(1)}" y1="${cy}" x2="${(cx + rx).toFixed(1)}" y2="${cy}" stroke="#FB7185" stroke-width="2.8" stroke-dasharray="7 5"/>
      <!-- Polar Axis -->
      <line x1="${cx}" y1="${(cy - ry - 26).toFixed(1)}" x2="${cx}" y2="${(cy + ry + 24).toFixed(1)}" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="5 4"/>
      <text x="${cx}" y="${(cy - ry - 32).toFixed(1)}" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="900">北極（半径 6,357km）</text>

      <!-- Centrifugal force outward arrows (Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M${(cx - rx - 8).toFixed(1)} ${cy} L${(cx - rx - 36 - arrowPulse).toFixed(1)} ${cy}" stroke="#FB7185" stroke-width="5" stroke-linecap="round"/>
        <polygon points="${(cx - rx - 44 - arrowPulse).toFixed(1)},${cy} ${(cx - rx - 30 - arrowPulse).toFixed(1)},${cy - 8} ${(cx - rx - 30 - arrowPulse).toFixed(1)},${cy + 8}" fill="#FB7185"/>
        <rect x="26" y="106" width="144" height="50" rx="12" fill="rgba(15,23,42,0.92)" stroke="#FB7185" stroke-width="2.4"/>
        <text x="98" y="128" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">自転の遠心力</text>
        <text x="98" y="148" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">赤道が＋21km膨張</text>
      </g>

      <!-- Earth Center Core -->
      <circle cx="${cx}" cy="${cy}" r="11" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="2.5"/>
      <text x="${cx - 46}" y="${cy + 26}" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">地球の中心</text>

      <!-- Radial distance comparison: Everest vs Chimborazo (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Everest peak (taller triangle, but on narrower 28°N latitude!) -->
        <polygon points="${(evBaseX - 8).toFixed(1)},${(evBaseY - 6).toFixed(1)} ${(evBaseX + 8).toFixed(1)},${(evBaseY + 10).toFixed(1)} ${evTipX.toFixed(1)},${evTipY.toFixed(1)}" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
        <line x1="${cx}" y1="${cy}" x2="${evTipX.toFixed(1)}" y2="${evTipY.toFixed(1)}" stroke="#38BDF8" stroke-width="3.5"/>
        <rect x="406" y="42" width="166" height="52" rx="12" fill="rgba(15,23,42,0.94)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="489" y="64" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">エベレスト (北緯28°)</text>
        <text x="489" y="84" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">中心から 6,382.3km</text>

        <!-- Chimborazo peak (shorter triangle, but standing on the +21km equatorial bulge!) -->
        <polygon points="${chX.toFixed(1)},${(chY - 11).toFixed(1)} ${chX.toFixed(1)},${(chY + 11).toFixed(1)} ${chTipX.toFixed(1)},${chTipY.toFixed(1)}" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="2"/>
        <line x1="${cx}" y1="${cy}" x2="${chTipX.toFixed(1)}" y2="${chTipY.toFixed(1)}" stroke="#FFDA4D" stroke-width="4.5"/>
        <circle cx="${chTipX.toFixed(1)}" cy="${chTipY.toFixed(1)}" r="7" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="2"/>
        <rect x="394" y="246" width="178" height="56" rx="12" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
        <text x="483" y="269" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">チンボラソ (赤道直下)</text>
        <text x="483" y="291" text-anchor="middle" fill="#9A3412" font-size="16" font-weight="900">6,384.4km（＋2.1km勝!）</text>
      </g>

      <rect x="14" y="348" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">赤道の「巨大な土台」のおかげで中心距離が大逆転！</text>
    </svg>`;
  });

  // 8. Lake Maracaibo Catatumbo Lightning Machine: Warm Caribbean air vs Cold Andes wind -> Perpetual storm cloud!
  window.registerScene('geo_catatumbo_lightning_machine', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 46) % 28).toFixed(1);
    const flash1 = Math.sin(lt * 9.5) > 0.15 ? 1 : 0.2;
    const flash2 = Math.sin(lt * 9.5 + 2.2) > 0.2 ? 1 : 0.18;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="catNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#050B1C"/><stop offset="100%" stop-color="#132242"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="324" rx="22" fill="url(#catNight)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Lake Maracaibo Basin & Surrounding Andes Peaks -->
      <rect x="128" y="286" width="276" height="44" fill="#0369A1"/>
      <text x="266" y="314" text-anchor="middle" fill="#BAE6FD" font-size="17" font-weight="900">マラカイボ湖（盆地）</text>

      <!-- Left Caribbean Sea Shore -->
      <rect x="18" y="294" width="112" height="36" fill="#0284C7"/>
      <text x="72" y="318" text-anchor="middle" fill="#E0F2FE" font-size="14" font-weight="900">カリブ海</text>

      <!-- Right Andes Mountains -->
      <polygon points="396,330 468,144 522,196 558,128 584,330" fill="#334155" stroke="#94A3B8" stroke-width="2.5"/>
      <polygon points="468,144 452,184 468,176 484,184" fill="#E2E8F0"/>
      <polygon points="558,128 544,164 558,158 572,164" fill="#E2E8F0"/>
      <text x="498" y="316" text-anchor="middle" fill="#E2E8F0" font-size="16" font-weight="900">アンデス山脈</text>

      <!-- Beat 0: Warm Humid Caribbean Air vs Cold Andes Downdraft -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M36 254 Q138 254 234 252" fill="none" stroke="#FB923C" stroke-width="6.5" stroke-dasharray="12 7" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="244,252 226,242 226,262" fill="#FB923C"/>
        <rect x="28" y="182" width="154" height="48" rx="12" fill="rgba(15,23,42,0.92)" stroke="#FB923C" stroke-width="2.4"/>
        <text x="105" y="203" text-anchor="middle" fill="#FDBA74" font-size="15" font-weight="900">暖かく湿った空気</text>
        <text x="105" y="222" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">カリブ海から流入</text>

        <path d="M464 176 Q414 232 316 252" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-dasharray="12 7" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="306,254 325,244 323,264" fill="#38BDF8"/>
        <rect x="394" y="54" width="166" height="48" rx="12" fill="rgba(15,23,42,0.92)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="477" y="75" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">冷たい山風</text>
        <text x="477" y="94" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">アンデスから吹き下ろす</text>
      </g>

      <!-- Beat 1: Updraft -> Cumulonimbus Storm Cloud & Continuous Lightning! -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Updraft arrow -->
        <line x1="274" y1="244" x2="274" y2="152" stroke="#FFDA4D" stroke-width="5.5" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}"/>
        <polygon points="274,142 264,158 284,158" fill="#FFDA4D"/>

        <!-- Towering Storm Cloud -->
        <g fill="#475569" stroke="#CBD5E1" stroke-width="2.5">
          <ellipse cx="274" cy="76" rx="112" ry="32"/>
          <ellipse cx="216" cy="96" rx="54" ry="26"/>
          <ellipse cx="332" cy="96" rx="54" ry="26"/>
          <ellipse cx="274" cy="112" rx="88" ry="24"/>
        </g>
        <text x="274" y="82" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">巨大な積乱雲</text>

        <!-- Flashing Lightning Bolts -->
        <polyline points="236,130 218,184 242,184 214,268" fill="none" stroke="#FFDA4D" stroke-width="6" stroke-linejoin="round" opacity="${flash1}"/>
        <polyline points="236,130 218,184 242,184 214,268" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round" opacity="${flash1}"/>

        <polyline points="316,132 332,182 308,182 338,266" fill="none" stroke="#FFDA4D" stroke-width="6" stroke-linejoin="round" opacity="${flash2}"/>
        <polyline points="316,132 332,182 308,182 338,266" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round" opacity="${flash2}"/>
      </g>

      <rect x="14" y="348" width="572" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">暖気と冷風が盆地で衝突し、毎晩のように稲妻を量産！</text>
    </svg>`;
  });

  // 9. Wallace Line Cross-Section: Ice Age sea-level drop exposes Sunda land bridge to Bali, while Deep Lombok Strait stays flooded!
  window.registerScene('geo_wallace_trench_crosssection', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 40) % 28).toFixed(1);
    // Present sea level y=148; Ice age sea level (-120m) drops down to y=208 on Beat 0!
    const iceWaterY = 148 + 60 * easeInOutCubic(b0);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="walClip"><rect x="16" y="16" width="568" height="320" rx="22"/></clipPath>
      </defs>
      <rect x="16" y="16" width="568" height="320" rx="22" fill="#0A1A2F" stroke="#38BDF8" stroke-width="3"/>
      <g clip-path="url(#walClip)">
        <!-- Present Sea Level Ghost Water -->
        <rect x="16" y="148" width="568" height="188" fill="rgba(56,189,248,0.18)"/>
        <line x1="16" y1="148" x2="584" y2="148" stroke="#7DD3FC" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="572" y="140" text-anchor="end" fill="#7DD3FC" font-size="13.5" font-weight="800">現在の海面</text>

        <!-- Ice Age Lowered Water Level -->
        <rect x="16" y="${iceWaterY.toFixed(1)}" width="568" height="${(336 - iceWaterY).toFixed(1)}" fill="#0369A1" fill-opacity="0.88"/>
        <line x1="16" y1="${iceWaterY.toFixed(1)}" x2="584" y2="${iceWaterY.toFixed(1)}" stroke="#38BDF8" stroke-width="3.5"/>
        <text x="34" y="${(iceWaterY - 8).toFixed(1)}" fill="#38BDF8" font-size="14" font-weight="900">氷河期の海面（約120m低下）</text>

        <!-- Seafloor Profile: Shallow Sunda Shelf (Asia -> Bali, above iceWaterY=208!) -> DEEP Lombok Trench (y=318!) -> Lombok Island -->
        <path d="M16 112 L106 116 L138 184 L218 182 L252 118 L300 118 L328 318 L412 318 L442 120 L526 116 L584 190 L584 338 L16 338 Z" fill="#1E3A2F" stroke="#34D399" stroke-width="3"/>

        <!-- Island & Continent Labels -->
        <text x="66" y="102" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">アジア大陸</text>
        <text x="276" y="102" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">バリ島</text>
        <text x="488" y="102" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">ロンボク島</text>

        <!-- Beat 0: Exposed Land Bridge connecting Asia <-> Bali -->
        <g opacity="${b0.toFixed(3)}">
          <path d="M98 164 Q178 156 254 164" fill="none" stroke="#34D399" stroke-width="5.5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}"/>
          <polygon points="262,164 246,155 246,173" fill="#34D399"/>
          <rect x="64" y="216" width="214" height="44" rx="12" fill="rgba(15,23,42,0.92)" stroke="#34D399" stroke-width="2.4"/>
          <text x="171" y="236" text-anchor="middle" fill="#6EE7B7" font-size="15.5" font-weight="900">浅い海 → 陸続きに！</text>
          <text x="171" y="254" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">アジアの動物が歩いて移動</text>
        </g>

        <!-- Beat 1: Deep Lombok Strait Wall (Wallace Line) -->
        <g opacity="${b1.toFixed(3)}">
          <line x1="370" y1="24" x2="370" y2="328" stroke="#FB7185" stroke-width="5.5" stroke-dasharray="10 7" stroke-dashoffset="${dashOff}"/>
          <rect x="284" y="34" width="172" height="36" rx="18" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="370" y="58" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">ウォーレス線（壁）</text>

          <rect x="304" y="242" width="132" height="46" rx="12" fill="rgba(15,23,42,0.92)" stroke="#FB7185" stroke-width="2.4"/>
          <text x="370" y="262" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">深いロンボク海峡</text>
          <text x="370" y="280" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="800">氷河期も干上がらず!</text>
        </g>
      </g>

      <rect x="16" y="348" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">深い海峡が一度も陸にならず、動物の移動を完全に遮断！</text>
    </svg>`;
  });
})();
