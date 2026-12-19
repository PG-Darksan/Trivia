// Bespoke animated SVG scenes for category: plants
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Onion Bulb Cross-Section: thick swollen leaf bases (scales) vs short basal stem & thin roots
  window.registerScene('onion_bulb_layers', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sway = Math.sin(lt * 2.2) * 3.5;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.0);
    const rootWave = Math.sin(lt * 2.8) * 3.0;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="onBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07221E"/><stop offset="100%" stop-color="#0E3830"/>
        </linearGradient>
        <linearGradient id="onSoil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4A2F1D"/><stop offset="100%" stop-color="#29190F"/>
        </linearGradient>
        <radialGradient id="onSkin" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#B45309"/>
        </radialGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#onBg)" stroke="rgba(52,211,153,0.45)" stroke-width="2.5"/>
      <!-- Soil horizon -->
      <rect x="14" y="264" width="572" height="78" rx="14" fill="url(#onSoil)"/>
      <line x1="14" y1="264" x2="586" y2="264" stroke="#78350F" stroke-width="3"/>

      <!-- Green upper leaves emerging from neck -->
      <g transform="translate(196,86)">
        <path d="M-8 0 Q${(-20 + sway).toFixed(1)} -36 ${(-32 + sway * 1.4).toFixed(1)} -64" fill="none" stroke="#34D399" stroke-width="11" stroke-linecap="round"/>
        <path d="M0 0 Q${(sway * 0.6).toFixed(1)} -40 ${(4 + sway).toFixed(1)} -68" fill="none" stroke="#10B981" stroke-width="10" stroke-linecap="round"/>
        <path d="M8 0 Q${(22 + sway).toFixed(1)} -34 ${(34 + sway * 1.3).toFixed(1)} -60" fill="none" stroke="#34D399" stroke-width="10" stroke-linecap="round"/>
      </g>

      <!-- Fibrous roots (beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}" fill="none" stroke="#FDE68A" stroke-width="2.8" stroke-linecap="round">
        <path d="M168 282 Q${(154 + rootWave).toFixed(1)} 306 144 330"/>
        <path d="M180 284 Q${(172 - rootWave).toFixed(1)} 310 166 334"/>
        <path d="M196 286 Q${(196 + rootWave).toFixed(1)} 312 194 336"/>
        <path d="M212 284 Q${(220 - rootWave).toFixed(1)} 310 224 334"/>
        <path d="M224 282 Q${(238 + rootWave).toFixed(1)} 306 248 330"/>
      </g>

      <!-- Onion bulb vertical cutaway -->
      <g transform="translate(196,192)">
        <!-- Outer papery golden skin -->
        <path d="M0 -114 C16 -104 20 -90 36 -80 C94 -60 112 20 90 66 C74 96 34 94 0 94 C-34 94 -74 96 -90 66 C-112 20 -94 -60 -36 -80 C-20 -90 -16 -104 0 -114 Z" fill="url(#onSkin)" stroke="#24231F" stroke-width="3.5"/>

        <!-- Swollen concentric leaf layers (鱗茎) highlighted on beat 1 -->
        <g opacity="${(0.55 + 0.45 * b1).toFixed(3)}">
          <path d="M0 -98 C14 -88 18 -76 32 -68 C78 -50 92 18 74 58 C60 82 26 80 0 80 C-26 80 -60 82 -74 58 C-92 18 -78 -50 -32 -68 C-18 -76 -14 -88 0 -98 Z" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.4"/>
          <path d="M0 -84 C12 -74 15 -62 26 -54 C60 -38 70 16 56 50 C44 70 20 72 0 72 C-20 72 -44 70 -56 50 C-70 16 -60 -38 -26 -54 C-15 -62 -12 -74 0 -84 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/>
          <path d="M0 -68 C10 -58 12 -46 18 -38 C42 -24 48 16 38 44 C30 60 14 66 0 66 C-14 66 -30 60 -38 44 C-48 16 -42 -24 -18 -38 C-12 -46 -10 -58 0 -68 Z" fill="#FFFDF7" stroke="#F59E0B" stroke-width="2.2"/>
          <path d="M0 -50 C14 -34 24 8 18 42 C14 54 6 60 0 60 C-6 60 -14 54 -18 42 C-24 8 -14 -34 0 -50 Z" fill="#ECFDF5" stroke="#10B981" stroke-width="2.4"/>
          <!-- Inner growing leaf sprout -->
          <path d="M0 -42 C5 -14 6 24 0 56 C-6 24 -5 -14 0 -42 Z" fill="#34D399"/>
        </g>

        <!-- Glowing highlight contour around swollen leaves on beat 1 -->
        <ellipse cx="0" cy="6" rx="84" ry="72" fill="none" stroke="#FFDA4D" stroke-width="3.2" stroke-dasharray="10 6" opacity="${(b1 * pulse).toFixed(2)}"/>

        <!-- Short flattened hard basal stem plate (底の硬い芯＝茎) on beat 0 -->
        <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
          <path d="M-36 82 Q0 68 36 82 L28 96 Q0 100 -28 96 Z" fill="#D97706" stroke="#FFDA4D" stroke-width="3"/>
          <circle cx="0" cy="86" r="5" fill="#FFDA4D"/>
        </g>
      </g>

      <!-- Callout 1: Swollen Leaves (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 16).toFixed(1)},0)">
        <polyline points="274,146 334,94 352,94" fill="none" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="274" cy="146" r="7" fill="#FFDA4D" stroke="#07221E" stroke-width="2.5"/>
        <rect x="352" y="42" width="222" height="96" rx="16" fill="rgba(12,30,26,0.95)" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="366" y="54" width="110" height="24" rx="12" fill="#FFDA4D"/>
        <text x="421" y="71" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">食べる白い層</text>
        <text x="368" y="104" fill="#FFFFFF" font-size="21" font-weight="900">「葉」の重なり！</text>
        <text x="368" y="128" fill="#FDE68A" font-size="14" font-weight="800">養分を蓄えた「鱗茎」</text>
      </g>

      <!-- Callout 2: Basal Stem (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}" transform="translate(${((1 - b0) * 16).toFixed(1)},0)">
        <polyline points="232,276 334,196 352,196" fill="none" stroke="#34D399" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="232" cy="276" r="7" fill="#34D399" stroke="#07221E" stroke-width="2.5"/>
        <rect x="352" y="156" width="222" height="74" rx="16" fill="rgba(12,30,26,0.95)" stroke="#34D399" stroke-width="2.8"/>
        <text x="368" y="186" fill="#34D399" font-size="18.5" font-weight="900">底の硬い芯 ＝「茎」</text>
        <text x="368" y="214" fill="#CBD5E1" font-size="14.5" font-weight="700">短く平らな本当の茎</text>
      </g>

      <!-- Callout 3: Fibrous Roots (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}" transform="translate(${((1 - b0) * 16).toFixed(1)},0)">
        <polyline points="236,314 334,290 352,290" fill="none" stroke="#38BDF8" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="236" cy="314" r="7" fill="#38BDF8" stroke="#07221E" stroke-width="2.5"/>
        <rect x="352" y="248" width="222" height="74" rx="16" fill="rgba(12,30,26,0.95)" stroke="#38BDF8" stroke-width="2.8"/>
        <text x="368" y="278" fill="#38BDF8" font-size="18.5" font-weight="900">下のヒゲ ＝「根」</text>
        <text x="368" y="306" fill="#CBD5E1" font-size="14.5" font-weight="700">芯から土へ伸びる根</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">私たちが食べる白い部分は「葉」が重なった鱗茎！</text>
    </svg>`;
  });

  // 2. Lotus Effect Microscopic Zoom: Double micro-papillae + nano wax crystals lifting a rolling water bead
  window.registerScene('lotus_nano_bumps', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const rollCycle = Math.sin(lt * 1.35);
    const dropX = 290 + rollCycle * 115 * b1;
    const dropY = 178 + Math.sin(lt * 5.4) * 2.2;
    const spinDeg = (rollCycle * 130).toFixed(1);

    // Build 7 micro-papillae domes with nano wax spikes
    let bumpsSvg = '';
    for (let i = 0; i < 7; i++) {
      const bx = 66 + i * 78;
      const by = 276;
      bumpsSvg += `<ellipse cx="${bx}" cy="${by}" rx="28" ry="36" fill="#10B981" stroke="#047857" stroke-width="2.5"/>`;
      // Nano wax crystal spikes along the top arc of each dome
      for (let k = -4; k <= 4; k++) {
        const ang = (-90 + k * 19) * Math.PI / 180;
        const x1 = bx + Math.cos(ang) * 26;
        const y1 = by + Math.sin(ang) * 34;
        const x2 = bx + Math.cos(ang) * (34 + (k % 2 === 0 ? 3 : 0));
        const y2 = by + Math.sin(ang) * (42 + (k % 2 === 0 ? 3 : 0));
        bumpsSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#D1FAE5" stroke-width="2.4" stroke-linecap="round"/>`;
      }
      // Trapped air cushion glow in valleys between domes
      if (i < 6) {
        bumpsSvg += `<ellipse cx="${bx + 39}" cy="264" rx="14" ry="9" fill="rgba(56,189,248,0.28)" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="3 3"/>`;
      }
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="ltBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#061E24"/><stop offset="100%" stop-color="#0D3532"/>
        </linearGradient>
        <radialGradient id="ltDrop" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#E0F2FE" stop-opacity="0.96"/>
          <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.82"/>
          <stop offset="100%" stop-color="#0284C7" stop-opacity="0.92"/>
        </radialGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#ltBg)" stroke="rgba(56,189,248,0.45)" stroke-width="2.5"/>

      <!-- Microscope header chip -->
      <rect x="26" y="24" width="178" height="32" rx="16" fill="rgba(15,23,42,0.88)" stroke="#34D399" stroke-width="2"/>
      <text x="115" y="45" text-anchor="middle" fill="#A7F3D0" font-size="14.5" font-weight="900">顕微鏡ズーム（二重構造）</text>

      <!-- Lotus leaf epidermis base -->
      <rect x="16" y="280" width="568" height="62" rx="14" fill="#065F46" stroke="#047857" stroke-width="2"/>
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">${bumpsSvg}</g>

      <!-- Mud particles lying on surface before being scooped -->
      <g opacity="${(0.85 * b0).toFixed(2)}">
        <circle cx="96" cy="236" r="5.5" fill="#92400E" stroke="#FDE68A" stroke-width="1.2"/>
        <circle cx="504" cy="238" r="6" fill="#78350F" stroke="#FDE68A" stroke-width="1.2"/>
      </g>

      <!-- Rolling spherical water droplet (contact angle > 150deg) on beat 1 -->
      <g transform="translate(${dropX.toFixed(1)},${dropY.toFixed(1)}) scale(${(0.55 + 0.45 * easeOutBack(b1)).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <!-- Soft glow halo -->
        <circle cx="0" cy="0" r="68" fill="rgba(56,189,248,0.16)"/>
        <!-- Water sphere perched lightly on nano-tips -->
        <circle cx="0" cy="0" r="58" fill="url(#ltDrop)" stroke="#FFFFFF" stroke-width="3.2"/>
        <!-- Specular reflection -->
        <ellipse cx="-20" cy="-22" rx="16" ry="9" transform="rotate(-32 -20 -22)" fill="#FFFFFF" opacity="0.78"/>
        <!-- Rotating mud particles trapped & rolled off by droplet -->
        <g transform="rotate(${spinDeg})">
          <circle cx="34" cy="24" r="7" fill="#78350F" stroke="#FDE68A" stroke-width="1.8"/>
          <circle cx="-26" cy="36" r="5.5" fill="#92400E" stroke="#FDE68A" stroke-width="1.5"/>
          <circle cx="14" cy="-38" r="5" fill="#78350F" stroke="#FDE68A" stroke-width="1.5"/>
        </g>
        <text x="0" y="6" text-anchor="middle" fill="#0F172A" font-size="18" font-weight="900">水玉</text>
      </g>

      <!-- Motion direction arrows for rolling droplet -->
      <g opacity="${(b1 * 0.85).toFixed(2)}">
        <path d="M${(dropX - 88).toFixed(1)} 172 L${(dropX - 68).toFixed(1)} 172" stroke="#FFDA4D" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M${(dropX + 68).toFixed(1)} 172 L${(dropX + 88).toFixed(1)} 172" stroke="#FFDA4D" stroke-width="3.5" stroke-linecap="round"/>
      </g>

      <!-- Callout: Double Micro/Nano Structure (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="26" y="294" width="268" height="38" rx="12" fill="rgba(6,24,22,0.92)" stroke="#34D399" stroke-width="2.2"/>
        <text x="160" y="319" text-anchor="middle" fill="#A7F3D0" font-size="15.5" font-weight="900">マイクロ突起 × ナノワックス結晶</text>

        <rect x="312" y="294" width="260" height="38" rx="12" fill="rgba(6,24,22,0.92)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="442" y="319" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">隙間の空気層が水滴を点で支える</text>
      </g>

      <!-- Callout: Self-Cleaning Action (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="322" y="24" width="250" height="58" rx="14" fill="rgba(12,24,38,0.94)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="447" y="48" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">泥粒を巻き込んで転がる！</text>
        <text x="447" y="71" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">ハスの葉の「自浄作用」</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">ミクロ×ナノの二重凹凸が泥汚れまで転がり落とす！</text>
    </svg>`;
  });

  // 3. Cashew Apple & Single Dangling Kidney-Shaped Cashew Nut with X-ray seed reveal
  window.registerScene('cashew_apple_nut', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sway = Math.sin(lt * 1.9) * 3.2;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="caBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07241D"/><stop offset="100%" stop-color="#113C30"/>
        </linearGradient>
        <linearGradient id="caApple" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#EF4444"/>
          <stop offset="55%" stop-color="#F97316"/>
          <stop offset="100%" stop-color="#FACC15"/>
        </linearGradient>
        <linearGradient id="caShell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#A8A29E"/><stop offset="100%" stop-color="#57534E"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#caBg)" stroke="rgba(251,146,60,0.45)" stroke-width="2.5"/>

      <!-- Tropical branch & glossy leaves -->
      <path d="M20 44 Q165 62 320 46" fill="none" stroke="#78350F" stroke-width="9" stroke-linecap="round"/>
      <g fill="#10B981" stroke="#064E3B" stroke-width="2.5">
        <ellipse cx="104" cy="48" rx="48" ry="20" transform="rotate(-18 104 48)"/>
        <ellipse cx="268" cy="54" rx="46" ry="19" transform="rotate(20 268 54)"/>
        <ellipse cx="134" cy="72" rx="34" ry="14" transform="rotate(28 134 72)" fill="#34D399"/>
      </g>

      <!-- Hanging Cashew Apple + Nut (gentle breeze sway around stem top) -->
      <g transform="rotate(${sway.toFixed(2)} 192 52)">
        <!-- Short stem -->
        <line x1="192" y1="50" x2="192" y2="74" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>

        <!-- Pear/Apple-shaped swollen receptacle (Cashew Apple) on beat 0 -->
        <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <path d="M192 70 C226 70 242 108 248 148 C254 192 232 218 192 218 C152 218 130 192 136 148 C142 108 158 70 192 70 Z" fill="url(#caApple)" stroke="#24231F" stroke-width="3.5"/>
          <!-- Specular shine -->
          <path d="M164 104 Q152 142 162 182" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="7" stroke-linecap="round"/>
        </g>

        <!-- Single kidney-shaped hard shell dangling from the bottom tip on beat 1 -->
        <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
          <!-- Outer hard toxic shell -->
          <path d="M180 214 C162 222 152 252 166 284 C178 312 214 316 230 296 C244 278 230 256 214 256 C202 256 202 242 206 216 Z" fill="url(#caShell)" stroke="#24231F" stroke-width="3.5"/>
          <!-- Glowing X-ray cutout showing the creamy curved cashew kernel inside! -->
          <path d="M184 232 C173 240 168 260 178 280 C187 296 208 298 218 286 C225 276 216 266 204 266 C194 266 192 252 194 234 Z" fill="#FEF3C7" stroke="#FFDA4D" stroke-width="2.6" opacity="${b1.toFixed(3)}"/>
          <circle cx="195" cy="268" r="${(46 + pulse * 6).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.4" stroke-dasharray="7 5" opacity="${(b1 * 0.8).toFixed(2)}"/>
        </g>
      </g>

      <!-- Callout 1: Cashew Apple (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}" transform="translate(${((1 - b0) * 16).toFixed(1)},0)">
        <polyline points="246,136 318,104 338,104" fill="none" stroke="#FB923C" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="246" cy="136" r="7" fill="#FB923C" stroke="#07241D" stroke-width="2.5"/>
        <rect x="338" y="48" width="234" height="106" rx="16" fill="rgba(12,30,26,0.95)" stroke="#FB923C" stroke-width="3"/>
        <rect x="352" y="60" width="116" height="24" rx="12" fill="#FB923C"/>
        <text x="410" y="77" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">リンゴ状の部分</text>
        <text x="354" y="112" fill="#FFFFFF" font-size="20" font-weight="900">カシューアップル</text>
        <text x="354" y="138" fill="#FED7AA" font-size="14.5" font-weight="800">花托が膨らんだ「偽果」</text>
      </g>

      <!-- Callout 2: Single Cashew Nut (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 16).toFixed(1)},0)">
        <polyline points="232,272 318,244 338,244" fill="none" stroke="#FFDA4D" stroke-width="3.2" stroke-dasharray="5 3"/>
        <circle cx="232" cy="272" r="7" fill="#FFDA4D" stroke="#07241D" stroke-width="2.5"/>
        <rect x="338" y="176" width="234" height="148" rx="16" fill="rgba(12,30,26,0.96)" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="352" y="188" width="136" height="24" rx="12" fill="#FFDA4D"/>
        <text x="420" y="205" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">先端にたった1粒！</text>
        <text x="354" y="240" fill="#FFFFFF" font-size="20" font-weight="900">カシューナッツ</text>
        <text x="354" y="266" fill="#FDE68A" font-size="14.5" font-weight="800">勾玉形の硬い殻の中の種子</text>
        <rect x="352" y="280" width="206" height="30" rx="10" fill="rgba(251,113,133,0.22)" stroke="#FB7185" stroke-width="1.8"/>
        <text x="455" y="300" text-anchor="middle" fill="#FDA4AF" font-size="13.5" font-weight="900">⚠ 殻にウルシ科のかぶれ油</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">果肉の外へ飛び出して「お尻に1粒だけ」実る！</text>
    </svg>`;
  });

  // 4. Crown Shyness Canopy: Worm's-eye view straight up into forest canopy with luminous sky channels
  window.registerScene('crown_shyness_canopy', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const s1 = Math.sin(lt * 1.6) * 2.4;
    const s2 = Math.cos(lt * 1.8 + 1.0) * 2.4;
    const s3 = Math.sin(lt * 1.5 + 2.2) * 2.2;
    const glow = 0.55 + 0.45 * Math.sin(lt * 3.4);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="csSky" cx="50%" cy="46%" r="65%">
          <stop offset="0%" stop-color="#E0F2FE"/>
          <stop offset="55%" stop-color="#7DD3FC"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </radialGradient>
        <clipPath id="csFrame"><rect x="14" y="14" width="572" height="328" rx="18"/></clipPath>
      </defs>

      <!-- Glowing sunlit sky shining through the canopy channels -->
      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#csSky)" stroke="#38BDF8" stroke-width="3"/>

      <g clip-path="url(#csFrame)">
        <!-- Distant dark tree trunks converging toward sky center -->
        <g stroke="#291D14" stroke-width="10" stroke-linecap="round" opacity="0.55">
          <line x1="20" y1="20" x2="120" y2="96"/>
          <line x1="580" y1="20" x2="478" y2="98"/>
          <line x1="20" y1="340" x2="142" y2="262"/>
          <line x1="580" y1="340" x2="460" y2="258"/>
        </g>

        <!-- Crown 1: Top-Left canopy cluster (sways without touching neighbors!) -->
        <g transform="translate(${s1.toFixed(1)},${(s2 * 0.6).toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <path d="M8 8 L266 8 C264 50 246 82 222 108 C196 134 152 156 106 160 C62 164 26 154 8 144 Z" fill="#065F46" stroke="#022C22" stroke-width="3"/>
          <circle cx="72" cy="64" r="38" fill="#047857" opacity="0.8"/>
          <circle cx="152" cy="52" r="42" fill="#059669" opacity="0.75"/>
          <circle cx="212" cy="48" r="28" fill="#10B981" opacity="0.6"/>
          <circle cx="118" cy="116" r="32" fill="#047857" opacity="0.8"/>
        </g>

        <!-- Crown 2: Top-Right canopy cluster -->
        <g transform="translate(${(-s2).toFixed(1)},${(s1 * 0.7).toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <path d="M298 8 L592 8 L592 162 C552 168 504 166 462 150 C414 132 378 106 344 82 C318 64 302 36 298 8 Z" fill="#064E3B" stroke="#022C22" stroke-width="3"/>
          <circle cx="412" cy="54" r="40" fill="#047857" opacity="0.8"/>
          <circle cx="512" cy="66" r="46" fill="#059669" opacity="0.72"/>
          <circle cx="482" cy="120" r="32" fill="#10B981" opacity="0.58"/>
        </g>

        <!-- Crown 3: Center Island Crown (clearly separated by sky river all around!) -->
        <g transform="translate(${(s3 * 0.8).toFixed(1)},${(-s1 * 0.7).toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <path d="M294 94 C340 94 388 128 404 168 C418 206 384 246 334 252 C278 258 214 248 194 210 C176 176 202 126 244 106 C262 98 278 94 294 94 Z" fill="#047857" stroke="#022C22" stroke-width="3"/>
          <circle cx="268" cy="152" r="36" fill="#059669" opacity="0.82"/>
          <circle cx="338" cy="166" r="38" fill="#10B981" opacity="0.7"/>
          <circle cx="294" cy="212" r="32" fill="#065F46" opacity="0.8"/>
        </g>

        <!-- Crown 4: Bottom-Left canopy cluster -->
        <g transform="translate(${(-s1 * 0.8).toFixed(1)},${(s3 * 0.6).toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <path d="M8 184 C54 182 108 184 146 206 C182 226 196 266 226 292 C246 310 256 328 258 346 L8 346 Z" fill="#064E3B" stroke="#022C22" stroke-width="3"/>
          <circle cx="76" cy="242" r="42" fill="#059669" opacity="0.72"/>
          <circle cx="152" cy="288" r="40" fill="#047857" opacity="0.82"/>
        </g>

        <!-- Crown 5: Bottom-Right canopy cluster -->
        <g transform="translate(${(s2 * 0.9).toFixed(1)},${(-s3 * 0.6).toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <path d="M592 192 L592 346 L296 346 C300 318 320 286 358 274 C404 260 440 226 482 204 C518 186 558 186 592 192 Z" fill="#065F46" stroke="#022C22" stroke-width="3"/>
          <circle cx="496" cy="256" r="44" fill="#047857" opacity="0.82"/>
          <circle cx="404" cy="304" r="36" fill="#059669" opacity="0.72"/>
        </g>

        <!-- Glowing sky river highlight paths appearing on beat 1 -->
        <g fill="none" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="8 6" opacity="${(b1 * glow).toFixed(2)}">
          <path d="M282 14 C280 56 260 88 228 108 C184 136 168 172 184 214 C202 258 264 268 278 338"/>
          <path d="M282 86 C332 88 386 122 412 162 C442 208 510 176 584 178"/>
          <path d="M18 168 C78 174 140 172 184 198"/>
        </g>
      </g>

      <!-- Beat 0 Badge on center crown -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="206" y="150" width="188" height="52" rx="14" fill="rgba(6,24,20,0.92)" stroke="#34D399" stroke-width="2.6"/>
        <text x="300" y="173" text-anchor="middle" fill="#34D399" font-size="15" font-weight="900">木のてっぺん＝樹冠</text>
        <text x="300" y="194" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">（クラウン）</text>
      </g>

      <!-- Beat 1 Badges highlighting the sky channels -->
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 10).toFixed(1)})">
        <rect x="26" y="24" width="230" height="52" rx="14" fill="rgba(7,22,34,0.94)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="141" y="47" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">空が川のように透ける隙間</text>
        <text x="141" y="68" text-anchor="middle" fill="#BAE6FD" font-size="13.5" font-weight="800">隣り合う枝先がピタッと停止！</text>

        <rect x="358" y="280" width="216" height="46" rx="14" fill="rgba(7,22,34,0.92)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="466" y="309" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">ユーカリ・リュウノウジュ等</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">森を見上げると浮かぶ美しい「網目模様」の天井！</text>
    </svg>`;
  });

  // 5. Sankayou Rain-to-Glass Optics: Air pockets scatter light (White) -> Rain fills gaps -> Light passes through (Transparent!)
  window.registerScene('sankayou_rain_glass', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 42) % 24).toFixed(1);

    // Animated falling rain drops on the right side
    let rainSvg = '';
    for (let i = 0; i < 6; i++) {
      const rx = 344 + i * 40;
      const p = (lt * 1.15 + i * 0.23) % 1;
      const ry = 66 + p * 84;
      rainSvg += `<path d="M${rx} ${ry.toFixed(1)} C${rx} ${ry.toFixed(1)} ${rx - 4} ${(ry + 8).toFixed(1)} ${rx - 4} ${(ry + 11).toFixed(1)} A4 4 0 0 0 ${rx + 4} ${(ry + 11).toFixed(1)} Z" fill="#38BDF8" opacity="${(0.85 * (1 - p * 0.5) * b1).toFixed(2)}"/>`;
    }

    // Petal cell circles inside both boxes
    const cellsL = [[68, 174], [116, 178], [164, 172], [212, 178], [250, 174], [92, 206], [142, 204], [190, 208], [234, 204]];
    const cellsR = [[358, 174], [406, 178], [454, 172], [502, 178], [542, 174], [382, 206], [432, 204], [480, 208], [524, 204]];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="skBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#071E2B"/><stop offset="100%" stop-color="#0E303E"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#skBg)" stroke="rgba(125,211,252,0.42)" stroke-width="2.5"/>

      <!-- LEFT PANEL: DRY WHITE PETAL (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="24" y="24" width="256" height="308" rx="16" fill="rgba(255,255,255,0.06)" stroke="#E2E8F0" stroke-width="2.6"/>
        <rect x="44" y="34" width="216" height="30" rx="15" fill="#E2E8F0"/>
        <text x="152" y="55" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">① 普段（乾いた状態）</text>

        <!-- Petal cross-section with AIR gaps -->
        <rect x="38" y="148" width="228" height="82" rx="14" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5"/>
        ${cellsL.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="14" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.6"/>`).join('')}
        <rect x="92" y="176" width="120" height="24" rx="10" fill="rgba(15,23,42,0.86)"/>
        <text x="152" y="193" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">隙間に「空気」</text>

        <!-- Sunlight hitting air gaps and SCATTERING everywhere -->
        <g stroke="#FFDA4D" stroke-width="3.6" stroke-dasharray="8 5" stroke-dashoffset="${dashOff}" stroke-linecap="round">
          <line x1="112" y1="74" x2="112" y2="150"/>
          <line x1="192" y1="74" x2="192" y2="150"/>
          <!-- Scattered bounce arrows -->
          <line x1="112" y1="150" x2="62" y2="96"/>
          <line x1="112" y1="150" x2="148" y2="94"/>
          <line x1="192" y1="150" x2="158" y2="96"/>
          <line x1="192" y1="150" x2="244" y2="98"/>
        </g>
        <text x="152" y="136" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">光を乱反射！</text>

        <!-- White flower result -->
        <g transform="translate(152,276)">
          ${[0, 60, 120, 180, 240, 300].map(d => `<ellipse cx="0" cy="-16" rx="9" ry="15" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.4" transform="rotate(${d})"/>`).join('')}
          <circle cx="0" cy="0" r="7" fill="#FACC15"/>
        </g>
        <text x="152" y="322" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">真っ白に見える</text>
      </g>

      <!-- CENTER TRANSITION ARROW -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <circle cx="300" cy="186" r="24" fill="#38BDF8" stroke="#0F172A" stroke-width="3"/>
        <text x="300" y="193" text-anchor="middle" fill="#0F172A" font-size="22" font-weight="900">➔</text>
        <rect x="274" y="128" width="52" height="24" rx="12" fill="#0EA5E9"/>
        <text x="300" y="145" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">雨・露</text>
      </g>

      <!-- RIGHT PANEL: WET TRANSPARENT PETAL (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}">
        <rect x="320" y="24" width="256" height="308" rx="16" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="3"/>
        <rect x="340" y="34" width="216" height="30" rx="15" fill="#38BDF8"/>
        <text x="448" y="55" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">② 雨に濡れると透明に</text>

        ${rainSvg}

        <!-- Petal cross-section filled with WATER -->
        <rect x="334" y="148" width="228" height="82" rx="14" fill="rgba(56,189,248,0.28)" stroke="#7DD3FC" stroke-width="2.5"/>
        ${cellsR.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="14" fill="rgba(186,230,253,0.22)" stroke="rgba(186,230,253,0.65)" stroke-width="1.5"/>`).join('')}
        <rect x="388" y="176" width="120" height="24" rx="10" fill="rgba(14,116,144,0.92)"/>
        <text x="448" y="193" text-anchor="middle" fill="#E0F2FE" font-size="13.5" font-weight="900">水が隙間を満たす</text>

        <!-- Straight unbroken transmitted rays passing CLEANLY THROUGH! -->
        <g stroke="#7DD3FC" stroke-width="4" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round">
          <line x1="406" y1="84" x2="406" y2="250"/>
          <line x1="490" y1="84" x2="490" y2="250"/>
        </g>
        <polygon points="406,256 399,244 413,244" fill="#7DD3FC"/>
        <polygon points="490,256 483,244 497,244" fill="#7DD3FC"/>

        <!-- Transparent crystal flower showing EMERALD LEAF right through it! -->
        <g transform="translate(448,278)">
          <!-- Background green leaf visible through petals -->
          <path d="M-38 14 Q0 -26 42 -10 Q14 26 -38 14 Z" fill="#10B981" stroke="#064E3B" stroke-width="2"/>
          <line x1="-32" y1="12" x2="32" y2="-6" stroke="#A7F3D0" stroke-width="2"/>
          <!-- Translucent glass petals on top -->
          ${[0, 60, 120, 180, 240, 300].map(d => `<ellipse cx="0" cy="-16" rx="9" ry="15" fill="rgba(224,242,254,0.26)" stroke="#BAE6FD" stroke-width="1.8" transform="rotate(${d})"/>`).join('')}
          <circle cx="0" cy="0" r="6" fill="#FACC15"/>
        </g>
        <text x="448" y="322" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">向こうの葉まで透ける！</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">隙間に水が入り乱反射が消えることでガラス化！</text>
    </svg>`;
  });

  // 6. Darwin's Star Orchid (30cm spur) & Predicted Giant Hawk Moth uncurling matching 30cm proboscis
  window.registerScene('darwin_orchid_moth', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const hoverY = Math.sin(lt * 5.2) * 4.0;
    const wingScale = 0.65 + 0.35 * Math.sin(lt * 20.0);
    const nectarGlow = 0.6 + 0.4 * Math.sin(lt * 4.0);
    const probeP = easeInOutCubic(b1);
    const probeEndY = 104 + probeP * 212;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="dmBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#06171C"/><stop offset="100%" stop-color="#0E2E2B"/>
        </linearGradient>
        <linearGradient id="dmSpur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#86EFAC"/><stop offset="78%" stop-color="#22C55E"/><stop offset="100%" stop-color="#FFDA4D"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#dmBg)" stroke="rgba(52,211,153,0.45)" stroke-width="2.5"/>

      <!-- Night forest stars -->
      <g fill="#FEF08A" opacity="0.55">
        <circle cx="56" cy="42" r="2"/><circle cx="290" cy="36" r="2.2"/><circle cx="520" cy="48" r="2"/>
        <circle cx="468" cy="282" r="1.8"/><circle cx="348" cy="248" r="2"/>
      </g>

      <!-- 30cm Vertical Ruler (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <line x1="76" y1="98" x2="76" y2="322" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="6 4"/>
        <polygon points="76,94 70,106 82,106" fill="#FFDA4D"/>
        <polygon points="76,326 70,314 82,314" fill="#FFDA4D"/>
        <rect x="26" y="188" width="98" height="44" rx="12" fill="#0F172A" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="75" y="207" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">蜜の管</text>
        <text x="75" y="225" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">約 30 cm</text>
      </g>

      <!-- Madagascar Star Orchid + 30cm Nectar Spur (Beat 0) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <!-- Long slender 30cm spur hanging straight down -->
        <path d="M196 104 C188 164 186 244 184 322" fill="none" stroke="url(#dmSpur)" stroke-width="11" stroke-linecap="round"/>
        <path d="M196 104 C188 164 186 244 184 322" fill="none" stroke="#064E3B" stroke-width="2.2"/>
        <!-- Glowing golden nectar pool at the very bottom -->
        <ellipse cx="184" cy="316" rx="11" ry="15" fill="#FFDA4D" opacity="${nectarGlow.toFixed(2)}"/>
        <rect x="116" y="298" width="56" height="24" rx="10" fill="rgba(255,218,77,0.92)"/>
        <text x="144" y="315" text-anchor="middle" fill="#0F172A" font-size="13" font-weight="900">底の蜜</text>

        <!-- 6-pointed ivory-white Star Orchid blossom -->
        <g transform="translate(198,92)">
          ${[0, 60, 120, 180, 240, 300].map(d => `<path d="M0 0 L-12 -36 L0 -66 L12 -36 Z" fill="#FFFDF7" stroke="#A7F3D0" stroke-width="1.8" transform="rotate(${d})"/>`).join('')}
          <circle cx="0" cy="0" r="14" fill="#D9F99D" stroke="#15803D" stroke-width="2"/>
          <circle cx="0" cy="0" r="6" fill="#064E3B"/>
        </g>
      </g>

      <!-- Giant Hawk Moth hovering + uncurling 30cm proboscis (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <!-- Animated proboscis reaching from moth head down the entire 30cm spur! -->
        <path d="M${(336 - (1 - b1) * 40).toFixed(1)} ${(102 + hoverY).toFixed(1)} Q252 68 196 98 Q188 ${(104 + probeP * 95).toFixed(1)} 184 ${probeEndY.toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="4.2" stroke-linecap="round"/>
        <circle cx="184" cy="${probeEndY.toFixed(1)}" r="5" fill="#FB7185"/>

        <!-- Moth body & fluttering wings -->
        <g transform="translate(${(374 + (1 - b1) * 46).toFixed(1)},${(106 + hoverY).toFixed(1)})">
          <!-- Back wing -->
          <g transform="scale(1,${(0.75 + 0.25 * wingScale).toFixed(2)})">
            <path d="M0 0 C32 -44 96 -58 118 -24 C104 6 62 18 14 14 Z" fill="#B45309" stroke="#FEF3C7" stroke-width="2"/>
            <!-- Fore wing -->
            <path d="M-8 -4 C28 -52 104 -74 134 -34 C112 2 62 24 8 18 Z" fill="#D97706" stroke="#FFDA4D" stroke-width="2.4"/>
            <circle cx="72" cy="-24" r="10" fill="#FDE68A" stroke="#78350F" stroke-width="2.5"/>
            <path d="M22 -14 Q58 -26 98 -22" fill="none" stroke="#78350F" stroke-width="3" opacity="0.65"/>
          </g>
          <!-- Moth furry thorax & abdomen -->
          <ellipse cx="6" cy="14" rx="34" ry="13" transform="rotate(24 6 14)" fill="#92400E" stroke="#FDE68A" stroke-width="2"/>
          <circle cx="-26" cy="-2" r="11" fill="#78350F" stroke="#FDE68A" stroke-width="2"/>
          <circle cx="-30" cy="-4" r="3.5" fill="#FFDA4D"/>
          <!-- Antennae -->
          <path d="M-32 -10 Q-48 -28 -60 -24" fill="none" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round"/>
        </g>

        <!-- Prediction callout card -->
        <rect x="272" y="192" width="298" height="134" rx="16" fill="rgba(10,24,32,0.95)" stroke="#FFDA4D" stroke-width="3.2"/>
        <rect x="286" y="204" width="166" height="24" rx="12" fill="#FFDA4D"/>
        <text x="369" y="221" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">1862年 ダーウィン予言</text>
        <text x="288" y="256" fill="#FFFFFF" font-size="19.5" font-weight="900">同じ30cmの口吻のガ！</text>
        <text x="288" y="284" fill="#A7F3D0" font-size="14.5" font-weight="800">41年後の1903年に発見され的中</text>
        <text x="288" y="310" fill="#7DD3FC" font-size="14" font-weight="800">キサントパンスズメガ</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">約30cmの蜜の管にピッタリ届く巨大スズメガ！</text>
    </svg>`;
  });

  // 7. Strawberry Cross-Section + Magnifying Glass Achene Zoom
  window.registerScene('strawberry_achene_zoom', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const bob = Math.sin(lt * 2.2) * 3.0;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.2);

    const dots = [
      [126, 152], [154, 146], [116, 192], [146, 186], [128, 232], [158, 224], [148, 268], [174, 286],
      [226, 152], [244, 192], [228, 238], [202, 278]
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="sbBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#08221D"/><stop offset="100%" stop-color="#143B31"/>
        </linearGradient>
        <radialGradient id="sbRed" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#FB7185"/><stop offset="65%" stop-color="#EF4444"/><stop offset="100%" stop-color="#B91C1C"/>
        </radialGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#sbBg)" stroke="rgba(251,113,133,0.45)" stroke-width="2.5"/>

      <!-- Strawberry Body with Cutaway Right Half (Beat 0) -->
      <g transform="translate(0,${bob.toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <!-- Main strawberry silhouette -->
        <path d="M180 96 C236 96 276 146 254 222 C238 276 204 316 180 316 C156 316 122 276 106 222 C84 146 124 96 180 96 Z" fill="url(#sbRed)" stroke="#24231F" stroke-width="3.8"/>
        <!-- Cutaway inner fleshy swollen receptacle -->
        <path d="M180 102 C214 106 238 148 224 218 C212 268 194 298 180 306 Z" fill="#FECDD3" stroke="#E11D48" stroke-width="2.2"/>
        <path d="M180 132 C198 144 206 186 196 236 C190 264 184 278 180 284 Z" fill="#FFF1F2"/>

        <!-- Surface tiny golden achenes -->
        ${dots.map(([dx, dy]) => `<ellipse cx="${dx}" cy="${dy}" rx="4.5" ry="7" transform="rotate(${dx < 180 ? 18 : -18} ${dx} ${dy})" fill="#FDE047" stroke="#92400E" stroke-width="1.4"/>`).join('')}

        <!-- Highlighted target achene being zoomed -->
        <circle cx="244" cy="192" r="${(14 + pulse * 4).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${b1.toFixed(2)}"/>

        <!-- Green calyx leaves + stem -->
        <path d="M180 98 L130 82 L152 106 L112 114 L162 118 L180 124 L198 118 L248 114 L208 106 L230 82 Z" fill="#22C55E" stroke="#064E3B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M180 96 Q178 68 190 52" fill="none" stroke="#15803D" stroke-width="8" stroke-linecap="round"/>
      </g>

      <!-- Label for Red Receptacle (Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="26" y="24" width="222" height="58" rx="14" fill="rgba(12,26,24,0.94)" stroke="#FB7185" stroke-width="2.8"/>
        <text x="137" y="49" text-anchor="middle" fill="#FDA4AF" font-size="16.5" font-weight="900">赤い部分 ＝「花托」</text>
        <text x="137" y="72" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">花の土台が太った偽果</text>
      </g>

      <!-- Zoom Cone Rays from target dot to Magnifying Lens (Beat 1) -->
      <g opacity="${(b1 * 0.85).toFixed(3)}">
        <polygon points="248,184 378,76 378,242" fill="rgba(255,218,77,0.14)"/>
        <line x1="250" y1="184" x2="386" y2="82" stroke="#FFDA4D" stroke-width="2.4" stroke-dasharray="6 4"/>
        <line x1="250" y1="200" x2="386" y2="236" stroke="#FFDA4D" stroke-width="2.4" stroke-dasharray="6 4"/>
      </g>

      <!-- Magnifying Glass Zoom Lens showing ONE TRUE FRUIT (Achene) + INNER SEED (Beat 1) -->
      <g transform="translate(454,158) scale(${(0.75 + 0.25 * easeOutBack(b1)).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <circle cx="0" cy="0" r="96" fill="#0B2026" stroke="#FFDA4D" stroke-width="5"/>
        <circle cx="0" cy="0" r="88" fill="none" stroke="rgba(255,218,77,0.35)" stroke-width="2" stroke-dasharray="6 5"/>
        <!-- Enlarged Achene fruit cutaway -->
        <path d="M0 -62 C36 -48 48 10 34 46 C22 68 -22 68 -34 46 C-48 10 -36 -48 0 -62 Z" fill="#D97706" stroke="#FEF08A" stroke-width="3.5"/>
        <!-- True Seed tucked inside the hard fruit wall -->
        <ellipse cx="0" cy="10" rx="20" ry="30" fill="#FFFBEB" stroke="#92400E" stroke-width="2.5"/>
        <text x="0" y="15" text-anchor="middle" fill="#78350F" font-size="14.5" font-weight="900">本当の種</text>
        <text x="0" y="-68" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">ツブ1粒を拡大！</text>
      </g>

      <!-- Bottom-Right Explanation Card (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="318" y="266" width="256" height="66" rx="14" fill="rgba(12,26,24,0.95)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="446" y="294" text-anchor="middle" fill="#FFDA4D" font-size="17.5" font-weight="900">表面のツブ＝本物の果実</text>
        <text x="446" y="319" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="800">硬い皮（痩果）の中に小さな種</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">種に見えたツブこそ本物の果実！1粒に数百個集合</text>
    </svg>`;
  });

  // 8. Fig Syconium Cutaway: Hundreds of tiny flowers blooming INSIDE the hollow fig pouch!
  window.registerScene('fig_inside_flowers', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const shimmer = 0.72 + 0.28 * Math.sin(lt * 3.8);

    // Generate ring of tiny inward-blooming flowers lining the interior cavity wall
    let florets = '';
    const count = 24;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2;
      // Leave small opening at the bottom ostiole (around +90 deg = PI/2)
      if (Math.abs(ang - Math.PI / 2) < 0.22) continue;
      const rx = 64, ry = 72;
      const ox = 196 + Math.cos(ang) * rx;
      const oy = 204 + Math.sin(ang) * ry;
      const ix = 196 + Math.cos(ang) * (rx - 22 * b1);
      const iy = 204 + Math.sin(ang) * (ry - 24 * b1);
      const col = i % 3 === 0 ? '#FB7185' : i % 3 === 1 ? '#F43F5E' : '#FDE047';
      florets += `<line x1="${ox.toFixed(1)}" y1="${oy.toFixed(1)}" x2="${ix.toFixed(1)}" y2="${iy.toFixed(1)}" stroke="#FDA4AF" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="${(3.8 + (i % 2) * 1.4).toFixed(1)}" fill="${col}" opacity="${(b1 * shimmer).toFixed(2)}"/>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="fgBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#14132B"/><stop offset="100%" stop-color="#22193E"/>
        </linearGradient>
        <linearGradient id="fgSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7E22CE"/><stop offset="100%" stop-color="#4C1D95"/>
        </linearGradient>
        <radialGradient id="fgCavity" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#881337"/><stop offset="100%" stop-color="#4C0519"/>
        </radialGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#fgBg)" stroke="rgba(192,132,252,0.45)" stroke-width="2.5"/>

      <!-- Branch & Stem -->
      <path d="M196 36 L196 66" stroke="#15803D" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="146" cy="48" rx="34" ry="15" transform="rotate(-16 146 48)" fill="#10B981" stroke="#064E3B" stroke-width="2"/>

      <!-- Cutaway Fig Syconium Pouch (Beat 0) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <!-- Purple exterior teardrop body -->
        <path d="M196 62 C222 66 232 96 266 130 C306 170 304 260 256 294 C236 308 214 312 206 312 L206 296 L186 296 L186 312 C178 312 156 308 136 294 C88 260 86 170 126 130 C160 96 170 66 196 62 Z" fill="url(#fgSkin)" stroke="#E9D5FF" stroke-width="3.2"/>
        <!-- Creamy fleshy inner receptacle wall (花嚢) -->
        <path d="M196 80 C214 84 224 112 252 140 C286 174 284 248 244 278 C226 292 212 294 204 294 L204 282 L188 282 L188 294 C180 294 166 292 148 278 C108 248 106 174 140 140 C168 112 178 84 196 80 Z" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.2"/>
        <!-- Hollow interior chamber -->
        <ellipse cx="196" cy="204" rx="68" ry="76" fill="url(#fgCavity)" stroke="#FB7185" stroke-width="2.2"/>
        <!-- Small bottom ostiole channel -->
        <rect x="189" y="276" width="14" height="38" rx="4" fill="#3B0764" stroke="#FFDA4D" stroke-width="1.8"/>
      </g>

      <!-- Hundreds of tiny flowers blooming INWARD inside the pouch! (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        ${florets}
        <!-- Inner glowing floral core -->
        <circle cx="196" cy="204" r="28" fill="rgba(251,113,133,0.22)" stroke="#FFDA4D" stroke-width="2" stroke-dasharray="5 4"/>
        <text x="196" y="200" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">無数の花</text>
        <text x="196" y="218" text-anchor="middle" fill="#FFE4E6" font-size="12.5" font-weight="800">ぎっしり!</text>
      </g>

      <!-- Callout 1: Pouch Wall (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}" transform="translate(${((1 - b0) * 16).toFixed(1)},0)">
        <polyline points="274,132 326,88 344,88" fill="none" stroke="#C084FC" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="274" cy="132" r="7" fill="#C084FC" stroke="#14132B" stroke-width="2.5"/>
        <rect x="344" y="42" width="230" height="84" rx="16" fill="rgba(20,16,42,0.95)" stroke="#C084FC" stroke-width="2.8"/>
        <text x="360" y="74" fill="#E9D5FF" font-size="19" font-weight="900">丸い袋 ＝「花嚢」</text>
        <text x="360" y="104" fill="#CBD5E1" font-size="14.5" font-weight="800">花托が袋状に丸まった姿</text>
      </g>

      <!-- Callout 2: Inside Flowers (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 16).toFixed(1)},0)">
        <polyline points="256,204 326,188 344,188" fill="none" stroke="#FB7185" stroke-width="3.2" stroke-dasharray="5 3"/>
        <circle cx="256" cy="204" r="7" fill="#FB7185" stroke="#14132B" stroke-width="2.5"/>
        <rect x="344" y="142" width="230" height="92" rx="16" fill="rgba(20,16,42,0.95)" stroke="#FB7185" stroke-width="3.2"/>
        <text x="360" y="174" fill="#FDA4AF" font-size="19.5" font-weight="900">内壁に何百もの花！</text>
        <text x="360" y="202" fill="#FFFFFF" font-size="14.5" font-weight="800">プチプチ食感の正体は</text>
        <text x="360" y="222" fill="#FFDA4D" font-size="14.5" font-weight="900">袋の中で育った花と実の粒</text>
      </g>

      <!-- Callout 3: Bottom Ostiole (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 16).toFixed(1)},0)">
        <polyline points="204,302 326,288 344,288" fill="none" stroke="#FFDA4D" stroke-width="2.8" stroke-dasharray="5 3"/>
        <circle cx="204" cy="302" r="6" fill="#FFDA4D" stroke="#14132B" stroke-width="2"/>
        <rect x="344" y="252" width="230" height="72" rx="16" fill="rgba(20,16,42,0.95)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="360" y="282" fill="#FFDA4D" font-size="17.5" font-weight="900">お尻の小さな穴</text>
        <text x="360" y="308" fill="#CBD5E1" font-size="14" font-weight="700">外からは花が全く見えない</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">「花が無い」のではなく袋の中に花がびっしり！</text>
    </svg>`;
  });

  // 9. Saffron Crocus Flower: 3 crimson stigmas per flower -> ~150 flowers for 1 gram!
  window.registerScene('plt_saffron_stigma_zoom', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const breathe = 1 + Math.sin(lt * 2.4) * 0.025;
    const sparkle = 0.6 + 0.4 * Math.sin(lt * 5.0);

    // Mini flower grid representing ~150 flowers
    let miniFlowers = '';
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 9; c++) {
        const fx = 360 + c * 24;
        const fy = 222 + r * 22;
        miniFlowers += `<circle cx="${fx}" cy="${fy}" r="6.5" fill="#A78BFA" opacity="0.88"/><circle cx="${fx}" cy="${fy}" r="2.2" fill="#EF4444"/>`;
      }
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="sfBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B1B2B"/><stop offset="100%" stop-color="#192340"/>
        </linearGradient>
        <linearGradient id="sfPetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C084FC"/><stop offset="100%" stop-color="#6D28D9"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#sfBg)" stroke="rgba(192,132,252,0.45)" stroke-width="2.5"/>

      <!-- Purple Saffron Crocus Blossom (Beat 0) -->
      <g transform="translate(172,196) scale(${breathe.toFixed(3)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <!-- Stem & narrow leaves -->
        <path d="M0 44 L0 132" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
        <path d="M0 104 Q-42 64 -58 26" fill="none" stroke="#34D399" stroke-width="5" stroke-linecap="round"/>
        <path d="M0 104 Q44 66 62 32" fill="none" stroke="#34D399" stroke-width="5" stroke-linecap="round"/>

        <!-- 6 rich violet petals -->
        <ellipse cx="-52" cy="-24" rx="34" ry="62" transform="rotate(-46 -52 -24)" fill="url(#sfPetal)" stroke="#E9D5FF" stroke-width="2"/>
        <ellipse cx="52" cy="-24" rx="34" ry="62" transform="rotate(46 52 -24)" fill="url(#sfPetal)" stroke="#E9D5FF" stroke-width="2"/>
        <ellipse cx="-26" cy="-42" rx="32" ry="66" transform="rotate(-18 -26 -42)" fill="#8B5CF6" stroke="#E9D5FF" stroke-width="2"/>
        <ellipse cx="26" cy="-42" rx="32" ry="66" transform="rotate(18 26 -42)" fill="#8B5CF6" stroke="#E9D5FF" stroke-width="2"/>
        <ellipse cx="0" cy="-24" rx="36" ry="56" fill="#A855F7" stroke="#F3E8FF" stroke-width="2"/>

        <!-- Yellow stamens (not saffron) -->
        <line x1="-12" y1="8" x2="-18" y2="-38" stroke="#FDE047" stroke-width="5" stroke-linecap="round"/>
        <line x1="12" y1="8" x2="18" y2="-38" stroke="#FDE047" stroke-width="5" stroke-linecap="round"/>

        <!-- THE 3 PRECIOUS CRIMSON STIGMAS (めしべの柱頭3本!) -->
        <g stroke="#EF4444" stroke-width="6.5" stroke-linecap="round" fill="none">
          <path d="M0 12 Q-20 -46 -64 -84"/>
          <path d="M0 12 Q4 -58 0 -108"/>
          <path d="M0 12 Q24 -48 68 -82"/>
        </g>
        <circle cx="-64" cy="-84" r="6.5" fill="#DC2626" stroke="#FFDA4D" stroke-width="2"/>
        <circle cx="0" cy="-108" r="6.5" fill="#DC2626" stroke="#FFDA4D" stroke-width="2"/>
        <circle cx="68" cy="-82" r="6.5" fill="#DC2626" stroke="#FFDA4D" stroke-width="2"/>
        <!-- Highlight sparkle around crimson tips -->
        <circle cx="0" cy="-108" r="${(12 + sparkle * 6).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2" opacity="${sparkle.toFixed(2)}"/>
      </g>

      <!-- Beat 0 Badge under/above flower -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="28" y="24" width="236" height="44" rx="14" fill="rgba(15,23,42,0.92)" stroke="#FB7185" stroke-width="2.6"/>
        <text x="146" y="52" text-anchor="middle" fill="#FDA4AF" font-size="16.5" font-weight="900">1輪から赤いめしべ3本だけ！</text>
      </g>

      <!-- Right Side Ratio Stack (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 18).toFixed(1)},0)">
        <!-- Top card: 1 flower = 3 threads -->
        <rect x="336" y="34" width="238" height="104" rx="16" fill="rgba(15,23,42,0.94)" stroke="#C084FC" stroke-width="2.8"/>
        <text x="455" y="64" text-anchor="middle" fill="#E9D5FF" font-size="17" font-weight="900">花 1 輪 ＝ たった 3 本</text>
        <path d="M398 110 Q414 84 426 108 M440 110 Q456 80 468 108 M482 110 Q498 84 510 108" fill="none" stroke="#EF4444" stroke-width="5.5" stroke-linecap="round"/>
        <text x="455" y="128" text-anchor="middle" fill="#94A3B8" font-size="13.5" font-weight="800">乾燥させるとごく軽量に…</text>

        <!-- Arrow down -->
        <polygon points="455,168 441,146 469,146" fill="#FFDA4D"/>

        <!-- Bottom card: ~150 flowers = 1g -->
        <rect x="336" y="176" width="238" height="154" rx="16" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="3.4"/>
        <text x="455" y="204" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">乾燥サフラン 1g に必要</text>
        ${miniFlowers}
        <rect x="352" y="282" width="206" height="36" rx="12" fill="#FFDA4D"/>
        <text x="455" y="306" text-anchor="middle" fill="#0F172A" font-size="19" font-weight="900">百数十輪もの花！</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">紫の花1輪から3本だけ！1gに百数十輪の超希少スパイス</text>
    </svg>`;
  });

  // 10. Nepenthes lowii "Toilet Pitcher Plant" + Mountain Tree Shrew perched licking sweet lid
  window.registerScene('plt_nepenthes_toilet', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const lickBob = Math.sin(lt * 5.0) * 2.5;
    const dropP = (lt * 0.9) % 1;
    const nutrientY = 196 + dropP * 92;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="npBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07221C"/><stop offset="100%" stop-color="#113A30"/>
        </linearGradient>
        <linearGradient id="npBowl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#84CC16"/><stop offset="60%" stop-color="#4D7C0F"/><stop offset="100%" stop-color="#365314"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#npBg)" stroke="rgba(132,204,22,0.45)" stroke-width="2.5"/>

      <!-- Pitcher Vine Tendril -->
      <path d="M52 28 Q112 22 140 88" fill="none" stroke="#4D7C0F" stroke-width="7" stroke-linecap="round"/>

      <!-- Toilet-Shaped Woody Pitcher (Nepenthes lowii) -->
      <g>
        <!-- Upright Reflexed Lid with gleaming WHITE SWEET EXUDATE (Beat 0) -->
        <path d="M138 176 C106 138 108 76 146 58 C176 44 202 74 190 120 C182 148 164 166 154 176 Z" fill="#65A30D" stroke="#24231F" stroke-width="3.2"/>
        <!-- Sweet white nectar beads on underside of lid -->
        <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
          <circle cx="164" cy="86" r="6" fill="#FFFFFF" stroke="#FFDA4D" stroke-width="1.8"/>
          <circle cx="176" cy="106" r="7" fill="#FEF9C3" stroke="#FFDA4D" stroke-width="1.8"/>
          <circle cx="168" cy="128" r="6.5" fill="#FFFFFF" stroke="#FFDA4D" stroke-width="1.8"/>
          <circle cx="158" cy="148" r="5.5" fill="#FEF9C3" stroke="#FFDA4D" stroke-width="1.8"/>
        </g>

        <!-- Wide flared toilet-bowl pitcher body -->
        <path d="M138 176 C122 232 146 318 206 322 C266 326 300 250 288 182 Z" fill="url(#npBowl)" stroke="#24231F" stroke-width="3.5"/>
        <!-- Sturdy maroon peristome rim (built to hold shrew's weight!) -->
        <ellipse cx="212" cy="180" rx="76" ry="18" fill="#881337" stroke="#FDA4AF" stroke-width="3"/>
        <ellipse cx="212" cy="180" rx="58" ry="11" fill="#1E1B24"/>

        <!-- Nutrient pool at bottom of pitcher -->
        <path d="M158 286 Q208 274 260 286 C250 314 172 316 158 286 Z" fill="#F59E0B" opacity="0.72"/>
      </g>

      <!-- Animated nutrient drop falling into bowl (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <line x1="226" y1="186" x2="226" y2="280" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="6 5"/>
        <circle cx="226" cy="${nutrientY.toFixed(1)}" r="7" fill="#D97706" stroke="#FFDA4D" stroke-width="2"/>
      </g>

      <!-- Stylized Mountain Tree Shrew (ヤマツパイ) perched on rim licking lid (Beat 1) -->
      <g transform="translate(${((1 - b1) * 32).toFixed(1)},0)" opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <!-- Bushy tail curling behind right -->
        <path d="M276 152 C320 132 344 102 330 78 C318 58 292 78 288 112" fill="none" stroke="#B45309" stroke-width="16" stroke-linecap="round"/>
        <!-- Body arched perfectly spanning lid-to-bowl distance -->
        <ellipse cx="236" cy="146" rx="44" ry="22" transform="rotate(-12 236 146)" fill="#C2410C" stroke="#24231F" stroke-width="3"/>
        <!-- Hind legs gripping front rim -->
        <path d="M262 158 L268 176 M248 160 L254 178" stroke="#7C2D12" stroke-width="7" stroke-linecap="round"/>
        <!-- Head reaching forward to lick lid -->
        <g transform="translate(194,${(126 + lickBob).toFixed(1)})">
          <ellipse cx="0" cy="0" rx="22" ry="14" transform="rotate(-18)" fill="#EA580C" stroke="#24231F" stroke-width="2.6"/>
          <circle cx="-8" cy="-4" r="3" fill="#0F172A"/>
          <circle cx="8" cy="-12" r="6" fill="#9A3412" stroke="#24231F" stroke-width="2"/>
          <!-- Pink tongue licking white sweet beads -->
          <path d="M-20 4 Q-26 2 -24 -6" fill="none" stroke="#FB7185" stroke-width="4" stroke-linecap="round"/>
        </g>

        <!-- Exact body-length fit ruler arc -->
        <path d="M168 62 Q222 36 274 74" fill="none" stroke="#FFDA4D" stroke-width="2.8" stroke-dasharray="5 4"/>
        <rect x="174" y="22" width="154" height="28" rx="14" fill="#FFDA4D"/>
        <text x="251" y="41" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">体長にピッタリ設計！</text>
      </g>

      <!-- Callout 1: Sweet Lid Exudate (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="358" y="42" width="214" height="86" rx="16" fill="rgba(12,28,24,0.95)" stroke="#34D399" stroke-width="2.8"/>
        <text x="465" y="72" text-anchor="middle" fill="#34D399" font-size="17.5" font-weight="900">① 蓋の裏に甘い蜜</text>
        <text x="465" y="98" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">白い分泌物で誘う</text>
        <text x="465" y="118" text-anchor="middle" fill="#A7F3D0" font-size="13.5" font-weight="700">ヤマツパイの大好物</text>
      </g>

      <!-- Callout 2: Shrew drops nutrients into bowl (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}">
        <rect x="358" y="150" width="214" height="92" rx="16" fill="rgba(12,28,24,0.95)" stroke="#FFDA4D" stroke-width="3.2"/>
        <text x="465" y="180" text-anchor="middle" fill="#FFDA4D" font-size="17.5" font-weight="900">② 夢中で舐めると…</text>
        <text x="465" y="206" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">お尻が袋の真上に！</text>
        <text x="465" y="228" text-anchor="middle" fill="#FDE68A" font-size="13.5" font-weight="800">フンが袋の中へ落下</text>

        <rect x="358" y="262" width="214" height="62" rx="14" fill="rgba(245,158,11,0.22)" stroke="#F59E0B" stroke-width="2.4"/>
        <text x="465" y="290" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">貴重な「窒素」を吸収！</text>
        <text x="465" y="312" text-anchor="middle" fill="#E2E8F0" font-size="13.5" font-weight="800">虫が少ない高山の大逆転</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">甘いおやつで「お尻の位置」を誘導する便器型進化！</text>
    </svg>`;
  });

  // 11. Tarayou Leaf Writing: Scratching thick leaf underside turns lines permanently black even after drying!
  window.registerScene('plt_tarayou_leaf_scratch', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const writeP = easeInOutCubic(b0);
    const penX = 166 + writeP * 238 + Math.sin(lt * 5.0) * 4;
    const penY = 148 + Math.cos(lt * 7.0) * 5;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="trBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07221E"/><stop offset="100%" stop-color="#123A32"/>
        </linearGradient>
        <linearGradient id="trLeaf" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#15803D"/><stop offset="50%" stop-color="#22C55E"/><stop offset="100%" stop-color="#16A34A"/>
        </linearGradient>
        <clipPath id="trInkClip">
          <rect x="148" y="96" width="${(266 * writeP).toFixed(1)}" height="114"/>
        </clipPath>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#trBg)" stroke="rgba(52,211,153,0.45)" stroke-width="2.5"/>

      <!-- Header dimension badge -->
      <rect x="26" y="24" width="212" height="32" rx="16" fill="rgba(12,26,24,0.92)" stroke="#34D399" stroke-width="2"/>
      <text x="132" y="45" text-anchor="middle" fill="#A7F3D0" font-size="14.5" font-weight="900">長さ約20cmの肉厚な葉の裏</text>

      <!-- Large Thick Fresh Green Tarayou Leaf (Beat 0) -->
      <g>
        <!-- Petiole stem -->
        <path d="M36 154 L84 154" stroke="#14532D" stroke-width="10" stroke-linecap="round"/>
        <!-- Leaf blade -->
        <path d="M80 154 C118 76 238 66 374 78 C462 86 520 120 554 154 C520 188 462 222 374 230 C238 242 118 232 80 154 Z" fill="url(#trLeaf)" stroke="#052E16" stroke-width="4"/>
        <!-- Midrib & subtle veins -->
        <line x1="84" y1="154" x2="546" y2="154" stroke="#86EFAC" stroke-width="3.5" opacity="0.65"/>
        <g stroke="#86EFAC" stroke-width="2" opacity="0.38">
          <line x1="156" y1="154" x2="196" y2="106"/><line x1="156" y1="154" x2="196" y2="202"/>
          <line x1="252" y1="154" x2="296" y2="96"/><line x1="252" y1="154" x2="296" y2="212"/>
          <line x1="354" y1="154" x2="396" y2="98"/><line x1="354" y1="154" x2="396" y2="210"/>
          <line x1="446" y1="154" x2="482" y2="118"/><line x1="446" y1="154" x2="482" y2="190"/>
        </g>

        <!-- Darkened black calligraphy revealed where the stylus scratches! -->
        <g clip-path="url(#trInkClip)">
          <text x="284" y="142" text-anchor="middle" fill="#18181B" font-size="38" font-weight="900" letter-spacing="0.12em">ハガキの木</text>
          <text x="284" y="194" text-anchor="middle" fill="#18181B" font-size="24" font-weight="900">インク不要でくっきり黒変！</text>
        </g>

        <!-- Animated wooden stylus / toothpick scratching the leaf -->
        <g transform="translate(${penX.toFixed(1)},${penY.toFixed(1)}) rotate(-34)">
          <polygon points="0,0 14,-7 14,7" fill="#FEF3C7" stroke="#78350F" stroke-width="2"/>
          <rect x="14" y="-7" width="82" height="14" rx="5" fill="#D97706" stroke="#451A03" stroke-width="2.2"/>
          <circle cx="0" cy="0" r="4" fill="#18181B"/>
        </g>
      </g>

      <!-- Dried Leaf Persistence Proof Strip (Beat 1) -->
      <g opacity="${(0.22 + 0.78 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="26" y="246" width="548" height="84" rx="16" fill="rgba(12,24,22,0.94)" stroke="#FFDA4D" stroke-width="2.8"/>
        <!-- Mini dried brown leaf on left -->
        <path d="M52 288 C74 260 146 258 206 266 C234 270 250 280 262 288 C250 296 234 306 206 310 C146 318 74 316 52 288 Z" fill="#A16207" stroke="#FEF08A" stroke-width="2.4"/>
        <text x="156" y="295" text-anchor="middle" fill="#18181B" font-size="21" font-weight="900">ハガキの木</text>

        <text x="294" y="296" text-anchor="middle" fill="#FFDA4D" font-size="24" font-weight="900">➔</text>

        <text x="444" y="282" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">乾いて茶色くなっても…</text>
        <text x="444" y="310" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">黒い文字が消えず長く残る！</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">爪楊枝でなぞるだけで文字が黒く浮き上がる便箋！</text>
    </svg>`;
  });
})();
