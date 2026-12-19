// Upgraded original bespoke SVG animations (octopus, moon, potato, carbon, umami)
// Now integrated with narration-beat synchronization via window.SCENE_UTILS
(function () {
  const { clamp, easeOutCubic, easeOutBack, beatProg } = window.SCENE_UTILS;

  window.registerScene('octopus_hero', (lt) => {
    const slowBob = Math.sin(lt * 2.4) * 6;
    const beat1 = 1 + 0.14 * Math.pow(Math.max(0, Math.sin(lt * 6.2)), 4);
    const beat2 = 1 + 0.14 * Math.pow(Math.max(0, Math.sin(lt * 6.2 + 0.8)), 4);
    return `<svg viewBox="0 0 600 370" width="100%" height="100%" style="display:block">
      <defs><radialGradient id="ocGlow" cx="50%" cy="46%" r="50%"><stop offset="0%" stop-color="#2DD4BF" stop-opacity="0.34"/><stop offset="100%" stop-color="#2DD4BF" stop-opacity="0"/></radialGradient></defs>
      <circle cx="300" cy="185" r="180" fill="url(#ocGlow)"/>
      <g transform="translate(0, ${(slowBob - 18).toFixed(1)})">
        <path d="M210 175 C200 85, 240 42, 300 42 C360 42, 400 85, 390 175 C386 208, 370 226, 354 236 C392 252, 434 276, 444 316 C450 340, 422 355, 404 334 C394 322, 396 296, 366 278 C374 314, 384 358, 358 378 C338 392, 316 372, 324 344 C328 326, 326 296, 312 278 C306 312, 306 364, 286 382 C266 396, 244 374, 256 344 C264 324, 272 296, 272 276 C244 294, 224 326, 206 344 C184 362, 158 340, 174 312 C188 286, 222 258, 248 236 C230 226, 214 208, 210 175 Z" fill="#F43F5E" stroke="#24231F" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="266" cy="202" r="15" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/><circle cx="270" cy="202" r="7" fill="#24231F"/>
        <circle cx="334" cy="202" r="15" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/><circle cx="330" cy="202" r="7" fill="#24231F"/>
        <g transform="translate(300,110) scale(${beat1.toFixed(3)})"><path d="M0 24 C-22 8,-34 -10,-20 -24 C-10 -34,0 -22,0 -14 C0 -22,10 -34,20 -24 C34 -10,22 8,0 24Z" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/></g>
        <g transform="translate(248,154) scale(${beat2.toFixed(3)})"><path d="M0 19 C-17 6,-26 -8,-15 -19 C-8 -26,0 -17,0 -11 C0 -17,8 -26,15 -19 C26 -8,17 6,0 19Z" fill="#38BDF8" stroke="#24231F" stroke-width="4"/></g>
        <g transform="translate(352,154) scale(${beat2.toFixed(3)})"><path d="M0 19 C-17 6,-26 -8,-15 -19 C-8 -26,0 -17,0 -11 C0 -17,8 -26,15 -19 C26 -8,17 6,0 19Z" fill="#38BDF8" stroke="#24231F" stroke-width="4"/></g>
      </g>
      <rect x="24" y="64" width="160" height="50" rx="14" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
      <text x="104" y="97" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">心臓 × 3！？</text>
      <rect x="420" y="114" width="152" height="50" rx="14" fill="#38BDF8" stroke="#24231F" stroke-width="4"/>
      <text x="496" y="147" text-anchor="middle" fill="#0A1E2E" font-size="22" font-weight="900">血は青色！</text>
    </svg>`;
  });

  window.registerScene('octopus_hearts', (lt, anim) => {
    const dashOff = -(lt * 44) % 32;
    const bMain = 1 + 0.12 * Math.pow(Math.max(0, Math.sin(lt * 6)), 4);
    const bGill = 1 + 0.14 * Math.pow(Math.max(0, Math.sin(lt * 6 + 1.0)), 4);
    const b1 = beatProg(anim, 1, 0);
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <path d="M192 94 C132 104, 114 148, 128 206" fill="none" stroke="#38BDF8" stroke-width="7" stroke-dasharray="12 9" stroke-dashoffset="${dashOff.toFixed(1)}" stroke-linecap="round"/>
      <path d="M408 94 C468 104, 486 148, 472 206" fill="none" stroke="#38BDF8" stroke-width="7" stroke-dasharray="12 9" stroke-dashoffset="${dashOff.toFixed(1)}" stroke-linecap="round"/>
      <path d="M258 282 L342 282" fill="none" stroke="#2DD4BF" stroke-width="7" stroke-dasharray="10 8" stroke-dashoffset="${(-dashOff).toFixed(1)}" stroke-linecap="round"/>
      <rect x="190" y="20" width="220" height="126" rx="22" fill="#173345" stroke="#FFDA4D" stroke-width="3.5"/>
      <g transform="translate(300,70) scale(${bMain.toFixed(3)})"><path d="M0 24 C-22 8,-34 -10,-20 -24 C-10 -34,0 -22,0 -14 C0 -22,10 -34,20 -24 C34 -10,22 8,0 24Z" fill="#FB7185" stroke="#FFF" stroke-width="3.5"/></g>
      <text x="300" y="128" text-anchor="middle" fill="#FFDA4D" font-size="22" font-weight="900">① 体心臓（全身へ）</text>
      <rect x="24" y="206" width="234" height="132" rx="22" fill="#143248" stroke="#38BDF8" stroke-width="3.5"/>
      <g transform="translate(141,254) scale(${bGill.toFixed(3)})"><path d="M0 21 C-19 7,-30 -9,-17 -21 C-8 -30,0 -19,0 -12 C0 -19,8 -30,17 -21 C30 -9,19 7,0 21Z" fill="#38BDF8" stroke="#FFF" stroke-width="3.5"/></g>
      <text x="141" y="308" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">② 左エラ心臓</text>
      <text x="141" y="329" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="700">左エラへ高圧送血</text>
      <rect x="342" y="206" width="234" height="132" rx="22" fill="#143248" stroke="#38BDF8" stroke-width="3.5"/>
      <g transform="translate(459,254) scale(${bGill.toFixed(3)})"><path d="M0 21 C-19 7,-30 -9,-17 -21 C-8 -30,0 -19,0 -12 C0 -19,8 -30,17 -21 C30 -9,19 7,0 21Z" fill="#38BDF8" stroke="#FFF" stroke-width="3.5"/></g>
      <text x="459" y="308" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">③ 右エラ心臓</text>
      <text x="459" y="329" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="700">右エラへ高圧送血</text>
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <rect x="146" y="356" width="308" height="42" rx="21" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">銅の「ヘモシアニン」で青い血！</text>
      </g>
    </svg>`;
  });

  window.registerScene('octopus_blood_compare', (lt, anim) => {
    const p1 = easeOutBack(beatProg(anim, 0, 0)), p2 = easeOutBack(beatProg(anim, 1, 0));
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <g transform="translate(150,205) scale(${(0.85 + 0.15 * p1).toFixed(3)}) translate(-150,-205)">
        <rect x="20" y="24" width="258" height="362" rx="26" fill="rgba(251,113,133,0.14)" stroke="#FB7185" stroke-width="4"/>
        <text x="149" y="72" text-anchor="middle" fill="#FDA4AF" font-size="24" font-weight="900">人間の血液</text>
        <path d="M149 98 C149 98, 108 148, 108 176 A41 41 0 1 0 190 176 C190 148, 149 98, 149 98Z" fill="#EF4444" stroke="#FFF" stroke-width="4"/>
        <text x="149" y="182" text-anchor="middle" fill="#FFF" font-size="28" font-weight="900">Fe</text>
        <text x="149" y="256" text-anchor="middle" fill="#FFF" font-size="24" font-weight="900">鉄（ヘモグロビン）</text>
        <rect x="52" y="280" width="194" height="42" rx="12" fill="rgba(255,255,255,0.14)"/>
        <text x="149" y="308" text-anchor="middle" fill="#FFE4E6" font-size="20" font-weight="800">酸素運搬：高効率</text>
        <text x="149" y="356" text-anchor="middle" fill="#FCA5A5" font-size="21" font-weight="800">心臓 1つで十分</text>
      </g>
      <circle cx="300" cy="205" r="28" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <text x="300" y="213" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">VS</text>
      <g transform="translate(450,205) scale(${(0.85 + 0.15 * p2).toFixed(3)}) translate(-450,-205)" opacity="${(0.35 + 0.65 * clamp(p2, 0, 1)).toFixed(3)}">
        <rect x="322" y="24" width="258" height="362" rx="26" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" stroke-width="4"/>
        <text x="451" y="72" text-anchor="middle" fill="#7DD3FC" font-size="24" font-weight="900">タコの血液</text>
        <path d="M451 98 C451 98, 410 148, 410 176 A41 41 0 1 0 492 176 C492 148, 451 98, 451 98Z" fill="#0EA5E9" stroke="#FFF" stroke-width="4"/>
        <text x="451" y="182" text-anchor="middle" fill="#FFF" font-size="28" font-weight="900">Cu</text>
        <text x="451" y="256" text-anchor="middle" fill="#FFF" font-size="23" font-weight="900">銅（ヘモシアニン）</text>
        <rect x="348" y="280" width="206" height="42" rx="12" fill="rgba(56,189,248,0.28)"/>
        <text x="451" y="308" text-anchor="middle" fill="#E0F2FE" font-size="20" font-weight="800">冷たい海に強い！</text>
        <text x="451" y="356" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">心臓 3つで高圧送血</text>
      </g>
    </svg>`;
  });

  window.registerScene('moon_hero', (lt) => {
    const slowBob = Math.sin(lt * 2.4) * 6;
    const ang = lt * 0.9;
    const mx = 300 + Math.cos(ang) * 145, my = 185 + Math.sin(ang) * 105;
    return `<svg viewBox="0 0 600 370" width="100%" height="100%" style="display:block">
      <defs><radialGradient id="moonGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.45"/><stop offset="100%" stop-color="#FFDA4D" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="300" cy="185" rx="145" ry="105" fill="none" stroke="rgba(129,140,248,0.45)" stroke-width="3" stroke-dasharray="10 8"/>
      <circle cx="300" cy="185" r="135" fill="url(#moonGlow)"/>
      <g transform="translate(0,${slowBob.toFixed(1)})">
        <circle cx="300" cy="185" r="90" fill="#FFDA4D" stroke="#24231F" stroke-width="5"/>
        <circle cx="270" cy="160" r="20" fill="#F2C230"/><circle cx="330" cy="172" r="15" fill="#F2C230"/>
        <circle cx="290" cy="218" r="24" fill="#F2C230"/><circle cx="336" cy="222" r="10" fill="#E5B01F"/>
      </g>
      <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="19" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>
      <rect x="28" y="30" width="194" height="54" rx="16" fill="rgba(129,140,248,0.28)" stroke="#818CF8" stroke-width="3"/>
      <text x="125" y="65" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">公転 27.3日</text>
      <rect x="378" y="286" width="198" height="54" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <text x="477" y="321" text-anchor="middle" fill="#24231F" font-size="23" font-weight="900">満月 29.5日！</text>
    </svg>`;
  });

  window.registerScene('moon_orbit', (lt, anim) => {
    const p1 = beatProg(anim, 0, 0), p2 = beatProg(anim, 1, 0);
    const e1x = 205, e1y = 260, e2x = 410, e2y = 165;
    const ex = e1x + (e2x - e1x) * easeOutCubic(p1), ey = e1y + (e2y - e1y) * easeOutCubic(p1);
    const rMoon = 78;
    const baseAngle = Math.atan2(e1y - 345, e1x - 65), targetAngle = Math.atan2(e2y - 345, e2x - 65);
    const moonAngle = baseAngle + p1 * Math.PI * 2 + easeOutCubic(p2) * (targetAngle - baseAngle + 0.48);
    const mx = ex + Math.cos(moonAngle) * rMoon, my = ey + Math.sin(moonAngle) * rMoon;
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <circle cx="66" cy="342" r="56" fill="#FB923C" stroke="#FFDA4D" stroke-width="5"/>
      <text x="66" y="349" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">太陽</text>
      <line x1="112" y1="312" x2="275" y2="215" stroke="rgba(255,218,77,0.3)" stroke-width="3" stroke-dasharray="8 8"/>
      <line x1="115" y1="322" x2="500" y2="122" stroke="rgba(255,218,77,0.5)" stroke-width="3" stroke-dasharray="8 8"/>
      <path d="M180 280 Q290 205 460 148" fill="none" stroke="#38BDF8" stroke-width="4" stroke-dasharray="10 7"/>
      <circle cx="${e1x}" cy="${e1y}" r="20" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="${e1x}" y="${e1y + 44}" text-anchor="middle" fill="#93C5FD" font-size="18" font-weight="800">0日目（満月）</text>
      <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="${rMoon}" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="2.5"/>
      <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="24" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>
      <text x="${ex.toFixed(1)}" y="${(ey + 6).toFixed(1)}" text-anchor="middle" fill="#0A1E2E" font-size="17" font-weight="900">地球</text>
      <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="16" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <rect x="24" y="20" width="256" height="66" rx="16" fill="rgba(129,140,248,0.24)" stroke="#818CF8" stroke-width="3"/>
      <text x="152" y="50" text-anchor="middle" fill="#C7D2FE" font-size="18" font-weight="800">地球1周（恒星月）</text>
      <text x="152" y="76" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">約 27.3 日</text>
      <rect x="304" y="20" width="274" height="66" rx="16" fill="${p2 > 0.15 ? '#FFDA4D' : 'rgba(255,218,77,0.2)'}" stroke="#FFDA4D" stroke-width="3"/>
      <text x="441" y="50" text-anchor="middle" fill="${p2 > 0.15 ? '#24231F' : '#FFDA4D'}" font-size="18" font-weight="800">地球を追いかけて ＋2.2日</text>
      <text x="441" y="76" text-anchor="middle" fill="${p2 > 0.15 ? '#24231F' : '#FFFFFF'}" font-size="24" font-weight="900">満月まで 約 29.5 日！</text>
    </svg>`;
  });

  window.registerScene('moon_calendar', (lt, anim) => {
    const a1 = beatProg(anim, 0, 0), a2 = beatProg(anim, 1, 0);
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="20" y="14" width="560" height="104" rx="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="2.5"/>
      <circle cx="90" cy="58" r="24" fill="#1E293B" stroke="#94A3B8" stroke-width="3"/><text x="90" y="104" text-anchor="middle" fill="#CBD5E1" font-size="17" font-weight="800">新月</text>
      <circle cx="230" cy="58" r="24" fill="#1E293B" stroke="#FFDA4D" stroke-width="3"/><path d="M230 34 A24 24 0 0 1 230 82 Z" fill="#FFDA4D"/><text x="230" y="104" text-anchor="middle" fill="#CBD5E1" font-size="17" font-weight="800">上弦</text>
      <circle cx="370" cy="58" r="26" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="3"/><text x="370" y="104" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">満月</text>
      <circle cx="510" cy="58" r="24" fill="#1E293B" stroke="#FFDA4D" stroke-width="3"/><path d="M510 34 A24 24 0 0 0 510 82 Z" fill="#FFDA4D"/><text x="510" y="104" text-anchor="middle" fill="#CBD5E1" font-size="17" font-weight="800">下弦</text>
      <g opacity="${a1.toFixed(3)}">
        <rect x="20" y="140" width="560" height="118" rx="22" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
        <rect x="38" y="158" width="136" height="82" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="106" y="196" text-anchor="middle" fill="#24231F" font-size="24" font-weight="900">29 / 30</text>
        <text x="106" y="224" text-anchor="middle" fill="#24231F" font-size="17" font-weight="800">小の月・大の月</text>
        <text x="194" y="190" fill="#24231F" font-size="24" font-weight="900">旧暦は29日と30日を交互に！</text>
        <text x="194" y="226" fill="#57534E" font-size="19" font-weight="700">12か月≒354日→数年ごとに閏月で調整</text>
      </g>
      <g opacity="${a2.toFixed(3)}">
        <rect x="20" y="278" width="560" height="114" rx="22" fill="rgba(129,140,248,0.22)" stroke="#818CF8" stroke-width="3.5"/>
        <text x="300" y="328" text-anchor="middle" fill="#FFDA4D" font-size="38" font-weight="900">MOON  ➔  MONTH</text>
        <text x="300" y="366" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="800">英語の「月（Month）」も月（Moon）が語源！</text>
      </g>
    </svg>`;
  });

  window.registerScene('moon_variation', (lt) => {
    const wave = 0.5 + 0.5 * Math.sin(lt * 2.2);
    const val = (29.3 + wave * 0.5).toFixed(1), markerX = 95 + wave * 410;
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <ellipse cx="300" cy="126" rx="215" ry="74" fill="none" stroke="rgba(255,218,77,0.45)" stroke-width="4" stroke-dasharray="10 8"/>
      <circle cx="242" cy="126" r="24" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>
      <text x="242" y="132" text-anchor="middle" fill="#0D1226" font-size="16" font-weight="900">地球</text>
      <circle cx="${(300 + Math.cos(lt * 2.2) * 215).toFixed(1)}" cy="${(126 + Math.sin(lt * 2.2) * 74).toFixed(1)}" r="17" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="36" text-anchor="middle" fill="#C7D2FE" font-size="21" font-weight="800">楕円軌道で公転スピードが微妙に変化</text>
      <rect x="44" y="232" width="512" height="154" rx="24" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
      <text x="300" y="276" text-anchor="middle" fill="#24231F" font-size="27" font-weight="900">満月の間隔は <tspan fill="#D97706">${val}日</tspan>（平均 29.53日）</text>
      <rect x="95" y="306" width="410" height="22" rx="11" fill="#E5E7EB" stroke="#24231F" stroke-width="2.5"/>
      <rect x="95" y="306" width="${(markerX - 95).toFixed(1)}" height="22" rx="11" fill="#FFDA4D"/>
      <circle cx="${markerX.toFixed(1)}" cy="317" r="16" fill="#24231F" stroke="#FFDA4D" stroke-width="4"/>
      <text x="95" y="360" text-anchor="middle" fill="#57534E" font-size="20" font-weight="900">約29.3日</text>
      <text x="300" y="360" text-anchor="middle" fill="#D97706" font-size="20" font-weight="900">平均 29.5日</text>
      <text x="505" y="360" text-anchor="middle" fill="#57534E" font-size="20" font-weight="900">約29.8日</text>
    </svg>`;
  });

  window.registerScene('potato_hero', (lt) => {
    const slowBob = Math.sin(lt * 2.4) * 6;
    return `<svg viewBox="0 0 600 370" width="100%" height="100%" style="display:block">
      <rect x="24" y="168" width="552" height="180" rx="24" fill="#5C3A21" stroke="#24231F" stroke-width="4"/>
      <rect x="24" y="168" width="552" height="24" fill="#34D399" stroke="#24231F" stroke-width="3"/>
      <path d="M300 168 L300 62" stroke="#10B981" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="255" cy="98" rx="44" ry="20" transform="rotate(-24 255 98)" fill="#34D399" stroke="#24231F" stroke-width="3.5"/>
      <ellipse cx="346" cy="86" rx="44" ry="20" transform="rotate(24 346 86)" fill="#34D399" stroke="#24231F" stroke-width="3.5"/>
      <path d="M300 168 C300 228, 240 232, 210 264" fill="none" stroke="#FDE68A" stroke-width="8" stroke-linecap="round"/>
      <path d="M300 168 C300 228, 360 232, 392 268" fill="none" stroke="#FDE68A" stroke-width="8" stroke-linecap="round"/>
      <g transform="translate(0,${(slowBob * 0.4).toFixed(1)})">
        <ellipse cx="204" cy="278" rx="74" ry="48" fill="#D9A05B" stroke="#24231F" stroke-width="5"/>
        <circle cx="176" cy="268" r="6" fill="#78350F"/><circle cx="218" cy="260" r="5" fill="#78350F"/><circle cx="232" cy="292" r="6" fill="#78350F"/>
        <ellipse cx="394" cy="282" rx="82" ry="50" fill="#E3AE68" stroke="#24231F" stroke-width="5"/>
        <circle cx="366" cy="272" r="6" fill="#78350F"/><circle cx="412" cy="266" r="6" fill="#78350F"/><circle cx="430" cy="298" r="5" fill="#78350F"/>
      </g>
      <rect x="44" y="34" width="166" height="50" rx="14" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
      <text x="127" y="67" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">根じゃない！？</text>
      <rect x="392" y="34" width="166" height="50" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <text x="475" y="67" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">正体は「茎」</text>
    </svg>`;
  });

  window.registerScene('potato_compare', (lt, anim) => {
    const s1 = easeOutBack(beatProg(anim, 0, 0)), s2 = easeOutBack(beatProg(anim, 1, 0));
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <g transform="translate(150,205) scale(${(0.86 + 0.14 * s1).toFixed(3)}) translate(-150,-205)">
        <rect x="18" y="18" width="262" height="372" rx="24" fill="rgba(52,211,153,0.16)" stroke="#34D399" stroke-width="4"/>
        <text x="149" y="64" text-anchor="middle" fill="#FFFFFF" font-size="27" font-weight="900">ジャガイモ</text>
        <rect x="85" y="80" width="128" height="40" rx="20" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="149" y="108" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">茎（塊茎）</text>
        <ellipse cx="149" cy="204" rx="84" ry="54" fill="#DFA760" stroke="#24231F" stroke-width="4"/>
        <circle cx="112" cy="190" r="6" fill="#78350F"/><path d="M112 190 q-10 -18 4 -26" fill="none" stroke="#34D399" stroke-width="5" stroke-linecap="round"/>
        <circle cx="176" cy="182" r="6" fill="#78350F"/><path d="M176 182 q10 -18 22 -14" fill="none" stroke="#34D399" stroke-width="5" stroke-linecap="round"/>
        <text x="149" y="294" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">くぼみ＝茎の「節」</text>
        <text x="149" y="332" text-anchor="middle" fill="#E2E8F0" font-size="19" font-weight="700">節から芽が出るのが</text>
        <text x="149" y="358" text-anchor="middle" fill="#E2E8F0" font-size="19" font-weight="700">「茎」の決定的証拠！</text>
      </g>
      <g transform="translate(450,205) scale(${(0.86 + 0.14 * s2).toFixed(3)}) translate(-450,-205)" opacity="${(0.35 + 0.65 * clamp(s2, 0, 1)).toFixed(3)}">
        <rect x="320" y="18" width="262" height="372" rx="24" fill="rgba(244,114,182,0.14)" stroke="#F472B6" stroke-width="4"/>
        <text x="451" y="64" text-anchor="middle" fill="#FFFFFF" font-size="27" font-weight="900">サツマイモ</text>
        <rect x="387" y="80" width="128" height="40" rx="20" fill="#F472B6" stroke="#24231F" stroke-width="3"/>
        <text x="451" y="108" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">根（塊根）</text>
        <path d="M366 204 C390 156, 512 156, 536 204 C512 252, 390 252, 366 204 Z" fill="#BE185D" stroke="#24231F" stroke-width="4"/>
        <path d="M366 204 L344 214 M536 204 L558 194" stroke="#FBCFE8" stroke-width="4" stroke-linecap="round"/>
        <text x="451" y="294" text-anchor="middle" fill="#FBCFE8" font-size="21" font-weight="900">根が肥大したもの</text>
        <text x="451" y="332" text-anchor="middle" fill="#E2E8F0" font-size="19" font-weight="700">同じ土の中のイモでも</text>
        <text x="451" y="358" text-anchor="middle" fill="#E2E8F0" font-size="19" font-weight="700">植物の器官が別モノ！</text>
      </g>
    </svg>`;
  });

  window.registerScene('potato_solanine', (lt, anim) => {
    const glow = 0.6 + 0.4 * Math.sin(lt * 5);
    const b1 = beatProg(anim, 1, 0);
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <circle cx="96" cy="72" r="40" fill="#FFDA4D"/>
      <line x1="138" y1="98" x2="215" y2="146" stroke="#FFDA4D" stroke-width="6" stroke-dasharray="10 8" opacity="${glow.toFixed(2)}"/>
      <line x1="118" y1="120" x2="188" y2="176" stroke="#FFDA4D" stroke-width="6" stroke-dasharray="10 8" opacity="${glow.toFixed(2)}"/>
      <ellipse cx="290" cy="182" rx="110" ry="68" fill="#D9A05B" stroke="#24231F" stroke-width="5"/>
      <path d="M188 164 C205 112, 322 104, 355 138 C320 158, 240 164, 188 164 Z" fill="#4ADE80" opacity="0.88"/>
      <path d="M235 128 q-12 -24 6 -34" fill="none" stroke="#22C55E" stroke-width="7" stroke-linecap="round"/>
      <rect x="398" y="90" width="186" height="98" rx="18" fill="#DC2626" stroke="#FFFFFF" stroke-width="3.5"/>
      <text x="491" y="130" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">⚠ 天然毒素</text>
      <text x="491" y="164" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">ソラニン・チャコニン</text>
      <g opacity="${(0.3 + 0.7 * b1).toFixed(3)}">
        <rect x="24" y="278" width="552" height="112" rx="22" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
        <text x="300" y="320" text-anchor="middle" fill="#DC2626" font-size="24" font-weight="900">加熱しても分解されにくい！</text>
        <text x="300" y="360" text-anchor="middle" fill="#24231F" font-size="22" font-weight="800">✓ 暗い場所で保存　✓ 芽と緑の皮は厚く除去</text>
      </g>
    </svg>`;
  });

  window.registerScene('potato_origin', (lt, anim) => {
    const p = beatProg(anim, 1, 0);
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <path d="M115 156 Q135 230 198 230" fill="none" stroke="#FFDA4D" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>
      <path d="M408 230 Q475 230 493 154" fill="none" stroke="#FFDA4D" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/>
      <rect x="20" y="48" width="196" height="108" rx="20" fill="#1A3628" stroke="#34D399" stroke-width="3.5"/>
      <text x="118" y="90" text-anchor="middle" fill="#34D399" font-size="20" font-weight="900">① 原産地</text>
      <text x="118" y="128" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="900">南米アンデス</text>
      <rect x="192" y="176" width="218" height="110" rx="20" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <text x="301" y="216" text-anchor="middle" fill="#92400E" font-size="20" font-weight="900">② 江戸時代の経由地</text>
      <text x="301" y="250" text-anchor="middle" fill="#24231F" font-size="28" font-weight="900">ジャガタラ</text>
      <text x="301" y="274" text-anchor="middle" fill="#57534E" font-size="17" font-weight="800">（現・ジャカルタ）</text>
      <rect x="398" y="48" width="184" height="108" rx="20" fill="#FFFDF7" stroke="#24231F" stroke-width="4" opacity="${(0.35 + 0.65 * p).toFixed(2)}"/>
      <text x="490" y="90" text-anchor="middle" fill="#D97706" font-size="20" font-weight="900">③ 日本へ伝来</text>
      <text x="490" y="126" text-anchor="middle" fill="#24231F" font-size="24" font-weight="900">オランダ船</text>
      <rect x="34" y="318" width="532" height="68" rx="18" fill="rgba(15,23,42,0.85)" stroke="#FFDA4D" stroke-width="3"/>
      <text x="300" y="361" text-anchor="middle" fill="#FFDA4D" font-size="27" font-weight="900">ジャガタライモ ➔ ジャガイモ！</text>
    </svg>`;
  });

  window.registerScene('carbon_hero', (lt) => {
    const slowBob = Math.sin(lt * 2.4) * 6;
    const shimmer = 0.55 + 0.45 * Math.sin(lt * 5.5);
    return `<svg viewBox="0 0 600 370" width="100%" height="100%" style="display:block">
      <g transform="translate(0,${(slowBob - 14).toFixed(1)})">
        <polygon points="155,88 235,88 268,142 195,248 122,142" fill="#38BDF8" stroke="#FFFFFF" stroke-width="4.5" stroke-linejoin="round"/>
        <polyline points="122,142 268,142" stroke="#E0F2FE" stroke-width="3"/>
        <polyline points="155,88 170,142 195,248 220,142 235,88" fill="none" stroke="#E0F2FE" stroke-width="3"/>
        <circle cx="152" cy="78" r="10" fill="#FFDA4D" opacity="${shimmer.toFixed(2)}"/>
        <text x="195" y="290" text-anchor="middle" fill="#7DD3FC" font-size="25" font-weight="900">ダイヤモンド</text>
      </g>
      <circle cx="300" cy="162" r="32" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <text x="300" y="175" text-anchor="middle" fill="#24231F" font-size="38" font-weight="900">=</text>
      <g transform="translate(0,${(-slowBob - 14).toFixed(1)})">
        <g transform="translate(415,162) rotate(-32)">
          <rect x="-24" y="-88" width="48" height="140" rx="6" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
          <rect x="-24" y="-88" width="48" height="24" rx="4" fill="#F472B6" stroke="#24231F" stroke-width="4"/>
          <polygon points="-24,52 24,52 0,100" fill="#FDE68A" stroke="#24231F" stroke-width="4"/>
          <polygon points="-10,80 10,80 0,100" fill="#1F2937"/>
        </g>
        <text x="425" y="290" text-anchor="middle" fill="#CBD5E1" font-size="25" font-weight="900">鉛筆の芯（黒鉛）</text>
      </g>
      <rect x="72" y="308" width="456" height="50" rx="16" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
      <text x="300" y="341" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">成分はどちらも 100% 同じ炭素（C）！</text>
    </svg>`;
  });

  window.registerScene('carbon_structure', (lt) => {
    const slide = Math.sin(lt * 2.8) * 16;
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="272" height="376" rx="24" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="3.5"/>
      <text x="152" y="58" text-anchor="middle" fill="#7DD3FC" font-size="25" font-weight="900">ダイヤモンド</text>
      <text x="152" y="86" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="700">正四面体の3D立体結合</text>
      <g stroke="#7DD3FC" stroke-width="4">
        <line x1="152" y1="124" x2="104" y2="176"/><line x1="152" y1="124" x2="200" y2="176"/><line x1="152" y1="124" x2="152" y2="196"/>
        <line x1="104" y1="176" x2="152" y2="196"/><line x1="200" y1="176" x2="152" y2="196"/><line x1="104" y1="176" x2="72" y2="236"/>
        <line x1="104" y1="176" x2="132" y2="246"/><line x1="200" y1="176" x2="232" y2="236"/><line x1="200" y1="176" x2="172" y2="246"/>
        <line x1="152" y1="196" x2="132" y2="246"/><line x1="152" y1="196" x2="172" y2="246"/><line x1="72" y1="236" x2="132" y2="246"/><line x1="172" y1="246" x2="232" y2="236"/>
      </g>
      <g fill="#38BDF8" stroke="#FFFFFF" stroke-width="3">
        <circle cx="152" cy="124" r="11"/><circle cx="104" cy="176" r="11"/><circle cx="200" cy="176" r="11"/>
        <circle cx="152" cy="196" r="12" fill="#FFDA4D"/><circle cx="72" cy="236" r="10"/><circle cx="132" cy="246" r="11"/><circle cx="172" cy="246" r="11"/><circle cx="232" cy="236" r="10"/>
      </g>
      <rect x="44" y="298" width="216" height="68" rx="14" fill="rgba(255,255,255,0.12)"/>
      <text x="152" y="328" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">全方向にガッチリ結合</text>
      <text x="152" y="354" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="700">→ 地球最高クラスの硬さ</text>
      <rect x="312" y="16" width="272" height="376" rx="24" fill="rgba(167,139,250,0.14)" stroke="#A78BFA" stroke-width="3.5"/>
      <text x="448" y="58" text-anchor="middle" fill="#DDD6FE" font-size="25" font-weight="900">黒鉛（グラファイト）</text>
      <text x="448" y="86" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="700">六角形シートの層状構造</text>
      <g transform="translate(${slide.toFixed(1)},0)"><polygon points="364,142 406,126 488,126 530,142 488,158 406,158" fill="rgba(167,139,250,0.45)" stroke="#E9D5FF" stroke-width="3"/></g>
      <line x1="418" y1="160" x2="418" y2="188" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="4 4"/>
      <line x1="478" y1="160" x2="478" y2="188" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="4 4"/>
      <g transform="translate(${(-slide * 0.7).toFixed(1)},0)"><polygon points="364,200 406,184 488,184 530,200 488,216 406,216" fill="rgba(167,139,250,0.45)" stroke="#E9D5FF" stroke-width="3"/></g>
      <line x1="418" y1="218" x2="418" y2="246" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="4 4"/>
      <line x1="478" y1="218" x2="478" y2="246" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="4 4"/>
      <g transform="translate(${(slide * 0.5).toFixed(1)},0)"><polygon points="364,258 406,242 488,242 530,258 488,274 406,274" fill="rgba(167,139,250,0.45)" stroke="#E9D5FF" stroke-width="3"/></g>
      <rect x="340" y="298" width="216" height="68" rx="14" fill="rgba(255,255,255,0.12)"/>
      <text x="448" y="328" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">層同士がズルッと滑る</text>
      <text x="448" y="354" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="700">→ 剥がれて紙に書ける！</text>
    </svg>`;
  });

  window.registerScene('carbon_mantle', (lt, anim) => {
    const rise = easeOutCubic(beatProg(anim, 1, 0));
    const dy = 310 - rise * 235;
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs><linearGradient id="magmaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B91C1C"/><stop offset="100%" stop-color="#7F1D1D"/></linearGradient></defs>
      <rect x="20" y="22" width="560" height="72" rx="16" fill="#0EA5E9" stroke="#24231F" stroke-width="3"/>
      <rect x="20" y="94" width="560" height="76" fill="#78350F" stroke="#24231F" stroke-width="3"/>
      <rect x="20" y="170" width="560" height="214" rx="16" fill="url(#magmaGrad)" stroke="#24231F" stroke-width="3"/>
      <path d="M322 368 L332 94 L356 94 L366 368 Z" fill="rgba(255,218,77,0.34)"/>
      <text x="44" y="66" fill="#FFFFFF" font-size="22" font-weight="900">地表（私たちの世界）</text>
      <text x="44" y="140" fill="#FDE68A" font-size="22" font-weight="900">地殻（地下 〜50km）</text>
      <text x="44" y="226" fill="#FFDA4D" font-size="23" font-weight="900">マントル深部</text>
      <text x="44" y="266" fill="#FFFFFF" font-size="26" font-weight="900">地下 150km 以上！</text>
      <text x="44" y="304" fill="#FECACA" font-size="21" font-weight="800">約1000℃以上 × 超高圧</text>
      <text x="44" y="346" fill="#FDE68A" font-size="18" font-weight="800">火山活動で一気に地表へ上昇</text>
      <g transform="translate(344,${dy.toFixed(1)})"><polygon points="-16,-11 16,-11 25,4 0,28 -25,4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3.5"/></g>
      <rect x="394" y="218" width="170" height="132" rx="18" fill="rgba(15,23,42,0.82)" stroke="#38BDF8" stroke-width="3"/>
      <text x="479" y="260" text-anchor="middle" fill="#7DD3FC" font-size="21" font-weight="900">極限の圧縮</text>
      <text x="479" y="296" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="800">炭素原子が</text>
      <text x="479" y="328" text-anchor="middle" fill="#FFDA4D" font-size="20" font-weight="900">ダイヤへ変身！</text>
    </svg>`;
  });

  window.registerScene('carbon_graphene', (lt, anim) => {
    const lift = easeOutCubic(beatProg(anim, 0, 0));
    const b1 = beatProg(anim, 1, 0);
    const topY = 184 - lift * 76;
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <polygon points="105,248 185,220 355,220 435,248 355,276 185,276" fill="#334155" stroke="#94A3B8" stroke-width="3"/>
      <polygon points="105,218 185,190 355,190 435,218 355,246 185,246" fill="#475569" stroke="#CBD5E1" stroke-width="3"/>
      <g transform="translate(0,${(topY - 184).toFixed(1)})">
        <polygon points="105,184 185,156 355,156 435,184 355,212 185,212" fill="rgba(56,189,248,0.45)" stroke="#38BDF8" stroke-width="4"/>
        <rect x="64" y="98" width="412" height="46" rx="14" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/>
        <text x="270" y="129" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">原子1個分のシート「グラフェン」</text>
      </g>
      <rect x="462" y="136" width="118" height="74" rx="16" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="3"/>
      <text x="521" y="168" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">1層だけ</text>
      <text x="521" y="196" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">剥がす！</text>
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <rect x="24" y="298" width="552" height="92" rx="22" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
        <circle cx="82" cy="344" r="30" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="82" y="353" text-anchor="middle" fill="#24231F" font-size="26" font-weight="900">★</text>
        <text x="128" y="335" fill="#B45309" font-size="22" font-weight="900">2010年 ノーベル物理学賞</text>
        <text x="128" y="369" fill="#24231F" font-size="22" font-weight="800">極めて丈夫で電気も通す夢の次世代素材</text>
      </g>
    </svg>`;
  });

  window.registerScene('umami_hero', (lt) => {
    const steam = Math.sin(lt * 3.5) * 8;
    return `<svg viewBox="0 0 600 370" width="100%" height="100%" style="display:block">
      <path d="M235 148 Q${(220 + steam).toFixed(1)} 104 242 60" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="7" stroke-linecap="round"/>
      <path d="M300 138 Q${(316 - steam).toFixed(1)} 90 295 44" fill="none" stroke="rgba(255,218,77,0.75)" stroke-width="8" stroke-linecap="round"/>
      <path d="M365 148 Q${(350 + steam).toFixed(1)} 104 372 60" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="7" stroke-linecap="round"/>
      <path d="M135 180 L465 180 C455 282, 395 322, 300 322 C205 322, 145 282, 135 180 Z" fill="#B91C1C" stroke="#24231F" stroke-width="5"/>
      <ellipse cx="300" cy="180" rx="165" ry="30" fill="#FDE68A" stroke="#24231F" stroke-width="5"/>
      <rect x="242" y="156" width="62" height="34" rx="8" fill="#FFFDF7" stroke="#24231F" stroke-width="3.5"/>
      <path d="M312 170 Q368 150 416 182 Q362 196 312 170 Z" fill="#15803D" stroke="#24231F" stroke-width="3"/>
      <rect x="236" y="320" width="128" height="22" rx="8" fill="#7F1D1D" stroke="#24231F" stroke-width="4"/>
      <rect x="172" y="232" width="256" height="56" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <text x="300" y="269" text-anchor="middle" fill="#24231F" font-size="28" font-weight="900">UMAMI ＝ うま味</text>
    </svg>`;
  });

  window.registerScene('umami_five_tastes', (lt, anim) => {
    const pop5 = easeOutBack(beatProg(anim, 1, 0));
    const nodes = [
      { x: 130, y: 112, label: '甘味', sub: 'Sweet', col: '#F472B6' },
      { x: 470, y: 112, label: '塩味', sub: 'Salty', col: '#38BDF8' },
      { x: 130, y: 298, label: '酸味', sub: 'Sour', col: '#A3E635' },
      { x: 470, y: 298, label: '苦味', sub: 'Bitter', col: '#C084FC' }
    ];
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <line x1="130" y1="112" x2="470" y2="112" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>
      <line x1="130" y1="298" x2="470" y2="298" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>
      <line x1="130" y1="112" x2="130" y2="298" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>
      <line x1="470" y1="112" x2="470" y2="298" stroke="rgba(255,255,255,0.22)" stroke-width="3"/>
      ${nodes.map(n => `
        <circle cx="${n.x}" cy="${n.y}" r="54" fill="rgba(255,255,255,0.12)" stroke="${n.col}" stroke-width="4"/>
        <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#FFFFFF" font-size="27" font-weight="900">${n.label}</text>
        <text x="${n.x}" y="${n.y + 28}" text-anchor="middle" fill="${n.col}" font-size="16" font-weight="800">${n.sub}</text>
      `).join('')}
      <g transform="translate(300,205) scale(${(0.35 + 0.65 * pop5).toFixed(3)})">
        <circle cx="0" cy="0" r="96" fill="rgba(255,218,77,0.22)"/>
        <circle cx="0" cy="0" r="78" fill="#FFDA4D" stroke="#24231F" stroke-width="5"/>
        <text x="0" y="-14" text-anchor="middle" fill="#92400E" font-size="18" font-weight="900">第5の基本味</text>
        <text x="0" y="20" text-anchor="middle" fill="#24231F" font-size="34" font-weight="900">うま味</text>
        <text x="0" y="46" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">UMAMI</text>
      </g>
    </svg>`;
  });
})();
