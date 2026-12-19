// Bespoke animated SVG scenes for Body
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Veins look blue (PRESERVED SHOWCASE): Red light penetrates deep & gets absorbed by dark red vein; Blue light reflects shallow!
  window.registerScene('veins_skin_optics', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 46) % 26).toFixed(1);
    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Air above skin -->
      <rect x="16" y="16" width="568" height="114" rx="18" fill="#0B192E" stroke="rgba(125,211,252,0.35)" stroke-width="2.5"/>
      <text x="36" y="48" fill="#CBD5E1" font-size="17" font-weight="900">外からの光（赤＋青が混ざる）</text>

      <!-- Eye watching reflected light -->
      <g transform="translate(490,64)">
        <path d="M-38 0 Q0 -26 38 0 Q0 26 -38 0 Z" fill="#FFFDF7" stroke="#24231F" stroke-width="3"/>
        <circle cx="0" cy="0" r="13" fill="#38BDF8"/>
        <circle cx="0" cy="0" r="6" fill="#0F172A"/>
        <text x="0" y="42" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">私たちの目</text>
      </g>

      <!-- Epidermis & Dermis (Skin Cross Section) -->
      <rect x="16" y="130" width="568" height="58" fill="#FDBA74" stroke="#24231F" stroke-width="2.5"/>
      <text x="34" y="166" fill="#7C2D12" font-size="19" font-weight="900">皮膚の表面（浅い層）</text>

      <rect x="16" y="188" width="568" height="148" rx="16" fill="#E07A5F" stroke="#24231F" stroke-width="2.5"/>
      <text x="34" y="222" fill="#FFFDF7" font-size="19" font-weight="900">皮膚の奥（真皮・皮下）</text>

      <!-- Red Vein Cross-Section (actually dark red blood!) -->
      <ellipse cx="290" cy="272" rx="92" ry="38" fill="#991B1B" stroke="#FCA5A5" stroke-width="4"/>
      <text x="290" y="279" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900">静脈（血は暗い赤）</text>

      <!-- Red light ray: penetrates deep into vein and gets ABSORBED! -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="252" y1="62" x2="252" y2="${(62 + 195 * b0).toFixed(1)}" stroke="#EF4444" stroke-width="7" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="252,262 242,244 262,244" fill="#EF4444"/>
        <rect x="92" y="72" width="144" height="44" rx="12" fill="rgba(220,38,38,0.9)" stroke="#FFF" stroke-width="2"/>
        <text x="164" y="91" text-anchor="middle" fill="#FFF" font-size="15" font-weight="900">赤い光</text>
        <text x="164" y="110" text-anchor="middle" fill="#FEE2E2" font-size="13.5" font-weight="800">奥で静脈に吸収!</text>
      </g>

      <!-- Blue light ray: bounces back shallow toward the eye! -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M332 62 L332 168 L452 72" fill="none" stroke="#38BDF8" stroke-width="7" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="458,67 440,70 450,84" fill="#38BDF8"/>
        <rect x="346" y="190" width="218" height="46" rx="12" fill="rgba(14,165,233,0.92)" stroke="#FFF" stroke-width="2"/>
        <text x="455" y="210" text-anchor="middle" fill="#FFF" font-size="15.5" font-weight="900">青い光は浅く反射！</text>
        <text x="455" y="229" text-anchor="middle" fill="#E0F2FE" font-size="13.5" font-weight="800">目に戻って青く見える</text>
      </g>

      <rect x="16" y="350" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="380" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">赤い光が減り青い光が戻ることで「青っぽく」見える！</text>
    </svg>`;
  });

  // 2. Caffeine blocks Adenosine receptor: Sleepy adenosine tries to dock, caffeine plugs socket first!
  window.registerScene('body_caffeine_adenosine_lock', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const bob = Math.sin(lt * 3.0) * 5;
    const bounce = Math.abs(Math.sin(lt * 3.4)) * 18;
    // Left socket: Adenosine vs Caffeine comparison; Right socket: Caffeine snaps in and blocks!
    const cafY = 104 + 108 * easeOutCubic(b1);
    const adenBlockY = b1 > 0.35 ? (98 - bounce) : (124 + bob);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#09182D" stroke="#38BDF8" stroke-width="2.6"/>
      <g opacity="0.14" stroke="#38BDF8" stroke-width="1">
        <line x1="120" y1="16" x2="120" y2="394"/><line x1="300" y1="16" x2="300" y2="394"/><line x1="480" y1="16" x2="480" y2="394"/>
        <line x1="16" y1="120" x2="584" y2="120"/><line x1="16" y1="240" x2="584" y2="240"/>
      </g>

      <!-- Top header badges -->
      <rect x="34" y="28" width="246" height="36" rx="14" fill="rgba(167,139,250,0.22)" stroke="#A78BFA" stroke-width="2.4"/>
      <text x="157" y="52" text-anchor="middle" fill="#DDD6FE" font-size="16.5" font-weight="900">本来：眠気物質が結合</text>
      <rect x="320" y="28" width="246" height="36" rx="14" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="2.4"/>
      <text x="443" y="52" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">カフェイン：先回り遮断!</text>

      <!-- Brain Cell Membrane Base -->
      <path d="M24 276 Q160 264 300 276 T576 276 L576 336 L24 336 Z" fill="#173456" stroke="#38BDF8" stroke-width="3"/>
      <text x="300" y="324" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">脳の神経細胞膜（アデノシン受容体）</text>

      <!-- LEFT SIDE: Normal Adenosine docking -> Sleep signal -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <!-- Receptor Socket 1 -->
        <path d="M104 274 L104 226 L124 226 L132 254 L182 254 L190 226 L210 226 L210 274 Z" fill="#1E293B" stroke="#A78BFA" stroke-width="3.2"/>
        <!-- Adenosine Molecule (Key shape) -->
        <g transform="translate(157,${(146 + 68 * easeOutCubic(b0) + bob * 0.4).toFixed(1)})">
          <polygon points="-32,-26 32,-26 24,26 -24,26" fill="#A78BFA" stroke="#FFFFFF" stroke-width="2.8"/>
          <circle cx="-18" cy="-32" r="10" fill="#C4B5FD" stroke="#FFF" stroke-width="2"/>
          <circle cx="18" cy="-32" r="10" fill="#C4B5FD" stroke="#FFF" stroke-width="2"/>
          <text x="0" y="6" text-anchor="middle" fill="#0F172A" font-size="14.5" font-weight="900">アデノシン</text>
        </g>
        <!-- Sleep Zzz pulse -->
        <text x="234" y="${(196 + bob).toFixed(1)}" fill="#C4B5FD" font-size="22" font-weight="900">Zzz</text>
        <rect x="64" y="280" width="186" height="28" rx="12" fill="rgba(139,92,246,0.88)"/>
        <text x="157" y="299" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">結合 → 眠気ON</text>
      </g>

      <!-- Center divider -->
      <line x1="300" y1="74" x2="300" y2="262" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-dasharray="6 6"/>

      <!-- RIGHT SIDE: Caffeine plugs receptor first, bouncing Adenosine away! -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <!-- Receptor Socket 2 -->
        <path d="M390 274 L390 226 L410 226 L418 254 L468 254 L476 226 L496 226 L496 274 Z" fill="#1E293B" stroke="#FFDA4D" stroke-width="3.6"/>
        <!-- Caffeine Molecule (nearly identical ring key!) snapping into socket -->
        <g transform="translate(443,${cafY.toFixed(1)})">
          <polygon points="-32,-26 32,-26 24,26 -24,26" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
          <rect x="-26" y="-38" width="52" height="14" rx="7" fill="#F59E0B" stroke="#24231F" stroke-width="2"/>
          <text x="0" y="6" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">カフェイン</text>
        </g>

        <!-- Blocked Adenosine bouncing off above! -->
        <g transform="translate(443,${adenBlockY.toFixed(1)})">
          <polygon points="-28,-20 28,-20 20,20 -20,20" fill="#A78BFA" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="2.4"/>
          <text x="0" y="5" text-anchor="middle" fill="#0F172A" font-size="12.5" font-weight="900">アデノシン</text>
        </g>
        <!-- Bounce X shield -->
        <g opacity="${clamp((b1 - 0.35) * 1.6, 0, 1).toFixed(2)}">
          <circle cx="443" cy="154" r="18" fill="#FB7185" stroke="#FFFFFF" stroke-width="2.6"/>
          <line x1="435" y1="146" x2="451" y2="162" stroke="#FFF" stroke-width="3.8" stroke-linecap="round"/>
          <line x1="451" y1="146" x2="435" y2="162" stroke="#FFF" stroke-width="3.8" stroke-linecap="round"/>
          <text x="526" y="158" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">弾かれる!</text>
        </g>

        <rect x="350" y="280" width="186" height="28" rx="12" fill="#FFDA4D"/>
        <text x="443" y="299" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">偽のカギ → 眠気OFF</text>
      </g>

      <rect x="26" y="346" width="548" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">そっくりな形で受容体に先回りして「フタ」をする！</text>
    </svg>`;
  });

  // 3. Funny Bone / Ulnar Nerve: Arm/elbow schematic zapping electric pulses specifically to ring & pinky!
  window.registerScene('body_funny_bone_ulnar', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulseOff = (-(lt * 95) % 34).toFixed(1);
    const zapGlow = (0.55 + 0.45 * Math.sin(lt * 12)).toFixed(2);
    const shockR = 14 + ((lt * 32) % 28);
    const shockOp = (1 - ((lt * 32) % 28) / 28) * b0;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>
      <g opacity="0.14" stroke="#38BDF8" stroke-width="1">
        <line x1="150" y1="16" x2="150" y2="394"/><line x1="300" y1="16" x2="300" y2="394"/><line x1="450" y1="16" x2="450" y2="394"/>
        <line x1="16" y1="140" x2="584" y2="140"/><line x1="16" y1="260" x2="584" y2="260"/>
      </g>

      <!-- Arm silhouette (Upper arm -> Elbow -> Forearm -> Palm) -->
      <path d="M52 84 L156 176 L372 172 L404 162 L404 236 L364 234 L144 252 C118 254 96 240 84 218 L24 132 Z" fill="rgba(56,189,248,0.16)" stroke="#7DD3FC" stroke-width="3" stroke-linejoin="round"/>
      <!-- Inner Bones (Humerus + Ulna) -->
      <line x1="48" y1="112" x2="138" y2="206" stroke="#CBD5E1" stroke-width="14" stroke-linecap="round" opacity="0.55"/>
      <line x1="150" y1="212" x2="378" y2="200" stroke="#CBD5E1" stroke-width="11" stroke-linecap="round" opacity="0.55"/>

      <!-- 5 Fingers on right: Thumb, Index, Middle (dim) vs Ring & Pinky (ELECTRIC GLOW!) -->
      <!-- Thumb, Index, Middle (no tingle) -->
      <g stroke="#64748B" stroke-width="2.4" fill="rgba(100,116,139,0.28)">
        <rect x="406" y="114" width="54" height="19" rx="9" transform="rotate(-24 406 124)"/>
        <rect x="408" y="146" width="96" height="19" rx="9"/>
        <rect x="408" y="172" width="108" height="19" rx="9"/>
      </g>
      <text x="526" y="160" fill="#94A3B8" font-size="13.5" font-weight="800">親〜中指</text>
      <text x="526" y="177" fill="#64748B" font-size="12.5" font-weight="700">(担当外)</text>

      <!-- Ring finger & Pinky (ZAPPED!) -->
      <g>
        <rect x="408" y="199" width="98" height="20" rx="10" fill="${b1 > 0.2 ? 'rgba(255,218,77,0.42)' : 'rgba(100,116,139,0.28)'}" stroke="${b1 > 0.2 ? '#FFDA4D' : '#64748B'}" stroke-width="3.2"/>
        <rect x="406" y="226" width="80" height="20" rx="10" fill="${b1 > 0.2 ? 'rgba(251,113,133,0.48)' : 'rgba(100,116,139,0.28)'}" stroke="${b1 > 0.2 ? '#FB7185' : '#64748B'}" stroke-width="3.2"/>
      </g>

      <!-- Ulnar Nerve Cable running along elbow inner groove to Ring & Pinky -->
      <path d="M40 124 L132 232 L386 218 L488 210 M386 218 L474 236" fill="none" stroke="#F59E0B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity="${(0.35 + 0.65 * b0).toFixed(2)}"/>
      <!-- Animated electric pulse along the ulnar nerve! -->
      <path d="M132 232 L386 218 L488 210 M386 218 L474 236" fill="none" stroke="#FFDA4D" stroke-width="5" stroke-dasharray="14 20" stroke-dashoffset="${pulseOff}" stroke-linecap="round" opacity="${b1.toFixed(2)}"/>

      <!-- Elbow impact star + expanding shock ring -->
      <g opacity="${b0.toFixed(3)}">
        <circle cx="132" cy="234" r="${shockR.toFixed(1)}" fill="none" stroke="#FB7185" stroke-width="3.5" opacity="${shockOp.toFixed(3)}"/>
        <polygon points="132,208 139,224 156,222 143,234 152,250 135,242 122,254 124,236 108,228 126,224" fill="#FB7185" stroke="#FFDA4D" stroke-width="2.2"/>
        <rect x="34" y="274" width="198" height="54" rx="14" fill="rgba(225,29,72,0.9)" stroke="#FFFFFF" stroke-width="2.4"/>
        <text x="133" y="297" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">肘の内側をコツン！</text>
        <text x="133" y="318" text-anchor="middle" fill="#FFE4E6" font-size="13.5" font-weight="800">尺骨神経の途中を直撃</text>
      </g>

      <!-- Beat 1: Electric Zap Callout on Ring & Pinky -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Lightning bolts -->
        <polygon points="518,192 504,212 515,212 508,230 530,206 518,206" fill="#FFDA4D" opacity="${zapGlow}"/>
        <rect x="358" y="268" width="210" height="60" rx="14" fill="rgba(15,28,46,0.95)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="463" y="293" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">薬指・小指がビリッ！</text>
        <text x="463" y="317" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="800">専用ケーブル経由で脳が錯覚</text>
      </g>

      <!-- Top title tag -->
      <rect x="196" y="32" width="246" height="38" rx="16" fill="rgba(15,28,46,0.92)" stroke="#FFDA4D" stroke-width="2.4"/>
      <text x="319" y="57" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">尺骨神経の配線ルート</text>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">肘で叩いた振動を、脳は「指先の信号」と受け取る！</text>
    </svg>`;
  });

  // 4. Bone Conduction Voice: Air waves out to mic vs bone-conducted low waves through skull to inner ear!
  window.registerScene('body_bone_conduction_voice', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 44) % 24).toFixed(1);
    const w1 = (lt * 2.2) % 1;
    const w2 = (lt * 2.2 + 0.5) % 1;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Stylized Side-Profile Head & Skull Blueprint (centered left-mid) -->
      <g transform="translate(226,184)">
        <!-- Head outline facing right -->
        <path d="M-86 120 L-86 58 C-112 22 -114 -48 -84 -92 C-52 -134 26 -140 66 -100 C86 -80 90 -52 94 -34 L112 -8 L94 4 L96 34 C94 56 80 74 52 78 L34 80 L34 120 Z" fill="rgba(56,189,248,0.12)" stroke="#7DD3FC" stroke-width="3.2"/>
        <!-- Skull inner line -->
        <path d="M-74 -66 C-46 -112 18 -116 54 -84 C72 -66 72 -32 68 -10" fill="none" stroke="rgba(255,253,247,0.5)" stroke-width="6" stroke-linecap="round"/>
        <!-- Vocal Cords in throat -->
        <ellipse cx="14" cy="92" rx="18" ry="11" fill="#FB7185" stroke="#FFF" stroke-width="2.5"/>
        <text x="-38" y="100" text-anchor="end" fill="#FDA4AF" font-size="14" font-weight="900">声帯</text>
        <!-- Inner Ear / Cochlea -->
        <circle cx="-36" cy="-14" r="24" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="3"/>
        <path d="M-42 -14 A8 8 0 1 1 -28 -14 A5 5 0 1 1 -36 -10" fill="none" stroke="#FFDA4D" stroke-width="3.2" stroke-linecap="round"/>
        <text x="-36" y="-46" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">内耳(蝸牛)</text>
      </g>

      <!-- External Microphone on right -->
      <g transform="translate(514,174)">
        <rect x="-18" y="-42" width="36" height="52" rx="18" fill="#38BDF8" stroke="#FFF" stroke-width="2.8"/>
        <path d="M-28 -4 A28 28 0 0 0 28 -4" fill="none" stroke="#CBD5E1" stroke-width="4"/>
        <line x1="0" y1="24" x2="0" y2="54" stroke="#CBD5E1" stroke-width="4"/>
        <line x1="-20" y1="54" x2="20" y2="54" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
        <text x="0" y="78" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">マイク録音</text>
      </g>

      <!-- BEAT 0: Air Conduction (気導音) going out of mouth into air & mic + outer ear -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M332 204 Q414 176 488 168" fill="none" stroke="#38BDF8" stroke-width="5.5" stroke-dasharray="10 7" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="494,167 476,160 478,176" fill="#38BDF8"/>
        <!-- Expanding air sound arcs -->
        <path d="M${(348 + w1 * 72).toFixed(1)} 178 A28 28 0 0 1 ${(348 + w1 * 72).toFixed(1)} 228" fill="none" stroke="#38BDF8" stroke-width="3.2" opacity="${(1 - w1).toFixed(2)}"/>
        <path d="M${(348 + w2 * 72).toFixed(1)} 178 A28 28 0 0 1 ${(348 + w2 * 72).toFixed(1)} 228" fill="none" stroke="#38BDF8" stroke-width="3.2" opacity="${(1 - w2).toFixed(2)}"/>
        <rect x="354" y="42" width="212" height="62" rx="15" fill="rgba(14,165,233,0.22)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="460" y="68" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">① 気導音（空気の音）</text>
        <text x="460" y="92" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">マイク・他人に届く音</text>
      </g>

      <!-- BEAT 1: Bone Conduction (骨導音) vibrating directly through jaw & skull to inner ear! -->
      <g opacity="${b1.toFixed(3)}">
        <path d="M240 264 Q236 226 200 186" fill="none" stroke="#FFDA4D" stroke-width="6.5" stroke-dasharray="9 6" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="196,181 198,199 212,188" fill="#FFDA4D"/>
        <!-- Pulsing skull bone vibration rings -->
        <circle cx="190" cy="170" r="${(26 + w1 * 26).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.6" opacity="${((1 - w1) * 0.8).toFixed(2)}"/>
        <rect x="28" y="34" width="212" height="68" rx="15" fill="rgba(255,218,77,0.2)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="134" y="62" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">② 骨導音（骨の振動）</text>
        <text x="134" y="88" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">頭蓋骨経由で自分の内耳へ!</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">普段の自分の声 ＝「空気の気導音」＋「頭蓋骨の骨導音」</text>
    </svg>`;
  });

  // 5. Fingers Puppet Tendons: Forearm muscle contracts & pulls long tendon wires to curl muscle-free finger!
  window.registerScene('body_fingers_puppet_tendons', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Smooth periodic finger curl driven by forearm muscle contraction
    const flex = (0.5 - 0.5 * Math.cos(lt * 2.5)) * (0.25 + 0.75 * b1);
    const muscleBulge = 1 + flex * 0.22;
    const musclePullX = -flex * 18;
    const ang1 = -flex * 38;
    const ang2 = -flex * 48;
    const dashOff = (flex * 36).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>
      <g opacity="0.14" stroke="#38BDF8" stroke-width="1">
        <line x1="160" y1="16" x2="160" y2="394"/><line x1="320" y1="16" x2="320" y2="394"/><line x1="480" y1="16" x2="480" y2="394"/>
        <line x1="16" y1="140" x2="584" y2="140"/><line x1="16" y1="260" x2="584" y2="260"/>
      </g>

      <!-- Forearm & Palm housing -->
      <path d="M26 154 L236 164 L322 152 L344 168 L344 236 L234 242 L26 266 Z" fill="rgba(56,189,248,0.14)" stroke="#7DD3FC" stroke-width="2.8"/>
      <!-- Wrist pulley tunnel -->
      <rect x="234" y="156" width="28" height="92" rx="10" fill="rgba(255,218,77,0.2)" stroke="#FFDA4D" stroke-width="2.5"/>
      <text x="248" y="142" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">手首</text>

      <!-- BEAT 0: Forearm Flexor Muscle (contracting & bulging!) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <g transform="translate(${(132 + musclePullX * 0.5).toFixed(1)},208) scale(${(1 / Math.sqrt(muscleBulge)).toFixed(3)},${muscleBulge.toFixed(3)})">
          <ellipse cx="0" cy="0" rx="86" ry="34" fill="#FB7185" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M-56 -12 Q0 -20 56 -12 M-64 0 Q0 -4 64 0 M-56 12 Q0 20 56 12" fill="none" stroke="#FFE4E6" stroke-width="2.2" opacity="0.7"/>
        </g>
        <!-- Pull direction arrow -->
        <path d="M188 124 L92 124" stroke="#FB7185" stroke-width="5" stroke-linecap="round"/>
        <polygon points="84,124 102,114 102,134" fill="#FB7185"/>
        <rect x="34" y="42" width="212" height="62" rx="14" fill="rgba(225,29,72,0.88)" stroke="#FFF" stroke-width="2.2"/>
        <text x="140" y="68" text-anchor="middle" fill="#FFF" font-size="17" font-weight="900">① 前腕の大きな筋肉</text>
        <text x="140" y="92" text-anchor="middle" fill="#FFE4E6" font-size="14" font-weight="800">縮んでワイヤーを引く！</text>
      </g>

      <!-- Long Tendon Wire stretching from Forearm through Wrist into Finger -->
      <line x1="${(204 + musclePullX).toFixed(1)}" y1="204" x2="346" y2="200" stroke="#38BDF8" stroke-width="5.5" stroke-dasharray="12 6" stroke-dashoffset="${dashOff}"/>
      <text x="292" y="268" text-anchor="middle" fill="#38BDF8" font-size="15.5" font-weight="900">長い腱（ワイヤー）</text>

      <!-- BEAT 1: Articulated Muscle-Free Finger curling like a marionette! -->
      <g transform="translate(346,198)" opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <!-- Proximal phalanx -->
        <g transform="rotate(${ang1.toFixed(1)})">
          <rect x="0" y="-17" width="84" height="34" rx="14" fill="rgba(255,253,247,0.16)" stroke="#FFDA4D" stroke-width="3"/>
          <line x1="12" y1="0" x2="72" y2="0" stroke="#FFFDF7" stroke-width="11" stroke-linecap="round" opacity="0.8"/>
          <line x1="0" y1="11" x2="80" y2="11" stroke="#38BDF8" stroke-width="4"/>
          <circle cx="0" cy="0" r="8" fill="#FFDA4D"/>
          <!-- Distal phalanx -->
          <g transform="translate(80,0) rotate(${ang2.toFixed(1)})">
            <rect x="0" y="-15" width="76" height="30" rx="13" fill="rgba(255,253,247,0.16)" stroke="#FFDA4D" stroke-width="3"/>
            <line x1="10" y1="0" x2="64" y2="0" stroke="#FFFDF7" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
            <line x1="0" y1="9" x2="60" y2="9" stroke="#38BDF8" stroke-width="4"/>
            <circle cx="0" cy="0" r="7" fill="#FFDA4D"/>
          </g>
        </g>
      </g>

      <!-- Callout badge for finger -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="336" y="42" width="232" height="62" rx="14" fill="rgba(15,28,46,0.95)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="452" y="68" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">② 指の中は骨と腱だけ！</text>
        <text x="452" y="92" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">操り人形のように器用に曲がる</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">重い筋肉を前腕に置いたから「細さ」と「握力」を両立！</text>
    </svg>`;
  });

  // 6. Brain CSF Buoyancy: 1,400g brain floating in cerebrospinal fluid -> effective weight just 50g!
  window.registerScene('body_brain_csf_buoyancy', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const bob = Math.sin(lt * 2.1) * 7;
    const waveOff = Math.sin(lt * 2.8) * 5;
    const rise = (lt * 26) % 44;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="csfFluidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#0284C7" stop-opacity="0.72"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- LEFT PANEL: Without Fluid (Crushed by 1,400g gravity!) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="28" y="30" width="232" height="298" rx="18" fill="rgba(251,113,133,0.12)" stroke="#FB7185" stroke-width="2.8"/>
        <rect x="52" y="44" width="184" height="32" rx="16" fill="#FB7185"/>
        <text x="144" y="66" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">もし液体なしなら…</text>

        <!-- Heavy downward gravity arrows -->
        <line x1="112" y1="98" x2="112" y2="152" stroke="#FB7185" stroke-width="5" stroke-linecap="round"/>
        <polygon points="112,162 103,146 121,146" fill="#FB7185"/>
        <line x1="176" y1="98" x2="176" y2="152" stroke="#FB7185" stroke-width="5" stroke-linecap="round"/>
        <polygon points="176,162 167,146 185,146" fill="#FB7185"/>

        <!-- Squashed Brain resting heavily on skull floor -->
        <path d="M84 236 C68 236 62 204 82 186 C94 174 120 172 144 176 C168 172 194 174 206 186 C226 204 220 236 204 236 Z" fill="#F472B6" stroke="#FFF" stroke-width="3"/>
        <path d="M104 198 Q126 208 144 194 Q162 208 184 198" fill="none" stroke="#FDE68A" stroke-width="2.6"/>
        <rect x="48" y="236" width="192" height="12" rx="4" fill="#94A3B8"/>

        <text x="144" y="280" text-anchor="middle" fill="#FDA4AF" font-size="28" font-weight="900">約 1,400 g</text>
        <text x="144" y="308" text-anchor="middle" fill="#E2E8F0" font-size="15" font-weight="800">自重で底が押し潰れる!</text>
      </g>

      <!-- Transition Arrow -->
      <circle cx="282" cy="178" r="22" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="282" y="186" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">➔</text>

      <!-- RIGHT PANEL: Floating Buoyantly in Cerebrospinal Fluid (50g!) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="304" y="30" width="268" height="298" rx="18" fill="rgba(14,165,233,0.12)" stroke="#38BDF8" stroke-width="3.2"/>
        <!-- Skull Fluid Chamber -->
        <rect x="320" y="92" width="236" height="162" rx="28" fill="url(#csfFluidGrad)" stroke="#7DD3FC" stroke-width="2.8"/>
        <!-- Animated liquid surface wave -->
        <path d="M326 112 Q378 ${(104 + waveOff).toFixed(1)} 438 112 T550 112" fill="none" stroke="#BAE6FD" stroke-width="2.6" opacity="0.8"/>

        <rect x="334" y="44" width="208" height="32" rx="16" fill="#38BDF8"/>
        <text x="438" y="66" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">脳脊髄液にぷかぷか！</text>

        <!-- Rising Upward Buoyancy Arrows -->
        <g opacity="0.9">
          <line x1="364" y1="${(246 - rise * 0.4).toFixed(1)}" x2="364" y2="${(212 - rise * 0.4).toFixed(1)}" stroke="#34D399" stroke-width="4.5" stroke-linecap="round"/>
          <polygon points="364,${(204 - rise * 0.4).toFixed(1)} 356,${(218 - rise * 0.4).toFixed(1)} 372,${(218 - rise * 0.4).toFixed(1)}" fill="#34D399"/>
          <line x1="438" y1="${(248 - rise * 0.4).toFixed(1)}" x2="438" y2="${(214 - rise * 0.4).toFixed(1)}" stroke="#34D399" stroke-width="4.5" stroke-linecap="round"/>
          <polygon points="438,${(206 - rise * 0.4).toFixed(1)} 430,${(220 - rise * 0.4).toFixed(1)} 446,${(220 - rise * 0.4).toFixed(1)}" fill="#34D399"/>
          <line x1="512" y1="${(246 - rise * 0.4).toFixed(1)}" x2="512" y2="${(212 - rise * 0.4).toFixed(1)}" stroke="#34D399" stroke-width="4.5" stroke-linecap="round"/>
          <polygon points="512,${(204 - rise * 0.4).toFixed(1)} 504,${(218 - rise * 0.4).toFixed(1)} 520,${(218 - rise * 0.4).toFixed(1)}" fill="#34D399"/>
        </g>

        <!-- Floating Pink Brain -->
        <g transform="translate(438,${(166 + bob).toFixed(1)})">
          <path d="M-56 16 C-72 -4 -58 -40 -26 -42 C-12 -46 12 -46 26 -42 C58 -40 72 -4 56 16 C44 30 16 28 0 22 C-16 28 -44 30 -56 16 Z" fill="#F472B6" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M-36 -12 Q-12 2 0 -16 Q12 2 36 -12 M-24 8 Q0 -2 24 8" fill="none" stroke="#FDE68A" stroke-width="2.8" stroke-linecap="round"/>
        </g>

        <text x="438" y="284" text-anchor="middle" fill="#FFDA4D" font-size="30" font-weight="900">約 50 g！</text>
        <text x="438" y="310" text-anchor="middle" fill="#A7F3D0" font-size="15" font-weight="800">浮力で95%以上も軽減</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">卵1個分ほどの重さまで軽くなり、柔らかな脳を守る！</text>
    </svg>`;
  });

  // 7. Spine Morning Height: Plump hydrated discs in morning (+2cm) vs gravity-compressed discs at night!
  window.registerScene('body_spine_morning_height', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const squeeze = 0.5 - 0.5 * Math.cos(lt * 2.2);
    const dropShift = (lt * 22) % 24;

    function drawSpine(cx, discH, boneCol, discCol, compressPx) {
      let out = '';
      let y = 104 + compressPx;
      for (let i = 0; i < 5; i++) {
        // Vertebra bone
        out += `<rect x="${cx - 34}" y="${y.toFixed(1)}" width="68" height="22" rx="7" fill="${boneCol}" stroke="#24231F" stroke-width="2.4"/>`;
        y += 22;
        if (i < 4) {
          // Hydrated intervertebral disc
          out += `<rect x="${cx - 30}" y="${(y + 1).toFixed(1)}" width="60" height="${discH.toFixed(1)}" rx="6" fill="${discCol}" stroke="#FFFFFF" stroke-width="1.6"/>`;
          y += discH + 2;
        }
      }
      return out;
    }

    const nightDiscH = 11 - squeeze * 3.5;
    const nightTopOffset = 22 + squeeze * 12;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Left: Morning Spine (Hydrated & Tall) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="28" y="28" width="248" height="302" rx="18" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="2.8"/>
        <rect x="64" y="40" width="176" height="32" rx="16" fill="#FFDA4D"/>
        <text x="152" y="62" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">朝（起きた直後）</text>
        ${drawSpine(136, 17, '#FFFDF7', '#38BDF8', 0)}
        <!-- Height indicator ruler -->
        <line x1="210" y1="104" x2="210" y2="286" stroke="#FFDA4D" stroke-width="3.2"/>
        <line x1="200" y1="104" x2="220" y2="104" stroke="#FFDA4D" stroke-width="3.2"/>
        <line x1="200" y1="286" x2="220" y2="286" stroke="#FFDA4D" stroke-width="3.2"/>
        <text x="236" y="198" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">MAX</text>
        <text x="152" y="314" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">椎間板が水分でふっくら！</text>
      </g>

      <!-- Reference dashed horizontal top line across both panels -->
      <line x1="176" y1="104" x2="486" y2="104" stroke="#FFDA4D" stroke-width="2.4" stroke-dasharray="7 5" opacity="${b1.toFixed(2)}"/>

      <!-- Right: Night Spine (Compressed by Gravity, water squeezed out!) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="324" y="28" width="248" height="302" rx="18" fill="rgba(251,113,133,0.12)" stroke="#FB7185" stroke-width="2.8"/>
        <rect x="360" y="40" width="176" height="32" rx="16" fill="#FB7185"/>
        <text x="448" y="62" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">夜（1日の重力後）</text>

        <!-- Downward gravity arrow -->
        <line x1="428" y1="80" x2="428" y2="${(96 + nightTopOffset * 0.55).toFixed(1)}" stroke="#FB7185" stroke-width="5.5" stroke-linecap="round"/>
        <polygon points="428,${(106 + nightTopOffset * 0.55).toFixed(1)} 419,${(92 + nightTopOffset * 0.55).toFixed(1)} 437,${(92 + nightTopOffset * 0.55).toFixed(1)}" fill="#FB7185"/>

        ${drawSpine(428, nightDiscH, '#FFFDF7', '#0EA5E9', nightTopOffset)}

        <!-- Squeezed water droplets escaping discs -->
        <circle cx="${(470 + dropShift * 0.7).toFixed(1)}" cy="176" r="4.5" fill="#38BDF8" opacity="${(1 - dropShift / 24).toFixed(2)}"/>
        <circle cx="${(386 - dropShift * 0.7).toFixed(1)}" cy="212" r="4.5" fill="#38BDF8" opacity="${(1 - dropShift / 24).toFixed(2)}"/>
        <circle cx="${(470 + dropShift * 0.7).toFixed(1)}" cy="242" r="4.5" fill="#38BDF8" opacity="${(1 - dropShift / 24).toFixed(2)}"/>

        <!-- -2cm height loss bracket -->
        <rect x="492" y="106" width="68" height="34" rx="12" fill="#FB7185"/>
        <text x="526" y="129" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">−2cm</text>
        <text x="448" y="314" text-anchor="middle" fill="#FDA4AF" font-size="15.5" font-weight="900">水分が押し出され圧縮！</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">背骨クッションの水分伸縮で、1日に最大2cm身長が変わる！</text>
    </svg>`;
  });

  // 8. Stapes Ear Relay: Sound -> Eardrum -> Hammer -> Anvil -> tiny 3mm Stirrup/Stapes -> Cochlea!
  window.registerScene('body_stapes_ear_relay', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const osc = Math.sin(lt * 8.5);
    const drumBend = osc * 5;
    const leverRot = osc * 6;
    const stapesPush = osc * 4.5;
    const w = (lt * 1.8) % 1;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Ear canal & middle ear chamber -->
      <path d="M26 144 L148 144 C172 114 342 104 398 138 L398 256 C342 290 172 280 148 250 L26 250" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="2.6"/>
      <text x="74" y="132" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">音の波</text>

      <!-- Incoming Sound Waves -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M${(40 + w * 46).toFixed(1)} 166 A28 28 0 0 1 ${(40 + w * 46).toFixed(1)} 228" fill="none" stroke="#38BDF8" stroke-width="4" opacity="${(1 - w).toFixed(2)}"/>
        <path d="M${(66 + w * 46).toFixed(1)} 174 A22 22 0 0 1 ${(66 + w * 46).toFixed(1)} 220" fill="none" stroke="#FFDA4D" stroke-width="3.5" opacity="${(1 - w).toFixed(2)}"/>
      </g>

      <!-- Eardrum (鼓膜) oscillating -->
      <path d="M148 146 Q${(156 + drumBend).toFixed(1)} 197 148 248" fill="none" stroke="#F472B6" stroke-width="7" stroke-linecap="round"/>
      <text x="148" y="278" text-anchor="middle" fill="#F9A8D4" font-size="15.5" font-weight="900">鼓膜</text>

      <!-- BEAT 0: 3-Ossicle Relay (Malleus -> Incus -> Stapes) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <!-- 1. Malleus (ツチ骨) -->
        <g transform="translate(174,174) rotate(${leverRot.toFixed(1)})">
          <path d="M-22 24 L4 -16 C12 -24 26 -16 20 -4 L-4 28 Z" fill="#FFFDF7" stroke="#24231F" stroke-width="2.6"/>
        </g>
        <text x="192" y="130" text-anchor="middle" fill="#E2E8F0" font-size="14.5" font-weight="900">①ツチ骨</text>

        <!-- 2. Incus (キヌタ骨) -->
        <g transform="translate(244,170) rotate(${(-leverRot * 0.9).toFixed(1)})">
          <path d="M-24 -8 C-14 -26 16 -24 24 -4 L34 26 L12 30 L4 8 L-20 8 Z" fill="#E0F2FE" stroke="#24231F" stroke-width="2.6"/>
        </g>
        <text x="256" y="130" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">②キヌタ骨</text>

        <!-- 3. Stapes (アブミ骨 - Stirrup shaped!) -->
        <g transform="translate(${(326 + stapesPush).toFixed(1)},196)">
          <!-- Glowing highlight ring on Beat 1 -->
          <circle cx="14" cy="0" r="42" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="7 5" opacity="${b1.toFixed(2)}"/>
          <!-- Stirrup shape! -->
          <path d="M-22 0 L-6 0 M-6 0 C6 -20 34 -22 40 -16 L40 16 C34 22 6 20 -6 0 Z" fill="none" stroke="#FFDA4D" stroke-width="6.5" stroke-linejoin="round"/>
          <line x1="40" y1="-20" x2="40" y2="20" stroke="#FFDA4D" stroke-width="7" stroke-linecap="round"/>
        </g>
        <rect x="282" y="256" width="128" height="44" rx="13" fill="#FFDA4D" stroke="#24231F" stroke-width="2.6"/>
        <text x="346" y="275" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">③アブミ骨</text>
        <text x="346" y="294" text-anchor="middle" fill="#9A3412" font-size="13.5" font-weight="900">最小 約3mm!</text>
      </g>

      <!-- BEAT 1: Spiral Cochlea receiving amplified sound pressure -->
      <g transform="translate(476,196)" opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <circle cx="0" cy="0" r="70" fill="rgba(52,211,153,0.16)" stroke="#34D399" stroke-width="3.2"/>
        <path d="M-66 0 C-66 -44 -20 -62 20 -50 C54 -40 60 8 34 34 C12 56 -28 46 -32 16 C-34 -8 -10 -22 10 -12 C22 -6 20 14 4 14" fill="none" stroke="#34D399" stroke-width="6.5" stroke-linecap="round"/>
        <!-- Amplified pulse inside cochlea -->
        <circle cx="0" cy="0" r="${(18 + w * 46).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${((1 - w) * b1).toFixed(2)}"/>
        <text x="0" y="96" text-anchor="middle" fill="#34D399" font-size="16" font-weight="900">内耳（蝸牛）へ増幅!</text>
      </g>

      <!-- Top amplification badge -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="218" y="34" width="336" height="44" rx="16" fill="rgba(15,28,46,0.95)" stroke="#34D399" stroke-width="2.6"/>
        <text x="386" y="62" text-anchor="middle" fill="#34D399" font-size="17" font-weight="900">テコの原理＋面積比で音圧を約20倍に増幅!</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">3つの極小骨リレーで、かすかなささやき声まで聞き取れる！</text>
    </svg>`;
  });

  // 9. Trigeminal Brain Freeze: Cold burst at upper palate -> Trigeminal nerve hub -> Forehead referred pain!
  window.registerScene('body_trigeminal_brain_freeze', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 64) % 26).toFixed(1);
    const flash = (0.5 + 0.5 * Math.sin(lt * 10)).toFixed(2);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Translucent Side Profile Head facing right -->
      <g transform="translate(268,188)">
        <path d="M-112 114 L-112 44 C-140 6 -140 -66 -104 -110 C-66 -152 24 -154 70 -114 C94 -92 98 -56 102 -36 L124 -8 L104 6 L106 38 C102 64 82 80 48 84 L26 86 L26 114 Z" fill="rgba(56,189,248,0.12)" stroke="#7DD3FC" stroke-width="3.2"/>
        <!-- Brain silhouette inside -->
        <path d="M-96 -52 C-92 -106 -14 -124 44 -94 C72 -78 72 -32 48 -18 C20 -6 -32 -12 -64 -16 C-88 -18 -98 -32 -96 -52 Z" fill="rgba(244,114,182,0.22)" stroke="#F472B6" stroke-width="2.4"/>

        <!-- Upper palate / mouth roof cold zone -->
        <path d="M40 34 Q72 26 98 34" fill="none" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>
        <circle cx="74" cy="36" r="18" fill="rgba(56,189,248,0.34)" stroke="#7DD3FC" stroke-width="2.5"/>
        <text x="74" y="68" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">上あご急冷!</text>

        <!-- Trigeminal Nerve Ganglion Hub (3 branches!) -->
        <circle cx="-8" cy="-14" r="16" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>

        <!-- Branch 3 (Jaw - dim) -->
        <path d="M-8 -14 Q14 38 56 64" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-dasharray="5 4"/>

        <!-- Branch 2 (Maxillary / Palate -> Hub) BEAT 0 -->
        <path d="M72 32 Q36 16 -8 -14" fill="none" stroke="#38BDF8" stroke-width="6.5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round" opacity="${b0.toFixed(2)}"/>

        <!-- Branch 1 (Ophthalmic / Forehead -> Pain Flash!) BEAT 1 -->
        <path d="M-8 -14 Q36 -56 76 -84" fill="none" stroke="#FB7185" stroke-width="7" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round" opacity="${b1.toFixed(2)}"/>

        <!-- Forehead Throbbing Pain Star -->
        <g transform="translate(80,-86)" opacity="${b1.toFixed(3)}">
          <circle cx="0" cy="0" r="28" fill="rgba(251,113,133,0.36)" opacity="${flash}"/>
          <polygon points="0,-22 6,-7 22,-8 10,3 15,19 0,10 -15,19 -10,3 -22,-8 -6,-7" fill="#FB7185" stroke="#FFDA4D" stroke-width="2.2"/>
        </g>
      </g>

      <!-- Callout Cards on Right & Left -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="386" y="216" width="186" height="66" rx="14" fill="rgba(14,165,233,0.22)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="479" y="242" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">① 上あごから急冷信号</text>
        <text x="479" y="266" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">三叉神経の共通ルートへ</text>
      </g>

      <g opacity="${b1.toFixed(3)}">
        <rect x="386" y="42" width="186" height="72" rx="14" fill="rgba(225,29,72,0.88)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="479" y="70" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">② 額の痛みと誤認！</text>
        <text x="479" y="96" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">これが「関連痛」の罠</text>
      </g>

      <g opacity="${b0.toFixed(3)}">
        <rect x="28" y="42" width="132" height="58" rx="14" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="94" y="67" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">三叉神経</text>
        <text x="94" y="88" text-anchor="middle" fill="#E2E8F0" font-size="13.5" font-weight="800">額・頬・顎が合流</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">口と額が同じ神経で合流するため、脳が場所を勘違いする！</text>
    </svg>`;
  });

  // 10. Kidney 150L Recycle: 150L primary urine -> nephron loop -> 99% back to blood, only 1.5L urine out!
  window.registerScene('body_kidney_recycle_150l', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 54) % 28).toFixed(1);
    const dripY = 264 + ((lt * 34) % 36);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Left: Huge 150L Primary Urine Tank -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="30" y="54" width="146" height="248" rx="18" fill="rgba(14,165,233,0.14)" stroke="#38BDF8" stroke-width="3.2"/>
        <!-- Liquid fill rising -->
        <rect x="36" y="${(296 - 196 * easeOutCubic(b0)).toFixed(1)}" width="134" height="${(196 * easeOutCubic(b0)).toFixed(1)}" rx="12" fill="#0284C7" fill-opacity="0.72"/>
        <text x="103" y="84" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">ろ過した原尿</text>
        <text x="103" y="196" text-anchor="middle" fill="#FFFFFF" font-size="34" font-weight="900">150 L</text>
        <text x="103" y="226" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">浴槽ほぼ1杯分!</text>
      </g>

      <!-- Center: Nephron Filter Hub -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M178 176 L244 176" stroke="#38BDF8" stroke-width="10" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}"/>
        <rect x="242" y="126" width="122" height="100" rx="22" fill="rgba(15,28,46,0.96)" stroke="#FFDA4D" stroke-width="3.4"/>
        <path d="M262 174 Q282 146 302 174 T342 174" fill="none" stroke="#2DD4BF" stroke-width="5" stroke-linecap="round"/>
        <text x="303" y="152" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">尿細管</text>
        <text x="303" y="210" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">精密リサイクル</text>
      </g>

      <!-- BEAT 1: Split Output -> HUGE 99% Reabsorption Loop UP vs TINY 1% (1.5L) Out DOWN -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Huge 99% Emerald Return Pipe curving up & right -->
        <path d="M364 152 Q410 152 410 100 L438 100" fill="none" stroke="#34D399" stroke-width="14" stroke-linecap="round" opacity="0.28"/>
        <path d="M364 152 Q410 152 410 100 L438 100" fill="none" stroke="#34D399" stroke-width="7" stroke-dasharray="12 8" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="444,100 426,90 426,110" fill="#34D399"/>

        <!-- 99% Return Box -->
        <rect x="442" y="42" width="128" height="122" rx="18" fill="rgba(16,185,129,0.22)" stroke="#34D399" stroke-width="3.2"/>
        <text x="506" y="72" text-anchor="middle" fill="#A7F3D0" font-size="15.5" font-weight="900">血液へ再吸収</text>
        <text x="506" y="114" text-anchor="middle" fill="#34D399" font-size="36" font-weight="900">99%</text>
        <text x="506" y="144" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">約148.5L 回収!</text>

        <!-- Tiny 1% Urine Pipe going down -->
        <path d="M364 202 Q410 202 410 250 L438 250" fill="none" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="444,250 430,243 430,257" fill="#FFDA4D"/>

        <!-- Tiny 1.5L Output Cup -->
        <rect x="442" y="196" width="128" height="114" rx="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="506" y="224" text-anchor="middle" fill="#FDE68A" font-size="15" font-weight="900">排出される尿</text>
        <text x="506" y="264" text-anchor="middle" fill="#FFDA4D" font-size="32" font-weight="900">1.5 L</text>
        <text x="506" y="292" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">わずか 1% だけ!</text>

        <!-- Falling droplet animation -->
        <circle cx="410" cy="${dripY.toFixed(1)}" r="4" fill="#FFDA4D" opacity="${(1 - (dripY - 264) / 36).toFixed(2)}"/>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">150L作って99%を血液へ戻す、驚異の省エネ浄水システム！</text>
    </svg>`;
  });

  // 11. Intestine Size & Villi: Small intestine narrow (2-3cm, 6m) with magnified swaying villi vs Large intestine wide (5-8cm, 1.5m)!
  window.registerScene('body_intestine_size_villi', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sway = Math.sin(lt * 2.8) * 5;
    const sparkY = (lt * 28) % 36;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- LEFT SIDE (BEAT 0): Cross-section diameter comparison -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="26" y="28" width="234" height="302" rx="18" fill="rgba(15,28,46,0.9)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="143" y="56" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">輪切りで比べる太さ</text>

        <!-- Small intestine cross-section (narrow!) -->
        <circle cx="143" cy="116" r="28" fill="rgba(255,218,77,0.22)" stroke="#FFDA4D" stroke-width="5"/>
        <circle cx="143" cy="116" r="19" fill="none" stroke="#F59E0B" stroke-width="3" stroke-dasharray="4 3"/>
        <text x="143" y="164" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">小腸：直径 2〜3cm</text>
        <text x="143" y="184" text-anchor="middle" fill="#CBD5E1" font-size="13.5" font-weight="800">（長さ 6〜7m で細長い）</text>

        <!-- Large intestine cross-section (wide!) -->
        <circle cx="143" cy="248" r="46" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="5.5"/>
        <text x="143" y="254" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">5〜8cm</text>
        <text x="143" y="314" text-anchor="middle" fill="#38BDF8" font-size="16" font-weight="900">大腸：2倍以上太い！</text>
      </g>

      <!-- Magnifier connector beam -->
      <path d="M172 110 L282 42 M172 126 L282 324" stroke="rgba(255,218,77,0.38)" stroke-width="2.2" stroke-dasharray="6 5" opacity="${b1.toFixed(2)}"/>

      <!-- RIGHT SIDE (BEAT 1): Microscope Zoom into Small Intestine Villi (絨毛) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="280" y="28" width="294" height="302" rx="18" fill="rgba(255,218,77,0.10)" stroke="#FFDA4D" stroke-width="3.2"/>
        <rect x="314" y="42" width="226" height="34" rx="17" fill="#FFDA4D"/>
        <text x="427" y="65" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">小腸の内壁ズーム「絨毛」</text>

        <!-- Floating nutrient particles getting absorbed into villi -->
        <circle cx="332" cy="${(110 + sparkY).toFixed(1)}" r="6" fill="#34D399" opacity="${(1 - sparkY / 44).toFixed(2)}"/>
        <circle cx="394" cy="${(102 + sparkY).toFixed(1)}" r="6" fill="#FFDA4D" opacity="${(1 - sparkY / 44).toFixed(2)}"/>
        <circle cx="458" cy="${(114 + sparkY).toFixed(1)}" r="6" fill="#38BDF8" opacity="${(1 - sparkY / 44).toFixed(2)}"/>
        <circle cx="520" cy="${(104 + sparkY).toFixed(1)}" r="6" fill="#34D399" opacity="${(1 - sparkY / 44).toFixed(2)}"/>
        <text x="427" y="102" text-anchor="middle" fill="#A7F3D0" font-size="14.5" font-weight="900">栄養素を逃さずキャッチ!</text>

        <!-- Swaying Finger-like Villi Projections (タオル地のような突起!) -->
        <path d="M294 278 L294 186 Q${(308 + sway).toFixed(1)} 136 ${(326 + sway).toFixed(1)} 186 L338 258 L350 182 Q${(368 + sway).toFixed(1)} 128 ${(386 + sway).toFixed(1)} 182 L398 258 L410 182 Q${(428 + sway).toFixed(1)} 128 ${(446 + sway).toFixed(1)} 182 L458 258 L470 182 Q${(488 + sway).toFixed(1)} 128 ${(506 + sway).toFixed(1)} 182 L518 258 L530 188 Q${(544 + sway).toFixed(1)} 140 ${(558 + sway).toFixed(1)} 188 L560 278 Z" fill="#FB7185" fill-opacity="0.72" stroke="#FDE68A" stroke-width="3.2" stroke-linejoin="round"/>

        <!-- Capillary loops inside villi -->
        <path d="M312 272 L${(312 + sway * 0.6).toFixed(1)} 178 M368 272 L${(368 + sway * 0.6).toFixed(1)} 172 M428 272 L${(428 + sway * 0.6).toFixed(1)} 172 M488 272 L${(488 + sway * 0.6).toFixed(1)} 172" stroke="#FFDA4D" stroke-width="3" stroke-linecap="round" opacity="0.8"/>

        <text x="427" y="310" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">無数の突起で表面積を超拡大！</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">細長い管＋絨毛のパイル構造が、圧倒的な栄養吸収力を生む！</text>
    </svg>`;
  });

  // 12. CO2 Breathing Alarm: CO2 builds up -> Blood pH drops (acidifies) -> Brainstem triggers BREATHE alarm!
  window.registerScene('body_co2_breathing_alarm', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 52) % 26).toFixed(1);
    const siren = (lt * 2.2) % 1;
    const phShift = easeInOutCubic(b0) * 62;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#08172B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- LEFT/BOTTOM: Blood Vessel with CO2 accumulating + Live pH Acidification Meter (BEAT 0) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="28" y="32" width="256" height="296" rx="18" fill="rgba(15,28,46,0.92)" stroke="#A78BFA" stroke-width="2.8"/>
        <rect x="52" y="46" width="208" height="32" rx="16" fill="#A78BFA"/>
        <text x="156" y="68" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">① 血中のCO2が増加！</text>

        <!-- Bloodstream cross-section tube -->
        <rect x="44" y="98" width="224" height="82" rx="20" fill="#7F1D1D" stroke="#FCA5A5" stroke-width="3"/>
        <!-- Remaining O2 bubbles (still plenty) -->
        <circle cx="78" cy="124" r="12" fill="#38BDF8" stroke="#FFF" stroke-width="2"/>
        <text x="78" y="128" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="900">O2</text>
        <circle cx="232" cy="154" r="12" fill="#38BDF8" stroke="#FFF" stroke-width="2"/>
        <text x="232" y="158" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="900">O2</text>

        <!-- Rising CO2 bubbles! -->
        <g transform="translate(0,${(Math.sin(lt * 3.5) * 4).toFixed(1)})">
          <circle cx="122" cy="146" r="16" fill="#A78BFA" stroke="#FFF" stroke-width="2.2"/>
          <text x="122" y="150" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="900">CO2</text>
          <circle cx="164" cy="124" r="18" fill="#C084FC" stroke="#FFDA4D" stroke-width="2.4"/>
          <text x="164" y="128" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="900">CO2</text>
          <circle cx="200" cy="146" r="15" fill="#A78BFA" stroke="#FFF" stroke-width="2.2"/>
          <text x="200" y="150" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="900">CO2</text>
        </g>

        <!-- pH Acidification Bar Meter -->
        <text x="156" y="214" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">体液がわずかに酸性化!</text>
        <rect x="48" y="230" width="216" height="24" rx="12" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="50" y="232" width="106" height="20" rx="10" fill="#FB7185"/>
        <rect x="156" y="232" width="106" height="20" rx="10" fill="#34D399"/>
        <text x="72" y="274" text-anchor="middle" fill="#FDA4AF" font-size="13.5" font-weight="900">酸性側</text>
        <text x="236" y="274" text-anchor="middle" fill="#A7F3D0" font-size="13.5" font-weight="900">通常pH</text>
        <!-- Moving needle shifting left toward acidic -->
        <polygon points="${(182 - phShift).toFixed(1)},224 ${(173 - phShift).toFixed(1)},212 ${(191 - phShift).toFixed(1)},212" fill="#FFDA4D"/>
        <text x="156" y="308" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">pH低下を即座に感知！</text>
      </g>

      <!-- Connecting nerve arrow -->
      <path d="M286 176 L326 176" stroke="#FFDA4D" stroke-width="6" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" opacity="${b1.toFixed(2)}"/>
      <polygon points="334,176 318,166 318,186" fill="#FFDA4D" opacity="${b1.toFixed(2)}"/>

      <!-- RIGHT: Brainstem / Medulla Chemical Receptor firing Emergency Siren (BEAT 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="334" y="32" width="238" height="296" rx="18" fill="rgba(225,29,72,0.14)" stroke="#FB7185" stroke-width="3.2"/>
        <rect x="356" y="46" width="194" height="32" rx="16" fill="#FB7185"/>
        <text x="453" y="68" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">② 脳幹（延髄）が警報!</text>

        <!-- Brainstem silhouette with glowing medulla center -->
        <g transform="translate(453,166)">
          <!-- Expanding emergency radar rings -->
          <circle cx="0" cy="14" r="${(20 + siren * 56).toFixed(1)}" fill="none" stroke="#FB7185" stroke-width="3.5" opacity="${((1 - siren) * b1).toFixed(2)}"/>
          <circle cx="0" cy="14" r="${(20 + ((siren + 0.5) % 1) * 56).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${((1 - ((siren + 0.5) % 1)) * b1).toFixed(2)}"/>
          <!-- Brain top + brainstem stalk -->
          <path d="M-54 -22 C-58 -64 4 -78 44 -52 C68 -36 62 6 34 14 L20 18 L18 68 L-14 68 L-16 18 C-42 14 -52 0 -54 -22 Z" fill="rgba(244,114,182,0.34)" stroke="#F9A8D4" stroke-width="3"/>
          <!-- Glowing Medulla Chemoreceptor -->
          <circle cx="2" cy="24" r="15" fill="#EF4444" stroke="#FFDA4D" stroke-width="3"/>
          <text x="2" y="29" text-anchor="middle" fill="#FFF" font-size="14" font-weight="900">!</text>
        </g>

        <rect x="356" y="248" width="194" height="38" rx="14" fill="#EF4444" stroke="#FFDA4D" stroke-width="2.5"/>
        <text x="453" y="273" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">「今すぐ息を吸え!!」</text>
        <text x="453" y="310" text-anchor="middle" fill="#FECDD3" font-size="14.5" font-weight="800">中枢化学受容器が最優先指令</text>
      </g>

      <rect x="26" y="344" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">血液のpHを守るため、CO2上昇が呼吸の緊急スイッチを押す！</text>
    </svg>`;
  });
})();
