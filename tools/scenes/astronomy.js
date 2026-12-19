// Bespoke animated SVG scenes for category: astronomy
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // Deterministic subtle starfield helper for cosmos backdrops
  function starField(seed, count = 24) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const a = Math.sin(seed * 17.3 + i * 78.233) * 43758.5453;
      const b = Math.sin(seed * 31.7 + i * 45.164) * 23421.631;
      const x = 26 + ((a - Math.floor(a)) * 548);
      const y = 26 + ((b - Math.floor(b)) * 310);
      const r = 1.0 + ((i % 3) * 0.65);
      const op = (0.28 + ((i % 4) * 0.16)).toFixed(2);
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#E2E8F0" opacity="${op}"/>`;
    }
    return out;
  }

  // 1. sun-light-time (Insight 1): Sun -> 149.6M km animated light beam at 300,000 km/s -> Earth in 8m19s
  window.registerScene('sun_light_journey', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const rot = (lt * 22) % 360;
    const earthRingAng = (lt * 6.8) % (Math.PI * 2);
    const pulseScale = 1 + 0.05 * Math.sin(lt * 4.2);
    const dashOff = (-(lt * 64) % 28).toFixed(1);

    // Animated timer ticking up to 8m19s (499s) on beat 1
    const totalSec = Math.round(499 * easeOutCubic(b1));
    const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');

    // Traveling photon packets from Sun (x=154) to Earth (x=456)
    let photons = '';
    for (let k = 0; k < 3; k++) {
      const p = (lt * 0.58 + k * 0.333) % 1;
      const px = 154 + p * 302;
      const op = Math.sin(p * Math.PI);
      photons += `<g opacity="${(op * (0.35 + 0.65 * b1)).toFixed(2)}">
        <line x1="${(px - 26).toFixed(1)}" y1="194" x2="${px.toFixed(1)}" y2="194" stroke="#FFDA4D" stroke-width="6" stroke-linecap="round" opacity="0.65"/>
        <circle cx="${px.toFixed(1)}" cy="194" r="7.5" fill="#FFFBEB" stroke="#FFDA4D" stroke-width="3"/>
      </g>`;
    }

    const orbX = 502 + Math.cos(earthRingAng) * 44;
    const orbY = 194 + Math.sin(earthRingAng) * 20;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="sljSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.72"/>
          <stop offset="60%" stop-color="#FB923C" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#FB923C" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="sljBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.82"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#071026" stroke="rgba(129,140,248,0.45)" stroke-width="2.6"/>
      ${starField(11, 26)}

      <!-- Top Beat 0 Speed Banner -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="34" y="28" width="248" height="60" rx="16" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="158" y="53" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">宇宙最速のスピード</text>
        <text x="158" y="78" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">秒速 約30万 km</text>

        <rect x="304" y="28" width="262" height="60" rx="16" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="435" y="53" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">地球でたとえると…</text>
        <text x="435" y="78" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">1秒で地球 7周半！</text>
      </g>

      <!-- Animated Light Path & Distance Bridge -->
      <line x1="150" y1="194" x2="462" y2="194" stroke="url(#sljBeam)" stroke-width="5" stroke-dasharray="12 8" stroke-dashoffset="${dashOff}" opacity="${(0.35 + 0.65 * b1).toFixed(2)}"/>
      ${photons}

      <!-- Distance Callout Pill -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <line x1="162" y1="146" x2="448" y2="146" stroke="#FFDA4D" stroke-width="2.4"/>
        <polygon points="162,146 174,140 174,152" fill="#FFDA4D"/>
        <polygon points="448,146 436,140 436,152" fill="#FFDA4D"/>
        <rect x="210" y="114" width="190" height="32" rx="16" fill="#0F172A" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="305" y="136" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">約 1億4,960万 km</text>
      </g>

      <!-- Sun on the left -->
      <circle cx="96" cy="194" r="82" fill="url(#sljSunGlow)"/>
      <g transform="translate(96,194) rotate(${rot.toFixed(1)})">
        ${[0,30,60,90,120,150,180,210,240,270,300,330].map(d =>
          `<line x1="0" y1="-62" x2="0" y2="-52" stroke="#FFDA4D" stroke-width="3.6" stroke-linecap="round" transform="rotate(${d})"/>`
        ).join('')}
      </g>
      <circle cx="96" cy="194" r="${(46 * pulseScale).toFixed(1)}" fill="#FB923C" stroke="#FFDA4D" stroke-width="4"/>
      <text x="96" y="201" text-anchor="middle" fill="#24231F" font-size="20" font-weight="900">太陽</text>

      <!-- Earth on the right with 7.5 laps/sec light loop -->
      <ellipse cx="502" cy="194" rx="44" ry="20" fill="none" stroke="#FFDA4D" stroke-width="2.4" stroke-dasharray="6 5" opacity="${(0.35 + 0.65 * b0).toFixed(2)}"/>
      <circle cx="502" cy="194" r="32" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M484 184 Q496 174 508 186 Q502 204 488 202 Z" fill="#34D399" opacity="0.9"/>
      <path d="M510 198 Q522 192 526 206 Q516 214 508 208 Z" fill="#34D399" opacity="0.85"/>
      <circle cx="${orbX.toFixed(1)}" cy="${orbY.toFixed(1)}" r="5.5" fill="#FFDA4D" stroke="#FFF" stroke-width="1.8" opacity="${b0.toFixed(2)}"/>
      <text x="502" y="246" text-anchor="middle" fill="#7DD3FC" font-size="18" font-weight="900">地球</text>

      <!-- Bottom Live Arrival Stopwatch (Beat 1) -->
      <g opacity="${(0.3 + 0.7 * b1).toFixed(3)}">
        <rect x="34" y="278" width="532" height="102" rx="20" fill="rgba(15,23,42,0.95)" stroke="#FFDA4D" stroke-width="3.2"/>
        <rect x="52" y="294" width="186" height="70" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="145" y="321" text-anchor="middle" fill="#78350F" font-size="14" font-weight="900">光の到着タイム</text>
        <text x="145" y="354" text-anchor="middle" fill="#24231F" font-size="32" font-weight="900">${mm}:${ss}</text>
        <text x="258" y="324" fill="#FFFFFF" font-size="22" font-weight="900">約499秒 ＝ 8分19秒！</text>
        <text x="258" y="354" fill="#7DD3FC" font-size="16.5" font-weight="800">いま見ているのは約8分前の太陽</text>
      </g>
    </svg>`;
  });

  // 2. supp-090-moon-tidal-locking (Insight 1): Moon orbits & rotates at identical speed so flag always faces Earth
  window.registerScene('tidal_locking_moon', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 300, cy = 194, R = 114;
    const ang = -Math.PI / 2 + lt * 0.92;
    const mx = cx + Math.cos(ang) * R;
    const my = cy + Math.sin(ang) * R;
    const degToEarth = (ang * 180 / Math.PI) + 180;

    // 4 ghost reference stations showing 0°, 90°, 180°, 270° self-rotation
    let ghosts = '';
    [0, 90, 180, 270].forEach((d) => {
      const rad = (d - 90) * Math.PI / 180;
      const gx = cx + Math.cos(rad) * R;
      const gy = cy + Math.sin(rad) * R;
      const rotG = d - 90 + 180;
      ghosts += `<g transform="translate(${gx.toFixed(1)},${gy.toFixed(1)}) rotate(${rotG})" opacity="${(0.28 * b0).toFixed(2)}">
        <circle cx="0" cy="0" r="15" fill="#475569" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="15" y1="0" x2="29" y2="0" stroke="#FB7185" stroke-width="2.5"/>
        <polygon points="29,0 23,-4 23,4" fill="#FB7185"/>
      </g>`;
    });

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#071026" stroke="rgba(129,140,248,0.45)" stroke-width="2.6"/>
      ${starField(22, 24)}

      <!-- Corner Sync Badges -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="28" y="24" width="176" height="58" rx="14" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="116" y="48" text-anchor="middle" fill="#7DD3FC" font-size="14" font-weight="900">地球の周りを1周</text>
        <text x="116" y="72" text-anchor="middle" fill="#FFFFFF" font-size="19.5" font-weight="900">公転 約27.3日</text>

        <rect x="396" y="24" width="176" height="58" rx="14" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="484" y="48" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">自らきっかり1回転</text>
        <text x="484" y="72" text-anchor="middle" fill="#FFFFFF" font-size="19.5" font-weight="900">自転 約27.3日</text>
      </g>

      <!-- Orbital Ring -->
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(129,140,248,0.48)" stroke-width="3" stroke-dasharray="10 7"/>
      ${ghosts}

      <!-- Earth Sightline Lock Beam (Beat 1) -->
      <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="6 5" opacity="${(0.25 + 0.75 * b1).toFixed(2)}"/>

      <!-- Center Earth -->
      <circle cx="${cx}" cy="${cy}" r="42" fill="#0EA5E9" opacity="0.22"/>
      <circle cx="${cx}" cy="${cy}" r="32" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M284 184 Q298 176 310 190 Q302 206 288 202 Z" fill="#34D399"/>
      <text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">地球</text>

      <!-- Orbiting & Synchronously Rotating Moon -->
      <g transform="translate(${mx.toFixed(1)},${my.toFixed(1)}) rotate(${degToEarth.toFixed(1)})">
        <!-- Far side (dark indigo) -->
        <circle cx="0" cy="0" r="24" fill="#334155" stroke="#CBD5E1" stroke-width="2.8"/>
        <!-- Near side (golden hemisphere facing +X = Earth) -->
        <path d="M0 -24 A24 24 0 0 1 0 24 Z" fill="#FFDA4D"/>
        <circle cx="8" cy="-7" r="4.5" fill="#D97706" opacity="0.7"/>
        <circle cx="10" cy="7" r="3.5" fill="#D97706" opacity="0.7"/>
        <!-- Colored Flag planted on Near Side ALWAYS pointing toward Earth! -->
        <line x1="24" y1="0" x2="43" y2="0" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        <polygon points="43,0 31,-11 31,0" fill="#FB7185" stroke="#FFF" stroke-width="1.4"/>
      </g>

      <!-- Legend chips -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="28" y="284" width="154" height="36" rx="18" fill="rgba(251,113,133,0.2)" stroke="#FB7185" stroke-width="2.2"/>
        <text x="105" y="308" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="900">🚩 表側（常に地球向き）</text>

        <rect x="418" y="284" width="154" height="36" rx="18" fill="rgba(148,163,184,0.2)" stroke="#94A3B8" stroke-width="2.2"/>
        <text x="495" y="308" text-anchor="middle" fill="#CBD5E1" font-size="14.5" font-weight="900">🌑 裏側（永遠に反対）</text>
      </g>

      <rect x="28" y="340" width="544" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="369" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">公転と自転が完全同期！だから赤い旗は常に地球を向く</text>
    </svg>`;
  });

  // 3. ast-iss-altitude (Insight 3): ISS at 400km falling continuously around Earth's curvature at 7.7 km/s
  window.registerScene('iss_freefall_orbit', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const ecx = 300, ecy = 550, eR = 320, orbR = 396;
    const t = (lt * 0.34) % 1;
    const deg = -114 + t * 48; // sweeps gracefully across the top arc
    const rad = deg * Math.PI / 180;
    const ix = ecx + Math.cos(rad) * orbR;
    const iy = ecy + Math.sin(rad) * orbR;
    const tangDeg = deg + 90;

    // Velocity vector (tangent) and Gravity vector (inward toward Earth center)
    const vx = ix + Math.cos(rad + Math.PI / 2) * 58;
    const vy = iy + Math.sin(rad + Math.PI / 2) * 58;
    const gx = ix - Math.cos(rad) * 48;
    const gy = iy - Math.sin(rad) * 48;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="issFrameClip"><rect x="12" y="12" width="576" height="386" rx="22"/></clipPath>
        <radialGradient id="issEarthG" cx="50%" cy="22%" r="60%">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="55%" stop-color="#0369A1"/>
          <stop offset="100%" stop-color="#082F49"/>
        </radialGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#060E22" stroke="rgba(56,189,248,0.45)" stroke-width="2.6"/>
      <g clip-path="url(#issFrameClip)">
        ${starField(33, 28)}

        <!-- Curved Earth Atmosphere & Surface -->
        <circle cx="${ecx}" cy="${ecy}" r="${eR + 18}" fill="none" stroke="rgba(56,189,248,0.34)" stroke-width="20"/>
        <circle cx="${ecx}" cy="${ecy}" r="${eR}" fill="url(#issEarthG)" stroke="#7DD3FC" stroke-width="3.5"/>
        <!-- Subtle green landmass -->
        <path d="M160 278 Q230 250 315 268 Q370 282 415 316 Q320 330 220 326 Z" fill="#10B981" opacity="0.48"/>
        <text x="300" y="308" text-anchor="middle" fill="#E0F2FE" font-size="20" font-weight="900">地球の丸み（地表）</text>

        <!-- Slow ball falling onto Earth (reference comparison) -->
        <path d="M138 188 Q210 176 244 242" fill="none" stroke="#FB7185" stroke-width="3" stroke-dasharray="6 5" opacity="${(0.55 * b1).toFixed(2)}"/>
        <text x="206" y="216" text-anchor="middle" fill="#FDA4AF" font-size="13" font-weight="800" opacity="${(0.8 * b1).toFixed(2)}">遅いと落下</text>

        <!-- ISS Orbital Free-fall Path -->
        <circle cx="${ecx}" cy="${ecy}" r="${orbR}" fill="none" stroke="#FFDA4D" stroke-width="4" stroke-dasharray="12 8" opacity="${(0.35 + 0.65 * b1).toFixed(2)}"/>

        <!-- Gravity Arrow & Velocity Arrow attached to moving ISS -->
        <g opacity="${(0.35 + 0.65 * b1).toFixed(2)}">
          <line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${vx.toFixed(1)}" y2="${vy.toFixed(1)}" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="${vx.toFixed(1)}" cy="${vy.toFixed(1)}" r="5" fill="#38BDF8"/>
          <line x1="${ix.toFixed(1)}" y1="${iy.toFixed(1)}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#FB7185" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="5" fill="#FB7185"/>
        </g>

        <!-- Moving ISS Spacecraft Silhouette -->
        <g transform="translate(${ix.toFixed(1)},${iy.toFixed(1)}) rotate(${tangDeg.toFixed(1)})">
          <rect x="-28" y="-4" width="56" height="8" rx="3" fill="#CBD5E1"/>
          <rect x="-8" y="-10" width="16" height="20" rx="4" fill="#FFFDF7" stroke="#0F172A" stroke-width="2"/>
          <rect x="-26" y="-20" width="10" height="40" rx="2" fill="#38BDF8" stroke="#FFF" stroke-width="1.5"/>
          <rect x="16" y="-20" width="10" height="40" rx="2" fill="#38BDF8" stroke="#FFF" stroke-width="1.5"/>
        </g>

        <!-- Beat 0 Gravity Gauge Card (Top-Left) -->
        <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
          <rect x="26" y="24" width="256" height="82" rx="16" fill="rgba(12,22,40,0.94)" stroke="#FB7185" stroke-width="2.8"/>
          <text x="42" y="50" fill="#FDA4AF" font-size="14.5" font-weight="900">高度400kmの地球の重力</text>
          <text x="266" y="52" text-anchor="end" fill="#FFDA4D" font-size="22" font-weight="900">約 90%</text>
          <rect x="42" y="64" width="224" height="18" rx="9" fill="rgba(255,255,255,0.14)"/>
          <rect x="42" y="64" width="${(224 * 0.9 * b0).toFixed(1)}" height="18" rx="9" fill="#FB7185"/>
          <text x="154" y="98" text-anchor="middle" fill="#CBD5E1" font-size="13" font-weight="800">重力はしっかり残っている！</text>
        </g>

        <!-- Beat 1 Speed & Freefall Card (Top-Right) -->
        <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
          <rect x="318" y="24" width="256" height="82" rx="16" fill="rgba(12,22,40,0.94)" stroke="#38BDF8" stroke-width="2.8"/>
          <text x="446" y="50" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">秒速7.7kmで水平に猛飛行</text>
          <text x="446" y="76" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="900">落ちても地面が丸く逃げる！</text>
          <text x="446" y="97" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="800">＝ 落ち続ける自由落下状態</text>
        </g>

        <!-- Bottom Takeaway -->
        <rect x="26" y="342" width="548" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="371" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">船も宇宙飛行士も一緒に落ち続けるから「浮く」！</text>
      </g>
    </svg>`;
  });

  // 4. ast-olbers-paradox (Insight 2): Finite 13.8B-year light horizon + expanding universe redshifting light
  window.registerScene('olbers_paradox_horizon', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 190, cy = 186, hR = 104;
    const pulse = (lt * 0.55) % 1;

    // Redshifting wave path on the right panel (x=378..558, stretching frequency from top to bottom!)
    let waveD = '';
    let phase = -lt * 5.0;
    for (let x = 368; x <= 562; x += 4) {
      const frac = (x - 368) / 194; // 0 (short blue-gold) -> 1 (long red-infrared)
      phase += 0.34 * (1 - frac * 0.68);
      const y = 228 + Math.sin(phase) * 20;
      waveD += (x === 368 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="olbRedshift" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="35%" stop-color="#FFDA4D"/>
          <stop offset="72%" stop-color="#FB7185"/>
          <stop offset="100%" stop-color="#6366F1"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#060B1D" stroke="rgba(129,140,248,0.45)" stroke-width="2.6"/>
      ${starField(44, 22)}

      <!-- LEFT PANEL (Beat 0): Finite Cosmic Horizon 13.8 Billion Years -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="24" y="24" width="314" height="304" rx="18" fill="rgba(15,23,42,0.72)" stroke="#38BDF8" stroke-width="2.6"/>
        <rect x="44" y="34" width="274" height="32" rx="16" fill="#38BDF8"/>
        <text x="181" y="56" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">① 宇宙の年齢は有限（約138億年）</text>

        <!-- Expanding light horizon circle -->
        <circle cx="${cx}" cy="${cy}" r="${(hR * b0).toFixed(1)}" fill="rgba(56,189,248,0.12)" stroke="#FFDA4D" stroke-width="2.8" stroke-dasharray="8 6"/>
        <circle cx="${cx}" cy="${cy}" r="${(20 + pulse * 84).toFixed(1)}" fill="none" stroke="#38BDF8" stroke-width="1.8" opacity="${((1 - pulse) * 0.55).toFixed(2)}"/>

        <!-- Earth at center -->
        <circle cx="${cx}" cy="${cy}" r="18" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="2.6"/>
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="900">地球</text>

        <!-- Inside stars (light reached Earth) -->
        <circle cx="136" cy="144" r="5" fill="#FFDA4D"/>
        <line x1="136" y1="144" x2="${cx - 14}" y2="${cy - 12}" stroke="#FFDA4D" stroke-width="2" opacity="0.7"/>
        <circle cx="242" cy="150" r="5" fill="#FFDA4D"/>
        <line x1="242" y1="150" x2="${cx + 14}" y2="${cy - 10}" stroke="#FFDA4D" stroke-width="2" opacity="0.7"/>

        <!-- Outside stars (too far, light hasn't reached yet!) -->
        <circle cx="62" cy="118" r="6" fill="#FB7185" stroke="#FFF" stroke-width="1.5"/>
        <line x1="68" y1="122" x2="100" y2="142" stroke="#FB7185" stroke-width="3" stroke-dasharray="4 4"/>
        <circle cx="308" cy="242" r="6" fill="#FB7185" stroke="#FFF" stroke-width="1.5"/>
        <line x1="302" y1="238" x2="274" y2="222" stroke="#FB7185" stroke-width="3" stroke-dasharray="4 4"/>

        <text x="181" y="314" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">遠すぎる星の光はまだ届かない！</text>
      </g>

      <!-- RIGHT PANEL (Beat 1): Cosmic Expansion & Redshift -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="350" y="24" width="226" height="304" rx="18" fill="rgba(99,102,241,0.14)" stroke="#A78BFA" stroke-width="2.6"/>
        <rect x="366" y="34" width="194" height="32" rx="16" fill="#A78BFA"/>
        <text x="463" y="56" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">② 宇宙膨張と赤方偏移</text>

        <!-- Space stretching arrows -->
        <text x="463" y="102" text-anchor="middle" fill="#E2E8F0" font-size="15.5" font-weight="900">空間が引き伸ばされる</text>
        <line x1="382" y1="126" x2="544" y2="126" stroke="#FFDA4D" stroke-width="4"/>
        <polygon points="376,126 392,118 392,134" fill="#FFDA4D"/>
        <polygon points="550,126 534,118 534,134" fill="#FFDA4D"/>
        <text x="463" y="154" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">光の波長もビヨーンと伸びる</text>

        <!-- Stretched Redshift Wave -->
        <rect x="362" y="182" width="202" height="92" rx="14" fill="rgba(6,11,29,0.88)" stroke="rgba(255,255,255,0.2)" stroke-width="1.8"/>
        <path d="${waveD}" fill="none" stroke="url(#olbRedshift)" stroke-width="4.5" stroke-linecap="round"/>
        <text x="374" y="266" fill="#38BDF8" font-size="12.5" font-weight="900">可視光</text>
        <text x="554" y="266" text-anchor="end" fill="#818CF8" font-size="12.5" font-weight="900">見えない波長へ</text>

        <text x="463" y="314" text-anchor="middle" fill="#C4B5FD" font-size="15" font-weight="900">目に見えない光へ変化！</text>
      </g>

      <rect x="24" y="342" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="371" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">「有限の年齢」×「宇宙膨張」が暗い夜空の答え！</text>
    </svg>`;
  });

  // 5. ast-apollo-15-falcon-feather (Insight 2): Moon vacuum drop — Hammer & Feather fall side-by-side at identical speed!
  window.registerScene('apollo15_vacuum_drop', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cyc = (lt % 3.2) / 3.2;
    const fallP = clamp((cyc - 0.12) / 0.58, 0, 1);
    const dropTop = 104, dropDist = 174;

    // Earth drop (left): Hammer fast, feather slow with fluttering
    const eHamY = dropTop + dropDist * Math.pow(clamp(fallP * 1.45, 0, 1), 2);
    const eFeaY = dropTop + dropDist * Math.min(1, fallP * 0.72);
    const eFeaX = 166 + Math.sin(lt * 7.5) * 9 * (fallP < 1 ? 1 : 0);

    // Moon drop (right): IDENTICAL acceleration y = y0 + d * t^2
    const mY = dropTop + dropDist * (fallP * fallP);
    const landed = fallP >= 0.99;
    const puff = landed ? clamp((cyc - 0.70) / 0.25, 0, 1) : 0;

    function hammerSvg(x, y) {
      return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
        <rect x="-4" y="-14" width="8" height="32" rx="3" fill="#CBD5E1" stroke="#0F172A" stroke-width="2"/>
        <rect x="-18" y="-22" width="36" height="14" rx="4" fill="#64748B" stroke="#FFFFFF" stroke-width="2.2"/>
      </g>`;
    }
    function featherSvg(x, y, tilt = -18) {
      return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${tilt})">
        <path d="M-20 8 C-14 -12 8 -18 22 -8 C16 8 -2 14 -20 8 Z" fill="#FFFDF7" stroke="#FFDA4D" stroke-width="2.4"/>
        <line x1="-22" y1="10" x2="18" y2="-6" stroke="#94A3B8" stroke-width="2"/>
      </g>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#080F22" stroke="rgba(129,140,248,0.45)" stroke-width="2.6"/>

      <!-- LEFT: Earth with Air Resistance (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="24" y="24" width="206" height="304" rx="18" fill="#0B2942" stroke="#38BDF8" stroke-width="2.6"/>
        <rect x="42" y="34" width="170" height="32" rx="16" fill="#38BDF8"/>
        <text x="127" y="56" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">地球（空気あり）</text>
        <!-- Ground -->
        <rect x="26" y="294" width="202" height="32" rx="12" fill="#15803D"/>
        <!-- Upward air resistance arrows under feather -->
        <path d="M156 ${(eFeaY + 28).toFixed(1)} L156 ${(eFeaY + 14).toFixed(1)} M174 ${(eFeaY + 32).toFixed(1)} L174 ${(eFeaY + 18).toFixed(1)}" stroke="#7DD3FC" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
        ${hammerSvg(78, eHamY)}
        ${featherSvg(eFeaX, eFeaY, -12 + Math.sin(lt * 7.5) * 16)}
        <text x="127" y="316" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">空気抵抗で羽根が遅れる</text>
      </g>

      <!-- RIGHT: Moon Surface Vacuum Drop (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="244" y="24" width="332" height="304" rx="18" fill="#070B18" stroke="#FFDA4D" stroke-width="3.2"/>
        ${starField(55, 14)}
        <rect x="292" y="34" width="236" height="32" rx="16" fill="#FFDA4D"/>
        <text x="410" y="56" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">月面（ほぼ真空・抵抗ゼロ）</text>

        <!-- Weight Labels at Top -->
        <text x="342" y="86" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="900">鉄ハンマー 1.3kg</text>
        <text x="478" y="86" text-anchor="middle" fill="#FDE68A" font-size="14" font-weight="900">羽根 約30g</text>

        <!-- Moon Cratered Surface -->
        <path d="M246 292 Q330 284 410 292 Q495 300 574 290 L574 326 L246 326 Z" fill="#64748B" stroke="#94A3B8" stroke-width="2"/>
        <ellipse cx="305" cy="310" rx="22" ry="6" fill="#475569"/>
        <ellipse cx="520" cy="312" rx="26" ry="7" fill="#475569"/>

        <!-- Horizontal Sync Guide Line proving identical height! -->
        <line x1="316" y1="${mY.toFixed(1)}" x2="504" y2="${mY.toFixed(1)}" stroke="#FFDA4D" stroke-width="2" stroke-dasharray="6 5" opacity="0.78"/>
        ${hammerSvg(342, mY)}
        ${featherSvg(478, mY, -16)}

        <!-- Simultaneous Impact Burst! -->
        ${landed ? `<g opacity="${(1 - puff * 0.45).toFixed(2)}">
          <circle cx="342" cy="292" r="${(10 + puff * 18).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3"/>
          <circle cx="478" cy="292" r="${(10 + puff * 18).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3"/>
          <rect x="344" y="182" width="132" height="38" rx="19" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
          <text x="410" y="208" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">同時着地！</text>
        </g>` : ''}
      </g>

      <rect x="24" y="342" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="371" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">1.3kgと30gが寸分違わず同時着地！ガリレオの法則実証</text>
    </svg>`;
  });

  // 6. ast-neutron-star-pulsar (Insight 2): Spinning neutron star sweeping twin magnetic radio beams like a cosmic lighthouse
  window.registerScene('pulsar_lighthouse', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 200, cy = 166;
    const spinDeg = (lt * 155) % 360;
    const rad = spinDeg * Math.PI / 180;
    // Beam hits Earth (to the right at angle 0° or 180°)
    const alignment = Math.abs(Math.cos(rad));
    const hitEarth = alignment > 0.90;
    const hitGlow = clamp((alignment - 0.82) / 0.18, 0, 1);

    // Live scrolling radio pulse oscilloscope strip at bottom (Beat 1)
    let pulsePath = '';
    for (let x = 44; x <= 556; x += 4) {
      const phase = ((x * 0.045) - (lt * 2.7)) % Math.PI;
      const dist = Math.min(Math.abs(phase), Math.abs(phase - Math.PI), Math.abs(phase + Math.PI));
      const spike = dist < 0.22 ? Math.cos((dist / 0.22) * (Math.PI / 2)) * 42 : Math.sin(x * 0.4 + lt * 8) * 1.8;
      const y = 356 - spike;
      pulsePath += (x === 44 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="pulBeamL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.04"/>
        </linearGradient>
        <linearGradient id="pulBeamR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.04"/>
        </linearGradient>
        <clipPath id="pulStageClip"><rect x="14" y="14" width="572" height="270" rx="20"/></clipPath>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#060B1E" stroke="rgba(56,189,248,0.45)" stroke-width="2.6"/>

      <g clip-path="url(#pulStageClip)">
        ${starField(66, 26)}

        <!-- Spinning Neutron Star + Magnetic Loops + Twin Lighthouse Beams (Beat 0) -->
        <g transform="translate(${cx},${cy}) rotate(${spinDeg.toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <!-- Magnetic field dipole loops -->
          <ellipse cx="0" cy="-42" rx="46" ry="32" fill="none" stroke="#818CF8" stroke-width="2.2" stroke-dasharray="6 5" opacity="0.72"/>
          <ellipse cx="0" cy="42" rx="46" ry="32" fill="none" stroke="#818CF8" stroke-width="2.2" stroke-dasharray="6 5" opacity="0.72"/>
          <!-- Twin sweeping radio cones along magnetic axis -->
          <polygon points="0,0 320,-46 320,46" fill="url(#pulBeamL)"/>
          <polygon points="0,0 -320,-46 -320,46" fill="url(#pulBeamR)"/>
          <line x1="-290" y1="0" x2="290" y2="0" stroke="#E0F2FE" stroke-width="3" opacity="0.82"/>
        </g>

        <!-- Glowing Neutron Star Core -->
        <circle cx="${cx}" cy="${cy}" r="30" fill="#38BDF8" opacity="0.28"/>
        <circle cx="${cx}" cy="${cy}" r="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="4"/>
        <text x="${cx}" y="256" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">超高速回転する中性子星</text>

        <!-- Earth Receiver on the right (Beat 1) -->
        <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
          ${hitGlow > 0.05 ? `<circle cx="506" cy="${cy}" r="${(36 + hitGlow * 22).toFixed(1)}" fill="rgba(255,218,77,0.28)" stroke="#FFDA4D" stroke-width="3" opacity="${hitGlow.toFixed(2)}"/>` : ''}
          <circle cx="506" cy="${cy}" r="28" fill="#0EA5E9" stroke="${hitEarth ? '#FFDA4D' : '#FFFFFF'}" stroke-width="3.2"/>
          <path d="M492 158 Q504 150 516 162 Q508 176 494 172 Z" fill="#34D399"/>
          <text x="506" y="216" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">地球の望遠鏡</text>
          <rect x="444" y="226" width="124" height="28" rx="14" fill="${hitEarth ? '#FFDA4D' : 'rgba(255,255,255,0.12)'}"/>
          <text x="506" y="245" text-anchor="middle" fill="${hitEarth ? '#24231F' : '#94A3B8'}" font-size="13.5" font-weight="900">${hitEarth ? '電波パルス受信!' : 'ビーム待機中'}</text>
        </g>

        <!-- Top Badges -->
        <rect x="26" y="24" width="214" height="34" rx="17" fill="rgba(15,23,42,0.9)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="133" y="46" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">磁極から双方向ビーム</text>

        <rect x="372" y="24" width="202" height="34" rx="17" fill="rgba(15,23,42,0.9)" stroke="#FFDA4D" stroke-width="2.2" opacity="${b1.toFixed(2)}"/>
        <text x="473" y="46" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">宇宙の「高速灯台」！</text>
      </g>

      <!-- Bottom Live Radio Pulse Oscilloscope (Beat 1) -->
      <g opacity="${(0.3 + 0.7 * b1).toFixed(3)}">
        <rect x="24" y="294" width="552" height="92" rx="16" fill="#0A1428" stroke="#34D399" stroke-width="2.6"/>
        <text x="42" y="318" fill="#34D399" font-size="14.5" font-weight="900">地球で観測される電波パルス（一定間隔で規則的に点滅！）</text>
        <line x1="42" y1="356" x2="558" y2="356" stroke="rgba(52,211,153,0.28)" stroke-width="1.5"/>
        <path d="${pulsePath}" fill="none" stroke="#FFDA4D" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`;
  });

  // 7. ast-ophiuchus-ecliptic (Insight 1): 13-constellation ecliptic wheel showing Sun spending 18 days in Ophiuchus vs 7 in Scorpius
  window.registerScene('ophiuchus_13_zodiac', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 192, cy = 186, rOut = 132, rIn = 64;

    // 13 ecliptic sectors (angles sum to 360°; Scorpius is narrow ~8°, Ophiuchus is wide ~22°!)
    const sectors = [
      { name: 'さそり', span: 12, kind: 'scorpius' },
      { name: 'へびつかい', span: 32, kind: 'ophiuchus' },
      { name: 'いて', span: 32 },
      { name: 'やぎ', span: 28 },
      { name: 'みずがめ', span: 26 },
      { name: 'うお', span: 36 },
      { name: 'おひつじ', span: 24 },
      { name: 'おうし', span: 34 },
      { name: 'ふたご', span: 28 },
      { name: 'かに', span: 22 },
      { name: 'しし', span: 34 },
      { name: 'おとめ', span: 32 },
      { name: 'てんびん', span: 20 },
    ];

    function wedgePath(a1Deg, a2Deg, r1, r2) {
      const a1 = a1Deg * Math.PI / 180, a2 = a2Deg * Math.PI / 180;
      const x1 = cx + Math.cos(a1) * r2, y1 = cy + Math.sin(a1) * r2;
      const x2 = cx + Math.cos(a2) * r2, y2 = cy + Math.sin(a2) * r2;
      const x3 = cx + Math.cos(a2) * r1, y3 = cy + Math.sin(a2) * r1;
      const x4 = cx + Math.cos(a1) * r1, y4 = cy + Math.sin(a1) * r1;
      return `M${x1.toFixed(1)},${y1.toFixed(1)} A${r2},${r2} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${r1},${r1} 0 0 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z`;
    }

    let wheelSvg = '';
    let curDeg = -62; // place Scorpius & Ophiuchus right at upper-right spotlight!
    sectors.forEach((s) => {
      const nextDeg = curDeg + s.span;
      let fill = 'rgba(30,41,59,0.88)', stroke = 'rgba(148,163,184,0.35)', sw = 1.4;
      if (s.kind === 'scorpius') {
        fill = `rgba(251,113,133,${(0.35 + 0.55 * b0).toFixed(2)})`;
        stroke = '#FB7185';
        sw = 2.8;
      } else if (s.kind === 'ophiuchus') {
        fill = `rgba(255,218,77,${(0.2 + 0.68 * b1).toFixed(2)})`;
        stroke = '#FFDA4D';
        sw = 3.4;
      }
      wheelSvg += `<path d="${wedgePath(curDeg, nextDeg, rIn, rOut)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
      curDeg = nextDeg;
    });

    // Animated Sun gliding smoothly across Scorpius (-62..-50) and Ophiuchus (-50..-18)!
    const sunSpanP = (lt * 0.35) % 1;
    const sunDeg = -68 + sunSpanP * 58;
    const sunRad = sunDeg * Math.PI / 180;
    const sx = cx + Math.cos(sunRad) * 98;
    const sy = cy + Math.sin(sunRad) * 98;
    const inOph = sunDeg >= -50 && sunDeg <= -18;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#071026" stroke="rgba(167,139,250,0.45)" stroke-width="2.6"/>
      ${starField(77, 22)}

      <!-- 13-Constellation Ecliptic Wheel -->
      ${wheelSvg}
      <circle cx="${cx}" cy="${cy}" r="98" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="${cx}" cy="${cy}" r="30" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="2.6"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">地球</text>
      <text x="${cx}" y="38" text-anchor="middle" fill="#CBD5E1" font-size="15.5" font-weight="900">太陽の通り道「黄道」全13星座</text>

      <!-- Orbiting Sun Indicator -->
      <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="18" fill="${inOph ? '#FFDA4D' : '#FB923C'}" opacity="0.32"/>
      <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="11" fill="#FFDA4D" stroke="#24231F" stroke-width="2.4"/>

      <!-- Pointer Lines to Right Cards -->
      <line x1="274" y1="86" x2="358" y2="86" stroke="#FB7185" stroke-width="2.6" stroke-dasharray="5 3" opacity="${b0.toFixed(2)}"/>
      <line x1="308" y1="154" x2="358" y2="196" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="5 3" opacity="${b1.toFixed(2)}"/>

      <!-- Right Card 0: Scorpius (7 days) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="358" y="40" width="214" height="104" rx="18" fill="rgba(251,113,133,0.16)" stroke="#FB7185" stroke-width="3"/>
        <text x="465" y="70" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">さそり座の滞在</text>
        <text x="465" y="106" text-anchor="middle" fill="#FFFFFF" font-size="30" font-weight="900">約 7日間</text>
        <rect x="382" y="118" width="166" height="14" rx="7" fill="rgba(255,255,255,0.12)"/>
        <rect x="382" y="118" width="${(166 * (7 / 18) * b0).toFixed(1)}" height="14" rx="7" fill="#FB7185"/>
      </g>

      <!-- Right Card 1: Ophiuchus (18 days) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="358" y="164" width="214" height="150" rx="18" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="3.6"/>
        <rect x="382" y="176" width="166" height="26" rx="13" fill="#FFDA4D"/>
        <text x="465" y="194" text-anchor="middle" fill="#24231F" font-size="14" font-weight="900">13番目・へびつかい座</text>
        <text x="465" y="240" text-anchor="middle" fill="#FFDA4D" font-size="34" font-weight="900">約 18日間！</text>
        <rect x="382" y="256" width="166" height="16" rx="8" fill="rgba(255,255,255,0.14)"/>
        <rect x="382" y="256" width="${(166 * b1).toFixed(1)}" height="16" rx="8" fill="#FFDA4D"/>
        <text x="465" y="298" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">さそり座の約2.5倍の長さ</text>
      </g>

      <rect x="24" y="342" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="371" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">太陽はさそり座よりはるかに長く「へびつかい座」を通過！</text>
    </svg>`;
  });

  // 8. ast-saturn-density-water (Insight 1): Saturn (0.69) bobbing on cosmic ocean vs Earth (5.5) sinking
  window.registerScene('saturn_float_ocean', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const bob = Math.sin(lt * 2.5) * 7;
    const tilt = -12 + Math.sin(lt * 2.1) * 3.2;
    const earthY = 178 + 108 * easeOutCubic(b1);

    function waveCurve(baseY, amp, ph) {
      let d = `M14,${baseY}`;
      for (let x = 14; x <= 586; x += 18) {
        const y = baseY + Math.sin(x * 0.032 + ph) * amp;
        d += ` L${x},${y.toFixed(1)}`;
      }
      return d;
    }

    const topWave = waveCurve(204, 7, lt * 3.0);
    const oceanPoly = `${topWave} L586,338 L14,338 Z`;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="satOceanClip"><rect x="12" y="12" width="576" height="386" rx="22"/></clipPath>
        <linearGradient id="satWaterG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0EA5E9" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#0C4A6E" stop-opacity="0.94"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#071026" stroke="rgba(56,189,248,0.45)" stroke-width="2.6"/>
      <g clip-path="url(#satOceanClip)">
        ${starField(88, 22)}

        <!-- Water Reference Label -->
        <rect x="220" y="24" width="160" height="32" rx="16" fill="rgba(14,165,233,0.22)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="300" y="45" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">水の密度 ＝ 1.00</text>

        <!-- Saturn Bobbing Buoyantly on the Surface (Beat 0) -->
        <g transform="translate(190,${(182 + bob).toFixed(1)}) rotate(${tilt.toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
          <!-- Back half of ring -->
          <path d="M-112 0 A112 28 0 0 1 112 0" fill="none" stroke="#FDE68A" stroke-width="11" opacity="0.85"/>
          <!-- Planet Body -->
          <circle cx="0" cy="0" r="58" fill="#F59E0B" stroke="#FEF3C7" stroke-width="3"/>
          <path d="M-56 -14 Q0 -4 56 -14 M-57 8 Q0 18 57 8" fill="none" stroke="#D97706" stroke-width="6" opacity="0.55"/>
          <!-- Front half of ring -->
          <path d="M-112 0 A112 28 0 0 0 112 0" fill="none" stroke="#FFDA4D" stroke-width="11"/>
        </g>

        <!-- Sinking Earth (Beat 1) -->
        <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
          <!-- Rising bubbles -->
          <circle cx="446" cy="${(earthY - 46 - ((lt * 32) % 34)).toFixed(1)}" r="4.5" fill="#BAE6FD" opacity="0.65"/>
          <circle cx="468" cy="${(earthY - 56 - ((lt * 26 + 15) % 34)).toFixed(1)}" r="3.5" fill="#BAE6FD" opacity="0.55"/>
          <circle cx="456" cy="${earthY.toFixed(1)}" r="30" fill="#0284C7" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M442 ${(earthY - 10).toFixed(1)} Q456 ${(earthY - 18).toFixed(1)} 468 ${(earthY - 4).toFixed(1)} Q460 ${(earthY + 12).toFixed(1)} 446 ${(earthY + 8).toFixed(1)} Z" fill="#34D399"/>
          <text x="456" y="${(earthY + 6).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">地球</text>
        </g>

        <!-- Translucent Cosmic Ocean Overlay -->
        <path d="${oceanPoly}" fill="url(#satWaterG)"/>
        <path d="${topWave}" fill="none" stroke="#7DD3FC" stroke-width="4"/>
        <path d="${waveCurve(248, 5, -lt * 2.2)}" fill="none" stroke="rgba(186,230,253,0.22)" stroke-width="2.5"/>

        <!-- Saturn Badge -->
        <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
          <rect x="44" y="68" width="232" height="58" rx="16" fill="rgba(15,23,42,0.92)" stroke="#FFDA4D" stroke-width="2.8"/>
          <text x="160" y="93" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">土星（平均密度 約0.69）</text>
          <text x="160" y="117" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">水より軽くプカプカ浮く！</text>
        </g>

        <!-- Earth Badge -->
        <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
          <rect x="342" y="68" width="232" height="58" rx="16" fill="rgba(15,23,42,0.92)" stroke="#FB7185" stroke-width="2.8"/>
          <text x="458" y="93" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">地球（平均密度 約5.5）</text>
          <text x="458" y="117" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">岩石の星は一気に沈む！</text>
        </g>

        <rect x="24" y="344" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">土星は地球の約8分の1の密度！太陽系で最もスカスカ</text>
      </g>
    </svg>`;
  });

  // 9. ast-pluto-heart-tombaugh (Insight 3): Pluto's iconic Tombaugh Regio white heart with convecting nitrogen ice cells
  window.registerScene('ast_pluto_heart', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 26) % 24).toFixed(1);
    const glow = 0.72 + 0.28 * Math.sin(lt * 3.0);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="plutoSph" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#E7C3A5"/>
          <stop offset="55%" stop-color="#B46A4D"/>
          <stop offset="100%" stop-color="#582F29"/>
        </radialGradient>
        <clipPath id="plutoDisk"><circle cx="192" cy="186" r="126"/></clipPath>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#070C1E" stroke="rgba(129,140,248,0.45)" stroke-width="2.6"/>
      ${starField(99, 26)}

      <!-- Pluto Globe -->
      <circle cx="192" cy="186" r="134" fill="rgba(255,245,235,0.08)"/>
      <circle cx="192" cy="186" r="126" fill="url(#plutoSph)" stroke="#FDE68A" stroke-width="2.8"/>

      <g clip-path="url(#plutoDisk)">
        <!-- Dark Cthulhu Regio band on lower-left -->
        <path d="M52 204 Q112 184 156 232 Q128 292 64 282 Z" fill="#451A1A" opacity="0.68"/>
        <!-- Craters outside the heart -->
        <circle cx="114" cy="128" r="10" fill="none" stroke="rgba(88,47,41,0.55)" stroke-width="2.5"/>
        <circle cx="102" cy="176" r="7" fill="none" stroke="rgba(88,47,41,0.55)" stroke-width="2"/>

        <!-- Iconic White Heart: Tombaugh Regio (Sputnik Planitia on left lobe!) -->
        <path d="M196 254 C146 218 128 176 148 144 C164 118 194 128 202 152 C214 126 248 120 264 146 C282 176 254 222 196 254 Z"
          fill="#FFF8EB" stroke="#FDE68A" stroke-width="3" opacity="${glow.toFixed(2)}"/>

        <!-- Subtle Polygonal Nitrogen Ice Convection Cells inside Sputnik Planitia (Beat 1) -->
        <g stroke="#38BDF8" stroke-width="1.8" fill="none" opacity="${(0.72 * b1).toFixed(2)}">
          <polygon points="164,162 184,154 196,170 184,188 164,184"/>
          <polygon points="184,188 204,184 214,204 198,220 178,210"/>
          <polygon points="154,186 174,186 178,208 160,214"/>
        </g>
        <!-- Animated Convection Loop Arrows (Beat 1) -->
        <g opacity="${b1.toFixed(3)}">
          <path d="M174 222 C164 202 166 176 182 168" fill="none" stroke="#0EA5E9" stroke-width="3.6" stroke-dasharray="6 5" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
          <path d="M196 172 C208 192 204 216 188 228" fill="none" stroke="#FB7185" stroke-width="3.6" stroke-dasharray="6 5" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        </g>
      </g>

      <text x="192" y="42" text-anchor="middle" fill="#FDE68A" font-size="16" font-weight="900">冥王星・トンボー領域</text>

      <!-- Callout Leaders -->
      <line x1="238" y1="162" x2="354" y2="104" stroke="#FFDA4D" stroke-width="2.6" stroke-dasharray="5 3" opacity="${b0.toFixed(2)}"/>
      <line x1="204" y1="210" x2="354" y2="236" stroke="#38BDF8" stroke-width="2.8" stroke-dasharray="5 3" opacity="${b1.toFixed(2)}"/>

      <!-- Right Card 0 (Beat 0): Crater-free mystery -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="354" y="46" width="220" height="114" rx="18" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="3"/>
        <text x="464" y="78" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">科学者も驚いた謎</text>
        <text x="464" y="112" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">クレーター皆無！</text>
        <text x="464" y="142" text-anchor="middle" fill="#CBD5E1" font-size="14.5" font-weight="800">隕石の跡がほぼ見当たらない</text>
      </g>

      <!-- Right Card 1 (Beat 1): Convecting nitrogen ice -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="354" y="182" width="220" height="132" rx="18" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="3"/>
        <text x="464" y="214" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">生きた氷原の正体</text>
        <text x="464" y="248" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">窒素の氷が対流！</text>
        <text x="464" y="278" text-anchor="middle" fill="#E0F2FE" font-size="14.5" font-weight="800">内部の熱で氷が湧き上がり</text>
        <text x="464" y="299" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">表面が新しく塗り替わる</text>
      </g>

      <rect x="24" y="342" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="371" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">死んだ氷の星じゃない！今なお活動し続けるハートの平原</text>
    </svg>`;
  });

  // 10. ast-mars-blue-sunset (Insight 1): Earth vs Mars inverted daytime & sunset sky colors
  window.registerScene('ast_mars_blue_sunset_sky', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sunBob = Math.sin(lt * 1.8) * 3;
    const dustShift = (lt * 22) % 240;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="earthDayG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0284C7"/><stop offset="100%" stop-color="#7DD3FC"/>
        </linearGradient>
        <linearGradient id="earthSetG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#991B1B"/><stop offset="60%" stop-color="#EA580C"/><stop offset="100%" stop-color="#FDE047"/>
        </linearGradient>
        <linearGradient id="marsDayG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9A3412"/><stop offset="100%" stop-color="#FDBA74"/>
        </linearGradient>
        <radialGradient id="marsSetBlue" cx="50%" cy="68%" r="58%">
          <stop offset="0%" stop-color="#E0F2FE"/>
          <stop offset="30%" stop-color="#38BDF8"/>
          <stop offset="68%" stop-color="#1E3A8A"/>
          <stop offset="100%" stop-color="#451A03"/>
        </radialGradient>
        <clipPath id="marsCardClip"><rect x="316" y="180" width="260" height="148" rx="16"/></clipPath>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#070D1F" stroke="rgba(125,211,252,0.4)" stroke-width="2.6"/>

      <!-- LEFT: EARTH (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="24" y="24" width="260" height="36" rx="14" fill="#38BDF8"/>
        <text x="154" y="48" text-anchor="middle" fill="#0F172A" font-size="18.5" font-weight="900">地球の空</text>

        <!-- Earth Daytime -->
        <rect x="24" y="68" width="260" height="102" rx="16" fill="url(#earthDayG)" stroke="#7DD3FC" stroke-width="2.4"/>
        <circle cx="82" cy="108" r="20" fill="#FFFBEB"/>
        <rect x="128" y="88" width="138" height="36" rx="12" fill="rgba(15,23,42,0.72)"/>
        <text x="197" y="112" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">昼：青い空</text>

        <!-- Earth Sunset -->
        <rect x="24" y="180" width="260" height="148" rx="16" fill="url(#earthSetG)" stroke="#FB923C" stroke-width="2.8"/>
        <circle cx="154" cy="${(266 + sunBob).toFixed(1)}" r="28" fill="#FEF08A"/>
        <path d="M24 294 Q100 268 180 284 Q240 272 284 292 L284 328 L24 328 Z" fill="#1C1917"/>
        <rect x="64" y="194" width="180" height="36" rx="12" fill="rgba(15,23,42,0.82)"/>
        <text x="154" y="218" text-anchor="middle" fill="#FDBA74" font-size="18" font-weight="900">夕方：赤い夕焼け</text>
      </g>

      <!-- RIGHT: MARS (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="316" y="24" width="260" height="36" rx="14" fill="#FB7185"/>
        <text x="446" y="48" text-anchor="middle" fill="#FFFFFF" font-size="18.5" font-weight="900">火星の空（真逆！）</text>

        <!-- Mars Daytime -->
        <rect x="316" y="68" width="260" height="102" rx="16" fill="url(#marsDayG)" stroke="#FDBA74" stroke-width="2.4"/>
        <circle cx="372" cy="108" r="14" fill="#FFF7ED"/>
        <rect x="408" y="88" width="152" height="36" rx="12" fill="rgba(15,23,42,0.76)"/>
        <text x="484" y="112" text-anchor="middle" fill="#FED7AA" font-size="17" font-weight="900">昼：赤茶色の空</text>

        <!-- Mars Blue Sunset -->
        <rect x="316" y="180" width="260" height="148" rx="16" fill="url(#marsSetBlue)" stroke="#38BDF8" stroke-width="3.2"/>
        <g clip-path="url(#marsCardClip)">
          ${[0,1,2,3,4,5].map(k => {
            const dx = 324 + ((k * 44 + dustShift) % 244);
            const dy = 200 + (k % 3) * 26;
            return `<circle cx="${dx.toFixed(1)}" cy="${dy}" r="2.2" fill="#FDBA74" opacity="0.55"/>`;
          }).join('')}
          <circle cx="446" cy="${(268 + sunBob).toFixed(1)}" r="18" fill="#FFFFFF" opacity="0.96"/>
          <path d="M316 296 L388 278 L452 292 L522 276 L576 294 L576 328 L316 328 Z" fill="#451A03"/>
        </g>
        <rect x="352" y="194" width="188" height="36" rx="12" fill="rgba(15,23,42,0.86)" stroke="#38BDF8" stroke-width="2"/>
        <text x="446" y="218" text-anchor="middle" fill="#7DD3FC" font-size="18" font-weight="900">夕方：青い夕焼け！</text>
      </g>

      <!-- Center Inversion Badge -->
      <circle cx="300" cy="196" r="28" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
      <text x="300" y="203" text-anchor="middle" fill="#24231F" font-size="17" font-weight="900">真逆</text>

      <rect x="24" y="342" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="371" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">地球と火星では昼と夕方の空の色が完全あべこべ！</text>
    </svg>`;
  });

  // 11. ast-moon-receding-rate (Insight 1): Earth firing pulsing laser to Apollo retroreflector mirror on Moon (+3.8cm/yr)
  window.registerScene('ast_moon_laser_mirror', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const phase = (lt * 0.95) % 2; // 0..1 going to Moon, 1..2 bouncing back to Earth
    const going = phase < 1;
    const p = going ? phase : (2 - phase);
    const lx = 128 + p * 336;
    const hitFlash = Math.abs(phase - 1) < 0.14 ? 1 : 0;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#060D21" stroke="rgba(52,211,153,0.45)" stroke-width="2.6"/>
      ${starField(111, 24)}

      <!-- Top Header Chips -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="28" y="26" width="232" height="48" rx="14" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="144" y="56" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">距離 約38万キロ先</text>

        <rect x="310" y="26" width="262" height="48" rx="14" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="441" y="56" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">アポロ設置の特殊反射鏡</text>
      </g>

      <!-- Laser Guide Rail -->
      <line x1="126" y1="176" x2="466" y2="176" stroke="rgba(52,211,153,0.34)" stroke-width="3" stroke-dasharray="8 6"/>
      <line x1="126" y1="184" x2="466" y2="184" stroke="rgba(255,218,77,0.34)" stroke-width="3" stroke-dasharray="8 6"/>

      <!-- Animated Laser Pulse Beam -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(2)}">
        <line x1="${(lx - (going ? 44 : -44)).toFixed(1)}" y1="${going ? 176 : 184}" x2="${lx.toFixed(1)}" y2="${going ? 176 : 184}"
          stroke="${going ? '#34D399' : '#FFDA4D'}" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="${lx.toFixed(1)}" cy="${going ? 176 : 184}" r="7.5" fill="#FFFFFF" stroke="${going ? '#34D399' : '#FFDA4D'}" stroke-width="3"/>
        <rect x="218" y="122" width="164" height="32" rx="16" fill="rgba(15,23,42,0.92)" stroke="${going ? '#34D399' : '#FFDA4D'}" stroke-width="2.2"/>
        <text x="300" y="143" text-anchor="middle" fill="${going ? '#6EE7B7' : '#FFDA4D'}" font-size="14.5" font-weight="900">${going ? 'レーザー照射 ➔' : '⬅ 反射光をキャッチ!'}</text>
      </g>

      <!-- Earth + Observatory Dome on Left -->
      <circle cx="68" cy="182" r="56" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="3"/>
      <path d="M44 156 Q72 146 92 174 Q82 204 54 202 Z" fill="#34D399"/>
      <rect x="108" y="168" width="22" height="18" rx="4" fill="#FFFDF7" stroke="#0F172A" stroke-width="2.2"/>
      <text x="72" y="262" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">地球の観測所</text>

      <!-- Moon + Apollo Retroreflector Mirror on Right -->
      <circle cx="526" cy="182" r="56" fill="#94A3B8" stroke="#E2E8F0" stroke-width="3"/>
      <circle cx="536" cy="162" r="10" fill="#64748B"/><circle cx="518" cy="204" r="12" fill="#64748B"/>
      <!-- Retroreflector Panel -->
      <g transform="translate(462,158)">
        <rect x="0" y="0" width="16" height="44" rx="4" fill="${hitFlash ? '#FFFBEB' : '#FFDA4D'}" stroke="#24231F" stroke-width="2.5"/>
        <line x1="2" y1="14" x2="14" y2="14" stroke="#24231F" stroke-width="1.8"/>
        <line x1="2" y1="30" x2="14" y2="30" stroke="#24231F" stroke-width="1.8"/>
      </g>
      ${hitFlash ? `<circle cx="468" cy="180" r="22" fill="none" stroke="#FFDA4D" stroke-width="3.5" opacity="0.85"/>` : ''}
      <text x="512" y="262" text-anchor="middle" fill="#FDE68A" font-size="17" font-weight="900">月面の反射鏡</text>

      <!-- Bottom Precision Measurement Result (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="28" y="284" width="544" height="98" rx="20" fill="rgba(15,23,42,0.95)" stroke="#34D399" stroke-width="3"/>
        <rect x="46" y="300" width="184" height="66" rx="14" fill="#34D399" stroke="#24231F" stroke-width="3"/>
        <text x="138" y="325" text-anchor="middle" fill="#064E3B" font-size="14" font-weight="900">1年の後退距離</text>
        <text x="138" y="355" text-anchor="middle" fill="#0F172A" font-size="27" font-weight="900">＋約 3.8 cm</text>
        <text x="250" y="328" fill="#FFFFFF" font-size="20.5" font-weight="900">往復時間（約2.5秒）を精密計測</text>
        <text x="250" y="356" fill="#FFDA4D" font-size="16.5" font-weight="800">人の爪が伸びる速さと同じペース！</text>
      </g>
    </svg>`;
  });

  // 12. ast-widmanstatten-meteorite (Insight 1): Etched iron meteorite showing shimmering geometric Widmanstätten crystal lattice
  window.registerScene('ast_widmanstatten_crystal', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sheenX = 60 + ((lt * 95) % 320);

    // Crisscrossing octahedral kamacite/taenite crystal bands inside the meteorite slice
    let bands = '';
    for (let i = -5; i <= 5; i++) {
      const off = i * 26;
      bands += `<line x1="${(50 + off).toFixed(1)}" y1="40" x2="${(230 + off).toFixed(1)}" y2="340" stroke="#E2E8F0" stroke-width="${i % 2 === 0 ? 9 : 4.5}" opacity="${(0.58 * b1).toFixed(2)}"/>`;
      bands += `<line x1="${(340 + off).toFixed(1)}" y1="40" x2="${(160 + off).toFixed(1)}" y2="340" stroke="#94A3B8" stroke-width="${i % 2 === 0 ? 8 : 4}" opacity="${(0.52 * b1).toFixed(2)}"/>`;
      bands += `<line x1="50" y1="${(186 + off).toFixed(1)}" x2="340" y2="${(186 + off).toFixed(1)}" stroke="#CBD5E1" stroke-width="3" opacity="${(0.32 * b1).toFixed(2)}"/>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="widSliceClip"><circle cx="186" cy="186" r="118"/></clipPath>
        <linearGradient id="widSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0"/>
          <stop offset="50%" stop-color="#FFDA4D" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="576" height="386" rx="22" fill="#080F1E" stroke="rgba(148,163,184,0.45)" stroke-width="2.6"/>
      ${starField(122, 20)}

      <!-- Polished & Acid-Etched Iron Meteorite Cross-Section -->
      <circle cx="186" cy="186" r="126" fill="rgba(56,189,248,0.12)" stroke="#64748B" stroke-width="4"/>
      <circle cx="186" cy="186" r="118" fill="#1E293B" stroke="#E2E8F0" stroke-width="3"/>
      <g clip-path="url(#widSliceClip)">
        ${bands}
        <!-- Sweeping metallic sheen -->
        <rect x="${sheenX.toFixed(1)}" y="50" width="66" height="280" fill="url(#widSheen)" transform="rotate(20 186 186)"/>
      </g>
      <text x="186" y="44" text-anchor="middle" fill="#CBD5E1" font-size="16" font-weight="900">鉄隕石の断面（酸エッチング）</text>

      <!-- Right Card 0 (Beat 0): Ultra-slow cosmic cooling -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="336" y="42" width="238" height="128" rx="18" fill="rgba(56,189,248,0.15)" stroke="#38BDF8" stroke-width="3"/>
        <rect x="366" y="54" width="178" height="28" rx="14" fill="#38BDF8"/>
        <text x="455" y="73" text-anchor="middle" fill="#0F172A" font-size="14.5" font-weight="900">宇宙だけの超徐冷</text>
        <text x="455" y="114" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="900">100万年で数℃</text>
        <text x="455" y="148" text-anchor="middle" fill="#BAE6FD" font-size="14.5" font-weight="800">鉄とニッケルの結晶が分離</text>
      </g>

      <!-- Right Card 1 (Beat 1): Geometric lattice -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="336" y="190" width="238" height="128" rx="18" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="3"/>
        <rect x="366" y="202" width="178" height="28" rx="14" fill="#FFDA4D"/>
        <text x="455" y="221" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">結晶の網目アート</text>
        <text x="455" y="262" text-anchor="middle" fill="#FFDA4D" font-size="23" font-weight="900">幾何学の網目模様</text>
        <text x="455" y="296" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">肉眼でハッキリ見える結晶</text>
      </g>

      <rect x="24" y="342" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="371" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">数百万年の冷却が刻む「ウィドマンシュテッテン構造」</text>
    </svg>`;
  });
})();
