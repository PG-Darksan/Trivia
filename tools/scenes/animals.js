// Bespoke animated SVG scenes for category: animals
// All scenes are smoothly animated with `lt` and synchronized with narration lines via `beatProg`.
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Giraffe Neck Vertebrae: Human 7 tiny vertebrae vs Giraffe 7 giant 30cm vertebrae
  window.registerScene('giraffe_vertebrae', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const stretch = 0.45 + 0.55 * easeOutCubic(b1);
    const pulse = 0.5 + 0.5 * Math.sin(lt * 3.4);

    // 7 tiny human vertebrae
    let humanBones = '';
    for (let i = 0; i < 7; i++) {
      const y = 148 + i * 15;
      humanBones += `<rect x="118" y="${y}" width="32" height="11" rx="4" fill="#FFFDF7" stroke="#24231F" stroke-width="2"/>
        <text x="164" y="${y + 10}" fill="#94A3B8" font-size="11.5" font-weight="800">${i + 1}</text>`;
    }

    // 7 huge giraffe vertebrae stretching smoothly on beat 1
    let giraffeBones = '';
    const gStart = 90;
    const stepH = 22 + 12 * stretch;
    for (let i = 0; i < 7; i++) {
      const y = gStart + i * stepH;
      const bh = stepH - 5;
      const isHighlight = i === 3;
      giraffeBones += `<rect x="372" y="${y.toFixed(1)}" width="44" height="${bh.toFixed(1)}" rx="8" fill="${isHighlight && b1 > 0.3 ? '#FFDA4D' : '#FEF3C7'}" stroke="#24231F" stroke-width="2.6"/>
        <circle cx="394" cy="${(y + bh / 2).toFixed(1)}" r="9" fill="rgba(180,83,9,0.2)"/>
        <text x="394" y="${(y + bh / 2 + 4.5).toFixed(1)}" text-anchor="middle" fill="#24231F" font-size="13.5" font-weight="900">${i + 1}</text>`;
    }
    const gMidY = gStart + 3 * stepH;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left: Human -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="18" y="16" width="232" height="328" rx="22" fill="rgba(14,28,44,0.9)" stroke="#38BDF8" stroke-width="3"/>
        <rect x="44" y="28" width="180" height="32" rx="16" fill="#38BDF8"/>
        <text x="134" y="50" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">人間：頸椎 7個</text>
        <!-- Head & shoulders silhouette -->
        <circle cx="134" cy="112" r="28" fill="rgba(56,189,248,0.2)" stroke="#7DD3FC" stroke-width="2.5"/>
        <path d="M84 282 C88 256 112 250 134 250 C156 250 180 256 184 282 Z" fill="rgba(56,189,248,0.2)" stroke="#7DD3FC" stroke-width="2.5"/>
        ${humanBones}
        <rect x="48" y="294" width="172" height="36" rx="12" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2"/>
        <text x="134" y="318" text-anchor="middle" fill="#E0F2FE" font-size="16.5" font-weight="900">1個 約1.5〜2cm</text>
      </g>

      <!-- Center equals badge -->
      <g transform="translate(274,176) scale(${(0.85 + 0.15 * easeOutBack(b0)).toFixed(3)})">
        <circle cx="0" cy="0" r="24" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="0" y="7" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">同数</text>
      </g>

      <!-- Right: Giraffe -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="298" y="16" width="284" height="328" rx="22" fill="rgba(22,38,30,0.92)" stroke="#FFDA4D" stroke-width="3.2"/>
        <rect x="342" y="28" width="196" height="32" rx="16" fill="#FFDA4D"/>
        <text x="440" y="50" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">キリン：頸椎 7個</text>
        <!-- Stylized giraffe head & ossicones -->
        <g transform="translate(394,74)">
          <line x1="-8" y1="-10" x2="-12" y2="-20" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="8" y1="-10" x2="12" y2="-20" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="-12" cy="-21" r="3" fill="#78350F"/><circle cx="12" cy="-21" r="3" fill="#78350F"/>
          <ellipse cx="0" cy="0" rx="26" ry="13" fill="#F59E0B" stroke="#24231F" stroke-width="2.5"/>
          <circle cx="12" cy="-3" r="3" fill="#24231F"/>
        </g>
        <!-- Neck skin contour -->
        <rect x="362" y="84" width="64" height="${(7 * stepH + 8).toFixed(1)}" rx="18" fill="rgba(245,158,11,0.22)" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="6 4"/>
        ${giraffeBones}

        <!-- Beat 1 callout: 1 bone = 30cm, total ~2m -->
        <g opacity="${b1.toFixed(3)}">
          <line x1="422" y1="${gMidY.toFixed(1)}" x2="444" y2="${gMidY.toFixed(1)}" stroke="#FFDA4D" stroke-width="3"/>
          <line x1="422" y1="${(gMidY + stepH - 5).toFixed(1)}" x2="444" y2="${(gMidY + stepH - 5).toFixed(1)}" stroke="#FFDA4D" stroke-width="3"/>
          <line x1="438" y1="${gMidY.toFixed(1)}" x2="438" y2="${(gMidY + stepH - 5).toFixed(1)}" stroke="#FFDA4D" stroke-width="3"/>
          <rect x="448" y="${(gMidY - 24).toFixed(1)}" width="122" height="72" rx="14" fill="rgba(15,23,42,0.94)" stroke="#FFDA4D" stroke-width="${(2.5 + pulse).toFixed(1)}"/>
          <text x="509" y="${(gMidY + 2).toFixed(1)}" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">1個 約30cm</text>
          <text x="509" y="${(gMidY + 28).toFixed(1)}" text-anchor="middle" fill="#34D399" font-size="16" font-weight="900">×7 ≒ 約2m!</text>
        </g>
      </g>

      <!-- Bottom takeaway -->
      <rect x="18" y="356" width="564" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">哺乳類共通の7個ルール！骨の「長さ」で2mへ進化</text>
    </svg>`;
  });

  // 2. Giraffe Rete Mirabile: Head lowers to drink -> capillary sponge net damps blood pressure spike
  window.registerScene('giraffe_rete_mirabile', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 52) % 28).toFixed(1);
    const ripple = Math.sin(lt * 3.0) * 5;
    const spongePulse = 1 + 0.08 * Math.sin(lt * 6.0);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="grmSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0E2538"/><stop offset="100%" stop-color="#133C36"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="330" rx="22" fill="url(#grmSky)" stroke="#34D399" stroke-width="2.8"/>

      <!-- Watering hole at bottom-left -->
      <ellipse cx="144" cy="316" rx="112" ry="20" fill="#0284C7" stroke="#7DD3FC" stroke-width="3"/>
      <ellipse cx="144" cy="316" rx="${(66 + ripple).toFixed(1)}" ry="10" fill="none" stroke="#BAE6FD" stroke-width="2" opacity="0.7"/>
      <text x="144" y="322" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">水飲み場</text>

      <!-- Giraffe body & sloping neck bending down to drink -->
      <path d="M558 106 L558 240 L470 210 L236 268 L174 286 C148 290 142 260 166 244 L224 214 L468 112 Z" fill="#D97706" fill-opacity="0.88" stroke="#24231F" stroke-width="4" stroke-linejoin="round"/>
      <!-- Spots -->
      <circle cx="486" cy="148" r="14" fill="#92400E" opacity="0.65"/>
      <circle cx="412" cy="172" r="13" fill="#92400E" opacity="0.65"/>
      <circle cx="348" cy="196" r="11" fill="#92400E" opacity="0.65"/>
      <circle cx="290" cy="218" r="10" fill="#92400E" opacity="0.65"/>

      <!-- High-pressure artery rushing DOWN from huge heart -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <circle cx="520" cy="146" r="28" fill="#EF4444" stroke="#FFF" stroke-width="3"/>
        <text x="520" y="152" text-anchor="middle" fill="#FFF" font-size="15.5" font-weight="900">心臓</text>
        <path d="M492 152 L272 228" fill="none" stroke="#FB7185" stroke-width="11" stroke-linecap="round" opacity="0.35"/>
        <path d="M492 152 L272 228" fill="none" stroke="#EF4444" stroke-width="6.5" stroke-dasharray="12 8" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <rect x="292" y="40" width="234" height="58" rx="14" fill="rgba(220,38,38,0.9)" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="409" y="65" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">⚠ 頭を下げると高血圧！</text>
        <text x="409" y="88" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">人間の2倍超の圧力が急襲</text>
        <line x1="392" y1="98" x2="365" y2="188" stroke="#FCA5A5" stroke-width="2.5" stroke-dasharray="4 3"/>
      </g>

      <!-- Beat 1: Rete Mirabile capillary mesh absorbing pressure before brain! -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Brain safe zone -->
        <ellipse cx="192" cy="252" rx="22" ry="16" fill="#F472B6" stroke="#FFF" stroke-width="2.8"/>
        <text x="192" y="257" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">脳</text>

        <!-- Glowing Rete Mirabile sponge net between artery & brain -->
        <g transform="translate(244,238) scale(${spongePulse.toFixed(3)})">
          <circle cx="0" cy="0" r="28" fill="rgba(52,211,153,0.34)" stroke="#FFDA4D" stroke-width="3.2"/>
          <path d="M-18 -8 Q0 -18 18 -6 M-20 0 Q0 -8 20 2 M-16 10 Q0 18 16 8 M-8 -16 Q4 0 -6 16 M8 -16 Q-2 0 10 16" fill="none" stroke="#FFDA4D" stroke-width="2.6" stroke-linecap="round"/>
        </g>

        <!-- Calm damped flow into brain -->
        <line x1="220" y1="246" x2="212" y2="249" stroke="#34D399" stroke-width="5"/>

        <!-- Callout cards -->
        <rect x="30" y="42" width="234" height="84" rx="16" fill="rgba(12,26,38,0.95)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="147" y="70" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">脳のクッション「奇網」</text>
        <text x="147" y="95" text-anchor="middle" fill="#A7F3D0" font-size="15" font-weight="800">毛細血管の網が圧力を吸収</text>
        <text x="147" y="116" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">→ 脳への血流を穏やかに!</text>
        <polyline points="244,210 244,158 180,126" fill="none" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="5 3"/>

        <rect x="320" y="266" width="236" height="58" rx="14" fill="rgba(16,185,129,0.22)" stroke="#34D399" stroke-width="2.6"/>
        <text x="438" y="291" text-anchor="middle" fill="#34D399" font-size="17" font-weight="900">✓ 倒れず安全に給水！</text>
        <text x="438" y="314" text-anchor="middle" fill="#E2E8F0" font-size="14.5" font-weight="800">頭を上げても急な貧血を防止</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">脳の付け根の「奇網」が超高血圧を優しく吸収！</text>
    </svg>`;
  });

  // 3. Wombat Cube Intestine: Stiff vs elastic intestinal wall cross-section shaping feces into cubes
  window.registerScene('wombat_cube_intestine', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const squeeze = 0.5 + 0.5 * Math.sin(lt * 3.6);
    const cornerProg = easeInOutCubic(b1);
    const rx = (52 - 42 * cornerProg).toFixed(1);
    const sx = (1 + (squeeze - 0.5) * 0.08).toFixed(3);
    const sy = (1 - (squeeze - 0.5) * 0.08).toFixed(3);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Top pipeline: 9m drying intestine -> round anus -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="18" y="14" width="564" height="78" rx="18" fill="rgba(12,26,38,0.92)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="38" y="42" fill="#7DD3FC" font-size="16.5" font-weight="900">約9mの長い腸で水分を吸収 → お尻の穴は「丸い」まま！</text>
        <path d="M40 66 Q95 50 150 66 T260 66 T370 66" fill="none" stroke="#F59E0B" stroke-width="10" stroke-linecap="round"/>
        <circle cx="110" cy="54" r="4" fill="#38BDF8"/><circle cx="195" cy="54" r="4" fill="#38BDF8"/><circle cx="285" cy="54" r="4" fill="#38BDF8"/>
        <text x="198" y="84" text-anchor="middle" fill="#BAE6FD" font-size="13" font-weight="800">水分が抜けて固まる</text>
        <polygon points="396,66 382,58 382,74" fill="#FFDA4D"/>
        <rect x="412" y="48" width="152" height="32" rx="16" fill="#FFDA4D"/>
        <text x="488" y="70" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">出口は丸い！</text>
      </g>

      <!-- Main Cross-Section Stage -->
      <rect x="18" y="104" width="356" height="240" rx="22" fill="rgba(10,22,34,0.94)" stroke="#FFDA4D" stroke-width="3"/>
      <text x="196" y="132" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">腸の輪切り断面（伸縮性の違い）</text>

      <g transform="translate(196,232) scale(${sx},${sy})">
        <!-- Outer elastic/stiff ring segments -->
        <!-- Top & Bottom: STIFF walls (coral) -->
        <path d="M-74 -66 Q0 -82 74 -66" fill="none" stroke="#FB7185" stroke-width="16" stroke-linecap="round"/>
        <path d="M-74 66 Q0 82 74 66" fill="none" stroke="#FB7185" stroke-width="16" stroke-linecap="round"/>
        <!-- Left & Right: ELASTIC walls (teal) -->
        <path d="M-76 -48 Q-92 0 -76 48" fill="none" stroke="#2DD4BF" stroke-width="16" stroke-linecap="round" stroke-dasharray="10 6"/>
        <path d="M76 -48 Q92 0 76 48" fill="none" stroke="#2DD4BF" stroke-width="16" stroke-linecap="round" stroke-dasharray="10 6"/>

        <!-- Inner fecal bolus morphing from circle -> crisp square! -->
        <rect x="-52" y="-52" width="104" height="104" rx="${rx}" fill="#92400E" stroke="#FDE68A" stroke-width="3.5"/>
        <text x="0" y="6" text-anchor="middle" fill="#FFFDF7" font-size="17" font-weight="900">${b1 > 0.4 ? '角と面が形成!' : '最初は丸い'}</text>

        <!-- Corner pinch sparks on beat 1 -->
        <g opacity="${b1.toFixed(3)}" fill="#FFDA4D">
          <circle cx="-54" cy="-54" r="6"/><circle cx="54" cy="-54" r="6"/>
          <circle cx="-54" cy="54" r="6"/><circle cx="54" cy="54" r="6"/>
        </g>
      </g>

      <!-- Wall legends -->
      <rect x="30" y="308" width="154" height="26" rx="10" fill="rgba(251,113,133,0.24)" stroke="#FB7185" stroke-width="2"/>
      <text x="107" y="326" text-anchor="middle" fill="#FDA4AF" font-size="13.5" font-weight="900">■ 硬く伸びにくい壁</text>
      <rect x="202" y="308" width="160" height="26" rx="10" fill="rgba(45,212,191,0.22)" stroke="#2DD4BF" stroke-width="2"/>
      <text x="282" y="326" text-anchor="middle" fill="#99F6E4" font-size="13.5" font-weight="900">■ 柔らかく伸びる壁</text>

      <!-- Right Output: Isometric Cube -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="388" y="104" width="194" height="240" rx="22" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="485" y="136" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">完成した立方体</text>
        <!-- 3D isometric cube -->
        <g transform="translate(485,222) scale(${(0.75 + 0.25 * easeOutBack(b1)).toFixed(3)})">
          <polygon points="0,-54 52,-26 0,2 -52,-26" fill="#B45309" stroke="#24231F" stroke-width="3.5" stroke-linejoin="round"/>
          <polygon points="-52,-26 0,2 0,58 -52,30" fill="#92400E" stroke="#24231F" stroke-width="3.5" stroke-linejoin="round"/>
          <polygon points="52,-26 0,2 0,58 52,30" fill="#78350F" stroke="#24231F" stroke-width="3.5" stroke-linejoin="round"/>
          <line x1="-22" y1="-34" x2="18" y2="-14" stroke="rgba(255,255,255,0.25)" stroke-width="3" stroke-linecap="round"/>
        </g>
        <rect x="410" y="294" width="150" height="36" rx="14" fill="#FFDA4D"/>
        <text x="485" y="318" text-anchor="middle" fill="#24231F" font-size="17" font-weight="900">1辺 約2cm！</text>
      </g>

      <rect x="18" y="356" width="564" height="42" rx="14" fill="rgba(12,20,34,0.94)" stroke="#FFDA4D" stroke-width="2.6"/>
      <text x="300" y="384" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">腸壁の「硬さのムラ」が丸いフンを四角に成形！</text>
    </svg>`;
  });

  // 4. Glass Frog Liver: 89% of red blood cells pack into silver mirror-coated liver during sleep
  window.registerScene('glass_frog_liver', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pack = easeInOutCubic(b1);
    const frogAlpha = (0.85 - 0.56 * pack).toFixed(3);
    const shimmer = 0.65 + 0.35 * Math.sin(lt * 4.0);

    // 16 red blood cells distributed in body -> migrating smoothly into liver at (220, 198)!
    const rbcStarts = [
      [148, 128], [292, 128], [134, 178], [306, 178],
      [144, 246], [296, 246], [166, 286], [274, 286],
      [182, 152], [258, 152], [176, 224], [264, 224],
      [196, 118], [244, 118], [202, 268], [238, 268]
    ];
    let rbcSvg = '';
    rbcStarts.forEach(([sx, sy], idx) => {
      const ang = idx * 0.8 + lt * 0.6;
      const lx = 220 + Math.cos(ang) * (6 + (idx % 3) * 6);
      const ly = 198 + Math.sin(ang) * (5 + (idx % 3) * 5);
      // 14 of 16 (~89%) move into liver; 2 remain faint in limbs
      const move = idx < 14 ? pack : 0.15 * pack;
      const cx = sx + (lx - sx) * move + Math.sin(lt * 3 + idx) * (1 - move) * 3;
      const cy = sy + (ly - sy) * move + Math.cos(lt * 3 + idx) * (1 - move) * 3;
      rbcSvg += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.5" fill="#EF4444" stroke="#FECACA" stroke-width="1.3" opacity="${(idx < 14 ? (1 - 0.45 * pack) : 0.7).toFixed(2)}"/>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Leaf background -->
      <rect x="14" y="14" width="572" height="330" rx="22" fill="#064E3B" stroke="#34D399" stroke-width="3"/>
      <path d="M220 26 L220 332 M220 96 L112 52 M220 96 L328 52 M220 178 L84 128 M220 178 L356 128 M220 262 L98 220 M220 262 L342 220" stroke="rgba(167,243,208,0.22)" stroke-width="4" stroke-linecap="round"/>

      <!-- Glass frog silhouette on leaf -->
      <g>
        <!-- Four legs -->
        <path d="M174 152 C132 134 114 148 128 176 M266 152 C308 134 326 148 312 176" fill="none" stroke="#6EE7B7" stroke-width="18" stroke-linecap="round" opacity="${frogAlpha}"/>
        <path d="M176 238 C126 246 120 286 156 292 M264 238 C314 246 320 286 284 292" fill="none" stroke="#6EE7B7" stroke-width="20" stroke-linecap="round" opacity="${frogAlpha}"/>
        <!-- Head & translucent torso -->
        <ellipse cx="220" cy="196" rx="58" ry="74" fill="rgba(110,231,183,${(0.55 - 0.36 * pack).toFixed(2)})" stroke="#A7F3D0" stroke-width="3.5"/>
        <ellipse cx="220" cy="118" rx="46" ry="30" fill="rgba(110,231,183,${(0.62 - 0.38 * pack).toFixed(2)})" stroke="#A7F3D0" stroke-width="3.5"/>
        <!-- Cute frog eyes -->
        <circle cx="194" cy="106" r="11" fill="#FEF08A" stroke="#064E3B" stroke-width="2.5"/><circle cx="194" cy="106" r="5" fill="#0F172A"/>
        <circle cx="246" cy="106" r="11" fill="#FEF08A" stroke="#064E3B" stroke-width="2.5"/><circle cx="246" cy="106" r="5" fill="#0F172A"/>
      </g>

      <!-- Red blood cells -->
      ${rbcSvg}

      <!-- Mirror-coated Liver Pouch -->
      <g>
        <ellipse cx="220" cy="198" rx="${(24 + 10 * pack).toFixed(1)}" ry="${(20 + 8 * pack).toFixed(1)}" fill="${pack > 0.4 ? 'rgba(203,213,225,0.88)' : 'rgba(153,27,27,0.75)'}" stroke="#FFFFFF" stroke-width="${(2.5 + 1.5 * pack).toFixed(1)}"/>
        ${pack > 0.35 ? `<line x1="202" y1="186" x2="234" y2="206" stroke="#FFFFFF" stroke-width="3" opacity="${shimmer.toFixed(2)}"/>` : ''}
        <text x="220" y="203" text-anchor="middle" fill="${pack > 0.4 ? '#0F172A' : '#FFFFFF'}" font-size="14" font-weight="900">肝臓</text>
      </g>

      <!-- Right status dashboard -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="372" y="34" width="196" height="128" rx="18" fill="rgba(10,24,34,0.92)" stroke="${b1 > 0.3 ? '#34D399' : '#FB7185'}" stroke-width="3"/>
        <text x="470" y="64" text-anchor="middle" fill="#CBD5E1" font-size="15.5" font-weight="900">${b1 > 0.3 ? '睡眠中モード' : '活動中モード'}</text>
        <text x="470" y="106" text-anchor="middle" fill="${b1 > 0.3 ? '#34D399' : '#FB7185'}" font-size="34" font-weight="900">${b1 > 0.3 ? '約89%収納' : '全身循環'}</text>
        <text x="470" y="140" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">${b1 > 0.3 ? '赤血球を肝臓へ格納!' : '赤血球が光を吸収'}</text>
      </g>

      <g opacity="${b1.toFixed(3)}">
        <rect x="372" y="182" width="196" height="140" rx="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="470" y="214" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">透明度メーター</text>
        <text x="470" y="258" text-anchor="middle" fill="#FFFFFF" font-size="34" font-weight="900">2〜3倍UP</text>
        <rect x="394" y="276" width="152" height="16" rx="8" fill="rgba(255,255,255,0.16)"/>
        <rect x="394" y="276" width="${(36 + 116 * pack).toFixed(1)}" height="16" rx="8" fill="#34D399"/>
        <text x="470" y="311" text-anchor="middle" fill="#A7F3D0" font-size="14" font-weight="800">葉の裏に完全ステルス</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">2022年サイエンス誌判明：赤血球を隠し透明度2〜3倍！</text>
    </svg>`;
  });

  // 5. Pistol Shrimp Cavitation: Claw snap -> 100km/h jet -> cavitation bubble -> 4700°C shockwave flash
  window.registerScene('pistol_shrimp_bubble', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cycle = (lt * 0.72) % 1;
    const isBlast = b1 > 0.25 && cycle > 0.48;
    const bubbleR = isBlast ? 12 + (1 - (cycle - 0.48) / 0.52) * 18 : 16 + Math.min(1, cycle / 0.48) * 32;
    const waveP = isBlast ? (cycle - 0.48) / 0.52 : 0;
    const clawAngle = cycle < 0.14 ? -28 * (1 - cycle / 0.14) : 0;
    const dashOff = (-(lt * 70) % 24).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="psOcean" cx="55%" cy="50%" r="60%">
          <stop offset="0%" stop-color="#0E4A66"/><stop offset="100%" stop-color="#061A2B"/>
        </radialGradient>
        <radialGradient id="psFlash" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF"/><stop offset="45%" stop-color="#FFDA4D"/><stop offset="100%" stop-color="#FB923C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="330" rx="22" fill="url(#psOcean)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Left: Giant Snapping Claw -->
      <g transform="translate(116,192)">
        <path d="M-86 18 C-78 -44 -20 -60 44 -34 L62 -10 L18 -4 C-10 4 -12 36 16 42 L58 34 C38 66 -32 72 -86 18 Z" fill="#F97316" stroke="#24231F" stroke-width="4" stroke-linejoin="round"/>
        <g transform="rotate(${clawAngle.toFixed(1)})">
          <path d="M-12 -38 C24 -64 62 -46 72 -12 L22 -14 Z" fill="#FB923C" stroke="#24231F" stroke-width="3.5"/>
        </g>
        <rect x="-78" y="84" width="152" height="34" rx="14" fill="rgba(15,23,42,0.9)" stroke="#FB923C" stroke-width="2.2"/>
        <text x="-2" y="107" text-anchor="middle" fill="#FDBA74" font-size="16" font-weight="900">巨大なハサミ</text>
      </g>

      <!-- Beat 0: 100km/h Water Jet -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="186" y1="188" x2="292" y2="188" stroke="#38BDF8" stroke-width="12" stroke-dasharray="14 8" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="304,188 286,176 286,200" fill="#7DD3FC"/>
        <rect x="174" y="42" width="176" height="58" rx="14" fill="rgba(14,165,233,0.22)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="262" y="68" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">超高速の水流噴射</text>
        <text x="262" y="92" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900">時速 約100km！</text>
        <line x1="252" y1="100" x2="246" y2="174" stroke="#38BDF8" stroke-width="2.5" stroke-dasharray="4 3"/>
      </g>

      <!-- Center: Cavitation Bubble & Implosion Flash -->
      <g transform="translate(348,188)">
        ${isBlast ? `
          <circle cx="0" cy="0" r="${(30 + waveP * 120).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="5" opacity="${(1 - waveP).toFixed(2)}"/>
          <circle cx="0" cy="0" r="${(18 + waveP * 86).toFixed(1)}" fill="none" stroke="#FB923C" stroke-width="4" opacity="${(1 - waveP).toFixed(2)}"/>
          <circle cx="0" cy="0" r="${(56 * (1 - waveP * 0.4)).toFixed(1)}" fill="url(#psFlash)"/>
          <polygon points="0,-34 9,-10 34,0 9,10 0,34 -9,10 -34,0 -9,-10" fill="#FFFFFF"/>
        ` : `
          <circle cx="0" cy="0" r="${bubbleR.toFixed(1)}" fill="rgba(125,211,252,0.28)" stroke="#7DD3FC" stroke-width="4"/>
          <circle cx="${(-bubbleR * 0.32).toFixed(1)}" cy="${(-bubbleR * 0.32).toFixed(1)}" r="${(bubbleR * 0.22).toFixed(1)}" fill="#FFFFFF" opacity="0.7"/>
        `}
      </g>

      <!-- Beat 1: Implosion Label + Stunned Prey Fish -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="366" y="42" width="204" height="62" rx="14" fill="rgba(249,115,22,0.28)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="468" y="68" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">気泡が水圧で崩壊！</text>
        <text x="468" y="94" text-anchor="middle" fill="#FFFFFF" font-size="18.5" font-weight="900">衝撃波＋約4700℃</text>

        <!-- Stunned fish on right -->
        <g transform="translate(506,${(192 + (isBlast ? Math.sin(lt * 24) * 6 : 0)).toFixed(1)})">
          <path d="M-36 0 Q-6 -26 30 0 Q-6 26 -36 0 Z" fill="#94A3B8" stroke="#FFFFFF" stroke-width="2.8"/>
          <polygon points="28,0 48,-16 48,16" fill="#CBD5E1" stroke="#FFFFFF" stroke-width="2.2"/>
          <!-- X dizzy eye -->
          <line x1="-20" y1="-6" x2="-12" y2="2" stroke="#0F172A" stroke-width="3"/>
          <line x1="-12" y1="-6" x2="-20" y2="2" stroke="#0F172A" stroke-width="3"/>
          <text x="0" y="44" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">獲物が気絶！</text>
        </g>

        <rect x="242" y="276" width="224" height="44" rx="14" fill="rgba(15,23,42,0.9)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="354" y="304" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">キャビテーション気泡</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">ハサミ衝突ではなく「泡が弾ける衝撃波」が正体！</text>
    </svg>`;
  });

  // 6. Bombardier Beetle Twin-Chamber Chemical Cannon
  window.registerScene('bombardier_beetle_chamber', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 50) % 24).toFixed(1);
    const jetPulse = 0.65 + 0.35 * Math.sin(lt * 16);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="330" rx="22" fill="rgba(14,22,36,0.94)" stroke="#FB923C" stroke-width="3"/>

      <!-- Beetle abdomen cutaway outline -->
      <path d="M46 184 C46 84 180 56 320 76 C378 86 410 132 414 184 C410 236 378 282 320 292 C180 312 46 284 46 184 Z" fill="rgba(251,146,60,0.14)" stroke="#F59E0B" stroke-width="4"/>
      <text x="166" y="50" text-anchor="middle" fill="#FDE68A" font-size="17.5" font-weight="900">ミイデラゴミムシの腹部（断面）</text>

      <!-- Beat 0: Two separate safe chemical chambers -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <ellipse cx="146" cy="134" rx="76" ry="38" fill="rgba(56,189,248,0.26)" stroke="#38BDF8" stroke-width="3.2"/>
        <text x="146" y="130" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="900">過酸化水素</text>
        <text x="146" y="152" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="800">安全な保管袋 ①</text>

        <ellipse cx="146" cy="236" rx="76" ry="38" fill="rgba(52,211,153,0.26)" stroke="#34D399" stroke-width="3.2"/>
        <text x="146" y="232" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="900">ヒドロキノン</text>
        <text x="146" y="254" text-anchor="middle" fill="#A7F3D0" font-size="14" font-weight="800">安全な保管袋 ②</text>

        <rect x="64" y="294" width="196" height="34" rx="14" fill="rgba(16,185,129,0.22)" stroke="#34D399" stroke-width="2"/>
        <text x="162" y="317" text-anchor="middle" fill="#A7F3D0" font-size="15" font-weight="900">別々保管で火傷ゼロ！</text>
      </g>

      <!-- Beat 1: Mixing valves + Armored Reaction Chamber + 100°C Pulsing Jet! -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M222 134 Q264 140 288 174" fill="none" stroke="#38BDF8" stroke-width="6" stroke-dasharray="9 6" stroke-dashoffset="${dashOff}"/>
        <path d="M222 236 Q264 230 288 196" fill="none" stroke="#34D399" stroke-width="6" stroke-dasharray="9 6" stroke-dashoffset="${dashOff}"/>

        <!-- Armored Reaction Chamber -->
        <circle cx="334" cy="184" r="52" fill="#DC2626" stroke="#FFDA4D" stroke-width="6"/>
        <circle cx="334" cy="184" r="38" fill="#FB923C" opacity="${jetPulse.toFixed(2)}"/>
        <text x="334" y="179" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">反応室</text>
        <text x="334" y="201" text-anchor="middle" fill="#FEF08A" font-size="14.5" font-weight="900">＋酵素で沸騰</text>

        <!-- Nozzle + Pulsing 100°C Steam Blast -->
        <rect x="384" y="168" width="38" height="32" rx="8" fill="#475569" stroke="#FFFFFF" stroke-width="2.5"/>
        <path d="M422 184 L562 124 L548 184 L566 244 Z" fill="rgba(251,146,60,0.45)" opacity="${jetPulse.toFixed(2)}"/>
        <path d="M422 184 L544 152 L532 184 L544 216 Z" fill="#FFDA4D" opacity="${jetPulse.toFixed(2)}"/>
        <circle cx="${(452 + (lt * 95) % 105).toFixed(1)}" cy="176" r="10" fill="#FFFFFF" opacity="0.72"/>
        <circle cx="${(474 + (lt * 115) % 92).toFixed(1)}" cy="196" r="8" fill="#FEF08A" opacity="0.75"/>

        <rect x="424" y="42" width="146" height="62" rx="14" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.6"/>
        <text x="497" y="68" text-anchor="middle" fill="#FFDA4D" font-size="22" font-weight="900">約 100℃！</text>
        <text x="497" y="92" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">沸騰ガスを噴射</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">2液を分けて安全保管し、襲われた瞬間だけ化学反応！</text>
    </svg>`;
  });

  // 7. Polar Bear Hollow Transparent Fur Optics + Black Skin
  window.registerScene('polar_bear_fur_optics', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 46) % 24).toFixed(1);
    const sparkle = 0.5 + 0.5 * Math.sin(lt * 6.5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="330" rx="22" fill="#0A1F33" stroke="#7DD3FC" stroke-width="3"/>

      <!-- Sun at top-left -->
      <circle cx="76" cy="68" r="28" fill="#FFDA4D" stroke="#FB923C" stroke-width="3.5"/>
      <text x="76" y="114" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">太陽光</text>

      <!-- Eye at top-right -->
      <g transform="translate(506,72)">
        <path d="M-36 0 Q0 -24 36 0 Q0 24 -36 0 Z" fill="#FFFDF7" stroke="#24231F" stroke-width="3"/>
        <circle cx="0" cy="0" r="12" fill="#38BDF8"/>
        <circle cx="0" cy="0" r="5" fill="#0F172A"/>
        <text x="0" y="40" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">真っ白に見える!</text>
      </g>

      <!-- Jet-black skin layer at bottom -->
      <rect x="18" y="274" width="564" height="66" rx="16" fill="#111827" stroke="#475569" stroke-width="3"/>
      <text x="300" y="314" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">真っ黒な地肌（太陽の熱をしっかり吸収）</text>

      <!-- Magnified Transparent Hollow Hair Tube -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <g transform="translate(274,174) rotate(-14)">
          <rect x="-46" y="-114" width="92" height="226" rx="28" fill="rgba(224,242,254,0.22)" stroke="#BAE6FD" stroke-width="4"/>
          <!-- Inner hollow air core -->
          <rect x="-24" y="-96" width="48" height="190" rx="16" fill="rgba(14,165,233,0.18)" stroke="#7DD3FC" stroke-width="2.5" stroke-dasharray="8 6"/>
          <text x="0" y="-12" text-anchor="middle" fill="#E0F2FE" font-size="16" font-weight="900">中が空洞</text>
          <text x="0" y="12" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="800">(透明チューブ)</text>
        </g>

        <rect x="28" y="152" width="166" height="72" rx="14" fill="rgba(15,23,42,0.92)" stroke="#7DD3FC" stroke-width="2.5"/>
        <text x="111" y="182" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">白い色素はゼロ！</text>
        <text x="111" y="208" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">1本1本は透明なストロー状</text>
      </g>

      <!-- Beat 1: Light scattering bouncing wildly inside hollow hair -> gleaming white! -->
      <g opacity="${b1.toFixed(3)}">
        <polyline points="104,76 244,126 292,162 260,210 318,144 468,78" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="472,76 454,75 462,90" fill="#FFFFFF"/>
        <!-- Sparkles at bounce points -->
        <circle cx="244" cy="126" r="8" fill="#FFDA4D" opacity="${sparkle.toFixed(2)}"/>
        <circle cx="292" cy="162" r="9" fill="#FFFFFF" opacity="${sparkle.toFixed(2)}"/>
        <circle cx="260" cy="210" r="8" fill="#FFDA4D" opacity="${sparkle.toFixed(2)}"/>
        <circle cx="318" cy="144" r="9" fill="#FFFFFF" opacity="${sparkle.toFixed(2)}"/>

        <rect x="372" y="174" width="196" height="72" rx="14" fill="rgba(255,255,255,0.14)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="470" y="204" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">複雑な「乱反射」</text>
        <text x="470" y="230" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">雪や曇りガラスと同じ原理</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">透明な中空の毛が光を乱反射し、真っ白に見える！</text>
    </svg>`;
  });

  // 8. Hippo Riverbed Walking: Slow-motion buoyant bounding + kicking up to breathe
  window.registerScene('hippo_riverbed_walk', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const hopCycle = (lt * 0.9) % 1;
    const hopY = Math.sin(hopCycle * Math.PI) * 42;
    const hippoX = 110 + hopCycle * 155;
    const wave = Math.sin(lt * 2.8) * 5;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="hipWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284C7"/><stop offset="100%" stop-color="#0C4A6E"/>
        </linearGradient>
      </defs>
      <!-- Sky -->
      <rect x="14" y="14" width="572" height="84" rx="18" fill="#1E3A5F" stroke="#38BDF8" stroke-width="2.5"/>
      <!-- River water -->
      <rect x="14" y="92" width="572" height="218" fill="url(#hipWater)"/>
      <path d="M16 92 Q76 ${(84 + wave).toFixed(1)} 136 92 T256 92 T376 92 T496 92 T584 92" fill="none" stroke="#BAE6FD" stroke-width="4"/>
      <!-- Sandy riverbed -->
      <rect x="14" y="302" width="572" height="42" rx="14" fill="#78350F" stroke="#B45309" stroke-width="2.5"/>
      <text x="56" y="329" fill="#FDE68A" font-size="16" font-weight="900">川底（着地してキック！）</text>

      <!-- Beat 0: Parabolic bounding arc + Animated Hippo bounding along riverbed -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <path d="M110 294 Q188 214 265 294" fill="none" stroke="#FFDA4D" stroke-width="4" stroke-dasharray="8 6"/>
        <ellipse cx="110" cy="302" rx="22" ry="6" fill="none" stroke="#FFDA4D" stroke-width="2.5"/>
        <ellipse cx="265" cy="302" rx="22" ry="6" fill="none" stroke="#FFDA4D" stroke-width="2.5"/>

        <!-- Hippo silhouette -->
        <g transform="translate(${hippoX.toFixed(1)},${(262 - hopY).toFixed(1)})">
          <ellipse cx="0" cy="0" rx="52" ry="30" fill="#64748B" stroke="#FFFFFF" stroke-width="3"/>
          <ellipse cx="44" cy="-6" rx="24" ry="18" fill="#64748B" stroke="#FFFFFF" stroke-width="3"/>
          <circle cx="38" cy="-22" r="5" fill="#94A3B8" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="48" cy="-12" r="3.5" fill="#0F172A"/>
          <rect x="-34" y="18" width="14" height="22" rx="6" fill="#475569" stroke="#FFFFFF" stroke-width="2.2"/>
          <rect x="14" y="18" width="14" height="22" rx="6" fill="#475569" stroke="#FFFFFF" stroke-width="2.2"/>
        </g>

        <rect x="28" y="26" width="246" height="54" rx="14" fill="rgba(15,23,42,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="151" y="50" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">浮力で体重が軽くなる！</text>
        <text x="151" y="72" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">川底を蹴ってスロー跳躍移動</text>
      </g>

      <!-- Beat 1: Kicking off riverbed straight up to breathe at surface! -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M352 296 Q418 200 462 118" fill="none" stroke="#34D399" stroke-width="5.5" stroke-dasharray="10 6"/>
        <polygon points="466,110 451,122 468,129" fill="#34D399"/>

        <!-- Surfacing hippo head breathing -->
        <g transform="translate(486,96)">
          <ellipse cx="0" cy="4" rx="34" ry="20" fill="#64748B" stroke="#34D399" stroke-width="3.2"/>
          <circle cx="-12" cy="-14" r="5.5" fill="#94A3B8" stroke="#FFFFFF" stroke-width="2"/>
          <circle cx="14" cy="-6" r="4" fill="#34D399"/>
          <!-- Breath puffs -->
          <path d="M18 -14 Q28 -32 42 -36 M12 -18 Q18 -38 26 -46" fill="none" stroke="#A7F3D0" stroke-width="3.5" stroke-linecap="round"/>
        </g>

        <rect x="336" y="26" width="236" height="54" rx="14" fill="rgba(16,185,129,0.92)" stroke="#FFFFFF" stroke-width="2.5"/>
        <text x="454" y="50" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">息継ぎも底をキック！</text>
        <text x="454" y="72" text-anchor="middle" fill="#064E3B" font-size="14.5" font-weight="800">足で蹴り上げて水面へ浮上</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">泳ぐ代わりに「川底を蹴って跳ねる」ユニークな水中移動！</text>
    </svg>`;
  });

  // 9. Beaver Iron Tooth: Hard orange iron enamel front + soft ivory dentin back -> self-sharpening chisel
  window.registerScene('beaver_iron_tooth', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const gnaw = Math.sin(lt * 7.0) * 4 * b1;
    const chipX = (lt * 85) % 68;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="330" rx="22" fill="rgba(16,28,36,0.94)" stroke="#FB923C" stroke-width="3"/>

      <!-- Wooden log on bottom-right being gnawed -->
      <g transform="translate(366,226)">
        <rect x="0" y="0" width="194" height="102" rx="16" fill="#78350F" stroke="#D97706" stroke-width="3"/>
        <line x1="20" y1="26" x2="174" y2="26" stroke="#92400E" stroke-width="3"/>
        <line x1="20" y1="54" x2="174" y2="54" stroke="#92400E" stroke-width="3"/>
        <line x1="20" y1="80" x2="174" y2="80" stroke="#92400E" stroke-width="3"/>
        <text x="97" y="60" text-anchor="middle" fill="#FEF3C7" font-size="19" font-weight="900">硬い木</text>
      </g>

      <!-- Magnified Beaver Incisor Side Cross-Section -->
      <g transform="translate(0,${gnaw.toFixed(1)})">
        <!-- Back soft ivory dentin layer -->
        <path d="M224 44 C264 56 308 110 318 222 L278 270 L248 270 C246 168 228 112 204 68 Z" fill="#FEF3C7" stroke="#24231F" stroke-width="3.5"/>
        <!-- Front tough ORANGE iron-rich enamel strip -->
        <path d="M204 68 C228 112 246 168 248 270 L272 288 C274 166 254 102 224 44 Z" fill="#EA580C" stroke="#24231F" stroke-width="3.5"/>
        <!-- Chisel bevel line -->
        <line x1="272" y1="288" x2="318" y2="222" stroke="#FFDA4D" stroke-width="4.5"/>
      </g>

      <!-- Beat 0 Callouts: Front Iron Enamel vs Back Soft Dentin -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="28" y="54" width="176" height="78" rx="14" fill="rgba(234,88,12,0.26)" stroke="#FB923C" stroke-width="2.8"/>
        <text x="116" y="84" text-anchor="middle" fill="#FB923C" font-size="17" font-weight="900">表面：鉄エナメル</text>
        <text x="116" y="112" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">超硬質ですり減りにくい</text>
        <line x1="204" y1="100" x2="236" y2="120" stroke="#FB923C" stroke-width="3" stroke-dasharray="4 3"/>

        <rect x="356" y="42" width="212" height="78" rx="14" fill="rgba(254,243,199,0.16)" stroke="#FDE68A" stroke-width="2.6"/>
        <text x="462" y="72" text-anchor="middle" fill="#FDE68A" font-size="17" font-weight="900">裏側：軟らかい象牙質</text>
        <text x="462" y="100" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">かじるほど先に削れる！</text>
        <line x1="356" y1="90" x2="298" y2="122" stroke="#FDE68A" stroke-width="3" stroke-dasharray="4 3"/>
      </g>

      <!-- Beat 1: Self-sharpening chisel + wood chips flying -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Flying wear chips -->
        <rect x="${(322 + chipX * 0.7).toFixed(1)}" y="${(212 - chipX * 0.4).toFixed(1)}" width="12" height="7" rx="2" fill="#FDE68A" opacity="${(1 - chipX / 68).toFixed(2)}"/>
        <rect x="${(316 + chipX * 0.9).toFixed(1)}" y="${(242 - chipX * 0.2).toFixed(1)}" width="10" height="6" rx="2" fill="#D97706" opacity="${(1 - chipX / 68).toFixed(2)}"/>

        <circle cx="272" cy="288" r="14" fill="none" stroke="#FFDA4D" stroke-width="3.5"/>
        <rect x="28" y="246" width="206" height="82" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="3.2"/>
        <text x="131" y="278" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">鋭い「天然ノミ」</text>
        <text x="131" y="308" text-anchor="middle" fill="#78350F" font-size="15" font-weight="900">研ぐ手間ゼロで自動研磨!</text>
        <line x1="234" y1="288" x2="258" y2="288" stroke="#FFDA4D" stroke-width="3.5"/>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="rgba(12,20,34,0.94)" stroke="#FFDA4D" stroke-width="2.6"/>
      <text x="300" y="384" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">「硬い鉄の表面 × 軟らかい裏側」が常に刃を鋭く保つ！</text>
    </svg>`;
  });

  // 10. Owl Neck 270° Rotation + 10x Oversized Vertebral Artery Canal
  window.registerScene('owl_neck_270', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const headRot = Math.sin(lt * 1.4) * 135; // Smooth -135° to +135° = 270° sweep!
    const pulse = 1 + 0.1 * Math.sin(lt * 6.0);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left Panel: 270° Top-Down Rotation Protractor -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="14" y="14" width="272" height="330" rx="22" fill="rgba(12,24,38,0.92)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="150" y="48" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">最大 270° の回転範囲</text>

        <!-- 270° yellow arc -->
        <g transform="translate(150,182)">
          <circle cx="0" cy="0" r="88" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="14"/>
          <path d="M -62 62 A 88 88 0 1 1 62 62" fill="none" stroke="#FFDA4D" stroke-width="14" stroke-linecap="round"/>
          <!-- Owl body (fixed) -->
          <ellipse cx="0" cy="18" rx="46" ry="32" fill="#78350F" stroke="#FDE68A" stroke-width="2.5"/>
          <!-- Rotating Owl head -->
          <g transform="rotate(${headRot.toFixed(1)})">
            <circle cx="0" cy="0" r="36" fill="#B45309" stroke="#FFFDF7" stroke-width="3"/>
            <polygon points="0,-48 -8,-32 8,-32" fill="#FFDA4D" stroke="#24231F" stroke-width="2"/>
            <circle cx="-13" cy="-16" r="10" fill="#FEF08A" stroke="#24231F" stroke-width="2.2"/><circle cx="-13" cy="-16" r="4.5" fill="#0F172A"/>
            <circle cx="13" cy="-16" r="10" fill="#FEF08A" stroke="#24231F" stroke-width="2.2"/><circle cx="13" cy="-16" r="4.5" fill="#0F172A"/>
          </g>
        </g>

        <rect x="44" y="290" width="212" height="38" rx="14" fill="rgba(255,218,77,0.2)" stroke="#FFDA4D" stroke-width="2.2"/>
        <text x="150" y="315" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">首の骨：人間の2倍 14個</text>
      </g>

      <!-- Right Panel: Bone Artery Canal Comparison -->
      <!-- Top: Human tight hole (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="300" y="14" width="286" height="156" rx="20" fill="rgba(251,113,133,0.14)" stroke="#FB7185" stroke-width="3"/>
        <text x="443" y="44" text-anchor="middle" fill="#FDA4AF" font-size="17.5" font-weight="900">人間：骨の穴がピッタリ</text>
        <g transform="translate(362,106)">
          <circle cx="0" cy="0" r="34" fill="#E2E8F0" stroke="#94A3B8" stroke-width="3"/>
          <circle cx="0" cy="0" r="16" fill="#0F172A"/>
          <ellipse cx="0" cy="0" rx="14" ry="9" fill="#EF4444" stroke="#FFF" stroke-width="2"/>
        </g>
        <text x="494" y="96" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">隙間ゼロで圧迫</text>
        <text x="494" y="122" text-anchor="middle" fill="#FB7185" font-size="15" font-weight="800">急回転で血流途絶!</text>
      </g>

      <!-- Bottom: Owl 10x huge hole (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="300" y="186" width="286" height="158" rx="20" fill="rgba(52,211,153,0.16)" stroke="#34D399" stroke-width="3.2"/>
        <text x="443" y="216" text-anchor="middle" fill="#34D399" font-size="18" font-weight="900">フクロウ：穴が約10倍！</text>
        <g transform="translate(362,280)">
          <circle cx="0" cy="0" r="46" fill="#FEF3C7" stroke="#FFDA4D" stroke-width="3.2"/>
          <circle cx="0" cy="0" r="34" fill="#0F172A" stroke="#34D399" stroke-width="2" stroke-dasharray="5 4"/>
          <circle cx="0" cy="0" r="${(10.5 * pulse).toFixed(1)}" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>
        </g>
        <text x="498" y="268" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">広々クッション！</text>
        <text x="498" y="294" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">270°ひねっても</text>
        <text x="498" y="316" text-anchor="middle" fill="#A7F3D0" font-size="15" font-weight="800">動脈が傷つかない</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">血管の約10倍太い骨の穴が、大回転でも脳の血流を守る！</text>
    </svg>`;
  });

  // 11. Kingfisher Beak -> 500-Series Shinkansen Nose Biomimicry
  window.registerScene('kingfisher_shinkansen', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const diveP = (lt * 0.65) % 1;
    const birdX = 115 + diveP * 195;
    const birdY = 48 + diveP * 68;
    const trainX = -30 + easeOutCubic(b1) * 185 + Math.sin(lt * 2.2) * 8;
    const dashOff = (-(lt * 64) % 24).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- TOP HALF (Beat 0): Kingfisher diving from air into water with ZERO splash -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="14" y="14" width="572" height="156" rx="20" fill="#0B243B" stroke="#38BDF8" stroke-width="3"/>
        <!-- Water zone on right -->
        <rect x="310" y="16" width="274" height="152" rx="18" fill="rgba(14,165,233,0.34)"/>
        <line x1="310" y1="16" x2="310" y2="168" stroke="#7DD3FC" stroke-width="4" stroke-dasharray="8 6"/>
        <text x="150" y="42" text-anchor="middle" fill="#CBD5E1" font-size="15.5" font-weight="900">空気中</text>
        <text x="456" y="42" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">密度が高い水中へ突入！</text>

        <!-- Kingfisher silhouette -->
        <g transform="translate(${birdX.toFixed(1)},${birdY.toFixed(1)}) rotate(18)">
          <!-- Long sleek tapered beak -->
          <polygon points="24,-7 98,0 24,7" fill="#1E293B" stroke="#FFDA4D" stroke-width="2.4"/>
          <!-- Head & body -->
          <ellipse cx="0" cy="0" rx="34" ry="18" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="2.5"/>
          <path d="M-24 6 Q0 18 20 8" fill="#F97316"/>
          <circle cx="14" cy="-5" r="3.5" fill="#0F172A"/>
          <!-- Smooth streamlines around beak -->
          <path d="M98 0 Q54 -22 -14 -24" fill="none" stroke="#7DD3FC" stroke-width="2.8" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}"/>
          <path d="M98 0 Q54 22 -14 24" fill="none" stroke="#7DD3FC" stroke-width="2.8" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}"/>
        </g>

        <rect x="356" y="114" width="212" height="40" rx="14" fill="rgba(15,23,42,0.92)" stroke="#34D399" stroke-width="2.4"/>
        <text x="462" y="140" text-anchor="middle" fill="#34D399" font-size="16.5" font-weight="900">✓ 水しぶきゼロの嘴！</text>
      </g>

      <!-- Center Biomimicry Link Badge -->
      <g transform="translate(300,180) scale(${(0.75 + 0.25 * easeOutBack(b1)).toFixed(3)})" opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <rect x="-86" y="-18" width="172" height="36" rx="18" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="0" y="7" text-anchor="middle" fill="#24231F" font-size="17" font-weight="900">▼ 形をそのまま応用</text>
      </g>

      <!-- BOTTOM HALF (Beat 1): 500-Series Shinkansen entering tunnel cleanly -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="14" y="190" width="572" height="154" rx="20" fill="#0E1D30" stroke="#FFDA4D" stroke-width="3"/>
        <!-- Tunnel portal on right -->
        <path d="M406 342 L406 232 A86 72 0 0 1 584 232 L584 342 Z" fill="#1E293B" stroke="#94A3B8" stroke-width="4"/>
        <text x="496" y="232" text-anchor="middle" fill="#CBD5E1" font-size="15.5" font-weight="900">トンネル入口</text>

        <!-- Rail line -->
        <line x1="22" y1="316" x2="578" y2="316" stroke="#64748B" stroke-width="4"/>

        <!-- 500-Series Shinkansen Elongated Nose -->
        <g transform="translate(${trainX.toFixed(1)},266)">
          <path d="M-90 -24 H84 C144 -24 204 0 232 22 C236 28 228 42 214 42 H-90 Z" fill="#F8FAFC" stroke="#24231F" stroke-width="3.5"/>
          <path d="M-90 12 H222" stroke="#0284C7" stroke-width="10"/>
          <path d="M68 -16 L124 -12 L114 2 L64 2 Z" fill="#0F172A"/>
          <text x="4" y="-2" fill="#0F172A" font-size="17" font-weight="900">500系新幹線</text>
          <!-- Smooth low-drag airflow lines -->
          <path d="M234 20 Q168 -36 40 -38" fill="none" stroke="#34D399" stroke-width="3.5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}"/>
        </g>

        <rect x="378" y="294" width="194" height="36" rx="14" fill="#34D399" stroke="#24231F" stroke-width="2.4"/>
        <text x="475" y="318" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">爆音＆空気抵抗を激減!</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">カワセミの嘴が500系新幹線のトンネル爆音を解決！</text>
    </svg>`;
  });

  // 12. Barreleye Fish Transparent Dome Skull + Rotating Emerald Tubular Eyes
  window.registerScene('barreleye_skull', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const eyeAngle = 82 * easeInOutCubic(b1); // 0° (straight UP) -> 82° (forward toward mouth!)
    const bob = Math.sin(lt * 2.2) * 5;
    const preyFloat = Math.sin(lt * 2.6) * 8;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="beDome" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stop-color="#BAE6FD" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#0284C7" stop-opacity="0.16"/>
        </radialGradient>
      </defs>
      <!-- Deep-sea backdrop -->
      <rect x="14" y="14" width="572" height="330" rx="22" fill="#040D1A" stroke="#38BDF8" stroke-width="3"/>
      <!-- Faint deep-sea specks -->
      <circle cx="88" cy="72" r="2.5" fill="#7DD3FC" opacity="0.5"/>
      <circle cx="496" cy="96" r="3" fill="#34D399" opacity="0.45"/>
      <circle cx="430" cy="288" r="2.5" fill="#7DD3FC" opacity="0.4"/>

      <!-- Overhead prey silhouette (Beat 0 target) -->
      <g transform="translate(274,${(58 + preyFloat).toFixed(1)})" opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <path d="M-26 6 C-26 -18 26 -18 26 6 Z" fill="#F472B6" fill-opacity="0.7" stroke="#FBCFE8" stroke-width="2.5"/>
        <path d="M-14 6 Q-18 22 -12 30 M0 6 Q4 24 -2 34 M14 6 Q18 22 12 30" fill="none" stroke="#FBCFE8" stroke-width="2"/>
        <text x="72" y="8" fill="#FBCFE8" font-size="16" font-weight="900">頭上の獲物</text>
      </g>

      <!-- Barreleye Fish Profile (facing RIGHT) -->
      <g transform="translate(0,${bob.toFixed(1)})">
        <!-- Dark rear body & fins -->
        <path d="M64 238 C110 172 188 158 242 178 L242 296 C188 308 112 288 64 238 Z" fill="#1E293B" stroke="#64748B" stroke-width="3"/>
        <polygon points="64,238 28,200 34,274" fill="#334155" stroke="#64748B" stroke-width="2.5"/>

        <!-- Transparent Fluid-Filled Dome Head -->
        <path d="M214 282 L214 176 C228 118 338 112 368 182 C382 214 384 252 366 276 C332 296 254 294 214 282 Z" fill="url(#beDome)" stroke="#7DD3FC" stroke-width="4"/>

        <!-- Mouth & Forward Nostril (clearly labeled NOT an eye!) -->
        <path d="M356 266 Q372 262 378 254" fill="none" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="358" cy="240" r="6" fill="#0F172A" stroke="#FB7185" stroke-width="2.5"/>

        <!-- Rotating Emerald Tubular Eyes INSIDE the transparent dome! -->
        <g transform="translate(274,212) rotate(${eyeAngle.toFixed(1)})">
          <!-- Sightline beam -->
          <polygon points="-24,-34 24,-34 46,-132 -46,-132" fill="rgba(52,211,153,0.18)"/>
          <line x1="0" y1="-34" x2="0" y2="-118" stroke="#34D399" stroke-width="3" stroke-dasharray="8 6"/>
          <!-- Emerald lens cylinder -->
          <rect x="-24" y="-32" width="48" height="58" rx="14" fill="#059669" stroke="#A7F3D0" stroke-width="3"/>
          <ellipse cx="0" cy="-30" rx="22" ry="11" fill="#4ADE80" stroke="#FFFFFF" stroke-width="2.5"/>
          <circle cx="0" cy="-30" r="9" fill="#DCFCE7"/>
        </g>
      </g>

      <!-- Callout: Nostril -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <line x1="364" y1="240" x2="412" y2="270" stroke="#FB7185" stroke-width="2.8" stroke-dasharray="4 3"/>
        <rect x="406" y="254" width="166" height="56" rx="14" fill="rgba(15,23,42,0.94)" stroke="#FB7185" stroke-width="2.6"/>
        <text x="489" y="279" text-anchor="middle" fill="#FB7185" font-size="16" font-weight="900">ここは「鼻の穴」</text>
        <text x="489" y="301" text-anchor="middle" fill="#E2E8F0" font-size="13.5" font-weight="800">目に見えるけど鼻！</text>
      </g>

      <!-- Beat 0 vs Beat 1 Status Card -->
      <rect x="400" y="128" width="174" height="106" rx="16" fill="rgba(10,26,38,0.94)" stroke="${b1 > 0.35 ? '#FFDA4D' : '#34D399'}" stroke-width="3"/>
      <text x="487" y="158" text-anchor="middle" fill="#34D399" font-size="16" font-weight="900">緑の筒＝本物の目</text>
      <text x="487" y="188" text-anchor="middle" fill="${b1 > 0.35 ? '#FFDA4D' : '#FFFFFF'}" font-size="20" font-weight="900">${b1 > 0.35 ? '前方へ回転！' : '真上を監視中'}</text>
      <text x="487" y="216" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">${b1 > 0.35 ? '口元を見て捕食!' : '頭上の影をサーチ'}</text>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">普段は真上を見張り、捕食時だけ頭の中で目が前方回転！</text>
    </svg>`;
  });

  // 13. Amami Puffer Circle: Top-down 2m radial geometric sand mandala built by 12cm pufferfish
  window.registerScene('amami_puffer_circle', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const bloom = easeOutCubic(b0);
    const cx = 212, cy = 184;

    // 24 radial sand ridges radiating outward
    let ridges = '';
    const rays = 24;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      const rIn = 46 * bloom;
      const rOut = (132 + (i % 2 === 0 ? 12 : -4)) * bloom;
      const x1 = cx + Math.cos(a) * rIn;
      const y1 = cy + Math.sin(a) * rIn;
      const x2 = cx + Math.cos(a) * rOut;
      const y2 = cy + Math.sin(a) * rOut;
      ridges += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i % 2 === 0 ? '#FDE68A' : '#B45309'}" stroke-width="${i % 2 === 0 ? 6.5 : 4}" stroke-linecap="round" opacity="${(0.35 + 0.65 * bloom).toFixed(2)}"/>`;
    }

    // Tiny 12cm pufferfish swimming along grooves carving sand
    const fAng = lt * 1.15;
    const fRad = 86 + Math.sin(lt * 3.2) * 28;
    const fx = cx + Math.cos(fAng) * fRad;
    const fy = cy + Math.sin(fAng) * fRad;
    const fDeg = (fAng * 180) / Math.PI + 90;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="amamiSand" cx="38%" cy="46%" r="58%">
          <stop offset="0%" stop-color="#0E5A75"/><stop offset="100%" stop-color="#072738"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="330" rx="22" fill="url(#amamiSand)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Geometric 2m Sand Mandala -->
      <circle cx="${cx}" cy="${cy}" r="${(142 * bloom).toFixed(1)}" fill="rgba(217,119,6,0.22)" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="8 6"/>
      ${ridges}
      <!-- Inner fine-sand spawning nest -->
      <circle cx="${cx}" cy="${cy}" r="${(48 * bloom).toFixed(1)}" fill="#D97706" fill-opacity="0.55" stroke="#FEF08A" stroke-width="3.5"/>
      <circle cx="${cx}" cy="${cy}" r="${(26 * bloom).toFixed(1)}" fill="rgba(255,253,247,0.34)" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">産卵の中心</text>

      <!-- Tiny 12cm Pufferfish carving the sand -->
      <g transform="translate(${fx.toFixed(1)},${fy.toFixed(1)}) rotate(${fDeg.toFixed(1)})">
        <ellipse cx="0" cy="0" rx="14" ry="8.5" fill="#FFDA4D" stroke="#24231F" stroke-width="2.2"/>
        <polygon points="-13,0 -22,-6 -22,6" fill="#F59E0B"/>
        <circle cx="8" cy="-3" r="2" fill="#0F172A"/><circle cx="8" cy="3" r="2" fill="#0F172A"/>
      </g>

      <!-- Diameter Ruler across bottom of circle -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="72" y1="334" x2="352" y2="334" stroke="#FFDA4D" stroke-width="3.5"/>
        <polygon points="72,334 84,328 84,340" fill="#FFDA4D"/>
        <polygon points="352,334 340,328 340,340" fill="#FFDA4D"/>
        <rect x="158" y="316" width="108" height="28" rx="14" fill="#FFDA4D"/>
        <text x="212" y="335" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">直径 約2m</text>
      </g>

      <!-- Right Side Size Comparison & Timeline Cards -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="382" y="32" width="188" height="136" rx="18" fill="rgba(12,24,38,0.94)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="476" y="62" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">驚異のサイズ差</text>
        <text x="476" y="96" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">体長 約12cm</text>
        <text x="476" y="122" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">↓ 体の16倍以上!</text>
        <text x="476" y="152" text-anchor="middle" fill="#34D399" font-size="22" font-weight="900">巣は直径 約2m</text>
      </g>

      <g opacity="${b1.toFixed(3)}">
        <rect x="382" y="186" width="188" height="136" rx="18" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="476" y="218" text-anchor="middle" fill="#7DD3FC" font-size="16.5" font-weight="900">オス1匹の大作</text>
        <text x="476" y="256" text-anchor="middle" fill="#FFDA4D" font-size="28" font-weight="900">約1週間</text>
        <text x="476" y="286" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">ヒレで砂をかき分け</text>
        <text x="476" y="308" text-anchor="middle" fill="#A7F3D0" font-size="15" font-weight="800">完璧な放射状円形に!</text>
      </g>

      <rect x="14" y="356" width="572" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">わずか12cmのオスが1週間かけ彫り上げる愛のアート！</text>
    </svg>`;
  });
})();
