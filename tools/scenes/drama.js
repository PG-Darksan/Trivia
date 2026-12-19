// Bespoke animated SVG scenes for category: drama
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Kaseifu no Mita: Animated TV ratings rocket curve (Ep.1 19.5% -> Final Ep 40.0%, Peak 42.8%!)
  window.registerScene('mita_rating_rocket', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.6 + 0.4 * Math.sin(lt * 5.2);

    const eps = [19.5, 18.7, 19.8, 19.5, 22.5, 23.4, 23.5, 29.6, 27.6, 28.6, 40.0];
    const baseY = 304, topY = 78;
    const scaleY = (baseY - topY) / 45;
    const pts = eps.map((v, i) => [84 + i * 44.5, baseY - v * scaleY]);

    // Progressive polyline drawing driven by beat 0
    const prog = easeInOutCubic(b0) * (pts.length - 1);
    const fullIdx = Math.floor(prog);
    const frac = prog - fullIdx;
    const drawn = pts.slice(0, fullIdx + 1);
    if (fullIdx < pts.length - 1 && frac > 0.001) {
      const pA = pts[fullIdx], pB = pts[fullIdx + 1];
      drawn.push([pA[0] + (pB[0] - pA[0]) * frac, pA[1] + (pB[1] - pA[1]) * frac]);
    }
    const lineD = drawn.length > 0 ? 'M' + drawn.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L') : '';
    const areaD = drawn.length > 1
      ? `${lineD} L${drawn[drawn.length - 1][0].toFixed(1)},${baseY} L${drawn[0][0].toFixed(1)},${baseY} Z`
      : '';
    const tip = drawn[drawn.length - 1] || pts[0];
    const finalReach = clamp((prog - 9.2) / 0.8, 0, 1);
    const y40 = baseY - 40 * scaleY;
    const peakY = baseY - 42.8 * scaleY;

    const gridLines = [10, 20, 30, 40].map(pct => {
      const gy = (baseY - pct * scaleY).toFixed(1);
      const is40 = pct === 40;
      return `<line x1="68" y1="${gy}" x2="556" y2="${gy}" stroke="${is40 ? '#FFDA4D' : 'rgba(255,255,255,0.14)'}" stroke-width="${is40 ? 2.4 : 1.2}" ${is40 ? 'stroke-dasharray="8 6"' : ''}/>
        <text x="58" y="${(Number(gy) + 5).toFixed(1)}" text-anchor="end" fill="${is40 ? '#FFDA4D' : '#94A3B8'}" font-size="${is40 ? 15 : 13.5}" font-weight="900">${pct}%</text>`;
    }).join('');

    const dots = pts.map((p, i) => {
      if (i > prog + 0.05) return '';
      const isEnd = i === pts.length - 1;
      const isStart = i === 0;
      return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${isEnd ? 8.5 : isStart ? 6.5 : 4.5}" fill="${isEnd ? '#FFDA4D' : '#FB7185'}" stroke="#FFFFFF" stroke-width="${isEnd ? 3 : 2}"/>`;
    }).join('');

    const sparklePts = [
      [502, 72], [556, 76], [564, 114], [496, 118], [528, 56]
    ].map(([sx, sy], k) => {
      const sp = (0.4 + 0.6 * Math.abs(Math.sin(lt * 4.5 + k * 1.1))) * b1;
      return `<circle cx="${sx}" cy="${sy}" r="${(2.5 + 2.2 * sp).toFixed(1)}" fill="#FFDA4D" opacity="${sp.toFixed(2)}"/>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="mitaBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#191038"/><stop offset="100%" stop-color="#090D1F"/>
        </linearGradient>
        <linearGradient id="mitaArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FB7185" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.04"/>
        </linearGradient>
        <linearGradient id="mitaLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="65%" stop-color="#FB7185"/>
          <stop offset="100%" stop-color="#FFDA4D"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#mitaBg)" stroke="#FB923C" stroke-width="3"/>
      <rect x="28" y="24" width="176" height="30" rx="15" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2"/>
      <text x="116" y="44" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">視聴率ロケット推移</text>

      <!-- Axes & Grid -->
      ${gridLines}
      <line x1="68" y1="${baseY}" x2="556" y2="${baseY}" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
      <text x="84" y="325" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">第1話</text>
      <text x="262" y="325" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">第5話</text>
      <text x="395" y="325" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">第8話</text>
      <text x="529" y="325" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">最終回</text>

      <!-- Area & Animated Ratings Curve -->
      ${areaD ? `<path d="${areaD}" fill="url(#mitaArea)"/>` : ''}
      ${lineD ? `<path d="${lineD}" fill="none" stroke="url(#mitaLine)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
      ${dots}
      <circle cx="${tip[0].toFixed(1)}" cy="${tip[1].toFixed(1)}" r="${(10 + 6 * pulse).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.5" opacity="${(0.75 * b0).toFixed(2)}"/>

      <!-- Ep.1 Badge -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="76" y="232" width="122" height="32" rx="12" fill="rgba(15,23,42,0.94)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="137" y="253" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">初回 19.5%</text>
      </g>

      <!-- Final Ep 40.0% Explosion Callout -->
      <g transform="translate(402,118) scale(${(0.75 + 0.25 * easeOutBack(finalReach)).toFixed(3)}) translate(-402,-118)" opacity="${finalReach.toFixed(3)}">
        <rect x="322" y="88" width="160" height="58" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="3.2"/>
        <text x="402" y="112" text-anchor="middle" fill="#9A3412" font-size="14" font-weight="900">初回から2倍超！</text>
        <text x="402" y="136" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">最終回 40.0%</text>
      </g>

      <!-- Beat 1: Instant Peak 42.8% Beacon -->
      <g opacity="${b1.toFixed(3)}">
        <circle cx="529" cy="${peakY.toFixed(1)}" r="${(12 + 16 * ((lt * 1.3) % 1)).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.8" opacity="${(1 - ((lt * 1.3) % 1)).toFixed(2)}"/>
        <polygon points="529,${(peakY - 12).toFixed(1)} 533,${(peakY - 3).toFixed(1)} 542,${(peakY - 2).toFixed(1)} 535,${(peakY + 4).toFixed(1)} 537,${(peakY + 13).toFixed(1)} 529,${(peakY + 8).toFixed(1)} 521,${(peakY + 13).toFixed(1)} 523,${(peakY + 4).toFixed(1)} 516,${(peakY - 2).toFixed(1)} 525,${(peakY - 3).toFixed(1)}" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="1.6"/>
        <line x1="430" y1="48" x2="514" y2="${peakY.toFixed(1)}" stroke="#FB7185" stroke-width="2.6" stroke-dasharray="5 4"/>
        <rect x="234" y="24" width="204" height="46" rx="16" fill="#FB7185" stroke="#FFFFFF" stroke-width="2.8"/>
        <text x="336" y="54" text-anchor="middle" fill="#FFFFFF" font-size="20.5" font-weight="900">瞬間最高 42.8%!</text>
        ${sparklePts}
      </g>

      <rect x="28" y="346" width="544" height="40" rx="14" fill="rgba(12,18,36,0.94)" stroke="#FFDA4D" stroke-width="2.4"/>
      <text x="300" y="372" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">水曜22時 日本中が釘付けになった右肩上がり神話</text>
    </svg>`;
  });

  // 2. Drama 99.9: Huge 99.9% golden conviction ring with razor-thin 0.1% glowing sliver!
  window.registerScene('drama_999_pie_ring', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.55 + 0.45 * Math.sin(lt * 5.8);
    const cx = 186, cy = 188, R = 114;
    const C = 2 * Math.PI * R;
    const sweep = easeOutCubic(b0) * (C * 0.982); // leaves crisp visible razor slit for 0.1%

    // Razor sliver positioned around -26 deg (upper-right facing zoom box!)
    const ang1 = -29 * Math.PI / 180;
    const ang2 = -23 * Math.PI / 180;
    const rIn = R - 17, rOut = R + 17;
    const sx1 = cx + Math.cos(ang1) * rIn, sy1 = cy + Math.sin(ang1) * rIn;
    const sx2 = cx + Math.cos(ang1) * rOut, sy2 = cy + Math.sin(ang1) * rOut;
    const sx3 = cx + Math.cos(ang2) * rOut, sy3 = cy + Math.sin(ang2) * rOut;
    const sx4 = cx + Math.cos(ang2) * rIn, sy4 = cy + Math.sin(ang2) * rIn;
    const midX = cx + Math.cos(-26 * Math.PI / 180) * (R + 22);
    const midY = cy + Math.sin(-26 * Math.PI / 180) * (R + 22);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="d999Bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0E132B"/><stop offset="100%" stop-color="#1E1038"/>
        </linearGradient>
        <linearGradient id="goldRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FDE047"/><stop offset="55%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#d999Bg)" stroke="#FFDA4D" stroke-width="3"/>

      <!-- Huge 99.9% Conviction Ring -->
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="32"/>
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="url(#goldRing)" stroke-width="32"
        stroke-dasharray="${sweep.toFixed(1)} ${C.toFixed(1)}"
        transform="rotate(-22 ${cx} ${cy})" stroke-linecap="butt"/>
      <circle cx="${cx}" cy="${cy}" r="${R - 22}" fill="rgba(10,16,34,0.92)" stroke="rgba(255,218,77,0.35)" stroke-width="2"/>

      <!-- Center 99.9% Readout -->
      <text x="${cx}" y="${cy - 30}" text-anchor="middle" fill="#FDE68A" font-size="16.5" font-weight="900">日本の刑事有罪率</text>
      <text x="${cx}" y="${cy + 20}" text-anchor="middle" fill="#FFDA4D" font-size="48" font-weight="900">99.9%</text>
      <text x="${cx}" y="${cy + 52}" text-anchor="middle" fill="#CBD5E1" font-size="15.5" font-weight="800">覆らない巨大な壁</text>

      <!-- Razor-thin 0.1% Glowing Cyan/Coral Sliver -->
      <g opacity="${b0.toFixed(3)}">
        <polygon points="${sx1.toFixed(1)},${sy1.toFixed(1)} ${sx2.toFixed(1)},${sy2.toFixed(1)} ${sx3.toFixed(1)},${sy3.toFixed(1)} ${sx4.toFixed(1)},${sy4.toFixed(1)}"
          fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="${midX.toFixed(1)}" cy="${midY.toFixed(1)}" r="${(8 + 9 * pulse).toFixed(1)}" fill="none" stroke="#38BDF8" stroke-width="3" opacity="${(0.85 * pulse).toFixed(2)}"/>
        <circle cx="${midX.toFixed(1)}" cy="${midY.toFixed(1)}" r="6" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
        <!-- Magnifier zoom beam to right card -->
        <polygon points="${midX.toFixed(1)},${midY.toFixed(1)} 348,46 348,166" fill="#38BDF8" fill-opacity="0.14"/>
        <line x1="${midX.toFixed(1)}" y1="${midY.toFixed(1)}" x2="348" y2="54" stroke="#38BDF8" stroke-width="2.4" stroke-dasharray="6 4"/>
        <line x1="${midX.toFixed(1)}" y1="${midY.toFixed(1)}" x2="348" y2="162" stroke="#38BDF8" stroke-width="2.4" stroke-dasharray="6 4"/>
      </g>

      <!-- Beat 0: Zoomed 0.1% Truth Card -->
      <g transform="translate(460,106) scale(${(0.84 + 0.16 * easeOutBack(b0)).toFixed(3)}) translate(-460,-106)" opacity="${b0.toFixed(3)}">
        <rect x="348" y="34" width="224" height="144" rx="20" fill="rgba(12,30,54,0.96)" stroke="#38BDF8" stroke-width="3.4"/>
        <rect x="386" y="48" width="148" height="30" rx="15" fill="#38BDF8"/>
        <text x="460" y="69" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">残り 0.1% の光</text>
        <text x="460" y="114" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="900">隠れた事実</text>
        <text x="460" y="144" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="800">深山大翔が現場を</text>
        <text x="460" y="165" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="800">徹底的に事実検証！</text>
      </g>

      <!-- Beat 1: Drama's Unique Balance (Serious + Comedy) -->
      <g transform="translate(0,${((1 - b1) * 16).toFixed(1)})" opacity="${b1.toFixed(3)}">
        <rect x="348" y="194" width="224" height="134" rx="20" fill="rgba(42,18,56,0.94)" stroke="#FB7185" stroke-width="3.2"/>
        <rect x="372" y="208" width="176" height="28" rx="14" fill="#FB7185"/>
        <text x="460" y="227" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">虜にする絶妙な緩急</text>
        <text x="366" y="264" fill="#FFDA4D" font-size="16" font-weight="900">◆ シリアスな冤罪危機</text>
        <text x="366" y="292" fill="#FFFFFF" font-size="16" font-weight="900">◆ オヤジギャグ＆小ネタ</text>
        <text x="366" y="316" fill="#CBD5E1" font-size="14" font-weight="700">幅広い層が夢中に！</text>
      </g>

      <rect x="28" y="346" width="544" height="40" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">99.9%有罪でも「残り0.1%」に真実がある！</text>
    </svg>`;
  });

  // 3. Futehodo: 1986 Showa route bus crossing glowing time-warp portal into 2024 Reiwa!
  window.registerScene('futehodo_bus_warp', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const busX = 48 + easeOutCubic(b0) * 166;
    const bounce = Math.sin(lt * 10) * 1.8;
    const dashOff = (-(lt * 52) % 32).toFixed(1);
    const ringOff = (-(lt * 44) % 28).toFixed(1);
    const wheelRot = (lt * 220) % 360;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="showaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#451A03"/><stop offset="100%" stop-color="#9A3412"/>
        </linearGradient>
        <linearGradient id="reiwaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0F172A"/><stop offset="100%" stop-color="#1E1B4B"/>
        </linearGradient>
        <radialGradient id="portalGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#C084FC" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#C084FC" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="busFrameClip"><rect x="12" y="12" width="576" height="386" rx="22"/></clipPath>
      </defs>

      <g clip-path="url(#busFrameClip)">
        <!-- Left: 1986 Showa Twilight -->
        <rect x="12" y="12" width="288" height="386" fill="url(#showaSky)"/>
        <circle cx="96" cy="138" r="44" fill="#FDBA74" opacity="0.28"/>
        <!-- Retro Showa utility pole & rooftops -->
        <rect x="34" y="198" width="52" height="72" fill="#431407" opacity="0.65"/>
        <rect x="96" y="216" width="44" height="54" fill="#431407" opacity="0.55"/>
        <line x1="164" y1="146" x2="164" y2="270" stroke="#78350F" stroke-width="4"/>
        <line x1="148" y1="164" x2="180" y2="164" stroke="#78350F" stroke-width="3"/>

        <!-- Right: 2024 Reiwa Neon Cityscape -->
        <rect x="300" y="12" width="288" height="386" fill="url(#reiwaSky)"/>
        <rect x="424" y="150" width="42" height="120" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" opacity="0.7"/>
        <rect x="476" y="122" width="48" height="148" fill="#1E293B" stroke="#C084FC" stroke-width="1.5" opacity="0.75"/>
        <rect x="532" y="168" width="38" height="102" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5" opacity="0.65"/>

        <!-- Road -->
        <rect x="12" y="268" width="576" height="44" fill="#1E293B"/>
        <line x1="12" y1="290" x2="588" y2="290" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="18 14" stroke-dashoffset="${dashOff}"/>
      </g>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="none" stroke="#FFDA4D" stroke-width="3"/>

      <!-- Era Badges -->
      <rect x="28" y="26" width="150" height="34" rx="17" fill="#FB923C" stroke="#24231F" stroke-width="2.5"/>
      <text x="103" y="49" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">1986 昭和61年</text>

      <rect x="422" y="26" width="150" height="34" rx="17" fill="#38BDF8" stroke="#0F172A" stroke-width="2.5"/>
      <text x="497" y="49" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">2024 令和6年</text>

      <!-- Glowing Center Time-Warp Portal -->
      <ellipse cx="300" cy="204" rx="68" ry="126" fill="url(#portalGlow)"/>
      <ellipse cx="300" cy="204" rx="46" ry="104" fill="rgba(15,23,42,0.55)" stroke="#38BDF8" stroke-width="4" stroke-dasharray="14 8" stroke-dashoffset="${ringOff}"/>
      <ellipse cx="300" cy="204" rx="30" ry="82" fill="none" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="10 10" stroke-dashoffset="${(-Number(ringOff)).toFixed(1)}"/>
      <rect x="234" y="26" width="132" height="34" rx="17" fill="#FFDA4D" stroke="#24231F" stroke-width="2.6"/>
      <text x="300" y="49" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">38年ワープ！</text>

      <!-- Stylized 1986 Showa Route Bus crossing portal -->
      <g transform="translate(${busX.toFixed(1)},${(192 + bounce).toFixed(1)})">
        <!-- Speed trails -->
        <line x1="-34" y1="22" x2="-6" y2="22" stroke="#FDE68A" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
        <line x1="-46" y1="44" x2="-10" y2="44" stroke="#FB923C" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
        <!-- Headlight beam -->
        <polygon points="168,54 236,36 236,76" fill="#FFDA4D" opacity="0.28"/>
        <!-- Bus Body -->
        <rect x="0" y="8" width="170" height="72" rx="12" fill="#FEF3C7" stroke="#24231F" stroke-width="3.2"/>
        <!-- Lower teal stripe -->
        <path d="M2 52 H168 V68 A10 10 0 0 1 158 78 H12 A10 10 0 0 1 2 68 Z" fill="#0D9488"/>
        <rect x="2" y="46" width="166" height="8" fill="#FB923C"/>
        <!-- Windows -->
        <rect x="12" y="18" width="28" height="22" rx="4" fill="#38BDF8" stroke="#24231F" stroke-width="2"/>
        <rect x="46" y="18" width="28" height="22" rx="4" fill="#38BDF8" stroke="#24231F" stroke-width="2"/>
        <rect x="80" y="18" width="28" height="22" rx="4" fill="#38BDF8" stroke="#24231F" stroke-width="2"/>
        <rect x="114" y="18" width="24" height="22" rx="4" fill="#38BDF8" stroke="#24231F" stroke-width="2"/>
        <rect x="144" y="16" width="20" height="28" rx="4" fill="#BAE6FD" stroke="#24231F" stroke-width="2"/>
        <!-- Destination sign -->
        <rect x="52" y="-2" width="84" height="16" rx="5" fill="#1E293B" stroke="#FFDA4D" stroke-width="1.8"/>
        <text x="94" y="10" text-anchor="middle" fill="#FFDA4D" font-size="10.5" font-weight="900">葛飾 → 令和</text>
        <!-- Headlight -->
        <circle cx="164" cy="62" r="5.5" fill="#FFDA4D" stroke="#24231F" stroke-width="1.8"/>
        <!-- Rotating Wheels -->
        <g transform="translate(36,80) rotate(${wheelRot.toFixed(0)})">
          <circle cx="0" cy="0" r="14" fill="#1E293B" stroke="#E2E8F0" stroke-width="3"/>
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#94A3B8" stroke-width="2.5"/>
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#94A3B8" stroke-width="2.5"/>
        </g>
        <g transform="translate(134,80) rotate(${wheelRot.toFixed(0)})">
          <circle cx="0" cy="0" r="14" fill="#1E293B" stroke="#E2E8F0" stroke-width="3"/>
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#94A3B8" stroke-width="2.5"/>
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#94A3B8" stroke-width="2.5"/>
        </g>
      </g>

      <!-- Beat 1: Showa vs Reiwa Compliance Clash Badges -->
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="30" y="84" width="194" height="58" rx="16" fill="rgba(24,14,10,0.92)" stroke="#FB923C" stroke-width="2.8"/>
        <text x="127" y="109" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">「なんでダメなの？」</text>
        <text x="127" y="131" text-anchor="middle" fill="#FED7AA" font-size="14" font-weight="800">昭和オヤジ・小川市郎</text>

        <rect x="376" y="84" width="194" height="58" rx="16" fill="rgba(12,24,44,0.94)" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="473" y="109" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">令和のコンプラ</text>
        <text x="473" y="131" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="800">窮屈な現代に痛快な問い</text>
      </g>

      <rect x="28" y="338" width="544" height="44" rx="14" fill="rgba(12,18,36,0.94)" stroke="#FFDA4D" stroke-width="2.6"/>
      <text x="300" y="366" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">うたた寝した帰宅バスが38年後の現代へ直結！</text>
    </svg>`;
  });

  // 4. Prison Break: Stylized gothic tattoo peeling back to reveal hidden geometric prison blueprint!
  window.registerScene('prison_break_blueprint', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const baseScan = 520 - easeInOutCubic(b0) * 246;
    const scanX = b0 > 0.95 ? baseScan + Math.sin(lt * 1.5) * 28 : baseScan;
    const dashOff = (-(lt * 34) % 24).toFixed(1);
    const pulse = 0.55 + 0.45 * Math.sin(lt * 5.0);

    const gridV = [70, 110, 150, 190, 230, 270, 310, 350, 390, 430, 470, 510, 550]
      .map(x => `<line x1="${x}" y1="62" x2="${x}" y2="332"/>`).join('');
    const gridH = [96, 130, 164, 198, 232, 266, 300]
      .map(y => `<line x1="30" y1="${y}" x2="570" y2="${y}"/>`).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="pbBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#091326"/><stop offset="100%" stop-color="#060D1A"/>
        </linearGradient>
        <clipPath id="tattooClip">
          <rect x="30" y="62" width="${Math.max(0, scanX - 30).toFixed(1)}" height="270" rx="12"/>
        </clipPath>
        <clipPath id="bpClip">
          <rect x="${scanX.toFixed(1)}" y="62" width="${Math.max(0, 570 - scanX).toFixed(1)}" height="270"/>
        </clipPath>
      </defs>

      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#pbBg)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Header Mode Badges -->
      <rect x="30" y="22" width="244" height="30" rx="15" fill="#9F1239" stroke="#FDA4AF" stroke-width="1.8"/>
      <text x="152" y="42" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">表：悪魔と天使のタトゥー</text>

      <rect x="326" y="22" width="244" height="30" rx="15" fill="#0369A1" stroke="#7DD3FC" stroke-width="1.8"/>
      <text x="448" y="42" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">裏：刑務所の設計図＆暗号</text>

      <!-- Layer 1: Blueprint Underlay (revealed right of scanner bar) -->
      <rect x="30" y="62" width="540" height="270" rx="16" fill="#0B3566" stroke="#38BDF8" stroke-width="2.6"/>
      <g stroke="rgba(125,211,252,0.18)" stroke-width="1">${gridV}${gridH}</g>

      <!-- Architectural Prison Corridors & Rooms -->
      <g stroke="#E0F2FE" stroke-width="2.8" fill="none">
        <rect x="64" y="88" width="128" height="92" rx="4"/>
        <rect x="64" y="212" width="128" height="88" rx="4"/>
        <rect x="234" y="88" width="132" height="212" rx="4"/>
        <rect x="408" y="88" width="128" height="84" rx="4"/>
        <rect x="408" y="208" width="128" height="92" rx="4"/>
        <!-- Connecting structural pipes / shafts -->
        <line x1="192" y1="134" x2="234" y2="134"/>
        <line x1="366" y1="134" x2="408" y2="134"/>
        <line x1="366" y1="254" x2="408" y2="254"/>
        <circle cx="300" cy="194" r="38" stroke-dasharray="6 4"/>
      </g>
      <text x="300" y="114" text-anchor="middle" fill="#7DD3FC" font-size="13" font-weight="900">CELL BLOCK</text>
      <text x="472" y="136" text-anchor="middle" fill="#7DD3FC" font-size="13" font-weight="900">INFIRMARY</text>
      <text x="472" y="260" text-anchor="middle" fill="#7DD3FC" font-size="13" font-weight="900">ESCAPE WALL</text>

      <!-- Animated Glowing Escape Route Path (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M128 134 H300 V254 H472 V134 H536" fill="none" stroke="#FFDA4D" stroke-width="5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="300" cy="194" r="${(7 + 5 * pulse).toFixed(1)}" fill="#FB7185" stroke="#FFFFFF" stroke-width="2.2"/>
        <circle cx="472" cy="254" r="7" fill="#FFDA4D" stroke="#24231F" stroke-width="2"/>
        <circle cx="536" cy="134" r="8" fill="#34D399" stroke="#FFFFFF" stroke-width="2.5"/>
      </g>

      <!-- Layer 2: Stylized Gothic Tattoo Surface (left of scanner bar) -->
      <g clip-path="url(#tattooClip)">
        <rect x="30" y="62" width="540" height="270" rx="16" fill="#2A1D24" stroke="#FDA4AF" stroke-width="2.4"/>
        <!-- Stylized gothic arches & symmetrical demon/angel wing motifs aligning with blueprint -->
        <path d="M300 84 C230 92 156 122 86 106 C116 142 152 162 214 166 C142 184 96 218 72 264 C146 254 222 232 276 206" fill="rgba(225,29,72,0.22)" stroke="#FDA4AF" stroke-width="3.2"/>
        <path d="M300 84 C370 92 444 122 514 106 C484 142 448 162 386 166 C458 184 504 218 528 264 C454 254 378 232 324 206" fill="rgba(225,29,72,0.22)" stroke="#FDA4AF" stroke-width="3.2"/>
        <!-- Ornate tribal curves & halo -->
        <circle cx="300" cy="194" r="44" fill="none" stroke="#F43F5E" stroke-width="4"/>
        <circle cx="300" cy="194" r="28" fill="none" stroke="#FECDD3" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="M128 96 Q178 156 128 288 M212 96 Q246 192 212 292" fill="none" stroke="#FB7185" stroke-width="2.8" opacity="0.72"/>
        <rect x="52" y="286" width="164" height="30" rx="12" fill="rgba(15,10,16,0.88)" stroke="#FB7185" stroke-width="2"/>
        <text x="134" y="306" text-anchor="middle" fill="#FECDD3" font-size="14" font-weight="900">緻密な絵柄に偽装</text>
      </g>

      <!-- Glowing X-Ray Peel Scanner Line -->
      <line x1="${scanX.toFixed(1)}" y1="56" x2="${scanX.toFixed(1)}" y2="338" stroke="#38BDF8" stroke-width="5"/>
      <line x1="${scanX.toFixed(1)}" y1="56" x2="${scanX.toFixed(1)}" y2="338" stroke="#FFFFFF" stroke-width="2"/>
      <rect x="${(scanX - 38).toFixed(1)}" y="178" width="76" height="30" rx="15" fill="#FFDA4D" stroke="#24231F" stroke-width="2.6"/>
      <text x="${scanX.toFixed(1)}" y="198" text-anchor="middle" fill="#24231F" font-size="13.5" font-weight="900">透視解析</text>

      <!-- Beat 1: Secret Route & Cipher Badges -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="394" y="286" width="160" height="32" rx="12" fill="rgba(10,20,36,0.94)" stroke="#FFDA4D" stroke-width="2.2"/>
        <text x="474" y="307" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">逃亡ルート＆暗号も!</text>
      </g>

      <rect x="28" y="346" width="544" height="40" rx="14" fill="rgba(12,20,36,0.94)" stroke="#FFDA4D" stroke-width="2.4"/>
      <text x="300" y="372" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">悪魔と天使の絵柄に配管・脱獄経路を完全偽装！</text>
    </svg>`;
  });

  // 5. Hanzawa Naoki: Two old bank org blocks merging into Tokyo Chuo Bank with rival faction clash!
  window.registerScene('hanzawa_merger_factions', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 40) % 24).toFixed(1);
    const spark = 0.55 + 0.45 * Math.sin(lt * 7.2);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="hzBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#141030"/><stop offset="100%" stop-color="#0A1022"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#hzBg)" stroke="#FFDA4D" stroke-width="3"/>

      <!-- Beat 0: Two Pre-Merger Banks -->
      <g transform="translate(0,${((1 - b0) * -14).toFixed(1)})" opacity="${b0.toFixed(3)}">
        <!-- Old Sangyo Chuo Bank -->
        <rect x="28" y="26" width="240" height="104" rx="18" fill="rgba(14,42,74,0.94)" stroke="#38BDF8" stroke-width="3.2"/>
        <rect x="44" y="38" width="94" height="24" rx="12" fill="#38BDF8"/>
        <text x="91" y="55" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">旧 S 派</text>
        <text x="148" y="92" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">旧・産業中央銀行</text>
        <text x="148" y="116" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="800">半沢直樹の出身母体</text>

        <!-- Old Tokyo Daiichi Bank -->
        <rect x="332" y="26" width="240" height="104" rx="18" fill="rgba(72,14,38,0.94)" stroke="#FB7185" stroke-width="3.2"/>
        <rect x="348" y="38" width="94" height="24" rx="12" fill="#FB7185"/>
        <text x="395" y="55" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">旧 T 派</text>
        <text x="452" y="92" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">旧・東京第一銀行</text>
        <text x="452" y="116" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="800">大和田常務らの出身母体</text>

        <!-- Animated Merger Conduits -->
        <path d="M148 130 Q148 176 266 186" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}"/>
        <path d="M452 130 Q452 176 334 186" fill="none" stroke="#FB7185" stroke-width="5.5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}"/>
        <circle cx="300" cy="172" r="28" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="300" y="179" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">合併</text>
      </g>

      <!-- Monumental Merged Bank: Tokyo Chuo Bank -->
      <g transform="translate(300,268) scale(${(0.88 + 0.12 * easeOutBack(b0)).toFixed(3)}) translate(-300,-268)" opacity="${b0.toFixed(3)}">
        <rect x="44" y="202" width="512" height="132" rx="20" fill="rgba(18,26,46,0.96)" stroke="#FFDA4D" stroke-width="3.8"/>
        <rect x="44" y="202" width="512" height="42" rx="16" fill="#FFDA4D"/>
        <text x="300" y="230" text-anchor="middle" fill="#24231F" font-size="21.5" font-weight="900">東京中央銀行（合併メガバンク）</text>

        <!-- Beat 1: Internal Rival Faction Clash -->
        <g opacity="${b1.toFixed(3)}">
          <rect x="66" y="258" width="174" height="60" rx="14" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" stroke-width="2.6"/>
          <text x="153" y="284" text-anchor="middle" fill="#7DD3FC" font-size="18" font-weight="900">旧S派 勢力</text>
          <text x="153" y="306" text-anchor="middle" fill="#E2E8F0" font-size="13.5" font-weight="800">融資・現場の意地</text>

          <rect x="360" y="258" width="174" height="60" rx="14" fill="rgba(251,113,133,0.18)" stroke="#FB7185" stroke-width="2.6"/>
          <text x="447" y="284" text-anchor="middle" fill="#FDA4AF" font-size="18" font-weight="900">旧T派 勢力</text>
          <text x="447" y="306" text-anchor="middle" fill="#E2E8F0" font-size="13.5" font-weight="800">頭取ポスト＆人事権</text>

          <!-- Opposing Clash Arrows & Lightning -->
          <line x1="244" y1="288" x2="356" y2="288" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="7 5" stroke-dashoffset="${dashOff}"/>
          <polygon points="244,288 258,280 258,296" fill="#38BDF8"/>
          <polygon points="356,288 342,280 342,296" fill="#FB7185"/>
          <circle cx="300" cy="288" r="${(20 + 6 * spark).toFixed(1)}" fill="rgba(251,113,133,0.28)" opacity="${spark.toFixed(2)}"/>
          <circle cx="300" cy="288" r="20" fill="#DC2626" stroke="#FFDA4D" stroke-width="2.8"/>
          <text x="300" y="295" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">対立</text>
        </g>
      </g>

      <rect x="28" y="348" width="544" height="40" rx="14" fill="rgba(12,18,36,0.94)" stroke="#FFDA4D" stroke-width="2.4"/>
      <text x="300" y="374" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">メガバンク再編さながらの派閥争いが圧巻のリアル！</text>
    </svg>`;
  });

  // 6. Brush Up Life: Glowing reincarnation cycle loop (1st life -> Giant Anteater -> Rewind -> Karma!)
  window.registerScene('brush_up_life_loop', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 300, cy = 186, rx = 182, ry = 110;
    const dashOff = (-(lt * 38) % 28).toFixed(1);
    const orbAng = (lt * 1.15) - Math.PI / 2;
    const ox = cx + Math.cos(orbAng) * rx;
    const oy = cy + Math.sin(orbAng) * ry;
    const karmaW = (118 * (0.25 + 0.75 * easeOutCubic(b1))).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="bulBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1A103D"/><stop offset="100%" stop-color="#0B132B"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#bulBg)" stroke="#C084FC" stroke-width="3"/>

      <!-- Twinkling subtle stars -->
      ${[[54,48],[542,52],[78,312],[524,316],[168,54],[436,50]].map(([sx,sy], k) =>
        `<circle cx="${sx}" cy="${sy}" r="2.4" fill="#FFDA4D" opacity="${(0.35 + 0.55 * Math.abs(Math.sin(lt * 2.5 + k))).toFixed(2)}"/>`
      ).join('')}

      <!-- Glowing Reincarnation Cycle Ring -->
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(192,132,252,0.22)" stroke-width="10"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#FFDA4D" stroke-width="3.8" stroke-dasharray="14 12" stroke-dashoffset="${dashOff}"/>
      <!-- Orbiting time-leap comet orb -->
      <circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="10" fill="#FFDA4D" opacity="0.32"/>
      <circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="5.5" fill="#FFFFFF" stroke="#FFDA4D" stroke-width="2"/>

      <!-- Center Rewind Medallion -->
      <circle cx="${cx}" cy="${cy}" r="50" fill="rgba(15,23,42,0.95)" stroke="#38BDF8" stroke-width="3.2"/>
      <polygon points="${cx - 4},${cy - 22} ${cx - 22},${cy - 10} ${cx - 4},${cy + 2}" fill="#FFDA4D"/>
      <polygon points="${cx + 16},${cy - 22} ${cx - 2},${cy - 10} ${cx + 16},${cy + 2}" fill="#FFDA4D"/>
      <text x="${cx}" y="${cy + 22}" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">やり直しループ</text>

      <!-- Node 1 (Top): 1st Life Sudden Death -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="196" y="24" width="208" height="68" rx="16" fill="rgba(14,28,50,0.96)" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="300" y="51" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">① 1周目・33歳で急逝</text>
        <text x="300" y="76" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">真っ白な死後の案内所へ</text>
      </g>

      <!-- Node 2 (Right): Giant Anteater Sentence (Custom Vector Silhouette!) -->
      <g transform="translate(486,186) scale(${(0.82 + 0.18 * easeOutBack(b0)).toFixed(3)}) translate(-486,-186)" opacity="${b0.toFixed(3)}">
        <rect x="394" y="128" width="184" height="116" rx="18" fill="rgba(64,14,34,0.96)" stroke="#FB7185" stroke-width="3"/>
        <!-- Stylized Giant Anteater Silhouette -->
        <g transform="translate(442,140)">
          <!-- Bushy tail -->
          <path d="M58 22 C74 12 88 22 84 34 C76 38 64 34 56 28 Z" fill="#FDA4AF"/>
          <!-- Body -->
          <ellipse cx="44" cy="24" rx="20" ry="11" fill="#FDE68A"/>
          <!-- Iconic dark shoulder stripe -->
          <path d="M28 20 L46 28 L38 33 L24 25 Z" fill="#1E293B"/>
          <!-- Long snout -->
          <path d="M26 22 Q12 24 2 30 Q14 31 28 28 Z" fill="#FDE68A"/>
          <circle cx="22" cy="22" r="1.8" fill="#0F172A"/>
          <!-- Legs -->
          <line x1="34" y1="32" x2="32" y2="40" stroke="#FDE68A" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="52" y1="32" x2="54" y2="40" stroke="#FDE68A" stroke-width="3.5" stroke-linecap="round"/>
        </g>
        <text x="486" y="204" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">② オオアリクイ</text>
        <text x="486" y="228" text-anchor="middle" fill="#FECDD3" font-size="13.5" font-weight="800">グアテマラ南東部</text>
      </g>

      <!-- Node 3 (Bottom): Rewind to Baby -->
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 12).toFixed(1)})">
        <rect x="190" y="272" width="220" height="66" rx="16" fill="rgba(42,16,74,0.96)" stroke="#C084FC" stroke-width="2.8"/>
        <text x="300" y="298" text-anchor="middle" fill="#E9D5FF" font-size="15.5" font-weight="900">③ 赤ちゃんから再スタート</text>
        <text x="300" y="322" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">記憶そのまま人生をやり直す</text>
      </g>

      <!-- Node 4 (Left): Accumulate Karma Gauge -->
      <g transform="translate(114,186) scale(${(0.82 + 0.18 * easeOutBack(b1)).toFixed(3)}) translate(-114,-186)" opacity="${b1.toFixed(3)}">
        <rect x="22" y="128" width="184" height="116" rx="18" fill="rgba(34,26,10,0.96)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="114" y="156" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">④ 徳を積む！</text>
        <text x="114" y="180" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">目指せ・人間へ転生</text>
        <!-- Rising Karma Bar -->
        <rect x="44" y="196" width="140" height="18" rx="9" fill="rgba(255,255,255,0.14)" stroke="rgba(255,218,77,0.5)" stroke-width="1.6"/>
        <rect x="44" y="196" width="${karmaW}" height="18" rx="9" fill="#34D399"/>
        <text x="114" y="232" text-anchor="middle" fill="#A7F3D0" font-size="13" font-weight="900">徳ポイント UP ↑</text>
      </g>

      <rect x="28" y="352" width="544" height="38" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="377" text-anchor="middle" fill="#24231F" font-size="17.5" font-weight="900">人間へ転生するため何周もやり直す奇抜な設定！</text>
    </svg>`;
  });

  // 7. HERO Bar: Moody backlit bar counter with wild food orders & stoic master's neon "あるよ。"
  window.registerScene('drama_hero_bar_aruyo', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const neonPulse = 0.72 + 0.28 * Math.sin(lt * 4.2);
    const slideX = (1 - easeOutCubic(b0)) * 46;
    const steam = Math.sin(lt * 3.8) * 3;

    const orders = [
      { txt: '「たこ焼きある？」', y: 66, col: '#FB7185', delay: 0 },
      { txt: '「お寿司できる？」', y: 122, col: '#38BDF8', delay: 0.14 },
      { txt: '「お好み焼きは？」', y: 178, col: '#34D399', delay: 0.28 },
    ].map(o => {
      const p = beatProg(anim, 0, o.delay);
      return `<g transform="translate(${((1 - p) * -20).toFixed(1)},0)" opacity="${p.toFixed(3)}">
        <rect x="28" y="${o.y}" width="212" height="44" rx="16" fill="rgba(16,22,40,0.95)" stroke="${o.col}" stroke-width="2.8"/>
        <polygon points="240,${o.y + 16} 256,${o.y + 22} 240,${o.y + 28}" fill="${o.col}"/>
        <text x="134" y="${o.y + 28}" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">${esc(o.txt)}</text>
      </g>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="barBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E1028"/><stop offset="100%" stop-color="#2A1416"/>
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="20%" r="55%">
          <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#barBg)" stroke="#FB923C" stroke-width="3"/>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#lampGlow)"/>

      <!-- Backlit Bottle Shelf Silhouettes -->
      <line x1="286" y1="184" x2="564" y2="184" stroke="rgba(251,146,60,0.38)" stroke-width="3"/>
      ${[304,328,354,380,486,512,538].map((bx, i) =>
        `<rect x="${bx}" y="${150 + (i % 2) * 8}" width="14" height="${34 - (i % 2) * 8}" rx="3" fill="rgba(255,218,77,0.16)" stroke="rgba(255,218,77,0.34)" stroke-width="1.2"/>`
      ).join('')}

      <!-- Left: Wild Food Order Speech Bubbles -->
      <rect x="28" y="24" width="186" height="28" rx="14" fill="rgba(251,146,60,0.22)" stroke="#FB923C" stroke-width="1.8"/>
      <text x="121" y="43" text-anchor="middle" fill="#FED7AA" font-size="14" font-weight="900">バーなのに無茶な注文</text>
      ${orders}

      <!-- Right: Neon "あるよ。" Sign -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <rect x="304" y="46" width="246" height="84" rx="20" fill="rgba(20,10,32,0.92)" stroke="#FFDA4D" stroke-width="4" opacity="${neonPulse.toFixed(2)}"/>
        <text x="427" y="102" text-anchor="middle" fill="#FFDA4D" font-size="44" font-weight="900">「あるよ。」</text>
      </g>

      <!-- Stoic Bartender Silhouette behind Counter -->
      <g transform="translate(427,208)">
        <circle cx="0" cy="-34" r="20" fill="#E2E8F0" stroke="#0F172A" stroke-width="2.5"/>
        <!-- Cool stoic sunglasses / calm brows -->
        <line x1="-10" y1="-36" x2="-3" y2="-36" stroke="#0F172A" stroke-width="2.6"/>
        <line x1="3" y1="-36" x2="10" y2="-36" stroke="#0F172A" stroke-width="2.6"/>
        <path d="M-32 36 C-30 2 -18 -10 0 -10 C18 -10 30 2 32 36 Z" fill="#1E293B" stroke="#CBD5E1" stroke-width="2.4"/>
        <polygon points="-7,-10 7,-10 0,2" fill="#FB7185"/>
      </g>

      <!-- Sliding Hot Dish on Bar Counter -->
      <g transform="translate(${(316 + slideX).toFixed(1)},222)" opacity="${b0.toFixed(3)}">
        <path d="M-12 16 Q0 24 12 16 Z" fill="#FFFDF7"/>
        <ellipse cx="0" cy="14" rx="24" ry="8" fill="#FFFDF7" stroke="#24231F" stroke-width="2"/>
        <circle cx="-8" cy="10" r="5" fill="#FB923C"/>
        <circle cx="2" cy="9" r="5" fill="#FB923C"/>
        <circle cx="10" cy="11" r="5" fill="#FB923C"/>
        <path d="M-6 2 Q${(-9 + steam).toFixed(1)} -6 -4 -12 M6 2 Q${(9 - steam).toFixed(1)} -6 4 -12" fill="none" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round"/>
      </g>

      <!-- Mahogany Bar Counter & Beat 1 Cast Hangout Plaque -->
      <rect x="26" y="244" width="548" height="16" rx="6" fill="#92400E" stroke="#F59E0B" stroke-width="2"/>
      <rect x="34" y="260" width="532" height="72" rx="14" fill="#451A03" stroke="#B45309" stroke-width="2.4"/>
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 10).toFixed(1)})">
        <text x="300" y="290" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">久利生公平ら 東京地検城西支部 憩いの場</text>
        <text x="300" y="317" text-anchor="middle" fill="#FED7AA" font-size="15.5" font-weight="800">仕事終わりに集うシリーズ不可欠の名場面！</text>
      </g>

      <rect x="28" y="346" width="544" height="40" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">涼しい顔で何でも出すマスターの魔法の3文字！</text>
    </svg>`;
  });

  // 8. Tora ni Tsubasa: Winged Tiger Emblem & Scales of Justice ("Han Feizi" etymology!)
  window.registerScene('drama_toranitsubasa_scales', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const wingOpen = easeOutBack(b1);
    const flap = Math.sin(lt * 2.8) * 3.5;
    const balanceTilt = (1 - easeOutCubic(b0)) * 12 + Math.sin(lt * 1.8) * 1.6;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="toraBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#26102E"/><stop offset="100%" stop-color="#0B142C"/>
        </linearGradient>
        <linearGradient id="wingGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FEF08A"/><stop offset="100%" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="url(#toraBg)" stroke="#FFDA4D" stroke-width="3"/>

      <!-- Top Classical Source Banner -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="92" y="24" width="416" height="38" rx="19" fill="#9A3412" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="300" y="49" text-anchor="middle" fill="#FEF08A" font-size="17.5" font-weight="900">語源：中国戦国時代の法家『韓非子』</text>
      </g>

      <!-- Beat 1: Luminous Sweeping Golden Wings Unfurling from Center -->
      <g transform="translate(300,182)" opacity="${b1.toFixed(3)}">
        <!-- Left Wing -->
        <g transform="rotate(${(-flap).toFixed(1)}) scale(${(0.2 + 0.8 * wingOpen).toFixed(3)},1)">
          <path d="M-56 0 C-110 -58 -198 -68 -244 -28 C-196 -14 -162 4 -116 14 C-166 18 -204 34 -226 56 C-168 58 -110 46 -58 26 Z"
            fill="url(#wingGold)" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="2.5"/>
          <path d="M-74 2 Q-148 -24 -208 -16 M-76 14 Q-138 14 -190 36" fill="none" stroke="#9A3412" stroke-width="2.2" opacity="0.6"/>
        </g>
        <!-- Right Wing -->
        <g transform="rotate(${flap.toFixed(1)}) scale(${(0.2 + 0.8 * wingOpen).toFixed(3)},1)">
          <path d="M56 0 C110 -58 198 -68 244 -28 C196 -14 162 4 116 14 C166 18 204 34 226 56 C168 58 110 46 58 26 Z"
            fill="url(#wingGold)" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="2.5"/>
          <path d="M74 2 Q148 -24 208 -16 M76 14 Q138 14 190 36" fill="none" stroke="#9A3412" stroke-width="2.2" opacity="0.6"/>
        </g>
      </g>

      <!-- Scales of Justice Beam Crown -->
      <g transform="translate(300,104)" opacity="${b0.toFixed(3)}">
        <line x1="0" y1="-16" x2="0" y2="24" stroke="#FFDA4D" stroke-width="4"/>
        <g transform="rotate(${balanceTilt.toFixed(1)})">
          <line x1="-68" y1="0" x2="68" y2="0" stroke="#FFDA4D" stroke-width="4" stroke-linecap="round"/>
          <path d="M-82 22 Q-68 34 -54 22 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.8"/>
          <line x1="-68" y1="0" x2="-78" y2="22" stroke="#CBD5E1" stroke-width="1.6"/>
          <line x1="-68" y1="0" x2="-58" y2="22" stroke="#CBD5E1" stroke-width="1.6"/>
          <path d="M54 22 Q68 34 82 22 Z" fill="#FB7185" stroke="#FFFFFF" stroke-width="1.8"/>
          <line x1="68" y1="0" x2="58" y2="22" stroke="#CBD5E1" stroke-width="1.6"/>
          <line x1="68" y1="0" x2="78" y2="22" stroke="#CBD5E1" stroke-width="1.6"/>
        </g>
        <circle cx="0" cy="0" r="6" fill="#FFFFFF" stroke="#24231F" stroke-width="2"/>
      </g>

      <!-- Central Tiger Emblem Medallion -->
      <g transform="translate(300,188) scale(${(0.75 + 0.25 * easeOutBack(b0)).toFixed(3)})" opacity="${b0.toFixed(3)}">
        <circle cx="0" cy="0" r="62" fill="#1E1B4B" stroke="#FFDA4D" stroke-width="4.5"/>
        <circle cx="0" cy="0" r="52" fill="none" stroke="#FB923C" stroke-width="2.2" stroke-dasharray="8 6"/>
        <text x="0" y="18" text-anchor="middle" fill="#FFDA4D" font-size="54" font-weight="900">虎</text>
      </g>

      <!-- Bottom Split Equation Cards -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="28" y="262" width="232" height="68" rx="16" fill="rgba(76,18,40,0.94)" stroke="#FB7185" stroke-width="2.8"/>
        <text x="144" y="290" text-anchor="middle" fill="#FDA4AF" font-size="18" font-weight="900">強い力（虎）</text>
        <text x="144" y="316" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">女性たちの志と才能</text>
      </g>

      <circle cx="300" cy="296" r="22" fill="#FFDA4D" stroke="#24231F" stroke-width="3" opacity="${b1.toFixed(3)}"/>
      <text x="300" y="304" text-anchor="middle" fill="#24231F" font-size="24" font-weight="900" opacity="${b1.toFixed(3)}">＋</text>

      <g opacity="${b1.toFixed(3)}">
        <rect x="340" y="262" width="232" height="68" rx="16" fill="rgba(12,32,56,0.94)" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="456" y="290" text-anchor="middle" fill="#7DD3FC" font-size="18" font-weight="900">法の知識（翼）</text>
        <text x="456" y="316" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">社会へ羽ばたく武器！</text>
      </g>

      <rect x="28" y="346" width="544" height="40" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="2.8"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18" font-weight="900">「強い上にさらに強さが加わる」吉田恵里香の命名！</text>
    </svg>`;
  });
})();
