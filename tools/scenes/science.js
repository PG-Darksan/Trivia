// Bespoke animated SVG scenes for category: science
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Tokyo Skytree Optical Lattice Clock: Gravitational Time Dilation (+4 ns/day at 450m)
  window.registerScene('skytree_optical_clock', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const topAngle = (lt * 135) % 360;
    const gndAngle = (lt * 100) % 360;
    const pulse = 0.55 + 0.45 * Math.sin(lt * 4.2);
    const dashOff = (-(lt * 32) % 24).toFixed(1);

    const tRad = (topAngle - 90) * Math.PI / 180;
    const gRad = (gndAngle - 90) * Math.PI / 180;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="stSkyBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07162B"/><stop offset="100%" stop-color="#102947"/>
        </linearGradient>
        <linearGradient id="stTowerGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#CBD5E1"/><stop offset="50%" stop-color="#F8FAFC"/><stop offset="100%" stop-color="#94A3B8"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#stSkyBg)" stroke="rgba(56,189,248,0.45)" stroke-width="2.5"/>

      <!-- Subtle gravity field rings stronger near Earth surface -->
      <g opacity="${(0.18 + 0.35 * b0).toFixed(3)}" fill="none" stroke="#38BDF8">
        <ellipse cx="122" cy="340" rx="108" ry="26" stroke-width="3" opacity="0.55"/>
        <ellipse cx="122" cy="340" rx="135" ry="62" stroke-width="2" stroke-dasharray="6 6" opacity="0.38"/>
        <ellipse cx="122" cy="340" rx="164" ry="125" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.22"/>
      </g>

      <!-- Ground line -->
      <rect x="20" y="316" width="222" height="22" rx="8" fill="#1E3A5F" stroke="#38BDF8" stroke-width="1.8"/>
      <text x="130" y="332" text-anchor="middle" fill="#BAE6FD" font-size="13.5" font-weight="900">地上（重力が強い）</text>

      <!-- Tokyo Skytree silhouette -->
      <g transform="translate(122,0)">
        <!-- Spire -->
        <line x1="0" y1="26" x2="0" y2="96" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>
        <circle cx="0" cy="26" r="4.5" fill="#FB7185" opacity="${pulse.toFixed(2)}"/>
        <!-- Main tapered truss body -->
        <polygon points="-7,96 7,96 34,316 -34,316" fill="url(#stTowerGrad)" stroke="#334155" stroke-width="2"/>
        <!-- Cross truss lattice lines -->
        <g stroke="#475569" stroke-width="1.4" opacity="0.6">
          <line x1="-11" y1="150" x2="14" y2="180"/><line x1="11" y1="150" x2="-14" y2="180"/>
          <line x1="-17" y1="200" x2="21" y2="240"/><line x1="17" y1="200" x2="-21" y2="240"/>
          <line x1="-24" y1="260" x2="29" y2="306"/><line x1="24" y1="260" x2="-29" y2="306"/>
        </g>
        <!-- 350m Tembo Deck -->
        <polygon points="-24,158 24,158 28,176 -28,176" fill="#0F172A" stroke="#38BDF8" stroke-width="2.5"/>
        <!-- 450m Tembo Galleria (Glowing gold highlight) -->
        <rect x="-18" y="108" width="36" height="16" rx="6" fill="#FFDA4D" stroke="#0F172A" stroke-width="2.2"/>
        <circle cx="0" cy="116" r="${(18 + pulse * 8).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.2" opacity="${(0.75 * b1).toFixed(2)}"/>
      </g>

      <!-- 450m Height measurement arrow -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="204" y1="116" x2="204" y2="314" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="6 4"/>
        <polygon points="204,114 198,126 210,126" fill="#FFDA4D"/>
        <polygon points="204,316 198,304 210,304" fill="#FFDA4D"/>
        <rect x="170" y="198" width="68" height="30" rx="10" fill="#0F172A" stroke="#FFDA4D" stroke-width="2.2"/>
        <text x="204" y="218" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">450 m</text>
      </g>

      <!-- Connector beams to clocks -->
      <line x1="142" y1="116" x2="258" y2="92" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="7 5" stroke-dashoffset="${dashOff}" opacity="${b1.toFixed(2)}"/>
      <line x1="156" y1="300" x2="258" y2="262" stroke="#38BDF8" stroke-width="3" stroke-dasharray="7 5" stroke-dashoffset="${dashOff}" opacity="${b0.toFixed(2)}"/>

      <!-- TOP CLOCK: 450m Observation Deck (Faster!) -->
      <g transform="translate(260,26)" opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="0" y="0" width="312" height="142" rx="18" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="3.2"/>
        <circle cx="62" cy="72" r="46" fill="#0A1628" stroke="#FFDA4D" stroke-width="3.5"/>
        <circle cx="62" cy="72" r="34" fill="none" stroke="rgba(255,218,77,0.3)" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="62" y1="72" x2="${(62 + Math.cos(tRad) * 32).toFixed(1)}" y2="${(72 + Math.sin(tRad) * 32).toFixed(1)}" stroke="#FFDA4D" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="62" cy="72" r="5" fill="#FFFFFF"/>
        <rect x="122" y="14" width="174" height="28" rx="14" fill="#FFDA4D"/>
        <text x="209" y="33" text-anchor="middle" fill="#0F172A" font-size="14.5" font-weight="900">展望台（450m）</text>
        <text x="209" y="70" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">時間が速く進む！</text>
        <rect x="126" y="84" width="166" height="42" rx="12" fill="#0F172A" stroke="#FFDA4D" stroke-width="2"/>
        <text x="209" y="111" text-anchor="middle" fill="#FFDA4D" font-size="20" font-weight="900">＋4ナノ秒／日</text>
      </g>

      <!-- BOTTOM CLOCK: Ground Level (Slower!) -->
      <g transform="translate(260,188)" opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="0" y="0" width="312" height="142" rx="18" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="2.8"/>
        <circle cx="62" cy="72" r="46" fill="#0A1628" stroke="#38BDF8" stroke-width="3.2"/>
        <line x1="62" y1="72" x2="${(62 + Math.cos(gRad) * 32).toFixed(1)}" y2="${(72 + Math.sin(gRad) * 32).toFixed(1)}" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="62" cy="72" r="5" fill="#FFFFFF"/>
        <rect x="122" y="14" width="174" height="28" rx="14" fill="#38BDF8"/>
        <text x="209" y="33" text-anchor="middle" fill="#0F172A" font-size="14.5" font-weight="900">地上階（0m）</text>
        <text x="209" y="70" text-anchor="middle" fill="#E2E8F0" font-size="21" font-weight="900">重力でゆっくり</text>
        <rect x="126" y="84" width="166" height="42" rx="12" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
        <text x="209" y="111" text-anchor="middle" fill="#7DD3FC" font-size="19" font-weight="900">基準：0 ナノ秒</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">重力がわずかに弱い展望台ほど時間が速く進む！</text>
    </svg>`;
  });

  // 2. Earth Magnetic Poles: Giant Bar Magnet inside Earth (Geographic North = Magnetic S-Pole)
  window.registerScene('earth_magnetic_poles', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 34) % 26).toFixed(1);
    const wobble = Math.sin(lt * 3.2) * 5;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="emEarthGrad" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stop-color="#1D6FA5"/><stop offset="70%" stop-color="#0C3B5E"/><stop offset="100%" stop-color="#061D30"/>
        </radialGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="22" fill="#071424" stroke="rgba(56,189,248,0.4)" stroke-width="2.5"/>

      <!-- Magnetic field lines curving from South (N) to North (S) -->
      <g fill="none" stroke="#38BDF8" stroke-dasharray="9 7" stroke-dashoffset="${dashOff}" opacity="${(0.35 + 0.55 * b1).toFixed(2)}">
        <path d="M292 292 C148 310, 148 64, 292 84" stroke-width="3"/>
        <path d="M308 292 C452 310, 452 64, 308 84" stroke-width="3"/>
        <path d="M292 292 C198 286, 198 88, 292 84" stroke-width="2" opacity="0.6"/>
        <path d="M308 292 C402 286, 402 88, 308 84" stroke-width="2" opacity="0.6"/>
      </g>

      <!-- Earth Globe -->
      <circle cx="300" cy="188" r="106" fill="url(#emEarthGrad)" stroke="#7DD3FC" stroke-width="3.5"/>
      <!-- Subtle continents -->
      <path d="M235 142 Q260 124 282 146 Q268 175 240 166 Z" fill="#10B981" opacity="0.28"/>
      <path d="M332 150 Q368 136 382 172 Q358 205 335 186 Z" fill="#10B981" opacity="0.28"/>
      <path d="M250 222 Q278 214 286 248 Q258 258 242 240 Z" fill="#10B981" opacity="0.25"/>

      <!-- Giant Bar Magnet inside Earth (North = S pole blue, South = N pole red) -->
      <g transform="translate(300,188) rotate(-10)">
        <!-- Top half: Magnetic S pole -->
        <rect x="-28" y="-76" width="56" height="76" rx="8" fill="#0284C7" stroke="#FFFFFF" stroke-width="3"/>
        <text x="0" y="-28" text-anchor="middle" fill="#FFDA4D" font-size="30" font-weight="900">S</text>
        <!-- Bottom half: Magnetic N pole -->
        <rect x="-28" y="0" width="56" height="76" rx="8" fill="#E11D48" stroke="#FFFFFF" stroke-width="3"/>
        <text x="0" y="50" text-anchor="middle" fill="#FFFFFF" font-size="30" font-weight="900">N</text>
      </g>

      <!-- Geographic North / South Labels -->
      <rect x="220" y="24" width="160" height="36" rx="18" fill="#FFDA4D" stroke="#0F172A" stroke-width="2.5"/>
      <text x="300" y="48" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">北極 ＝ 磁気のS極</text>

      <rect x="224" y="300" width="152" height="32" rx="16" fill="rgba(15,23,42,0.9)" stroke="#FB7185" stroke-width="2.2"/>
      <text x="300" y="321" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">南極 ＝ 磁気のN極</text>

      <!-- Left Card (Beat 0): Opposite poles attract -->
      <g opacity="${b0.toFixed(3)}" transform="translate(26,118)">
        <rect x="0" y="0" width="144" height="134" rx="16" fill="rgba(15,28,46,0.95)" stroke="#38BDF8" stroke-width="2.5"/>
        <text x="72" y="28" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">磁石のルール</text>
        <rect x="14" y="44" width="44" height="32" rx="6" fill="#E11D48" stroke="#FFF" stroke-width="2"/>
        <text x="36" y="66" text-anchor="middle" fill="#FFF" font-size="18" font-weight="900">N</text>
        <text x="72" y="66" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">⇄</text>
        <rect x="86" y="44" width="44" height="32" rx="6" fill="#0284C7" stroke="#FFF" stroke-width="2"/>
        <text x="108" y="66" text-anchor="middle" fill="#FFF" font-size="18" font-weight="900">S</text>
        <text x="72" y="102" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">異なる極同士が</text>
        <text x="72" y="122" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">引き合う！</text>
      </g>

      <!-- Right Card (Beat 1): Floating Compass pointing N needle toward North S-pole -->
      <g opacity="${b1.toFixed(3)}" transform="translate(494,166)">
        <circle cx="0" cy="0" r="64" fill="rgba(15,28,46,0.96)" stroke="#FFDA4D" stroke-width="3.2"/>
        <circle cx="0" cy="0" r="52" fill="#0F172A" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
        <text x="0" y="-36" text-anchor="middle" fill="#FFDA4D" font-size="13" font-weight="900">北</text>
        <g transform="rotate(${(-26 + wobble).toFixed(1)})">
          <polygon points="0,-42 11,0 -11,0" fill="#E11D48" stroke="#FFFFFF" stroke-width="1.8"/>
          <polygon points="0,42 11,0 -11,0" fill="#CBD5E1" stroke="#0F172A" stroke-width="1.5"/>
          <text x="0" y="-12" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">N</text>
        </g>
        <circle cx="0" cy="0" r="5" fill="#FFDA4D"/>
        <rect x="-70" y="72" width="140" height="44" rx="12" fill="rgba(225,29,72,0.9)" stroke="#FFFFFF" stroke-width="2"/>
        <text x="0" y="92" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">方位磁針のN極</text>
        <text x="0" y="110" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">北のS極に引かれる!</text>
      </g>

      <!-- Animated attraction arc from Compass N needle to Earth's Magnetic S -->
      <path d="M462 112 Q404 68 336 108" fill="none" stroke="#FFDA4D" stroke-width="3.8" stroke-dasharray="7 5" stroke-dashoffset="${dashOff}" opacity="${b1.toFixed(2)}"/>
      <polygon points="330,111 345,100 347,114" fill="#FFDA4D" opacity="${b1.toFixed(2)}"/>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">N極が北を指すからこそ、地球の北極側は「S極」！</text>
    </svg>`;
  });

  // 3. Rayleigh Scattering: Noon Short Path (Blue Sky) vs Sunset Long Path (Red Sunset)
  window.registerScene('rayleigh_sky_sunset', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 42) % 24).toFixed(1);
    const pulse = 0.6 + 0.4 * Math.sin(lt * 4.5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="rsSkyGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0B2E59"/><stop offset="55%" stop-color="#0F203E"/><stop offset="100%" stop-color="#451A1A"/>
        </linearGradient>
        <radialGradient id="rsAtmo" cx="50%" cy="100%" r="72%">
          <stop offset="48%" stop-color="#38BDF8" stop-opacity="0.34"/><stop offset="100%" stop-color="#38BDF8" stop-opacity="0.06"/>
        </radialGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#rsSkyGrad)" stroke="rgba(125,211,252,0.4)" stroke-width="2.5"/>

      <!-- Atmosphere shell & Curved Earth -->
      <clipPath id="rsFrame"><rect x="14" y="14" width="572" height="328" rx="18"/></clipPath>
      <g clip-path="url(#rsFrame)">
        <circle cx="290" cy="520" r="348" fill="url(#rsAtmo)" stroke="rgba(125,211,252,0.55)" stroke-width="2.5" stroke-dasharray="10 7"/>
        <circle cx="290" cy="520" r="244" fill="#14532D" stroke="#34D399" stroke-width="3.5"/>
        <text x="290" y="330" text-anchor="middle" fill="#A7F3D0" font-size="16" font-weight="900">地球の地表</text>
      </g>

      <text x="58" y="210" fill="#7DD3FC" font-size="14.5" font-weight="900">大気層</text>

      <!-- Observer standing on Earth crest -->
      <g transform="translate(290,262)">
        <circle cx="0" cy="-14" r="8" fill="#FFDA4D" stroke="#0F172A" stroke-width="2"/>
        <path d="M-9 10 L0 -5 L9 10" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <rect x="-46" y="18" width="92" height="24" rx="12" fill="#0F172A" stroke="#FFDA4D" stroke-width="2"/>
        <text x="0" y="35" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">観測者</text>
      </g>

      <!-- LEFT: NOON SUN (Short Atmospheric Path -> Blue Sky) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <circle cx="170" cy="60" r="26" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="3"/>
        <text x="170" y="65" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">昼</text>
        <!-- Short light ray to observer -->
        <line x1="184" y1="84" x2="282" y2="244" stroke="#E0F2FE" stroke-width="5" stroke-dasharray="9 6" stroke-dashoffset="${dashOff}"/>
        <!-- Blue scattering bursts inside atmosphere -->
        <g stroke="#38BDF8" stroke-width="3" stroke-linecap="round" opacity="${pulse.toFixed(2)}">
          <line x1="238" y1="176" x2="206" y2="156"/><line x1="238" y1="176" x2="262" y2="148"/>
          <line x1="256" y1="205" x2="220" y2="210"/><line x1="256" y1="205" x2="284" y2="182"/>
        </g>
        <rect x="26" y="30" width="114" height="62" rx="14" fill="rgba(14,165,233,0.9)" stroke="#FFFFFF" stroke-width="2.2"/>
        <text x="83" y="55" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">昼：距離が短い</text>
        <text x="83" y="79" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">青い光が散乱!</text>
      </g>

      <!-- RIGHT: SUNSET SUN (Long Atmospheric Path -> Red Sky) -->
      <g opacity="${b1.toFixed(3)}">
        <circle cx="536" cy="222" r="28" fill="#FB7185" stroke="#FFDA4D" stroke-width="3"/>
        <text x="536" y="227" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">夕方</text>

        <!-- Blue light scatters away early along the long path -->
        <line x1="506" y1="226" x2="416" y2="238" stroke="#38BDF8" stroke-width="4.5" stroke-dasharray="7 6" stroke-dashoffset="${dashOff}"/>
        <g stroke="#38BDF8" stroke-width="2.8" stroke-linecap="round" opacity="${pulse.toFixed(2)}">
          <line x1="454" y1="232" x2="438" y2="196"/><line x1="454" y1="232" x2="476" y2="198"/>
          <line x1="420" y1="238" x2="396" y2="206"/>
        </g>
        <rect x="376" y="144" width="166" height="44" rx="12" fill="rgba(12,24,42,0.92)" stroke="#38BDF8" stroke-width="2"/>
        <text x="459" y="164" text-anchor="middle" fill="#7DD3FC" font-size="13.5" font-weight="900">青い光は途中で</text>
        <text x="459" y="182" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">散らばり尽くす！</text>

        <!-- Red light penetrates all the way to the observer! -->
        <line x1="506" y1="230" x2="306" y2="256" stroke="#FB7185" stroke-width="6.5" stroke-dasharray="11 6" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="300,257 316,248 318,264" fill="#FB7185"/>

        <rect x="366" y="28" width="206" height="64" rx="14" fill="rgba(225,29,72,0.92)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="469" y="54" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">夕方：大気の距離が長い</text>
        <text x="469" y="78" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">赤い光だけが目に届く!</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">通り抜ける空気の厚みの差が「青空」と「夕焼け」を作る</text>
    </svg>`;
  });

  // 4. Cherenkov Radiation Shock Cone: Charged Particle Outrunning Light in Water
  window.registerScene('cherenkov_shock_cone', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const phase = (lt * 1.15) % 1;
    const px = 468, py = 186;
    const glow = 0.7 + 0.3 * Math.sin(lt * 6);

    // Expanding light wavelets emitted behind the faster-than-water-light particle!
    // Particle speed v = 1.0, light speed in water c_w = 0.72 -> sin(theta) = 0.72
    let circles = '';
    for (let k = 0; k < 7; k++) {
      const age = k + phase;
      const cx = px - age * 54;
      const r = age * 36;
      const op = clamp(1 - age / 7.5, 0.08, 0.78);
      if (cx > 30) {
        circles += `<circle cx="${cx.toFixed(1)}" cy="${py}" r="${r.toFixed(1)}" fill="none" stroke="#38BDF8" stroke-width="2.4" opacity="${op.toFixed(3)}"/>`;
      }
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="chPoolBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#041226"/><stop offset="100%" stop-color="#0A2D54"/>
        </linearGradient>
        <linearGradient id="chConeFill" x1="1" y1="0.5" x2="0" y2="0.5">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.55"/>
          <stop offset="60%" stop-color="#0284C7" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#0284C7" stop-opacity="0.02"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#chPoolBg)" stroke="#38BDF8" stroke-width="2.8"/>

      <clipPath id="chClip"><rect x="14" y="14" width="572" height="328" rx="18"/></clipPath>
      <g clip-path="url(#chClip)">
        <!-- Glowing blue Cherenkov Mach Cone -->
        <polygon points="${px},${py} 50,36 50,336" fill="url(#chConeFill)" opacity="${(0.35 + 0.65 * b1 * glow).toFixed(3)}"/>
        <!-- Expanding spherical wavelets -->
        <g opacity="${b0.toFixed(3)}">${circles}</g>
        <!-- Crisp shockwave wavefront tangents -->
        <line x1="${px}" y1="${py}" x2="54" y2="38" stroke="#E0F2FE" stroke-width="4.5" opacity="${(0.4 + 0.6 * b1).toFixed(2)}"/>
        <line x1="${px}" y1="${py}" x2="54" y2="334" stroke="#E0F2FE" stroke-width="4.5" opacity="${(0.4 + 0.6 * b1).toFixed(2)}"/>
      </g>

      <!-- Particle trajectory axis -->
      <line x1="36" y1="${py}" x2="${px - 18}" y2="${py}" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="8 6" opacity="0.7"/>

      <!-- Racing Charged Particle (e-) -->
      <g transform="translate(${px},${py})">
        <circle cx="0" cy="0" r="24" fill="#38BDF8" opacity="${(0.35 * glow).toFixed(2)}"/>
        <circle cx="0" cy="0" r="14" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="3"/>
        <text x="0" y="5" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">e⁻</text>
        <!-- Speed arrow -->
        <line x1="20" y1="0" x2="66" y2="0" stroke="#FFDA4D" stroke-width="5" stroke-linecap="round"/>
        <polygon points="78,0 60,-9 60,9" fill="#FFDA4D"/>
      </g>

      <!-- Callout 1 (Beat 0): Speed exceeds light in water -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="312" y="26" width="260" height="62" rx="14" fill="rgba(10,22,40,0.94)" stroke="#FFDA4D" stroke-width="2.5"/>
        <text x="442" y="52" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">粒子速度 ＞ 水中の光速</text>
        <text x="442" y="76" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="800">光の波が重なり衝撃波に！</text>
      </g>

      <!-- Callout 2 (Beat 1): Short wavelengths glow blue-white -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="306" y="262" width="266" height="64" rx="14" fill="rgba(14,165,233,0.9)" stroke="#E0F2FE" stroke-width="2.5"/>
        <text x="439" y="288" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">短い波長の光ほど強く放射</text>
        <text x="439" y="312" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">→ 幻想的な青白い輝き！</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">ソニックブームの「光版」がチェレンコフ光！</text>
    </svg>`;
  });

  // 5. Great Pyramid of Giza Muon X-Ray Radiography (Revealing 30m Hidden Void)
  window.registerScene('pyramid_muon_xray', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 52) % 28).toFixed(1);
    const voidGlow = 0.55 + 0.45 * Math.sin(lt * 4.5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="pmSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#050D1E"/><stop offset="100%" stop-color="#142642"/>
        </linearGradient>
        <linearGradient id="pmStone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D97706"/><stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="url(#pmSky)" stroke="rgba(255,218,77,0.45)" stroke-width="2.5"/>

      <!-- Cosmic ray sky header -->
      <text x="36" y="42" fill="#7DD3FC" font-size="16" font-weight="900">宇宙から降り注ぐ素粒子「ミューオン（μ）」</text>

      <!-- Great Pyramid Cross-Section -->
      <polygon points="74,324 270,84 466,324" fill="url(#pmStone)" fill-opacity="0.88" stroke="#FDE68A" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Subtle stone block horizontal courses -->
      <g stroke="rgba(253,230,138,0.18)" stroke-width="1.5">
        <line x1="220" y1="145" x2="320" y2="145"/>
        <line x1="176" y1="200" x2="364" y2="200"/>
        <line x1="130" y1="256" x2="410" y2="256"/>
        <line x1="94" y1="300" x2="446" y2="300"/>
      </g>

      <!-- Known internal corridors (King's Chamber & Grand Gallery) -->
      <g opacity="0.85">
        <rect x="242" y="246" width="38" height="22" rx="3" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
        <line x1="280" y1="262" x2="344" y2="296" stroke="#1E293B" stroke-width="11" stroke-linecap="round"/>
        <line x1="280" y1="262" x2="344" y2="296" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="364" y="294" fill="#E2E8F0" font-size="13" font-weight="800">大回廊</text>
      </g>

      <!-- HIDDEN 30m VOID above Grand Gallery (Revealed on Beat 1!) -->
      <g opacity="${(0.12 + 0.88 * b1).toFixed(3)}">
        <rect x="252" y="184" width="96" height="32" rx="10" transform="rotate(14 300 200)" fill="rgba(56,189,248,0.34)" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="6 4"/>
        <rect x="256" y="188" width="88" height="24" rx="8" transform="rotate(14 300 200)" fill="#38BDF8" opacity="${(0.28 * voidGlow).toFixed(2)}"/>
      </g>

      <!-- Muon Rays: Solid Stone (Attenuated, Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="158" y1="54" x2="188" y2="288" stroke="#94A3B8" stroke-width="3" stroke-dasharray="8 8" stroke-dashoffset="${dashOff}" opacity="0.65"/>
        <line x1="196" y1="54" x2="218" y2="298" stroke="#94A3B8" stroke-width="3" stroke-dasharray="8 8" stroke-dashoffset="${dashOff}" opacity="0.65"/>
        <rect x="28" y="152" width="132" height="52" rx="12" fill="rgba(15,23,42,0.92)" stroke="#94A3B8" stroke-width="2"/>
        <text x="94" y="174" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="900">分厚い石の層</text>
        <text x="94" y="194" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">透過数が減る</text>
      </g>

      <!-- Muon Rays: Passing through the Hidden Void (Bright & Dense, Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <line x1="274" y1="54" x2="298" y2="300" stroke="#38BDF8" stroke-width="4.5" stroke-dasharray="10 5" stroke-dashoffset="${dashOff}"/>
        <line x1="302" y1="54" x2="316" y2="300" stroke="#FFDA4D" stroke-width="5" stroke-dasharray="10 5" stroke-dashoffset="${dashOff}"/>
        <line x1="330" y1="54" x2="334" y2="300" stroke="#38BDF8" stroke-width="4.5" stroke-dasharray="10 5" stroke-dashoffset="${dashOff}"/>

        <!-- Detector plate inside pyramid base -->
        <rect x="272" y="302" width="84" height="18" rx="6" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.2"/>
        <text x="314" y="315" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="900">検出器</text>

        <!-- Right callout panel showing Muon spike = Void! -->
        <rect x="418" y="64" width="156" height="106" rx="16" fill="rgba(12,24,42,0.94)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="496" y="92" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">未知の巨大空間</text>
        <text x="496" y="118" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">全長 30m 超!</text>
        <text x="496" y="146" text-anchor="middle" fill="#7DD3FC" font-size="13.5" font-weight="800">石がなく透過が急増</text>
        <line x1="418" y1="126" x2="346" y2="196" stroke="#FFDA4D" stroke-width="2.5" stroke-dasharray="5 4"/>

        <!-- Mini detector histogram -->
        <rect x="436" y="196" width="138" height="122" rx="14" fill="rgba(10,20,36,0.94)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="505" y="218" text-anchor="middle" fill="#7DD3FC" font-size="13.5" font-weight="900">ミューオン透過量</text>
        <rect x="454" y="274" width="20" height="28" rx="4" fill="#64748B"/>
        <rect x="480" y="268" width="20" height="34" rx="4" fill="#64748B"/>
        <rect x="506" y="230" width="22" height="72" rx="4" fill="#FFDA4D"/>
        <rect x="534" y="272" width="20" height="30" rx="4" fill="#64748B"/>
        <text x="517" y="314" text-anchor="middle" fill="#FFDA4D" font-size="12" font-weight="900">空洞ピーク!</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">石を壊さず「宇宙の素粒子」で内部の空洞を透視！</text>
    </svg>`;
  });

  // 6. Leidenfrost Effect: 120°C Instant Boil vs 200°C+ Floating Vapor Cushion
  window.registerScene('leidenfrost_droplet', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const hover = Math.sin(lt * 5.2) * 3.5;
    const rollX = Math.sin(lt * 2.4) * 18;
    const sizzle = (lt * 28) % 28;
    const heatGlow = 0.72 + 0.28 * Math.sin(lt * 6);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="lfHotPan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EA580C"/><stop offset="100%" stop-color="#991B1B"/>
        </linearGradient>
        <radialGradient id="lfDropGrad" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stop-color="#E0F2FE"/><stop offset="45%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#0369A1"/>
        </radialGradient>
      </defs>

      <!-- LEFT PANEL: 120°C Instant Evaporation (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="14" y="16" width="272" height="324" rx="20" fill="rgba(15,28,46,0.92)" stroke="#94A3B8" stroke-width="2.8"/>
        <rect x="52" y="30" width="196" height="34" rx="17" fill="#64748B"/>
        <text x="150" y="53" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">約 120℃ の鉄板</text>

        <!-- Sizzling fast steam puffs -->
        <g stroke="#CBD5E1" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${(1 - sizzle / 32).toFixed(2)}">
          <path d="M110 ${(216 - sizzle).toFixed(1)} Q102 ${(196 - sizzle).toFixed(1)} 114 ${(176 - sizzle).toFixed(1)}"/>
          <path d="M150 ${(212 - sizzle).toFixed(1)} Q160 ${(190 - sizzle).toFixed(1)} 148 ${(168 - sizzle).toFixed(1)}"/>
          <path d="M190 ${(216 - sizzle).toFixed(1)} Q182 ${(196 - sizzle).toFixed(1)} 194 ${(176 - sizzle).toFixed(1)}"/>
        </g>

        <!-- Flat spreading boiling water -->
        <path d="M78 242 Q150 218 222 242 Z" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2.5"/>
        <circle cx="122" cy="236" r="4" fill="#FFFFFF"/><circle cx="164" cy="234" r="5" fill="#FFFFFF"/>

        <!-- Warm iron pan -->
        <rect x="34" y="242" width="232" height="34" rx="8" fill="#475569" stroke="#CBD5E1" stroke-width="2.5"/>
        <text x="150" y="264" text-anchor="middle" fill="#FDBA74" font-size="15" font-weight="900">鉄板に直接ペタッと接触</text>

        <rect x="36" y="288" width="228" height="38" rx="12" fill="rgba(225,29,72,0.22)" stroke="#FB7185" stroke-width="2"/>
        <text x="150" y="313" text-anchor="middle" fill="#FDA4AF" font-size="16.5" font-weight="900">ジュッと一瞬で蒸発！</text>
      </g>

      <!-- RIGHT PANEL: 200°C+ Leidenfrost Levitation (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="304" y="16" width="282" height="324" rx="20" fill="rgba(255,218,77,0.1)" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="342" y="30" width="206" height="34" rx="17" fill="#FB923C"/>
        <text x="445" y="53" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">約 200℃ 超の鉄板</text>

        <!-- Dancing levitating spherical water bead -->
        <g transform="translate(${(445 + rollX).toFixed(1)},${(176 + hover).toFixed(1)})">
          <ellipse cx="0" cy="0" rx="44" ry="36" fill="url(#lfDropGrad)" stroke="#FFFFFF" stroke-width="3"/>
          <ellipse cx="-14" cy="-14" rx="11" ry="6" transform="rotate(-24 -14 -14)" fill="#FFFFFF" opacity="0.75"/>
          <text x="0" y="6" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">水滴</text>
        </g>

        <!-- Glowing insulating vapor cushion underneath -->
        <g transform="translate(${(445 + rollX * 0.8).toFixed(1)},228)">
          <ellipse cx="0" cy="0" rx="58" ry="12" fill="#FFFDF7" opacity="${(0.75 * heatGlow).toFixed(2)}" stroke="#FFDA4D" stroke-width="2.5"/>
          <line x1="-60" y1="0" x2="-82" y2="-8" stroke="#FFDA4D" stroke-width="3" stroke-linecap="round"/>
          <line x1="60" y1="0" x2="82" y2="-8" stroke="#FFDA4D" stroke-width="3" stroke-linecap="round"/>
        </g>
        <rect x="364" y="84" width="162" height="42" rx="12" fill="rgba(10,22,40,0.94)" stroke="#FFDA4D" stroke-width="2.2"/>
        <text x="445" y="103" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">薄い蒸気のクッション</text>
        <text x="445" y="120" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">断熱バリアで熱を遮断！</text>

        <!-- Glowing red-hot skillet -->
        <rect x="324" y="242" width="242" height="34" rx="8" fill="url(#lfHotPan)" stroke="#FFDA4D" stroke-width="2.5"/>
        <text x="445" y="264" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">超高温で底が一瞬で気化</text>

        <rect x="324" y="288" width="242" height="38" rx="12" fill="rgba(52,211,153,0.22)" stroke="#34D399" stroke-width="2.2"/>
        <text x="445" y="313" text-anchor="middle" fill="#A7F3D0" font-size="16.5" font-weight="900">玉のままコロコロ長持ち!</text>
      </g>

      <rect x="14" y="354" width="572" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">200℃超は「蒸気の断熱層」で逆に蒸発が遅くなる！</text>
    </svg>`;
  });

  // 7. Dilatancy Microscopic Particles: Slow Touch (Lubricated Liquid) vs Sudden Impact (Jammed Solid)
  window.registerScene('dilatancy_particles', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const drift = Math.sin(lt * 2.6) * 4;
    const hit = Math.pow(Math.max(0, Math.sin(lt * 4.5)), 2);

    // Left: evenly spaced floating starch grains lubricated by water
    const leftGrains = [
      [78, 178], [134, 178], [190, 178], [244, 178],
      [104, 224], [162, 224], [218, 224],
      [78, 270], [134, 270], [190, 270], [244, 270],
    ];
    // Right: pushed & jammed grains locked in direct contact!
    const rightGrains = [
      [368, 198], [412, 192], [456, 192], [500, 198], [538, 210],
      [390, 232], [434, 226], [478, 226], [518, 240],
      [372, 268], [416, 266], [460, 266], [504, 272],
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- LEFT: SLOW FORCE = LIQUID (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="14" y="16" width="272" height="324" rx="20" fill="rgba(14,26,42,0.95)" stroke="#38BDF8" stroke-width="3"/>
        <rect x="46" y="30" width="208" height="34" rx="17" fill="#38BDF8"/>
        <text x="150" y="53" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">ゆっくり押す ＝ 液体</text>

        <!-- Slow gentle finger arrow -->
        <line x1="150" y1="76" x2="150" y2="${(122 + drift).toFixed(1)}" stroke="#7DD3FC" stroke-width="6" stroke-linecap="round"/>
        <polygon points="150,${(134 + drift).toFixed(1)} 140,${(118 + drift).toFixed(1)} 160,${(118 + drift).toFixed(1)}" fill="#7DD3FC"/>

        <!-- Tank filled with lubricating water -->
        <rect x="34" y="142" width="232" height="156" rx="14" fill="rgba(2,132,199,0.45)" stroke="#38BDF8" stroke-width="2.5"/>
        ${leftGrains.map(([gx, gy], i) => `<circle cx="${(gx + (i % 2 ? drift : -drift) * 0.6).toFixed(1)}" cy="${gy}" r="16" fill="#FDE68A" stroke="#92400E" stroke-width="2.5"/>`).join('')}

        <text x="150" y="324" text-anchor="middle" fill="#BAE6FD" font-size="15.5" font-weight="900">水が潤滑剤になりスルスル動く</text>
      </g>

      <!-- RIGHT: SUDDEN IMPACT = SOLID (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="304" y="16" width="282" height="324" rx="20" fill="rgba(255,218,77,0.1)" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="336" y="30" width="218" height="34" rx="17" fill="#FB7185"/>
        <text x="445" y="53" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">急な衝撃 ＝ 一瞬で固体!</text>

        <!-- Sudden slam impact arrow -->
        <line x1="445" y1="72" x2="445" y2="${(118 + hit * 10).toFixed(1)}" stroke="#FB7185" stroke-width="9" stroke-linecap="round"/>
        <polygon points="445,${(134 + hit * 10).toFixed(1)} 431,${(114 + hit * 10).toFixed(1)} 459,${(114 + hit * 10).toFixed(1)}" fill="#FB7185"/>
        <text x="512" y="106" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">ドンッ!</text>

        <!-- Tank: water sucked into expanded lower pores, surface looks dry! -->
        <rect x="324" y="142" width="242" height="156" rx="14" fill="rgba(15,23,42,0.85)" stroke="#FFDA4D" stroke-width="2.5"/>
        <rect x="326" y="218" width="238" height="78" rx="10" fill="rgba(2,132,199,0.38)"/>
        <text x="445" y="166" text-anchor="middle" fill="#7DD3FC" font-size="13.5" font-weight="900">↓ 水がすき間へ吸い込まれる</text>

        <!-- Jammed locked particles -->
        ${rightGrains.map(([gx, gy]) => `<circle cx="${gx}" cy="${gy}" r="16" fill="#FBBF24" stroke="#B45309" stroke-width="2.8"/>`).join('')}

        <!-- Red force-chain stress links between jammed grains -->
        <g stroke="#EF4444" stroke-width="3.5" opacity="${(0.55 + 0.45 * hit).toFixed(2)}">
          <line x1="412" y1="192" x2="434" y2="226"/><line x1="456" y1="192" x2="434" y2="226"/>
          <line x1="456" y1="192" x2="478" y2="226"/><line x1="434" y1="226" x2="416" y2="266"/>
          <line x1="434" y1="226" x2="460" y2="266"/><line x1="478" y1="226" x2="460" y2="266"/>
        </g>

        <text x="445" y="324" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">粒子が直接ぶつかりロック!</text>
      </g>

      <rect x="14" y="354" width="572" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">急な力で水が内部へ逃げ、粒子同士が噛み合って固まる！</text>
    </svg>`;
  });

  // 8. Tsunami Shoaling: Deep Sea (800 km/h Low Swell) -> Shallow Shelf (Slows Down & Towers into Wall!)
  window.registerScene('tsunami_shoaling', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 50) % 28).toFixed(1);
    const bob = Math.sin(lt * 2.5) * 3;
    const surge = Math.sin(lt * 3.2) * 5;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="tsOcean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284C7"/><stop offset="100%" stop-color="#082F49"/>
        </linearGradient>
        <linearGradient id="tsBed" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#78350F"/>
        </linearGradient>
      </defs>

      <!-- Sky -->
      <rect x="12" y="12" width="576" height="332" rx="20" fill="#0B192E" stroke="#38BDF8" stroke-width="2.6"/>

      <clipPath id="tsClip"><rect x="14" y="14" width="572" height="328" rx="18"/></clipPath>
      <g clip-path="url(#tsClip)">
        <!-- Ocean body with low deep-sea wave rising into giant towering coastal wall! -->
        <path d="M14,178 Q120,${(166 + bob).toFixed(1)} 230,176 Q320,174 374,142 Q418,${(80 - surge).toFixed(1)} 452,${(90 - surge).toFixed(1)} Q466,118 468,184 L586,184 L586,342 L14,342 Z" fill="url(#tsOcean)" stroke="#7DD3FC" stroke-width="3.5"/>
        <!-- White foaming crest on the towering wall -->
        <path d="M402,${(100 - surge).toFixed(1)} Q434,${(74 - surge).toFixed(1)} 456,${(94 - surge).toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${b1.toFixed(2)}"/>

        <!-- Continental shelf sloping upward from Deep Sea to Coast Land -->
        <path d="M14,316 L248,316 Q356,314 440,214 L496,174 L586,174 L586,342 L14,342 Z" fill="url(#tsBed)" stroke="#94A3B8" stroke-width="3"/>
        <!-- Coastal grass + tiny house for scale -->
        <rect x="496" y="170" width="90" height="10" fill="#16A34A"/>
        <rect x="524" y="146" width="28" height="24" fill="#E2E8F0" stroke="#0F172A" stroke-width="2"/>
        <polygon points="520,146 538,132 556,146" fill="#EF4444" stroke="#0F172A" stroke-width="2"/>
      </g>

      <!-- Tiny ship peacefully floating in deep sea (Beat 0) -->
      <g transform="translate(128,${(162 + bob).toFixed(1)})" opacity="${b0.toFixed(3)}">
        <polygon points="-24,6 24,6 16,14 -16,14" fill="#FFFDF7" stroke="#0F172A" stroke-width="2"/>
        <rect x="-10" y="-4" width="16" height="10" rx="2" fill="#FB7185"/>
      </g>

      <!-- Deep-sea full-column fast water flow arrows (Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="42" y1="224" x2="220" y2="224" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="10 7" stroke-dashoffset="${dashOff}"/>
        <polygon points="228,224 214,216 214,232" fill="#FFDA4D"/>
        <line x1="42" y1="274" x2="220" y2="274" stroke="#FFDA4D" stroke-width="4.5" stroke-dasharray="10 7" stroke-dashoffset="${dashOff}"/>
        <polygon points="228,274 214,266 214,282" fill="#FFDA4D"/>

        <rect x="28" y="28" width="222" height="92" rx="14" fill="rgba(10,22,40,0.94)" stroke="#38BDF8" stroke-width="2.5"/>
        <text x="139" y="54" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">深海（水深 5,000m）</text>
        <text x="139" y="82" text-anchor="middle" fill="#FFDA4D" font-size="21" font-weight="900">時速 約800km</text>
        <text x="139" y="108" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="800">波が低く船上では気づかない</text>
      </g>

      <!-- Shallow shelf pile-up callout (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Bunching arrows slamming into the shelf -->
        <path d="M264 246 Q336 240 392 168" fill="none" stroke="#FB7185" stroke-width="5" stroke-dasharray="9 6" stroke-dashoffset="${dashOff}"/>
        <polygon points="397,162 382,169 394,179" fill="#FB7185"/>

        <rect x="286" y="26" width="284" height="82" rx="14" fill="rgba(225,29,72,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="428" y="52" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">浅瀬で急ブレーキ（時速36km）</text>
        <text x="428" y="76" text-anchor="middle" fill="#FFFFFF" font-size="15.5" font-weight="900">後ろの波が追いつき渋滞</text>
        <text x="428" y="98" text-anchor="middle" fill="#FFE4E6" font-size="14.5" font-weight="900">→ 巨大な水の壁へ豹変！</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">深海では低く超高速 → 浅瀬で詰まって高くそびえ立つ！</text>
    </svg>`;
  });

  // 9. Bluetooth Logo Origin: Norse Runes Hagall (H) + Bjarkan (B) Merging!
  window.registerScene('sci_bluetooth_rune_merge', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const merge = easeInOutCubic(b1);
    const hx = 140 + (300 - 140) * merge;
    const bx = 460 - (460 - 300) * merge;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.5);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="332" rx="22" fill="#08162B" stroke="#38BDF8" stroke-width="2.6"/>

      <!-- Left & Right Origin Cards (Fade slightly as runes glide to center) -->
      <g opacity="${((0.25 + 0.75 * b0) * (1 - merge * 0.35)).toFixed(3)}">
        <rect x="34" y="36" width="212" height="278" rx="20" fill="rgba(56,189,248,0.1)" stroke="#38BDF8" stroke-width="2.5"/>
        <text x="140" y="70" text-anchor="middle" fill="#7DD3FC" font-size="18" font-weight="900">ルーン文字「H」</text>
        <text x="140" y="272" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">Harald（ハーラル）</text>
        <text x="140" y="298" text-anchor="middle" fill="#94A3B8" font-size="14.5" font-weight="800">ハガル（ᚼ）</text>

        <rect x="354" y="36" width="212" height="278" rx="20" fill="rgba(255,218,77,0.1)" stroke="#FFDA4D" stroke-width="2.5"/>
        <text x="460" y="70" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">ルーン文字「B」</text>
        <text x="460" y="272" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">Blåtand（青歯王）</text>
        <text x="460" y="298" text-anchor="middle" fill="#94A3B8" font-size="14.5" font-weight="800">ベルカナ（ᛒ）</text>
      </g>

      <!-- Plus badge before merge -->
      <g opacity="${(b0 * (1 - merge)).toFixed(3)}">
        <circle cx="300" cy="176" r="24" fill="#FFDA4D" stroke="#0F172A" stroke-width="3"/>
        <text x="300" y="185" text-anchor="middle" fill="#0F172A" font-size="26" font-weight="900">＋</text>
      </g>

      <!-- Royal Blue Bluetooth Oval Shield blooming on merge! -->
      <g transform="translate(300,174) scale(${(0.35 + 0.65 * easeOutBack(b1)).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <ellipse cx="0" cy="0" rx="88" ry="120" fill="#0082FC" opacity="${(0.24 * pulse).toFixed(2)}"/>
        <rect x="-68" y="-102" width="136" height="204" rx="68" fill="#0082FC" stroke="#FFFFFF" stroke-width="4.5"/>
      </g>

      <!-- Animated Rune H (Hagall) gliding right -->
      <g transform="translate(${hx.toFixed(1)},174)" stroke="${merge > 0.6 ? '#FFFFFF' : '#38BDF8'}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${b0.toFixed(3)}">
        <line x1="0" y1="-64" x2="0" y2="64"/>
        <line x1="-38" y1="-34" x2="38" y2="34"/>
        <line x1="38" y1="-34" x2="-38" y2="34"/>
      </g>

      <!-- Animated Rune B (Bjarkan) gliding left -->
      <g transform="translate(${bx.toFixed(1)},174)" stroke="${merge > 0.6 ? '#FFDA4D' : '#FFDA4D'}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${b0.toFixed(3)}">
        <polyline points="0,-64 0,64"/>
        <polyline points="0,-64 40,-30 0,0 40,30 0,64"/>
      </g>

      <!-- Merged title callout -->
      <g opacity="${clamp((merge - 0.5) * 2, 0, 1).toFixed(3)}">
        <rect x="190" y="290" width="220" height="38" rx="19" fill="#FFDA4D" stroke="#0F172A" stroke-width="2.8"/>
        <text x="300" y="315" text-anchor="middle" fill="#0F172A" font-size="18" font-weight="900">Bluetooth ロゴ完成！</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">王の頭文字「H」と「B」のルーン文字を重ねたデザイン！</text>
    </svg>`;
  });

  // 10. Photoelectric Effect (Einstein's Nobel Prize): Photons knocking electrons out of metal!
  window.registerScene('sci_photoelectric_effect', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cycle = (lt * 0.85) % 1;

    // Animated incoming photon packet + ejected electron trajectory
    const pIn = clamp(cycle * 2, 0, 1);
    const pOut = clamp((cycle - 0.45) * 2.1, 0, 1);

    const ph1X = 278 + pIn * 92;
    const ph1Y = 66 + pIn * 172;
    const el1X = 372 + pOut * 118;
    const el1Y = 242 - pOut * 156;

    const ph2X = 352 + pIn * 92;
    const ph2Y = 66 + pIn * 172;
    const el2X = 446 + pOut * 112;
    const el2Y = 242 - pOut * 144;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="peMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#64748B"/><stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="576" height="332" rx="20" fill="#071326" stroke="#818CF8" stroke-width="2.6"/>

      <!-- Metallic Plate at bottom -->
      <rect x="30" y="242" width="540" height="86" rx="14" fill="url(#peMetal)" stroke="#CBD5E1" stroke-width="3"/>
      <text x="58" y="308" fill="#E2E8F0" font-size="18" font-weight="900">金属板（内部に電子 e⁻ が存在）</text>

      <!-- Resting electrons inside metal -->
      ${[96, 162, 228, 304, 372, 446, 514].map(ex => `<g>
        <circle cx="${ex}" cy="268" r="11" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2"/>
        <text x="${ex}" y="272" text-anchor="middle" fill="#0F172A" font-size="11.5" font-weight="900">e⁻</text>
      </g>`).join('')}

      <!-- LEFT: Weak Long-Wavelength Red Light (Fails to eject electrons, Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <path d="M58 64 Q86 84 78 110 T106 156 T134 202 L156 236" fill="none" stroke="#FB7185" stroke-width="4.5" stroke-linecap="round"/>
        <polygon points="160,240 144,233 156,222" fill="#FB7185"/>
        <rect x="26" y="26" width="186" height="58" rx="14" fill="rgba(15,23,42,0.92)" stroke="#FB7185" stroke-width="2.2"/>
        <text x="119" y="50" text-anchor="middle" fill="#FDA4AF" font-size="15.5" font-weight="900">弱いエネルギーの光</text>
        <text x="119" y="73" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">波だけでは電子が出ない</text>
      </g>

      <!-- RIGHT: High-Energy Photon Particles knocking out Electrons! (Beat 0 & 1) -->
      <g opacity="${b0.toFixed(3)}">
        <line x1="278" y1="66" x2="370" y2="238" stroke="rgba(167,139,250,0.4)" stroke-width="3" stroke-dasharray="6 5"/>
        <line x1="352" y1="66" x2="444" y2="238" stroke="rgba(167,139,250,0.4)" stroke-width="3" stroke-dasharray="6 5"/>

        <!-- Moving Photons (光の粒) -->
        <g transform="translate(${ph1X.toFixed(1)},${ph1Y.toFixed(1)})">
          <circle cx="0" cy="0" r="18" fill="#A78BFA" opacity="0.35"/>
          <circle cx="0" cy="0" r="11" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="0" y="4" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="900">光</text>
        </g>
        <g transform="translate(${ph2X.toFixed(1)},${ph2Y.toFixed(1)})">
          <circle cx="0" cy="0" r="18" fill="#A78BFA" opacity="0.35"/>
          <circle cx="0" cy="0" r="11" fill="#FFDA4D" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="0" y="4" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="900">光</text>
        </g>

        <!-- Ejected Electrons flying up! -->
        <g opacity="${(pOut > 0.02 ? 1 : 0)}">
          <line x1="372" y1="242" x2="${el1X.toFixed(1)}" y2="${el1Y.toFixed(1)}" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="6 4"/>
          <circle cx="${el1X.toFixed(1)}" cy="${el1Y.toFixed(1)}" r="13" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="${el1X.toFixed(1)}" y="${(el1Y + 4).toFixed(1)}" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="900">e⁻</text>

          <line x1="446" y1="242" x2="${el2X.toFixed(1)}" y2="${el2Y.toFixed(1)}" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="6 4"/>
          <circle cx="${el2X.toFixed(1)}" cy="${el2Y.toFixed(1)}" r="13" fill="#38BDF8" stroke="#FFFFFF" stroke-width="2.5"/>
          <text x="${el2X.toFixed(1)}" y="${(el2Y + 4).toFixed(1)}" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="900">e⁻</text>
        </g>
      </g>

      <!-- Callout Badge (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="242" y="24" width="330" height="62" rx="14" fill="rgba(129,140,248,0.22)" stroke="#FFDA4D" stroke-width="2.8"/>
        <text x="407" y="50" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">光の粒（光子）が電子を弾き飛ばす!</text>
        <text x="407" y="74" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">→ 現代「量子力学」の大きな礎に</text>
      </g>

      <rect x="12" y="354" width="576" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="383" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">「光はエネルギーの粒」という革命的発想がノーベル賞に！</text>
    </svg>`;
  });
})();
