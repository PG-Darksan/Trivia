// Bespoke animated SVG scenes for category: business (企業・人物)
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. UNIQLO: 1988 Hong Kong corporate registration form where handwritten 'C' in UNICLO
  //    morphs with a glowing red highlight into 'Q' -> UNIQLO!
  window.registerScene('biz_uniqlo_c_to_q', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const m = easeInOutCubic(b1);
    const stampPop = easeOutBack(clamp((b1 - 0.35) / 0.65, 0, 1));
    const pulse = 0.72 + 0.28 * Math.sin(lt * 4.5);

    // Animated red tail stroke that transforms C into Q
    const tailLen = 36 * m;
    const cFill = m > 0.4 ? '#FFFFFF' : '#FFDA4D';
    const boxAlpha = clamp(m * 1.25, 0, 1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="bizUniqloGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#EF4444" stop-opacity="${(0.45 * m * pulse).toFixed(3)}"/>
          <stop offset="100%" stop-color="#EF4444" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Vintage 1988 Hong Kong registration parchment backdrop -->
      <rect x="16" y="14" width="568" height="320" rx="22" fill="#FFFDF7" stroke="#24231F" stroke-width="3.6"/>
      <rect x="16" y="14" width="568" height="48" rx="18" fill="#1E293B"/>
      <text x="38" y="45" fill="#F5C451" font-size="16" font-weight="900" letter-spacing="0.06em">HONG KONG REG. FORM</text>
      <rect x="444" y="24" width="122" height="28" rx="14" fill="${m > 0.2 ? '#DC2626' : '#475569'}"/>
      <text x="505" y="43" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">1988年 登記</text>

      <!-- Subtle form ruled lines -->
      <g stroke="#E2E8F0" stroke-width="1.5">
        <line x1="36" y1="104" x2="564" y2="104"/>
        <line x1="36" y1="262" x2="564" y2="262"/>
        <line x1="36" y1="302" x2="564" y2="302"/>
      </g>

      <!-- Beat 0 origin pill -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="36" y="72" width="268" height="28" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
        <text x="170" y="91" text-anchor="middle" fill="#1D4ED8" font-size="14.5" font-weight="900">元の由来：UNIQUE CLOTHING</text>
      </g>

      <!-- Beat 1 mistake badge -->
      <g opacity="${m.toFixed(3)}" transform="translate(${((1 - m) * 14).toFixed(1)},0)">
        <rect x="326" y="72" width="238" height="28" rx="10" fill="#FEF2F2" stroke="#DC2626" stroke-width="2.2"/>
        <text x="445" y="91" text-anchor="middle" fill="#DC2626" font-size="14.5" font-weight="900">担当者が「C」を「Q」と誤記！</text>
      </g>

      <!-- Glowing red aura behind the morphing 4th letter -->
      <circle cx="332" cy="184" r="96" fill="url(#bizUniqloGlow)"/>

      <!-- Brand lettering U N I [C->Q] L O -->
      <g font-family="system-ui, sans-serif" font-weight="900" text-anchor="middle">
        <!-- Iconic red square behind the morphed brand on Beat 1 -->
        <rect x="52" y="122" width="496" height="122" rx="18" fill="#DC2626" opacity="${(boxAlpha * 0.96).toFixed(3)}" stroke="#991B1B" stroke-width="3.5"/>
        <rect x="52" y="122" width="496" height="122" rx="18" fill="#0F172A" opacity="${(1 - boxAlpha).toFixed(3)}" stroke="#334155" stroke-width="3"/>

        <text x="108" y="206" fill="#FFFFFF" font-size="66">U</text>
        <text x="184" y="206" fill="#FFFFFF" font-size="66">N</text>
        <text x="252" y="206" fill="#FFFFFF" font-size="66">I</text>

        <!-- Highlight ring around 4th letter -->
        <rect x="288" y="132" width="88" height="102" rx="14" fill="${m > 0.35 ? 'rgba(255,218,77,0.22)' : 'rgba(56,189,248,0.18)'}" stroke="${m > 0.35 ? '#FFDA4D' : '#38BDF8'}" stroke-width="3.5" stroke-dasharray="${m > 0.35 ? 'none' : '8 5'}"/>

        <!-- Custom vector C that closes right gap & sprouts Q tail on Beat 1! -->
        <g transform="translate(332,184)">
          <!-- Main oval arc (open on right at m=0 -> closed circle at m=1) -->
          <path d="M 22 -14 A 24 27 0 1 0 22 14" fill="none" stroke="${cFill}" stroke-width="11" stroke-linecap="round"/>
          <!-- Closing right arc of O/Q appears smoothly on Beat 1 -->
          <path d="M 22 -14 A 24 27 0 0 1 22 14" fill="none" stroke="#FFDA4D" stroke-width="11" stroke-linecap="round" opacity="${m.toFixed(3)}"/>
          <!-- Iconic Q diagonal tail drawn in glowing gold/white -->
          <line x1="6" y1="8" x2="${(6 + tailLen * 0.72).toFixed(1)}" y2="${(8 + tailLen * 0.68).toFixed(1)}" stroke="#FFDA4D" stroke-width="10.5" stroke-linecap="round" opacity="${clamp(m * 1.4, 0, 1).toFixed(3)}"/>
        </g>

        <text x="414" y="206" fill="#FFFFFF" font-size="66">L</text>
        <text x="488" y="206" fill="#FFFFFF" font-size="66">O</text>
      </g>

      <!-- Bottom status line on the form -->
      <text x="44" y="288" fill="#334155" font-size="16" font-weight="900">登録表記：</text>
      <text x="128" y="288" fill="${m > 0.45 ? '#DC2626' : '#1D4ED8'}" font-size="18.5" font-weight="900">${m > 0.45 ? 'U N I Q L O（偶然カッコいい！）' : 'U N I C L O（本来のスペル）'}</text>

      <!-- Red official approval stamp popping down on Beat 1 -->
      <g transform="translate(490,286) rotate(-11) scale(${(0.5 + 0.5 * stampPop).toFixed(3)})" opacity="${clamp((b1 - 0.25) / 0.5, 0, 1).toFixed(3)}">
        <rect x="-74" y="-26" width="148" height="52" rx="10" fill="rgba(220,38,38,0.12)" stroke="#DC2626" stroke-width="3.6"/>
        <text x="0" y="-2" text-anchor="middle" fill="#DC2626" font-size="14" font-weight="900">柳井氏お気に入り</text>
        <text x="0" y="18" text-anchor="middle" fill="#DC2626" font-size="17" font-weight="900">正式採用！</text>
      </g>

      <!-- Footer banner -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">香港登記の誤記「C → Q」が世界のUNIQLOを生んだ！</text>
    </svg>`;
  });

  // 2. LAWSON: 1939 Ohio dairy milk jug silhouette morphing into iconic blue Lawson storefront sign
  window.registerScene('biz_lawson_milk_can', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 42) % 24).toFixed(1);
    const bob = Math.sin(lt * 2.6) * 3.5;
    const steam = Math.sin(lt * 3.5) * 4;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="bizLawsonBlue" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0284C7"/>
          <stop offset="100%" stop-color="#0369A1"/>
        </linearGradient>
        <linearGradient id="bizMilkMetal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#CBD5E1"/>
          <stop offset="35%" stop-color="#F8FAFC"/>
          <stop offset="75%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#64748B"/>
        </linearGradient>
      </defs>

      <!-- Left Card (Beat 0): 1939 Ohio Steel Milk Can -->
      <g opacity="${(0.2 + 0.8 * b0).toFixed(3)}">
        <rect x="16" y="18" width="246" height="314" rx="22" fill="rgba(14,26,42,0.94)" stroke="#7DD3FC" stroke-width="3"/>
        <rect x="44" y="32" width="190" height="30" rx="15" fill="#7DD3FC"/>
        <text x="139" y="53" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">1939 牧場のミルク缶</text>

        <!-- Hand-drawn steel dairy milk can -->
        <g transform="translate(139,${(176 + bob).toFixed(1)})">
          <!-- Side handles -->
          <path d="M-36 -28 C-56 -28 -56 2 -38 2" fill="none" stroke="#E2E8F0" stroke-width="6" stroke-linecap="round"/>
          <path d="M36 -28 C56 -28 56 2 38 2" fill="none" stroke="#E2E8F0" stroke-width="6" stroke-linecap="round"/>
          <!-- Main cylinder body -->
          <path d="M-40 -26 L-24 -64 L24 -64 L40 -26 L40 68 C40 76 32 82 0 82 C-32 82 -40 76 -40 68 Z" fill="url(#bizMilkMetal)" stroke="#1E293B" stroke-width="3.5"/>
          <!-- Neck & lid -->
          <rect x="-26" y="-82" width="52" height="20" rx="5" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
          <rect x="-32" y="-92" width="64" height="12" rx="6" fill="#F8FAFC" stroke="#1E293B" stroke-width="3"/>
          <!-- Structural metal bands -->
          <line x1="-40" y1="-16" x2="40" y2="-16" stroke="#475569" stroke-width="3.5"/>
          <line x1="-40" y1="54" x2="40" y2="54" stroke="#475569" stroke-width="3.5"/>
          <!-- Fresh milk emblem -->
          <rect x="-28" y="4" width="56" height="32" rx="8" fill="#0284C7"/>
          <text x="0" y="26" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">MILK</text>
        </g>

        <text x="139" y="294" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">新鮮な牛乳を運ぶ缶</text>
        <text x="139" y="317" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="800">おいしさと清潔感の原点</text>
      </g>

      <!-- Animated morph arrow -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <line x1="268" y1="176" x2="322" y2="176" stroke="#FFDA4D" stroke-width="6" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="334,176 316,162 316,190" fill="#FFDA4D"/>
      </g>

      <!-- Right Card (Beat 1): Iconic Blue Storefront Sign + Cafe Milk Pride -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 16).toFixed(1)},0)">
        <rect x="338" y="18" width="246" height="314" rx="22" fill="rgba(12,24,42,0.95)" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="366" y="32" width="190" height="30" rx="15" fill="#FFDA4D"/>
        <text x="461" y="53" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">現在の青い看板へ！</text>

        <!-- Blue illuminated storefront sign -->
        <rect x="360" y="80" width="202" height="132" rx="16" fill="url(#bizLawsonBlue)" stroke="#FFFFFF" stroke-width="4"/>
        <!-- White stylized milk can logo inside the blue sign -->
        <g transform="translate(461,132) scale(0.56)">
          <path d="M-38 -20 L-22 -56 L22 -56 L38 -20 L38 48 L-38 48 Z" fill="#FFFFFF"/>
          <rect x="-26" y="-70" width="52" height="14" rx="4" fill="#FFFFFF"/>
          <path d="M-36 -18 C-52 -18 -52 6 -36 6" fill="none" stroke="#FFFFFF" stroke-width="8"/>
          <path d="M36 -18 C52 -18 52 6 36 6" fill="none" stroke="#FFFFFF" stroke-width="8"/>
          <rect x="-26" y="-6" width="52" height="24" rx="5" fill="#0284C7"/>
          <text x="0" y="12" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">MILK</text>
        </g>
        <text x="461" y="198" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="900" letter-spacing="0.14em">LAWSON</text>

        <!-- Cafe Milk & PB Pride Callout (Beat 1) -->
        <rect x="360" y="232" width="202" height="82" rx="14" fill="rgba(255,255,255,0.08)" stroke="#38BDF8" stroke-width="2.2"/>
        <!-- Mini steaming milk cup -->
        <g transform="translate(394,276)">
          <path d="M-6 -22 Q-9 -30 -5 -36 M4 -22 Q1 -30 5 -36" fill="none" stroke="#FFDA4D" stroke-width="2.5" stroke-linecap="round" transform="translate(0,${(steam * 0.4).toFixed(1)})"/>
          <path d="M-14 -14 H14 L11 16 H-11 Z" fill="#FFFDF7" stroke="#0284C7" stroke-width="2.5"/>
          <rect x="-16" y="-18" width="32" height="6" rx="3" fill="#0284C7"/>
        </g>
        <text x="488" y="264" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">生乳へのこだわり</text>
        <text x="488" y="288" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">PB牛乳・カフェに</text>
        <text x="488" y="306" text-anchor="middle" fill="#7DD3FC" font-size="13.5" font-weight="800">創業の誇りが息づく</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">青い看板のミルク缶は「牛乳屋さんの誇り」のシンボル！</text>
    </svg>`;
  });

  // 3. SHARP: 1915 Hayakawa Metal Mechanical Pencil cutaway mechanism -> 1970 company name SHARP!
  window.registerScene('biz_sharp_pencil_mechanism', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const screwShift = (lt * 22) % 18;
    const leadExtend = 22 * b0 + 6 * Math.sin(lt * 2.4);
    const sparkle = 0.65 + 0.35 * Math.sin(lt * 5.2);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="bizSharpBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F8FAFC"/>
          <stop offset="45%" stop-color="#94A3B8"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <linearGradient id="bizSharpGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#F59E0B"/>
          <stop offset="50%" stop-color="#FEF08A"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
      </defs>

      <!-- Blueprint panel -->
      <rect x="16" y="16" width="568" height="316" rx="22" fill="#0B192C" stroke="#38BDF8" stroke-width="2.8"/>
      <!-- Subtle blueprint grid -->
      <g stroke="#38BDF8" stroke-opacity="0.14" stroke-width="1">
        ${[100, 200, 300, 400, 500].map(x => `<line x1="${x}" y1="20" x2="${x}" y2="328"/>`).join('')}
        ${[80, 140, 200, 260].map(y => `<line x1="20" y1="${y}" x2="580" y2="${y}"/>`).join('')}
      </g>

      <!-- Top Header Badge -->
      <rect x="34" y="30" width="290" height="34" rx="17" fill="#FFDA4D"/>
      <text x="179" y="53" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">1915年 早川式繰出鉛筆（構造）</text>
      <rect x="344" y="30" width="222" height="34" rx="17" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2"/>
      <text x="455" y="52" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">EVER-READY SHARP</text>

      <!-- Technical Mechanical Pencil Cutaway (horizontal) -->
      <g transform="translate(0,12)" opacity="${b0.toFixed(3)}">
        <!-- Rear twist cap -->
        <rect x="52" y="114" width="66" height="44" rx="8" fill="url(#bizSharpGold)" stroke="#FFF" stroke-width="2"/>
        <!-- Metal outer barrel with cutaway window -->
        <rect x="116" y="110" width="278" height="52" rx="6" fill="url(#bizSharpBody)" stroke="#E2E8F0" stroke-width="2.5"/>
        <!-- Cutaway internal chamber showing rotating spiral screw -->
        <rect x="148" y="120" width="218" height="32" rx="6" fill="#0F172A" stroke="#FFDA4D" stroke-width="2"/>
        <clipPath id="bizSharpClip"><rect x="150" y="122" width="214" height="28" rx="4"/></clipPath>
        <g clip-path="url(#bizSharpClip)">
          <!-- Animated spiral screw threads -->
          ${Array.from({ length: 15 }, (_, k) => {
            const sx = 140 + k * 18 + screwShift;
            return `<line x1="${sx.toFixed(1)}" y1="122" x2="${(sx - 10).toFixed(1)}" y2="150" stroke="#38BDF8" stroke-width="4.2"/>`;
          }).join('')}
          <!-- Center graphite lead rod -->
          <rect x="150" y="133" width="220" height="6" fill="#FFDA4D"/>
        </g>

        <!-- Tapered metal nose cone -->
        <polygon points="394,110 478,130 478,142 394,162" fill="url(#bizSharpGold)" stroke="#FFF" stroke-width="2"/>
        <!-- Extending razor-sharp graphite tip -->
        <line x1="478" y1="136" x2="${(496 + leadExtend).toFixed(1)}" y2="136" stroke="#E2E8F0" stroke-width="5.5" stroke-linecap="round"/>
        <polygon points="${(506 + leadExtend).toFixed(1)},136 ${(494 + leadExtend).toFixed(1)},131 ${(494 + leadExtend).toFixed(1)},141" fill="#FFDA4D"/>

        <!-- Sparkle glint at always-sharp tip -->
        <g transform="translate(${(514 + leadExtend).toFixed(1)},136) scale(${sparkle.toFixed(2)})">
          <path d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4 Z" fill="#FFDA4D"/>
        </g>

        <!-- Cutaway labels -->
        <text x="256" y="102" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">回転繰り出しスクリュー</text>
        <text x="498" y="104" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">削らずいつも尖る！</text>
      </g>

      <!-- Beat 1: Hit in USA -> 1970 Company Renamed to SHARP -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 14).toFixed(1)})">
        <rect x="34" y="218" width="532" height="96" rx="18" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="3"/>
        <rect x="52" y="234" width="174" height="64" rx="14" fill="rgba(15,23,42,0.9)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="139" y="261" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">アメリカで大ヒット</text>
        <text x="139" y="285" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">世界が認めた発明</text>

        <polygon points="264,266 244,252 244,280" fill="#FFDA4D"/>

        <rect x="280" y="232" width="268" height="68" rx="14" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.8"/>
        <text x="414" y="258" text-anchor="middle" fill="#FEF08A" font-size="14.5" font-weight="900">1970年 ついに社名へ！</text>
        <text x="414" y="288" text-anchor="middle" fill="#FFFFFF" font-size="29" font-weight="900" letter-spacing="0.16em">SHARP</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">「いつも先が尖る」繰出鉛筆の名がそのまま社名に！</text>
    </svg>`;
  });

  // 4. CANON: Visual typography alignment grid comparing uneven gap in キャノン vs balanced キヤノン!
  window.registerScene('biz_canon_ya_alignment', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.55 + 0.45 * Math.sin(lt * 5.0);
    const railX = 110 + 380 * easeOutCubic(b1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Top Card (Beat 0): Wrong small ャ with awkward empty hole -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="14" width="568" height="150" rx="20" fill="rgba(30,22,26,0.95)" stroke="#FB7185" stroke-width="3"/>
        <rect x="32" y="26" width="176" height="30" rx="15" fill="#FB7185"/>
        <text x="120" y="47" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">✕ よくある間違い</text>

        <!-- Typography alignment lines -->
        <line x1="92" y1="74" x2="508" y2="74" stroke="rgba(251,113,133,0.55)" stroke-width="1.8" stroke-dasharray="6 4"/>
        <line x1="92" y1="142" x2="508" y2="142" stroke="rgba(251,113,133,0.55)" stroke-width="1.8" stroke-dasharray="6 4"/>

        <!-- 4 character bounding boxes -->
        <rect x="116" y="74" width="76" height="68" rx="8" fill="rgba(255,255,255,0.06)" stroke="#64748B" stroke-width="1.5"/>
        <rect x="214" y="74" width="76" height="68" rx="8" fill="rgba(251,113,133,0.16)" stroke="#FB7185" stroke-width="2.5"/>
        <rect x="312" y="74" width="76" height="68" rx="8" fill="rgba(255,255,255,0.06)" stroke="#64748B" stroke-width="1.5"/>
        <rect x="410" y="74" width="76" height="68" rx="8" fill="rgba(255,255,255,0.06)" stroke="#64748B" stroke-width="1.5"/>

        <!-- Blinking awkward gap box ABOVE small ャ -->
        <rect x="218" y="77" width="68" height="24" rx="4" fill="#FB7185" fill-opacity="${(0.25 + 0.35 * pulse).toFixed(3)}" stroke="#FDA4AF" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="252" y="94" text-anchor="middle" fill="#FFF" font-size="12" font-weight="900">ぽっかり隙間</text>

        <text x="154" y="130" text-anchor="middle" fill="#CBD5E1" font-size="56" font-weight="900">キ</text>
        <text x="252" y="136" text-anchor="middle" fill="#FB7185" font-size="38" font-weight="900">ャ</text>
        <text x="350" y="130" text-anchor="middle" fill="#CBD5E1" font-size="56" font-weight="900">ノ</text>
        <text x="448" y="130" text-anchor="middle" fill="#CBD5E1" font-size="56" font-weight="900">ン</text>

        <text x="536" y="114" text-anchor="middle" fill="#FDA4AF" font-size="14" font-weight="900">上が</text>
        <text x="536" y="134" text-anchor="middle" fill="#FDA4AF" font-size="14" font-weight="900">ガタつく</text>
      </g>

      <!-- Bottom Card (Beat 1): Official crisp balanced キヤノン -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}" transform="translate(0,${((1 - b1) * 12).toFixed(1)})">
        <rect x="16" y="178" width="568" height="156" rx="20" fill="rgba(16,28,44,0.96)" stroke="#FFDA4D" stroke-width="3.6"/>
        <rect x="32" y="190" width="222" height="30" rx="15" fill="#FFDA4D"/>
        <text x="143" y="211" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">◎ 1947年〜 正式表記</text>

        <!-- Animated golden horizontal precision alignment rails sweeping across -->
        <line x1="92" y1="238" x2="${railX.toFixed(1)}" y2="238" stroke="#34D399" stroke-width="3"/>
        <line x1="92" y1="308" x2="${railX.toFixed(1)}" y2="308" stroke="#34D399" stroke-width="3"/>

        <!-- Equal optical bounding boxes -->
        <rect x="116" y="238" width="76" height="70" rx="8" fill="rgba(255,218,77,0.1)" stroke="#FFDA4D" stroke-width="2"/>
        <rect x="214" y="238" width="76" height="70" rx="8" fill="rgba(220,38,38,0.26)" stroke="#FFDA4D" stroke-width="3.2"/>
        <rect x="312" y="238" width="76" height="70" rx="8" fill="rgba(255,218,77,0.1)" stroke="#FFDA4D" stroke-width="2"/>
        <rect x="410" y="238" width="76" height="70" rx="8" fill="rgba(255,218,77,0.1)" stroke="#FFDA4D" stroke-width="2"/>

        <text x="154" y="294" text-anchor="middle" fill="#FFFFFF" font-size="56" font-weight="900">キ</text>
        <text x="252" y="294" text-anchor="middle" fill="#FFDA4D" font-size="56" font-weight="900">ヤ</text>
        <text x="350" y="294" text-anchor="middle" fill="#FFFFFF" font-size="56" font-weight="900">ノ</text>
        <text x="448" y="294" text-anchor="middle" fill="#FFFFFF" font-size="56" font-weight="900">ン</text>

        <!-- Balance Check badge -->
        <rect x="498" y="250" width="74" height="46" rx="12" fill="#34D399"/>
        <text x="535" y="271" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">均整◎</text>
        <text x="535" y="289" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">美しい!</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">大きな「ヤ」に揃えることで文字全体のバランスを美整！</text>
    </svg>`;
  });

  // 5. TOYOTA: Stroke-count transformation comparing トヨダ (10 strokes + dakuten) -> auspicious 8-stroke トヨタ!
  window.registerScene('biz_toyota_8_strokes', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const m = easeInOutCubic(b1);
    const fanScale = 0.55 + 0.45 * easeOutBack(b1);
    const dakutenLift = m * 32;
    const dakutenOp = clamp(1 - m * 1.15, 0.12, 1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left Box (Beat 0): Family surname トヨダ (10 strokes) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="18" width="248" height="314" rx="22" fill="rgba(16,24,38,0.95)" stroke="#94A3B8" stroke-width="2.8"/>
        <rect x="44" y="32" width="192" height="30" rx="15" fill="#64748B"/>
        <text x="140" y="53" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">創業家の苗字（10画）</text>

        <!-- ト ヨ ダ with stroke badges -->
        <g text-anchor="middle" font-weight="900">
          <text x="72" y="168" fill="#E2E8F0" font-size="56">ト</text>
          <text x="134" y="168" fill="#E2E8F0" font-size="56">ヨ</text>
          <text x="196" y="168" fill="#E2E8F0" font-size="56">タ</text>
          <!-- Highlighted dakuten marks lifting away -->
          <g transform="translate(226,${(122 - dakutenLift * 0.4).toFixed(1)})" opacity="${dakutenOp.toFixed(2)}">
            <circle cx="0" cy="0" r="18" fill="rgba(251,113,133,0.26)" stroke="#FB7185" stroke-width="2.5" stroke-dasharray="4 3"/>
            <text x="0" y="12" fill="#FB7185" font-size="40">゛</text>
          </g>
        </g>

        <!-- Individual stroke counts -->
        <g font-size="15" font-weight="900" text-anchor="middle">
          <rect x="48" y="192" width="48" height="26" rx="8" fill="rgba(255,255,255,0.1)"/>
          <text x="72" y="210" fill="#CBD5E1">2画</text>
          <rect x="110" y="192" width="48" height="26" rx="8" fill="rgba(255,255,255,0.1)"/>
          <text x="134" y="210" fill="#CBD5E1">3画</text>
          <rect x="172" y="192" width="66" height="26" rx="8" fill="rgba(251,113,133,0.22)" stroke="#FB7185" stroke-width="1.5"/>
          <text x="205" y="210" fill="#FDA4AF">3+2画</text>
        </g>

        <rect x="38" y="242" width="204" height="72" rx="14" fill="rgba(255,255,255,0.06)"/>
        <text x="140" y="272" text-anchor="middle" fill="#FDA4AF" font-size="22" font-weight="900">合計 10画</text>
        <text x="140" y="299" text-anchor="middle" fill="#94A3B8" font-size="14.5" font-weight="800">濁点を取り外すと…</text>
      </g>

      <!-- Center Transition Badge -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <circle cx="298" cy="174" r="28" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="298" y="183" text-anchor="middle" fill="#24231F" font-size="26" font-weight="900">➔</text>
        <rect x="266" y="114" width="64" height="24" rx="12" fill="#FB7185"/>
        <text x="298" y="131" text-anchor="middle" fill="#FFF" font-size="13" font-weight="900">-2画</text>
      </g>

      <!-- Right Box (Beat 1): Clean Auspicious 8-stroke トヨタ with Golden Fan (末広がり) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="334" y="18" width="250" height="314" rx="22" fill="rgba(34,20,14,0.95)" stroke="#FFDA4D" stroke-width="3.8"/>

        <!-- Auspicious golden folding fan (末広がり・八) expanding behind -->
        <g transform="translate(459,160) scale(${fanScale.toFixed(3)})" opacity="0.22">
          <path d="M0 40 L-100 -55 A125 125 0 0 1 100 -55 Z" fill="#FFDA4D"/>
          ${[-45, -22, 0, 22, 45].map(deg => `<line x1="0" y1="40" x2="${(Math.sin(deg * Math.PI / 180) * 118).toFixed(1)}" y2="${(40 - Math.cos(deg * Math.PI / 180) * 118).toFixed(1)}" stroke="#FFF" stroke-width="2"/>`).join('')}
        </g>

        <rect x="362" y="32" width="194" height="30" rx="15" fill="#FFDA4D"/>
        <text x="459" y="53" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">◎ 正式社名（縁起8画）</text>

        <!-- Clean crisp ト ヨ タ -->
        <g text-anchor="middle" font-weight="900">
          <text x="392" y="168" fill="#FFFFFF" font-size="60">ト</text>
          <text x="459" y="168" fill="#FFFFFF" font-size="60">ヨ</text>
          <text x="526" y="168" fill="#FFDA4D" font-size="60">タ</text>
        </g>

        <!-- Stroke count pills: 2 + 3 + 3 = 8 -->
        <g font-size="15" font-weight="900" text-anchor="middle">
          <rect x="368" y="192" width="48" height="26" rx="8" fill="#FFDA4D"/>
          <text x="392" y="210" fill="#24231F">2画</text>
          <rect x="435" y="192" width="48" height="26" rx="8" fill="#FFDA4D"/>
          <text x="459" y="210" fill="#24231F">3画</text>
          <rect x="502" y="192" width="48" height="26" rx="8" fill="#34D399"/>
          <text x="526" y="210" fill="#0F172A">3画</text>
        </g>

        <rect x="354" y="236" width="210" height="80" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="459" y="268" text-anchor="middle" fill="#9A3412" font-size="15" font-weight="900">2 ＋ 3 ＋ 3 ＝</text>
        <text x="459" y="302" text-anchor="middle" fill="#24231F" font-size="29" font-weight="900">末広がりの 8画！</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">濁点のないスマートさ＆縁起の良い8画で「トヨタ」に決定！</text>
    </svg>`;
  });

  // 6. YAMATO: 6-year-old daughter's crayon sketch on drawing paper -> iconic yellow oval cat emblem
  window.registerScene('biz_yamato_cat_sketch', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const logoPop = easeOutBack(b1);
    const bob = Math.sin(lt * 2.5) * 3.5;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Left: 6-year-old girl's drawing paper sketch (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}" transform="rotate(-2 140 175)">
        <rect x="20" y="24" width="242" height="304" rx="14" fill="#FFFDF7" stroke="#CBD5E1" stroke-width="3"/>
        <!-- Corner masking tape -->
        <rect x="104" y="14" width="74" height="18" rx="3" fill="#FDE68A" opacity="0.9"/>
        <rect x="40" y="42" width="202" height="28" rx="14" fill="#FB7185"/>
        <text x="141" y="61" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">6歳の長女が描いた絵</text>

        <!-- Charming crayon-style parent cat carrying kitten sketch -->
        <g transform="translate(142,174)" stroke="#1E293B" stroke-linecap="round" stroke-linejoin="round">
          <!-- Mother cat sketchy body & tail -->
          <path d="M-56 20 C-74 2 -74 -34 -56 -48" fill="none" stroke-width="6.5"/>
          <ellipse cx="-14" cy="14" rx="44" ry="24" fill="#1E293B"/>
          <!-- Mother legs -->
          <line x1="-42" y1="30" x2="-48" y2="62" stroke-width="7.5"/>
          <line x1="-22" y1="32" x2="-16" y2="62" stroke-width="7.5"/>
          <line x1="8" y1="32" x2="4" y2="62" stroke-width="7.5"/>
          <line x1="22" y1="30" x2="32" y2="62" stroke-width="7.5"/>
          <!-- Mother head & ears -->
          <circle cx="34" cy="-8" r="19" fill="#1E293B"/>
          <polygon points="20,-22 25,-38 35,-24" fill="#1E293B"/>
          <polygon points="36,-24 47,-38 50,-20" fill="#1E293B"/>
          <!-- Cute eyes -->
          <circle cx="38" cy="-10" r="2.6" fill="#FFFDF7"/>
          <!-- Tiny kitten gently held in mouth -->
          <g transform="translate(64,14)">
            <ellipse cx="0" cy="6" rx="16" ry="10" fill="#334155"/>
            <circle cx="-8" cy="-4" r="9" fill="#334155"/>
            <polygon points="-14,-11 -11,-19 -6,-12" fill="#334155"/>
            <polygon points="-6,-12 -1,-19 0,-10" fill="#334155"/>
            <path d="M14 6 Q24 2 22 -8" fill="none" stroke="#334155" stroke-width="3.5"/>
          </g>
        </g>

        <!-- Little crayon lying on paper -->
        <g transform="translate(52,262) rotate(-8)">
          <rect x="0" y="0" width="66" height="14" rx="4" fill="#1E293B"/>
          <rect x="14" y="0" width="32" height="14" fill="#FB7185"/>
          <polygon points="66,1 80,7 66,13" fill="#1E293B"/>
        </g>
        <text x="141" y="308" text-anchor="middle" fill="#475569" font-size="14.5" font-weight="900">広報担当者の娘さんの画用紙</text>
      </g>

      <!-- Center Inspiration Arrow -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <rect x="268" y="114" width="66" height="44" rx="12" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <text x="301" y="133" text-anchor="middle" fill="#24231F" font-size="12.5" font-weight="900">社長が</text>
        <text x="301" y="150" text-anchor="middle" fill="#9A3412" font-size="12.5" font-weight="900">一目惚れ</text>
        <polygon points="326,184 304,170 304,198" fill="#FFDA4D"/>
      </g>

      <!-- Right: Iconic Yellow Oval Emblem (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="336" y="18" width="248" height="314" rx="22" fill="rgba(14,24,38,0.95)" stroke="#FFDA4D" stroke-width="3.6"/>
        <rect x="366" y="32" width="188" height="30" rx="15" fill="#FFDA4D"/>
        <text x="460" y="53" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">国民的シンボルへ！</text>

        <!-- Polished Yellow Oval Cat Emblem -->
        <g transform="translate(460,${(176 + bob).toFixed(1)}) scale(${(0.72 + 0.28 * logoPop).toFixed(3)})">
          <ellipse cx="0" cy="0" rx="98" ry="74" fill="#FFDA4D" stroke="#24231F" stroke-width="6"/>
          <ellipse cx="0" cy="0" rx="88" ry="64" fill="none" stroke="#24231F" stroke-width="2.6"/>

          <!-- Crisp stylized black parent & kitten silhouette -->
          <g fill="#18181B" transform="translate(-8,8)">
            <path d="M-44 6 C-62 -8 -58 -40 -38 -46 C-48 -32 -46 -12 -32 -2 Z"/>
            <ellipse cx="-8" cy="4" rx="34" ry="18"/>
            <rect x="-32" y="12" width="9" height="30" rx="4" transform="rotate(8 -32 12)"/>
            <rect x="-14" y="14" width="9" height="28" rx="4" transform="rotate(-6 -14 14)"/>
            <rect x="8" y="14" width="9" height="28" rx="4" transform="rotate(6 8 14)"/>
            <rect x="20" y="12" width="9" height="30" rx="4" transform="rotate(-10 20 12)"/>
            <circle cx="28" cy="-14" r="16"/>
            <polygon points="16,-25 22,-41 30,-27"/>
            <polygon points="30,-27 40,-40 42,-23"/>
            <!-- Kitten -->
            <ellipse cx="52" cy="8" rx="14" ry="9"/>
            <circle cx="44" cy="-2" r="8"/>
            <polygon points="39,-8 41,-15 46,-9"/>
            <path d="M64 8 Q72 2 69 -7" fill="none" stroke="#18181B" stroke-width="4" stroke-linecap="round"/>
          </g>
        </g>

        <text x="460" y="286" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">素朴な温かみをそのまま</text>
        <text x="460" y="312" text-anchor="middle" fill="#CBD5E1" font-size="14.5" font-weight="800">街中で愛される親子猫ロゴ</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">プロのデザイナーではなく「6歳の女の子の絵」が原案！</text>
    </svg>`;
  });

  // 7. BASKIN-ROBBINS: Bold 'BR' monogram where inner strokes illuminate in hot pink on Beat 1 to reveal hidden '31'!
  window.registerScene('biz_baskin_robbins_31', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const m = easeInOutCubic(b1);
    const pulse = 0.78 + 0.22 * Math.sin(lt * 5.0);
    const blueOp = 1 - m * 0.64; // Blue parts fade slightly so the pink "31" pops dramatically!
    const pinkStroke = m > 0.12 ? '#F43F5E' : '#2563EB';
    const pinkGlowOp = (0.55 * m * pulse).toFixed(3);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="bizBrPinkGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#EC4899" stop-opacity="${pinkGlowOp}"/>
          <stop offset="100%" stop-color="#EC4899" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Ice-cream parlor dark showcase backdrop -->
      <rect x="16" y="16" width="568" height="316" rx="24" fill="#0F172A" stroke="#F472B6" stroke-width="3.2"/>
      <circle cx="300" cy="176" r="146" fill="url(#bizBrPinkGlow)"/>

      <!-- Crisp white medallion behind the BR monogram -->
      <circle cx="300" cy="176" r="118" fill="#FFFDF7" stroke="${m > 0.3 ? '#EC4899' : '#38BDF8'}" stroke-width="5"/>

      <!-- Stylized Bold BR Monogram constructed from clean separable vector paths -->
      <g transform="translate(300,178)" stroke-linecap="round" stroke-linejoin="round" opacity="${b0.toFixed(3)}">
        <!-- B left vertical stem (blue -> dims on Beat 1) -->
        <g opacity="${blueOp.toFixed(3)}">
          <path d="M-76 -66 L-76 66" fill="none" stroke="#1D4ED8" stroke-width="24"/>
          <path d="M-76 -66 L-44 -66 M-76 0 L-44 0 M-76 66 L-44 66" fill="none" stroke="#1D4ED8" stroke-width="20"/>
        </g>

        <!-- R right bowl & kicking leg (blue -> dims on Beat 1) -->
        <g opacity="${blueOp.toFixed(3)}">
          <path d="M36 -66 L58 -66 C88 -66 88 -4 58 -4 L36 -4" fill="none" stroke="#1D4ED8" stroke-width="22"/>
          <path d="M52 -2 L82 66" fill="none" stroke="#1D4ED8" stroke-width="24"/>
        </g>

        <!-- HIDDEN '3' (Right double-curves of B) + HIDDEN '1' (Left vertical stem of R)! -->
        <g transform="scale(${(1 + 0.06 * m).toFixed(3)})">
          <!-- Glow halo when Beat 1 illuminates -->
          <path d="M-46 -66 C-2 -66 -2 -2 -44 -2 C2 -2 2 66 -46 66" fill="none" stroke="#F472B6" stroke-width="32" opacity="${(0.32 * m).toFixed(3)}"/>
          <path d="M26 -66 L26 66" fill="none" stroke="#F472B6" stroke-width="32" opacity="${(0.32 * m).toFixed(3)}"/>
          <!-- Crisp '3' stroke -->
          <path d="M-46 -66 C-2 -66 -2 -2 -44 -2 C2 -2 2 66 -46 66" fill="none" stroke="${pinkStroke}" stroke-width="22"/>
          <!-- Crisp '1' stroke (with top serif subtle flick on Beat 1) -->
          <path d="M26 -66 L26 66" fill="none" stroke="${pinkStroke}" stroke-width="24"/>
          <path d="M12 -54 L26 -66" fill="none" stroke="#F43F5E" stroke-width="14" opacity="${m.toFixed(3)}"/>
        </g>
      </g>

      <!-- Left Callout Pill: Bの右側 -> 「3」 (Beat 1) -->
      <g opacity="${b1.toFixed(3)}" transform="translate(${((1 - b1) * -16).toFixed(1)},0)">
        <rect x="28" y="42" width="154" height="66" rx="16" fill="rgba(244,63,94,0.18)" stroke="#F43F5E" stroke-width="2.8"/>
        <text x="105" y="70" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="900">Bの右側が…</text>
        <text x="105" y="96" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">数字の「3」！</text>
        <polyline points="182,78 214,104 244,126" fill="none" stroke="#F43F5E" stroke-width="3.2" stroke-dasharray="5 3"/>
        <circle cx="244" cy="126" r="6" fill="#FFDA4D" stroke="#F43F5E" stroke-width="2.5"/>
      </g>

      <!-- Right Callout Pill: Rの左縦線 -> 「1」 (Beat 1) -->
      <g opacity="${b1.toFixed(3)}" transform="translate(${((1 - b1) * 16).toFixed(1)},0)">
        <rect x="418" y="42" width="154" height="66" rx="16" fill="rgba(244,63,94,0.18)" stroke="#F43F5E" stroke-width="2.8"/>
        <text x="495" y="70" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="900">Rの左縦線が…</text>
        <text x="495" y="96" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">数字の「1」！</text>
        <polyline points="418,78 372,102 336,126" fill="none" stroke="#F43F5E" stroke-width="3.2" stroke-dasharray="5 3"/>
        <circle cx="336" cy="126" r="6" fill="#FFDA4D" stroke="#F43F5E" stroke-width="2.5"/>
      </g>

      <!-- Bottom-right glowing "31" reveal pill -->
      <g opacity="${m.toFixed(3)}">
        <rect x="418" y="254" width="150" height="58" rx="16" fill="#EC4899" stroke="#FFFFFF" stroke-width="2.8"/>
        <text x="493" y="280" text-anchor="middle" fill="#FEF08A" font-size="13.5" font-weight="900">隠れたメッセージ</text>
        <text x="493" y="303" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">31フレーバー</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">「BR」の文字の中にピンク色の「31」が隠れている！</text>
    </svg>`;
  });

  // 8. BRIDGESTONE: Animated tile swap along smooth curved arcs! 石(STONE)+橋(BRIDGE) -> BRIDGE+STONE
  window.registerScene('biz_bridgestone_flip', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const m = easeInOutCubic(b1);

    // Smooth semicircular arc swap between x=176 and x=424!
    const theta = Math.PI * m;
    const stoneX = 300 - 124 * Math.cos(theta);
    const stoneY = 148 - 54 * Math.sin(theta);
    const bridgeX = 300 + 124 * Math.cos(theta);
    const bridgeY = 148 + 54 * Math.sin(theta);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="16" y="16" width="568" height="316" rx="22" fill="rgba(14,24,40,0.95)" stroke="#38BDF8" stroke-width="3"/>

      <!-- Header step indicator -->
      <rect x="148" y="28" width="304" height="32" rx="16" fill="${m > 0.5 ? '#FFDA4D' : '#38BDF8'}"/>
      <text x="300" y="50" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">${m > 0.5 ? '② 逆順にひっくり返して完成！' : '① 創業者「石橋」をそのまま英訳'}</text>

      <!-- Swap guide ellipses -->
      <ellipse cx="300" cy="148" rx="124" ry="54" fill="none" stroke="rgba(255,218,77,0.3)" stroke-width="2.5" stroke-dasharray="8 6"/>

      <!-- STONE tile (starts Left -> arcs Top -> lands Right) -->
      <g transform="translate(${stoneX.toFixed(1)},${stoneY.toFixed(1)})" opacity="${b0.toFixed(3)}">
        <rect x="-92" y="-44" width="184" height="88" rx="18" fill="#1E293B" stroke="#38BDF8" stroke-width="3.5"/>
        <text x="0" y="-12" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">石（イシ）</text>
        <text x="0" y="24" text-anchor="middle" fill="#FFFFFF" font-size="30" font-weight="900">STONE</text>
      </g>

      <!-- BRIDGE tile (starts Right -> arcs Bottom -> lands Left) -->
      <g transform="translate(${bridgeX.toFixed(1)},${bridgeY.toFixed(1)})" opacity="${b0.toFixed(3)}">
        <rect x="-92" y="-44" width="184" height="88" rx="18" fill="#1E293B" stroke="#FB7185" stroke-width="3.5"/>
        <text x="0" y="-12" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">橋（バシ）</text>
        <text x="0" y="24" text-anchor="middle" fill="#FFFFFF" font-size="30" font-weight="900">BRIDGE</text>
      </g>

      <!-- Result Banner (changes from Stonebridge -> BRIDGESTONE) -->
      <g transform="translate(0,0)">
        <rect x="44" y="232" width="512" height="82" rx="18" fill="${m > 0.55 ? '#DC2626' : 'rgba(100,116,139,0.28)'}" stroke="${m > 0.55 ? '#FFDA4D' : '#64748B'}" stroke-width="3.4"/>
        <text x="300" y="260" text-anchor="middle" fill="${m > 0.55 ? '#FEF08A' : '#CBD5E1'}" font-size="15.5" font-weight="900">${m > 0.55 ? '◎ 語呂バツグン！世界に通じる社名' : '△ そのまま並べると言いにくい…'}</text>
        <text x="300" y="298" text-anchor="middle" fill="#FFFFFF" font-size="34" font-weight="900" letter-spacing="0.08em">${m > 0.55 ? 'BRIDGESTONE' : 'STONEBRIDGE'}</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">「石＋橋」を英訳して逆順に並べてブリヂストンが誕生！</text>
    </svg>`;
  });

  // 9. GLICO: Single caramel + oyster glycogen molecule powering a runner across a 300m track ruler!
  window.registerScene('biz_glico_300m_energy', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 46) % 24).toFixed(1);
    // Runner sprints from 0m (x=88) across 150m on beat 0 to 300m goal (x=512) on beat 1!
    const runProg = clamp(b0 * 0.52 + b1 * 0.48, 0, 1);
    const runnerX = 88 + 424 * easeInOutCubic(runProg);
    const stride = Math.sin(lt * 12) * (runProg < 0.96 ? 1 : 0);
    const goalReached = b1 > 0.72;
    const hexRot = (lt * 32) % 360;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Backdrop -->
      <rect x="16" y="16" width="568" height="316" rx="22" fill="#181214" stroke="#FB7185" stroke-width="3"/>

      <!-- Top-Left (Beat 0): Golden Caramel Cube + Glycogen Energy -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="32" y="30" width="234" height="122" rx="16" fill="rgba(255,218,77,0.12)" stroke="#FFDA4D" stroke-width="2.6"/>
        <!-- 3D-style Caramel Cube -->
        <g transform="translate(80,92)">
          <polygon points="0,-28 28,-14 0,0 -28,-14" fill="#FDE68A" stroke="#78350F" stroke-width="2"/>
          <polygon points="-28,-14 0,0 0,28 -28,14" fill="#F59E0B" stroke="#78350F" stroke-width="2"/>
          <polygon points="28,-14 0,0 0,28 28,14" fill="#D97706" stroke="#78350F" stroke-width="2"/>
          <!-- Orbiting glycogen energy rings -->
          <g transform="rotate(${hexRot.toFixed(1)})" opacity="0.8">
            <circle cx="0" cy="-34" r="4.5" fill="#38BDF8"/>
            <circle cx="32" cy="18" r="4.5" fill="#34D399"/>
          </g>
        </g>
        <text x="190" y="64" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">グリコ 1粒</text>
        <text x="190" y="92" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">グリコーゲン配合</text>
        <rect x="128" y="106" width="124" height="30" rx="10" fill="#DC2626"/>
        <text x="190" y="127" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">熱量を科学計算!</text>
      </g>

      <!-- Animated energy connector arrow -->
      <line x1="270" y1="92" x2="314" y2="92" stroke="#FFDA4D" stroke-width="5" stroke-dasharray="7 5" stroke-dashoffset="${dashOff}" opacity="${b0.toFixed(3)}"/>
      <polygon points="322,92 308,82 308,102" fill="#FFDA4D" opacity="${b0.toFixed(3)}"/>

      <!-- Top-Right (Beat 1): 1921 Osaka Ezaki Shoten Plaque -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 14).toFixed(1)},0)">
        <rect x="330" y="30" width="238" height="122" rx="16" fill="#DC2626" stroke="#FFDA4D" stroke-width="3"/>
        <text x="449" y="60" text-anchor="middle" fill="#FEF08A" font-size="15" font-weight="900">1921年 大阪で創業</text>
        <text x="449" y="96" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="900">一粒 300m</text>
        <rect x="352" y="108" width="194" height="30" rx="12" fill="rgba(15,23,42,0.85)"/>
        <text x="449" y="129" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">走る人マークで全国へ！</text>
      </g>

      <!-- Athletic 300m Track Lane & Ruler -->
      <rect x="36" y="182" width="528" height="132" rx="18" fill="#0F172A" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      <!-- Red tartan running track -->
      <rect x="52" y="246" width="496" height="32" rx="8" fill="#991B1B" stroke="#FCA5A5" stroke-width="2"/>
      <!-- Progress glow strip behind runner -->
      <rect x="56" y="252" width="${Math.max(8, runnerX - 56).toFixed(1)}" height="20" rx="6" fill="#FFDA4D" opacity="0.85"/>

      <!-- Distance Ruler Ticks: 0m, 100m, 200m, 300m -->
      ${[
        [88, '0m'],
        [229, '100m'],
        [371, '200m'],
        [512, '300m GOAL'],
      ].map(([tx, lbl], idx) => `
        <line x1="${tx}" y1="244" x2="${tx}" y2="284" stroke="${idx === 3 ? '#FFDA4D' : '#CBD5E1'}" stroke-width="${idx === 3 ? 3.5 : 2}"/>
        <text x="${tx}" y="303" text-anchor="middle" fill="${idx === 3 ? '#FFDA4D' : '#CBD5E1'}" font-size="${idx === 3 ? 15 : 13.5}" font-weight="900">${lbl}</text>
      `).join('')}

      <!-- Finish tape at 300m -->
      <line x1="512" y1="194" x2="512" y2="246" stroke="${goalReached ? '#FFDA4D' : '#FB7185'}" stroke-width="4" stroke-dasharray="${goalReached ? '4 4' : 'none'}"/>

      <!-- Iconic Victory-Pose Runner moving smoothly along track -->
      <g transform="translate(${runnerX.toFixed(1)},222)">
        <circle cx="0" cy="-22" r="9.5" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="2"/>
        <!-- Torso -->
        <line x1="0" y1="-12" x2="0" y2="10" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        <!-- Arms (raised in iconic Glico victory pose when crossing goal!) -->
        <polyline points="${goalReached ? '-20,-28 -8,-10 0,-6 8,-10 20,-28' : `${(-16 + stride * 8).toFixed(1)},-4 -6,-8 0,-6 8,-8 ${(18 - stride * 8).toFixed(1)},-16`}" fill="none" stroke="#FFDA4D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Legs -->
        <polyline points="${goalReached ? '-12,26 -4,14 0,10 10,16 18,22' : `${(-14 - stride * 10).toFixed(1)},26 -4,14 0,10 8,16 ${(14 + stride * 10).toFixed(1)},26`}" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>

      <!-- Spark bursts when hitting 300m goal -->
      ${goalReached ? `
        <g fill="#FFDA4D">
          <circle cx="486" cy="196" r="4"/>
          <circle cx="534" cy="198" r="5"/>
          <circle cx="540" cy="220" r="3.5"/>
          <circle cx="482" cy="216" r="3.5"/>
        </g>
      ` : ''}

      <!-- Footer -->
      <rect x="16" y="348" width="568" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">1粒の熱量から走れる距離を計算した「一粒300メートル」！</text>
    </svg>`;
  });
})();
