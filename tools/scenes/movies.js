// Bespoke animated SVG scenes for category: movies
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Alfred Hitchcock's Vertigo (1958) — Animated Dolly Zoom (Camera moves IN while lens zooms OUT)
  window.registerScene('vertigo_dolly_zoom', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Smooth continuous dolly oscillation (0 = far/telephoto, 1 = close/wide-angle)
    const phase = 0.5 - 0.5 * Math.cos(lt * 1.55);
    const camX = 96 + phase * 126;
    const fovSpread = 22 + phase * 38;
    // Viewfinder background shrinks & stretches deeper as camera dollies in + zooms out
    const hallScale = 1.0 - phase * 0.56;
    const bw = 204 * hallScale;
    const bh = 104 * hallScale;
    const bx = 300 - bw / 2;
    const by = 264 - bh / 2;
    const recBlink = Math.sin(lt * 6) > 0 ? 1 : 0.25;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="vdzMonitor"><rect x="34" y="188" width="532" height="156" rx="14"/></clipPath>
        <radialGradient id="vdzHall" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#3B1D6A"/>
          <stop offset="100%" stop-color="#0D081C"/>
        </radialGradient>
      </defs>

      <!-- TOP HALF: Side-View Dolly Track Schematic -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="16" y="14" width="568" height="150" rx="18" fill="#130C26" stroke="#A78BFA" stroke-width="2.8"/>
        <!-- Status Pills -->
        <rect x="30" y="24" width="182" height="28" rx="14" fill="#38BDF8"/>
        <text x="121" y="43" text-anchor="middle" fill="#0F172A" font-size="15" font-weight="900">① カメラ前進（ドリー）➔</text>
        <rect x="224" y="24" width="194" height="28" rx="14" fill="#FB7185"/>
        <text x="321" y="43" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">② 同時にズームアウト ⇕</text>
        <rect x="430" y="24" width="140" height="28" rx="14" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="1.8"/>
        <text x="500" y="43" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">逆方向に同時操作!</text>

        <!-- Dolly Rail Track -->
        <line x1="48" y1="142" x2="352" y2="142" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
        ${[70,110,150,190,230,270,310].map(x => `<line x1="${x}" y1="142" x2="${x}" y2="152" stroke="#64748B" stroke-width="3"/>`).join('')}

        <!-- FOV Cone expanding dramatically as camera slides closer -->
        <polygon points="${(camX + 46).toFixed(1)},104 544,${(104 - fovSpread).toFixed(1)} 544,${(104 + fovSpread).toFixed(1)}" fill="#FFDA4D" fill-opacity="0.16" stroke="#FFDA4D" stroke-width="2" stroke-dasharray="6 4"/>

        <!-- Moving Dolly Cart + Cinema Camera -->
        <g transform="translate(${camX.toFixed(1)}, 86)">
          <rect x="0" y="34" width="54" height="10" rx="4" fill="#38BDF8" stroke="#0F172A" stroke-width="2"/>
          <circle cx="12" cy="48" r="7" fill="#FFDA4D" stroke="#0F172A" stroke-width="2.2"/>
          <circle cx="42" cy="48" r="7" fill="#FFDA4D" stroke="#0F172A" stroke-width="2.2"/>
          <rect x="8" y="4" width="38" height="28" rx="5" fill="#1E293B" stroke="#FFFFFF" stroke-width="2.2"/>
          <circle cx="17" cy="-2" r="9" fill="#334155" stroke="#FFDA4D" stroke-width="2"/>
          <circle cx="37" cy="-2" r="9" fill="#334155" stroke="#FFDA4D" stroke-width="2"/>
          <polygon points="46,11 59,6 59,30 46,25" fill="#FB7185" stroke="#FFFFFF" stroke-width="1.8"/>
        </g>

        <!-- Subject silhouette & Background wall -->
        <g transform="translate(418, 72)">
          <circle cx="0" cy="12" r="10" fill="#FFDA4D"/>
          <path d="M-12 68 L-8 26 H8 L12 68 Z" fill="#FFDA4D"/>
          <text x="0" y="84" text-anchor="middle" fill="#FFDA4D" font-size="13" font-weight="900">主役</text>
        </g>
        <rect x="526" y="62" width="18" height="84" rx="4" fill="#7C3AED" stroke="#DDD6FE" stroke-width="2"/>
        <text x="535" y="158" text-anchor="middle" fill="#DDD6FE" font-size="12.5" font-weight="800">背景</text>
      </g>

      <!-- BOTTOM HALF: Live Camera Viewfinder (Subject Fixed Size, Hallway Warps!) -->
      <rect x="16" y="176" width="568" height="176" rx="20" fill="#0B0617" stroke="${b1 > 0.2 ? '#FFDA4D' : '#38BDF8'}" stroke-width="3.2"/>
      <g clip-path="url(#vdzMonitor)">
        <rect x="34" y="188" width="532" height="156" fill="url(#vdzHall)"/>
        <!-- Converging perspective hallway lines stretching wildly! -->
        <line x1="34" y1="188" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#A78BFA" stroke-width="2.5"/>
        <line x1="566" y1="188" x2="${(bx + bw).toFixed(1)}" y2="${by.toFixed(1)}" stroke="#A78BFA" stroke-width="2.5"/>
        <line x1="34" y1="344" x2="${bx.toFixed(1)}" y2="${(by + bh).toFixed(1)}" stroke="#A78BFA" stroke-width="2.5"/>
        <line x1="566" y1="344" x2="${(bx + bw).toFixed(1)}" y2="${(by + bh).toFixed(1)}" stroke="#A78BFA" stroke-width="2.5"/>
        <!-- Intermediate receding corridor arches -->
        ${[0.25, 0.52, 0.78].map(t => {
          const rx = 34 + (bx - 34) * t;
          const ry = 188 + (by - 188) * t;
          const rw = 532 - (532 - bw) * t;
          const rh = 156 - (156 - bh) * t;
          return `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="none" stroke="rgba(167,139,250,${(0.28 + t * 0.45).toFixed(2)})" stroke-width="2.2"/>`;
        }).join('')}
        <!-- Far end wall shrinking & expanding -->
        <rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="#1E1038" stroke="#F472B6" stroke-width="3"/>

        <!-- FIXED-SIZE PROTAGONIST IN FOREGROUND (NEVER CHANGES HEIGHT!) -->
        <g transform="translate(300, 266)">
          <circle cx="0" cy="-24" r="20" fill="#FFFDF7" stroke="#24231F" stroke-width="3.5"/>
          <path d="M-30 58 C-30 14 -18 2 0 2 C18 2 30 14 30 58 Z" fill="#FFFDF7" stroke="#24231F" stroke-width="3.5"/>
          <circle cx="-7" cy="-26" r="3" fill="#24231F"/>
          <circle cx="7" cy="-26" r="3" fill="#24231F"/>
          <!-- Size-lock caliper bars lighting up on Beat 1 -->
          <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
            <line x1="-44" y1="-44" x2="-44" y2="54" stroke="#FFDA4D" stroke-width="3"/>
            <line x1="-50" y1="-44" x2="-38" y2="-44" stroke="#FFDA4D" stroke-width="3"/>
            <line x1="-50" y1="54" x2="-38" y2="54" stroke="#FFDA4D" stroke-width="3"/>
            <rect x="-152" y="-14" width="98" height="28" rx="14" fill="#FFDA4D"/>
            <text x="-103" y="5" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">サイズ不変!</text>
          </g>
        </g>

        <!-- Viewfinder REC HUD -->
        <circle cx="54" cy="208" r="6" fill="#EF4444" opacity="${recBlink.toFixed(2)}"/>
        <text x="68" y="213" fill="#FFFFFF" font-size="14" font-weight="900">CAM VIEW</text>
        <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
          <rect x="386" y="196" width="168" height="32" rx="16" fill="rgba(244,114,182,0.92)"/>
          <text x="470" y="217" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">背景の遠近感だけ歪む!</text>
        </g>
      </g>

      <rect x="16" y="360" width="568" height="40" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="387" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">接近 ＋ 広角ズームアウト ＝ 主役そのまま背景だけ伸び縮み！</text>
    </svg>`;
  });

  // 2. Kuleshov Effect — Identical Neutral Face paired sequentially with Soup / Coffin / Child
  window.registerScene('kuleshov_3_emotions', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const activeIdx = Math.floor(lt * 0.58) % 3;
    const steamWave = Math.sin(lt * 4.5) * 3.5;
    const dashOff = (-(lt * 38) % 24).toFixed(1);

    const cards = [
      {
        x: 18, col: '#FB923C', cutLabel: '＋ スープの皿', emotion: '「空腹」に見える！', beat: 0,
        art: `<path d="M54 58 H126 C122 80 108 90 90 90 C72 90 58 80 54 58 Z" fill="#FB923C" stroke="#FFF" stroke-width="3"/>
              <ellipse cx="90" cy="58" rx="36" ry="8" fill="#FDE68A" stroke="#FFF" stroke-width="2.5"/>
              <path d="M72 44 Q${(68 + steamWave).toFixed(1)} 32 74 22 M90 42 Q${(94 - steamWave).toFixed(1)} 30 88 20 M108 44 Q${(104 + steamWave).toFixed(1)} 32 110 22" fill="none" stroke="#FFFDF7" stroke-width="3.2" stroke-linecap="round"/>`
      },
      {
        x: 210, col: '#38BDF8', cutLabel: '＋ 棺（ひつぎ）', emotion: '「悲嘆」に見える！', beat: 0,
        art: `<polygon points="74,24 106,24 118,46 102,92 78,92 62,46" fill="#475569" stroke="#CBD5E1" stroke-width="3" stroke-linejoin="round"/>
              <line x1="90" y1="36" x2="90" y2="74" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round"/>
              <line x1="77" y1="50" x2="103" y2="50" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round"/>`
      },
      {
        x: 402, col: '#F472B6', cutLabel: '＋ 遊ぶ子ども', emotion: '「優しさ」に見える！', beat: 1,
        art: `<circle cx="90" cy="40" r="17" fill="#FDE68A" stroke="#24231F" stroke-width="3"/>
              <circle cx="84" cy="38" r="2.6" fill="#24231F"/><circle cx="96" cy="38" r="2.6" fill="#24231F"/>
              <path d="M83 47 Q90 54 97 47" fill="none" stroke="#BE185D" stroke-width="3" stroke-linecap="round"/>
              <path d="M68 88 C68 64 78 58 90 58 C102 58 112 64 112 88 Z" fill="#F472B6" stroke="#FFF" stroke-width="2.5"/>
              <circle cx="122" cy="32" r="8" fill="#FFDA4D"/>`
      }
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- TOP FILMSTRIP FRAME: 100% IDENTICAL NEUTRAL PORTRAIT -->
      <rect x="26" y="14" width="548" height="142" rx="18" fill="#181228" stroke="#FFDA4D" stroke-width="3.2"/>
      <!-- Sprocket holes top & bottom of film frame -->
      ${[44,86,128,170,418,460,502,544].map(x => `<rect x="${x}" y="22" width="16" height="10" rx="2" fill="rgba(255,218,77,0.35)"/><rect x="${x}" y="138" width="16" height="10" rx="2" fill="rgba(255,218,77,0.35)"/>`).join('')}

      <!-- Left Label -->
      <rect x="44" y="54" width="166" height="62" rx="14" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" stroke-width="2.2"/>
      <text x="127" y="80" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">俳優のカット</text>
      <text x="127" y="104" text-anchor="middle" fill="#FFFFFF" font-size="18.5" font-weight="900">完全な無表情</text>

      <!-- IDENTICAL NEUTRAL FACE (NEVER CHANGES A SINGLE PIXEL!) -->
      <g transform="translate(300, 85)">
        <rect x="-62" y="-56" width="124" height="112" rx="12" fill="#27243A" stroke="#FFFFFF" stroke-width="3"/>
        <ellipse cx="0" cy="-4" rx="34" ry="40" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
        <path d="M-32 -18 C-28 -44 28 -44 32 -18 C22 -28 -22 -28 -32 -18 Z" fill="#334155"/>
        <!-- Calm level brows, neutral eyes, straight mouth -->
        <line x1="-20" y1="-12" x2="-6" y2="-12" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
        <line x1="6" y1="-12" x2="20" y2="-12" stroke="#1E293B" stroke-width="3" stroke-linecap="round"/>
        <circle cx="-13" cy="-3" r="3.4" fill="#1E293B"/>
        <circle cx="13" cy="-3" r="3.4" fill="#1E293B"/>
        <line x1="0" y1="-2" x2="0" y2="10" stroke="#64748B" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="-11" y1="20" x2="11" y2="20" stroke="#1E293B" stroke-width="3.2" stroke-linecap="round"/>
      </g>

      <!-- Right Lock Badge emphasizing 100% identical frames on Beat 1 -->
      <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
        <rect x="390" y="54" width="166" height="62" rx="14" fill="${b1 > 0.3 ? '#FFDA4D' : 'rgba(255,218,77,0.18)'}" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="473" y="80" text-anchor="middle" fill="${b1 > 0.3 ? '#78350F' : '#FFDA4D'}" font-size="14.5" font-weight="900">衝撃の事実</text>
        <text x="473" y="105" text-anchor="middle" fill="${b1 > 0.3 ? '#24231F' : '#FFFFFF'}" font-size="18.5" font-weight="900">1コマも同じ顔!</text>
      </g>

      <!-- Animated Splice Connectors to 3 Pairing Cards -->
      ${cards.map((c, idx) => {
        const cx = c.x + 90;
        const isAct = idx === activeIdx;
        const bp = beatProg(anim, c.beat, idx * 0.12);
        return `<path d="M300 156 Q${((300 + cx) / 2).toFixed(1)} 174 ${cx} 194" fill="none" stroke="${isAct ? '#FFDA4D' : c.col}" stroke-width="${isAct ? 5 : 3}" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" opacity="${(bp * (isAct ? 1 : 0.48)).toFixed(2)}"/>`;
      }).join('')}

      <!-- 3 BOTTOM PAIRING CARDS -->
      ${cards.map((c, idx) => {
        const isAct = idx === activeIdx;
        const bp = beatProg(anim, c.beat, idx * 0.12);
        const sc = (isAct ? 1.03 : 0.97) * (0.86 + 0.14 * bp);
        return `<g transform="translate(${c.x + 90}, 270) scale(${sc.toFixed(3)}) translate(${-(c.x + 90)}, -270)" opacity="${(0.25 + 0.75 * bp).toFixed(3)}">
          <rect x="${c.x}" y="194" width="180" height="152" rx="18" fill="${isAct ? 'rgba(255,218,77,0.16)' : 'rgba(18,14,34,0.94)'}" stroke="${isAct ? '#FFDA4D' : c.col}" stroke-width="${isAct ? 4 : 2.6}"/>
          <g transform="translate(${c.x}, 194)">
            <rect x="14" y="10" width="152" height="26" rx="13" fill="${c.col}"/>
            <text x="90" y="28" text-anchor="middle" fill="#0F172A" font-size="14.5" font-weight="900">${c.cutLabel}</text>
            <g transform="translate(0, 18)">${c.art}</g>
            <rect x="10" y="112" width="160" height="30" rx="12" fill="rgba(10,16,30,0.92)" stroke="${isAct ? '#FFDA4D' : c.col}" stroke-width="2"/>
            <text x="90" y="132" text-anchor="middle" fill="${isAct ? '#FFDA4D' : '#FFFFFF'}" font-size="14.5" font-weight="900">${c.emotion}</text>
          </g>
        </g>`;
      }).join('')}

      <rect x="18" y="358" width="564" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="385" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">顔は一切変えず「つなぐ映像」だけで観客の心に感情が宿る！</text>
    </svg>`;
  });

  // 3. Cinema 24fps Filmstrip — Side-by-side 16fps Silent (Muffled Audio) vs 24fps Optical Sound Standard
  window.registerScene('cinema_24fps_strip', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // 16fps stepped/slower scroll vs 24fps smooth 1.5x faster scroll
    const y16 = (Math.floor(lt * 7) * 8) % 62;
    const y24 = (lt * 88) % 62;

    function buildWave(xCenter, yStart, yEnd, freq, amp, phase) {
      let d = '';
      for (let y = yStart; y <= yEnd; y += 4) {
        const x = xCenter + Math.sin(y * freq + phase) * amp;
        d += (y === yStart ? 'M' : 'L') + `${x.toFixed(1)},${y} `;
      }
      return d;
    }

    function filmFrames(x, scrollY, col, isSmooth) {
      let out = '';
      for (let k = -1; k < 5; k++) {
        const fy = 86 + k * 62 + scrollY;
        const stepAng = isSmooth ? (lt * 6 + k * 0.9) : (Math.floor(lt * 5) * 1.1 + k);
        const leg = Math.sin(stepAng) * 10;
        out += `<rect x="${x + 22}" y="${fy.toFixed(1)}" width="112" height="52" rx="5" fill="#1E293B" stroke="${col}" stroke-width="2"/>
          <!-- Mini running figure inside each film frame -->
          <circle cx="${x + 78}" cy="${(fy + 16).toFixed(1)}" r="6" fill="${col}"/>
          <line x1="${x + 78}" y1="${(fy + 22).toFixed(1)}" x2="${x + 78}" y2="${(fy + 36).toFixed(1)}" stroke="#FFFFFF" stroke-width="3"/>
          <line x1="${x + 78}" y1="${(fy + 36).toFixed(1)}" x2="${(x + 78 + leg).toFixed(1)}" y2="${(fy + 47).toFixed(1)}" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
          <line x1="${x + 78}" y1="${(fy + 36).toFixed(1)}" x2="${(x + 78 - leg).toFixed(1)}" y2="${(fy + 47).toFixed(1)}" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
          <!-- Sprocket holes left & right -->
          <rect x="${x + 6}" y="${(fy + 8).toFixed(1)}" width="10" height="12" rx="2" fill="#CBD5E1"/>
          <rect x="${x + 6}" y="${(fy + 32).toFixed(1)}" width="10" height="12" rx="2" fill="#CBD5E1"/>
          <rect x="${x + 178}" y="${(fy + 8).toFixed(1)}" width="10" height="12" rx="2" fill="#CBD5E1"/>
          <rect x="${x + 178}" y="${(fy + 32).toFixed(1)}" width="10" height="12" rx="2" fill="#CBD5E1"/>`;
      }
      return out;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="c24ClipL"><rect x="44" y="84" width="194" height="196" rx="10"/></clipPath>
        <clipPath id="c24ClipR"><rect x="362" y="84" width="194" height="196" rx="10"/></clipPath>
      </defs>

      <!-- LEFT PANEL: 16fps Silent Era -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="16" y="16" width="258" height="328" rx="20" fill="rgba(251,113,133,0.12)" stroke="#FB7185" stroke-width="3"/>
        <rect x="38" y="28" width="214" height="36" rx="18" fill="#FB7185"/>
        <text x="145" y="52" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">無声時代：毎秒 16コマ</text>
        <rect x="44" y="84" width="194" height="196" rx="10" fill="#0F172A" stroke="#64748B" stroke-width="2.5"/>
        <g clip-path="url(#c24ClipL)">
          ${filmFrames(44, y16, '#FDA4AF', false)}
          <!-- Cramped optical sound track (muffled) -->
          <rect x="184" y="84" width="34" height="196" fill="#2A121C"/>
          <path d="${buildWave(201, 88, 276, 0.34, 8, -lt * 5)}" fill="none" stroke="#FB7185" stroke-width="2.8"/>
        </g>
        <rect x="34" y="294" width="222" height="38" rx="12" fill="rgba(15,23,42,0.9)" stroke="#FB7185" stroke-width="2"/>
        <text x="145" y="319" text-anchor="middle" fill="#FDA4AF" font-size="15.5" font-weight="900">遅すぎ → 音がこもる ✕</text>
      </g>

      <!-- CENTER ARROW -->
      <g opacity="${(0.3 + 0.7 * b1).toFixed(3)}">
        <circle cx="300" cy="182" r="24" fill="#FFDA4D" stroke="#24231F" stroke-width="3.2"/>
        <text x="300" y="180" text-anchor="middle" fill="#24231F" font-size="14" font-weight="900">1.5×</text>
        <text x="300" y="196" text-anchor="middle" fill="#24231F" font-size="15" font-weight="900">➔</text>
      </g>

      <!-- RIGHT PANEL: 24fps Sound-on-Film Standard -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="326" y="16" width="258" height="328" rx="20" fill="rgba(56,189,248,0.15)" stroke="#FFDA4D" stroke-width="3.6"/>
        <rect x="348" y="28" width="214" height="36" rx="18" fill="#FFDA4D"/>
        <text x="455" y="52" text-anchor="middle" fill="#0F172A" font-size="18" font-weight="900">トーキー標準：24コマ</text>
        <rect x="362" y="84" width="194" height="196" rx="10" fill="#0F172A" stroke="#38BDF8" stroke-width="2.5"/>
        <g clip-path="url(#c24ClipR)">
          ${filmFrames(362, y24, '#38BDF8', true)}
          <!-- Crisp Optical Sound-on-Film Track -->
          <rect x="502" y="84" width="34" height="196" fill="#0B2942"/>
          <path d="${buildWave(519, 88, 276, 0.14, 11, -lt * 10)}" fill="none" stroke="#FFDA4D" stroke-width="3.2"/>
        </g>
        <!-- Glowing Optical Sound Reader Sensor -->
        <line x1="500" y1="182" x2="540" y2="182" stroke="#34D399" stroke-width="3.5"/>
        <rect x="344" y="294" width="222" height="38" rx="12" fill="rgba(15,23,42,0.92)" stroke="#34D399" stroke-width="2.2"/>
        <text x="455" y="319" text-anchor="middle" fill="#34D399" font-size="15.5" font-weight="900">光学音声がクリアに再生 ◎</text>
      </g>

      <rect x="16" y="356" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">フィルム端の「光学音声」を綺麗に鳴らす最低速度＝24fps！</text>
    </svg>`;
  });

  // 4. HOLLYWOODLAND (13 Letters) -> Flickers & Drops "LAND" leaving "HOLLYWOOD" (9 Letters)
  window.registerScene('hollywood_13_letters', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const keepLetters = 'HOLLYWOOD'.split('');
    const dropLetters = 'LAND'.split('');
    // Flicker then drop on Beat 1!
    const dropEase = easeInOutCubic(clamp((b1 - 0.18) / 0.75, 0, 1));
    const flicker = b1 > 0.05 && b1 < 0.45 ? (Math.sin(lt * 34) > 0 ? 1 : 0.25) : 1;
    const beamAng1 = -18 + Math.sin(lt * 1.1) * 14;
    const beamAng2 = 20 + Math.cos(lt * 0.9) * 14;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="hlSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#120A2B"/>
          <stop offset="56%" stop-color="#3B1A5A"/>
          <stop offset="100%" stop-color="#C2410C"/>
        </linearGradient>
        <clipPath id="hlFrame"><rect x="16" y="16" width="568" height="328" rx="22"/></clipPath>
      </defs>

      <g clip-path="url(#hlFrame)">
        <rect x="16" y="16" width="568" height="328" fill="url(#hlSky)"/>
        <!-- Twinkling stars -->
        ${[[72,56],[140,42],[248,66],[366,44],[478,58],[536,82],[196,94]].map(([sx,sy], i) => {
          const op = 0.45 + 0.55 * Math.sin(lt * 3.2 + i * 1.4);
          return `<circle cx="${sx}" cy="${sy}" r="2.2" fill="#FEF08A" opacity="${op.toFixed(2)}"/>`;
        }).join('')}

        <!-- Hollywood Searchlight Beams -->
        <polygon points="120,344 42,16 140,16" fill="#FFDA4D" opacity="0.10" transform="rotate(${beamAng1.toFixed(1)} 120 344)"/>
        <polygon points="480,344 460,16 558,16" fill="#38BDF8" opacity="0.10" transform="rotate(${beamAng2.toFixed(1)} 480 344)"/>

        <!-- Mount Lee Hillside Silhouette -->
        <path d="M16 254 Q148 186 300 202 Q458 218 584 246 L584 344 L16 344 Z" fill="#1E1432" stroke="#4C1D95" stroke-width="2.5"/>
        <path d="M16 286 Q190 250 380 278 Q500 294 584 274 L584 344 L16 344 Z" fill="#0F091E"/>

        <!-- Top Status Banner transitioning Beat 0 -> Beat 1 -->
        <rect x="64" y="32" width="472" height="44" rx="22" fill="rgba(12,10,28,0.88)" stroke="${b1 > 0.3 ? '#FFDA4D' : '#FB923C'}" stroke-width="2.6"/>
        <text x="300" y="61" text-anchor="middle" fill="${b1 > 0.3 ? '#FFDA4D' : '#FDBA74'}" font-size="19" font-weight="900">
          ${b1 > 0.42 ? '1949年修復：「LAND」撤去 → 現在の9文字！' : '1923年当初：13文字「HOLLYWOODLAND」'}
        </text>

        <!-- First 9 Letters: HOLLYWOOD (stay proudly illuminated with marquee bulbs) -->
        ${keepLetters.map((ch, i) => {
          const lx = 48 + i * 38;
          const ly = 210 - Math.sin((i / 12) * Math.PI) * 14;
          const bulb = 0.55 + 0.45 * Math.sin(lt * 6 + i * 0.9);
          return `<g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
            <line x1="${lx - 7}" y1="${ly + 14}" x2="${lx - 7}" y2="${ly + 42}" stroke="#64748B" stroke-width="2.5"/>
            <line x1="${lx + 7}" y1="${ly + 14}" x2="${lx + 7}" y2="${ly + 42}" stroke="#64748B" stroke-width="2.5"/>
            <text x="${lx}" y="${ly + 14}" text-anchor="middle" fill="#FFFDF7" stroke="#0F172A" stroke-width="2" font-size="40" font-weight="900">${ch}</text>
            <circle cx="${lx}" cy="${ly - 22}" r="3.2" fill="#FFDA4D" opacity="${bulb.toFixed(2)}"/>
          </g>`;
        }).join('')}

        <!-- Last 4 Letters: LAND (flicker, spark, and drop off on Beat 1!) -->
        ${dropLetters.map((ch, i) => {
          const idx = 9 + i;
          const lx = 58 + idx * 38;
          const ly = 212 - Math.sin((idx / 12) * Math.PI) * 14;
          const dy = dropEase * (76 + i * 16);
          const rot = dropEase * (18 + i * 11);
          const op = clamp((1 - dropEase * 0.85) * flicker, 0.08, 1);
          return `<g transform="translate(${lx}, ${ly}) translate(0, ${dy.toFixed(1)}) rotate(${rot.toFixed(1)})" opacity="${op.toFixed(3)}">
            <line x1="-6" y1="14" x2="-6" y2="38" stroke="#94A3B8" stroke-width="2"/>
            <text x="0" y="14" text-anchor="middle" fill="${b1 > 0.1 ? '#FB7185' : '#FEF08A'}" stroke="#0F172A" stroke-width="2" font-size="40" font-weight="900">${ch}</text>
          </g>`;
        }).join('')}

        <!-- Brackets highlighting 9 letters vs 4 dropped letters -->
        <g opacity="${b0.toFixed(3)}">
          <path d="M32 268 V280 H374 V268" fill="none" stroke="#FFDA4D" stroke-width="3"/>
          <text x="203" y="304" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">残った9文字（映画の聖地）</text>
        </g>
        <g opacity="${(0.35 + 0.65 * b1).toFixed(3)}">
          <path d="M388 268 V280 H554 V268" fill="none" stroke="#FB7185" stroke-width="3" stroke-dasharray="6 4"/>
          <text x="471" y="304" text-anchor="middle" fill="#FDA4AF" font-size="16" font-weight="900">住宅地の名残「LAND」</text>
        </g>
      </g>
      <rect x="16" y="16" width="568" height="328" rx="22" fill="none" stroke="#FFDA4D" stroke-width="3"/>

      <rect x="16" y="356" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">元は高級分譲住宅「ハリウッドランド」の13文字広告だった！</text>
    </svg>`;
  });

  // 5. Interstellar "Gargantua" — Gravitationally Lensed Spinning Black Hole from Kip Thorne's Equations
  window.registerScene('interstellar_gargantua', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const spinOff = (-(lt * 52) % 60).toFixed(1);
    const pulse = 0.85 + 0.15 * Math.sin(lt * 3.2);
    const cx = 300, cy = 192;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="garHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.58"/>
          <stop offset="48%" stop-color="#EA580C" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#050714" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="garDisk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FFFBEB"/>
          <stop offset="28%" stop-color="#FDE047"/>
          <stop offset="62%" stop-color="#FB923C"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
      </defs>

      <!-- Deep Space Canvas -->
      <rect x="14" y="14" width="572" height="332" rx="22" fill="#050714" stroke="#818CF8" stroke-width="2.8"/>
      <!-- Starfield -->
      ${[[54,48],[112,92],[168,42],[440,54],[518,86],[546,144],[78,284],[144,312],[488,298],[542,262],[232,56],[394,306]].map(([sx,sy], i) =>
        `<circle cx="${sx}" cy="${sy}" r="${i % 3 === 0 ? 2.2 : 1.5}" fill="#E0E7FF" opacity="${(0.4 + 0.6 * Math.abs(Math.sin(lt * 2 + i))).toFixed(2)}"/>`
      ).join('')}

      <!-- Subtle Relativistic Gravitational Halo -->
      <circle cx="${cx}" cy="${cy}" r="${(148 * pulse).toFixed(1)}" fill="url(#garHalo)"/>

      <!-- GRAVITATIONALLY LENSED UPPER & LOWER ACCRETION ARCHES (Kip Thorne's iconic effect!) -->
      <g opacity="${(0.35 + 0.65 * b0).toFixed(3)}">
        <!-- Upper lensed far-side disk arch -->
        <path d="M188 ${cy} C196 84 404 84 412 ${cy}" fill="none" stroke="url(#garDisk)" stroke-width="18" stroke-linecap="round" opacity="0.88"/>
        <path d="M198 ${cy} C208 98 392 98 402 ${cy}" fill="none" stroke="#FFFBEB" stroke-width="5.5" stroke-dasharray="18 12" stroke-dashoffset="${spinOff}"/>
        <!-- Lower lensed underside arch -->
        <path d="M206 ${cy + 6} C220 278 380 278 394 ${cy + 6}" fill="none" stroke="url(#garDisk)" stroke-width="12" stroke-linecap="round" opacity="0.72"/>
        <path d="M216 ${cy + 6} C228 266 372 266 384 ${cy + 6}" fill="none" stroke="#FDE68A" stroke-width="3.5" stroke-dasharray="14 14" stroke-dashoffset="${(-Number(spinOff)).toFixed(1)}"/>
      </g>

      <!-- PITCH-BLACK EVENT HORIZON + RAZOR-THIN PHOTON RING -->
      <circle cx="${cx}" cy="${cy}" r="60" fill="#020308" stroke="#FEF08A" stroke-width="3.5"/>
      <circle cx="${cx}" cy="${cy}" r="65" fill="none" stroke="#FB923C" stroke-width="2" opacity="0.75"/>

      <!-- FOREGROUND HORIZONTAL ACCRETION DISK slicing in front of shadow -->
      <ellipse cx="${cx}" cy="${cy + 4}" rx="224" ry="20" fill="none" stroke="url(#garDisk)" stroke-width="15" opacity="0.92"/>
      <ellipse cx="${cx}" cy="${cy + 4}" rx="206" ry="14" fill="none" stroke="#FFFBEB" stroke-width="4" stroke-dasharray="28 18" stroke-dashoffset="${spinOff}"/>

      <!-- Orbiting plasma sparks -->
      ${[0, 1.5, 3.1, 4.7].map((off, i) => {
        const ang = lt * 1.6 + off;
        const px = cx + Math.cos(ang) * (162 + i * 12);
        const py = cy + 4 + Math.sin(ang) * 16;
        return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.6" fill="#FFFBEB"/>`;
      }).join('')}

      <!-- Beat 0 Callout: Caltech & Equation Supervision -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="28" y="28" width="218" height="60" rx="14" fill="rgba(15,23,42,0.92)" stroke="#818CF8" stroke-width="2.4"/>
        <text x="137" y="53" text-anchor="middle" fill="#A5B4FC" font-size="14.5" font-weight="900">カリフォルニア工科大</text>
        <text x="137" y="77" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">キップ・ソーン数式監修</text>
      </g>

      <!-- Beat 1 Callout: Gravitational Lensing & Gargantua -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="352" y="28" width="220" height="60" rx="14" fill="rgba(15,23,42,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="462" y="53" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">重力レンズ効果で湾曲!</text>
        <text x="462" y="77" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">裏側の光が上下に出現</text>
        <!-- Leader pointer to upper lensed halo -->
        <line x1="406" y1="88" x2="366" y2="112" stroke="#FFDA4D" stroke-width="2.6" stroke-dasharray="4 3"/>
        <circle cx="366" cy="112" r="5" fill="#FFDA4D"/>

        <rect x="176" y="294" width="248" height="36" rx="18" fill="rgba(251,146,60,0.22)" stroke="#FB923C" stroke-width="2.2"/>
        <text x="300" y="318" text-anchor="middle" fill="#FFDA4D" font-size="16.5" font-weight="900">巨大黒穴「ガルガンチュア」</text>
      </g>

      <rect x="14" y="356" width="572" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">本物の相対性理論の数式でCG描画→科学論文まで誕生！</text>
    </svg>`;
  });

  // 6. One Cut of the Dead — 300万円 Budget Pebble vs 31.2億円 Box Office Skyscraper (1,000x Explosion!)
  window.registerScene('one_cut_budget_ratio', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const barH = 204 * easeOutCubic(b1);
    const burstScale = 0.4 + 0.6 * easeOutBack(b1);
    const pulse = 1 + 0.05 * Math.sin(lt * 5.2);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="ocGoldBar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#D97706"/>
          <stop offset="65%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#FEF08A"/>
        </linearGradient>
      </defs>

      <!-- Top Strip: Theater Expansion 2 -> 350+ (Beat 0) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="16" y="14" width="568" height="58" rx="16" fill="#18112B" stroke="#38BDF8" stroke-width="2.6"/>
        <rect x="30" y="25" width="152" height="36" rx="12" fill="#334155" stroke="#94A3B8" stroke-width="2"/>
        <text x="106" y="49" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">都内 わずか 2館</text>
        <text x="278" y="49" text-anchor="middle" fill="#38BDF8" font-size="16" font-weight="900">━ 口コミ爆発 ━▶</text>
        <rect x="372" y="25" width="198" height="36" rx="12" fill="#38BDF8"/>
        <text x="471" y="49" text-anchor="middle" fill="#0F172A" font-size="17.5" font-weight="900">全国 350館以上へ!</text>
      </g>

      <!-- Main Comparison Stage -->
      <rect x="16" y="84" width="568" height="260" rx="20" fill="#120B24" stroke="rgba(255,218,77,0.45)" stroke-width="2.6"/>
      <!-- Scale guide lines -->
      ${[[268,'10億'],[204,'20億'],[140,'30億']].map(([y, lbl]) =>
        `<line x1="42" y1="${y}" x2="558" y2="${y}" stroke="rgba(255,255,255,0.12)" stroke-width="1.5" stroke-dasharray="6 6"/>
         <text x="556" y="${y - 5}" text-anchor="end" fill="#64748B" font-size="12.5" font-weight="800">${lbl}</text>`
      ).join('')}
      <!-- Baseline -->
      <line x1="42" y1="322" x2="558" y2="322" stroke="#94A3B8" stroke-width="3"/>

      <!-- LEFT: Tiny Pebble-Sized 300万円 Budget Bar (Beat 0) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="86" y="314" width="106" height="8" rx="3" fill="#FB7185" stroke="#FFF" stroke-width="1.5"/>
        <line x1="139" y1="312" x2="139" y2="262" stroke="#FB7185" stroke-width="2.8" stroke-dasharray="5 4"/>
        <circle cx="139" cy="316" r="6" fill="#FB7185"/>
        <rect x="44" y="192" width="190" height="70" rx="14" fill="rgba(251,113,133,0.18)" stroke="#FB7185" stroke-width="2.6"/>
        <text x="139" y="218" text-anchor="middle" fill="#FDA4AF" font-size="15.5" font-weight="900">超低予算の製作費</text>
        <text x="139" y="248" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">約 300万円</text>
      </g>

      <!-- RIGHT: Exploding Skyscraper 31.2億円 Box Office Bar (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="386" y="${(322 - barH).toFixed(1)}" width="128" height="${barH.toFixed(1)}" rx="10" fill="url(#ocGoldBar)" stroke="#FFFFFF" stroke-width="3"/>
        <!-- Subtle skyscraper window glints -->
        ${b1 > 0.4 ? [0,1,2,3].map(k => `<rect x="404" y="${(300 - k * 42).toFixed(1)}" width="92" height="8" rx="4" fill="rgba(255,255,255,0.28)"/>`).join('') : ''}
        <rect x="360" y="${Math.max(92, 322 - barH - 46).toFixed(1)}" width="180" height="40" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="450" y="${Math.max(118, 322 - barH - 20).toFixed(1)}" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">興収 31.2億円!</text>
      </g>

      <!-- CENTER EXPLOSION MULTIPLIER BADGE: 1,000倍!! -->
      <g transform="translate(292, 200) scale(${(burstScale * pulse).toFixed(3)})" opacity="${b1.toFixed(3)}">
        <circle cx="0" cy="0" r="64" fill="#DC2626" stroke="#FFDA4D" stroke-width="5"/>
        <circle cx="0" cy="0" r="54" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="0" y="-12" text-anchor="middle" fill="#FEF08A" font-size="16" font-weight="900">驚異の倍率</text>
        <text x="0" y="20" text-anchor="middle" fill="#FFFFFF" font-size="28" font-weight="900">約1000倍!</text>
      </g>

      <rect x="16" y="356" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">製作費300万円が31.2億円へ大化けした日本映画史の奇跡！</text>
    </svg>`;
  });

  // 7. Back to the Future — DeLorean DMC-12 hitting 88 MPH + 1.21 GW Flux Time Jump
  window.registerScene('mov_bttf_delorean_88', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const spd = Math.round(42 + 46 * easeOutCubic(b0));
    const speedDash = (-(lt * 130) % 44).toFixed(1);
    const boltFlash = b0 > 0.5 ? (0.65 + 0.35 * Math.sin(lt * 14)) : 0.2;
    const carBob = Math.sin(lt * 12) * 1.6;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="bttfSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#090D24"/><stop offset="100%" stop-color="#1E1348"/>
        </linearGradient>
        <linearGradient id="bttfSteel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F1F5F9"/><stop offset="55%" stop-color="#94A3B8"/><stop offset="100%" stop-color="#475569"/>
        </linearGradient>
      </defs>

      <rect x="14" y="14" width="572" height="330" rx="22" fill="url(#bttfSky)" stroke="#38BDF8" stroke-width="3"/>
      <!-- Perspective Road & Speed Lines -->
      <rect x="14" y="254" width="572" height="90" rx="18" fill="#0F172A"/>
      <line x1="14" y1="254" x2="586" y2="254" stroke="#F472B6" stroke-width="3"/>
      <line x1="20" y1="296" x2="580" y2="296" stroke="#38BDF8" stroke-width="4" stroke-dasharray="24 20" stroke-dashoffset="${speedDash}"/>

      <!-- TOP-LEFT: Digital LED Speedometer hitting 88 MPH -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="30" y="28" width="214" height="84" rx="16" fill="#0A0F1D" stroke="#FB923C" stroke-width="3"/>
        <text x="137" y="52" text-anchor="middle" fill="#FDBA74" font-size="14.5" font-weight="900">デジタル速度計（約142km/h）</text>
        <text x="137" y="98" text-anchor="middle" fill="#FFDA4D" font-size="44" font-weight="900" letter-spacing="0.06em">${spd} MPH</text>
      </g>

      <!-- TOP-RIGHT: Flux Capacitor & 1.21 GW Power Badge -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="356" y="28" width="214" height="84" rx="16" fill="#0A0F1D" stroke="#38BDF8" stroke-width="3"/>
        <!-- Iconic Y-shaped Flux Capacitor -->
        <g transform="translate(394, 70)">
          <rect x="-24" y="-26" width="48" height="52" rx="8" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
          <line x1="-14" y1="-15" x2="0" y2="0" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
          <line x1="14" y1="-15" x2="0" y2="0" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
          <line x1="0" y1="18" x2="0" y2="0" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="6" fill="#FFDA4D" opacity="${boltFlash.toFixed(2)}"/>
        </g>
        <text x="494" y="56" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">必要エネルギー</text>
        <text x="494" y="88" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">1.21 GW!</text>
      </g>

      <!-- Lightning Strike Arc feeding the DeLorean -->
      <polyline points="424,112 400,148 418,154 388,194" fill="none" stroke="#FFDA4D" stroke-width="5" stroke-linejoin="round" opacity="${boltFlash.toFixed(2)}"/>

      <!-- Blazing Twin Tire Fire Trails behind DeLorean -->
      <path d="M28 286 Q108 268 186 286 L186 300 Q108 286 28 300 Z" fill="#FB923C" opacity="${(0.55 + 0.4 * Math.sin(lt * 10)).toFixed(2)}"/>
      <path d="M48 292 Q120 278 186 292 L186 299 Q120 290 48 299 Z" fill="#FEF08A" opacity="0.9"/>

      <!-- Stylized Stainless-Steel DeLorean DMC-12 Side Profile -->
      <g transform="translate(202, ${(190 + carBob).toFixed(1)})">
        <!-- Rear flux reactor vents -->
        <rect x="6" y="34" width="32" height="22" rx="4" fill="#334155" stroke="#38BDF8" stroke-width="2.5"/>
        <!-- Iconic angular wedge stainless body -->
        <path d="M18 58 L46 28 L124 22 L198 46 L278 58 L284 82 L14 82 Z" fill="url(#bttfSteel)" stroke="#0F172A" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- Side window & Gull-wing seam -->
        <polygon points="88,28 124,26 178,48 88,48" fill="#0EA5E9" fill-opacity="0.72" stroke="#1E293B" stroke-width="2.5"/>
        <!-- Glowing Cyan Flux Band -->
        <path d="M20 68 H280" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Headlight beam -->
        <polygon points="282,66 364,46 364,88" fill="#FEF08A" opacity="0.22"/>
        <!-- Wheels -->
        <circle cx="72" cy="84" r="22" fill="#1E293B" stroke="#E2E8F0" stroke-width="4"/>
        <circle cx="72" cy="84" r="9" fill="#94A3B8"/>
        <circle cx="228" cy="84" r="22" fill="#1E293B" stroke="#E2E8F0" stroke-width="4"/>
        <circle cx="228" cy="84" r="9" fill="#94A3B8"/>
      </g>

      <!-- Beat 1 Visual Note on "88" LED Aesthetic -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="52" y="130" width="286" height="44" rx="14" fill="rgba(255,218,77,0.94)" stroke="#24231F" stroke-width="3"/>
        <text x="195" y="158" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">「88」はデジタル表示が美しい!</text>
      </g>

      <rect x="14" y="356" width="572" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">時速88マイル × 1.21ジゴワット ＝ 伝説のタイムトラベル！</text>
    </svg>`;
  });

  // 8. Katsudo Benshi Stage — Silent Movie Screen + Spotlighted Live Narrator Voicing Every Character
  window.registerScene('mov_katsudou_benshi_stage', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const flicker = 0.88 + 0.12 * Math.sin(lt * 19);
    const waveP1 = (lt * 0.85) % 1;
    const waveP2 = (lt * 0.85 + 0.5) % 1;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="benSpot" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#FFDA4D" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Retro Theater Stage Box -->
      <rect x="14" y="14" width="572" height="330" rx="22" fill="#1C0E1B" stroke="#F59E0B" stroke-width="3"/>
      <!-- Crimson Velvet Curtains -->
      <path d="M16 16 H584 V44 Q490 66 390 44 Q300 64 210 44 Q110 66 16 44 Z" fill="#991B1B" stroke="#FFDA4D" stroke-width="2"/>
      <rect x="16" y="36" width="26" height="306" fill="#7F1D1D"/>
      <rect x="558" y="36" width="26" height="306" fill="#7F1D1D"/>

      <!-- RIGHT: Flickering Silent Movie Screen ("活動写真") -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="236" y="62" width="306" height="176" rx="10" fill="#0F172A" stroke="#FFDA4D" stroke-width="4"/>
        <rect x="248" y="74" width="282" height="152" rx="4" fill="#D6D3D1" opacity="${flicker.toFixed(2)}"/>
        <!-- Classic monochrome silent movie silhouette scene -->
        <rect x="248" y="188" width="282" height="38" fill="#57534E"/>
        <!-- Samurai & Heroine silhouettes on silent screen -->
        <circle cx="332" cy="134" r="14" fill="#1C1917"/>
        <path d="M312 192 L322 148 H342 L352 192 Z" fill="#1C1917"/>
        <line x1="344" y1="162" x2="384" y2="140" stroke="#1C1917" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="448" cy="138" r="13" fill="#292524"/>
        <path d="M432 192 L438 152 H458 L466 192 Z" fill="#292524"/>
        <rect x="256" y="82" width="128" height="26" rx="6" fill="rgba(28,25,23,0.85)"/>
        <text x="320" y="100" text-anchor="middle" fill="#FEF08A" font-size="14" font-weight="900">活動写真（無声）</text>
      </g>

      <!-- LEFT: Spotlighted Katsudo Benshi at Lectern -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <polygon points="88,42 42,248 214,248 164,42" fill="url(#benSpot)"/>
        <!-- Benshi Figure -->
        <circle cx="122" cy="126" r="18" fill="#FDE68A" stroke="#24231F" stroke-width="3"/>
        <path d="M96 202 C96 156 108 148 122 148 C136 148 148 156 148 202 Z" fill="#1E293B" stroke="#FFDA4D" stroke-width="2.5"/>
        <!-- Lectern / Stand with warm reading lamp -->
        <rect x="138" y="176" width="52" height="10" rx="3" fill="#92400E" stroke="#FFDA4D" stroke-width="2"/>
        <rect x="158" y="186" width="12" height="58" fill="#78350F"/>
        <rect x="142" y="240" width="44" height="8" rx="3" fill="#92400E"/>
        <rect x="52" y="216" width="136" height="30" rx="15" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <text x="120" y="236" text-anchor="middle" fill="#24231F" font-size="15.5" font-weight="900">活動弁士（1人）</text>

        <!-- Animated Concentric Sound Waves -->
        <circle cx="152" cy="130" r="${(18 + waveP1 * 56).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${((1 - waveP1) * 0.85).toFixed(2)}"/>
        <circle cx="152" cy="130" r="${(18 + waveP2 * 56).toFixed(1)}" fill="none" stroke="#38BDF8" stroke-width="2.5" opacity="${((1 - waveP2) * 0.85).toFixed(2)}"/>
      </g>

      <!-- BEAT 1: One Benshi Voicing 3 Distinct Roles Simultaneously! -->
      <g opacity="${b1.toFixed(3)}">
        ${[
          { x: 52, col: '#38BDF8', title: '① 背景解説', sub: '洋画の文化も説明' },
          { x: 224, col: '#FB923C', title: '② 男役・侍', sub: '迫力の太い声色' },
          { x: 396, col: '#F472B6', title: '③ 女役・娘', sub: '可憐な声色まで!' }
        ].map((v, i) => `<g transform="translate(0, ${((1 - b1) * 14).toFixed(1)})">
          <rect x="${v.x}" y="264" width="154" height="66" rx="14" fill="rgba(15,23,42,0.95)" stroke="${v.col}" stroke-width="2.8"/>
          <text x="${v.x + 77}" y="291" text-anchor="middle" fill="${v.col}" font-size="17" font-weight="900">${v.title}</text>
          <text x="${v.x + 77}" y="317" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="800">${v.sub}</text>
        </g>`).join('')}
      </g>

      <rect x="14" y="356" width="572" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">1人で全役の声色と解説を操る、圧巻の「生アテレコ」！</text>
    </svg>`;
  });

  // 9. Shin Godzilla — Operation Yashiori (Unmanned Commuter Train Bombs + Concrete Pump Trucks)
  window.registerScene('mov_shin_godzilla_yashiori', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const trainX = 48 + easeOutCubic(b0) * 204;
    const sprayDash = (-(lt * 64) % 24).toFixed(1);
    // Dorsal fins shift from glowing magenta-purple -> frozen icy cyan on Beat 1!
    const dorsalCol = b1 > 0.45 ? '#38BDF8' : '#E879F9';
    const kaijuGlow = 0.65 + 0.35 * Math.sin(lt * 5.4);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="sgNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B071A"/><stop offset="100%" stop-color="#221238"/>
        </linearGradient>
      </defs>

      <rect x="14" y="14" width="572" height="330" rx="22" fill="url(#sgNight)" stroke="${dorsalCol}" stroke-width="3"/>

      <!-- Tokyo Station Night Skyline -->
      <g opacity="0.45">
        <rect x="30" y="146" width="44" height="172" fill="#1E293B"/>
        <rect x="82" y="112" width="52" height="206" fill="#1E293B"/>
        <rect x="142" y="168" width="48" height="150" fill="#1E293B"/>
        <rect x="46" y="246" width="150" height="72" fill="#7C2D12"/>
        <text x="121" y="290" text-anchor="middle" fill="#FDE68A" font-size="14" font-weight="900">東京駅周辺</text>
      </g>
      <!-- Ground line -->
      <rect x="16" y="316" width="568" height="26" rx="6" fill="#0F172A"/>

      <!-- SHIN GODZILLA SILHOUETTE (Right Side) -->
      <g>
        <!-- Dorsal Spines pulsing purple -> freezing cyan -->
        <polygon points="484,114 516,96 498,134" fill="${dorsalCol}" opacity="${kaijuGlow.toFixed(2)}"/>
        <polygon points="494,146 534,132 508,168" fill="${dorsalCol}" opacity="${kaijuGlow.toFixed(2)}"/>
        <polygon points="502,184 544,174 512,210" fill="${dorsalCol}" opacity="${kaijuGlow.toFixed(2)}"/>
        <polygon points="506,226 544,220 516,252" fill="${dorsalCol}" opacity="${kaijuGlow.toFixed(2)}"/>
        <!-- Body & Jaws -->
        <path d="M406 316 L418 198 L398 148 L368 124 L378 100 L432 106 L466 96 L496 130 L516 230 L558 316 Z" fill="#1E1B2E" stroke="${dorsalCol}" stroke-width="3" stroke-linejoin="round"/>
        <!-- Glowing Eye & Jaw -->
        <circle cx="404" cy="116" r="4.5" fill="#FEF08A"/>
        <path d="M368 124 L404 134 L376 144 Z" fill="${b1 > 0.45 ? '#38BDF8' : '#FB7185'}"/>
      </g>

      <!-- BEAT 0: Unmanned Commuter Train Bombs rushing toward Godzilla! -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="30" y="28" width="236" height="44" rx="14" fill="rgba(34,197,94,0.22)" stroke="#4ADE80" stroke-width="2.4"/>
        <text x="148" y="56" text-anchor="middle" fill="#86EFAC" font-size="17" font-weight="900">① 無人在来線爆弾 ➔</text>

        <!-- Train 1 (Yamanote style) -->
        <g transform="translate(${trainX.toFixed(1)}, 244)">
          <rect x="0" y="0" width="128" height="32" rx="6" fill="#E2E8F0" stroke="#0F172A" stroke-width="2.5"/>
          <rect x="0" y="18" width="128" height="7" fill="#22C55E"/>
          <rect x="14" y="6" width="20" height="9" rx="2" fill="#0F172A"/>
          <rect x="44" y="6" width="20" height="9" rx="2" fill="#0F172A"/>
          <rect x="74" y="6" width="20" height="9" rx="2" fill="#0F172A"/>
          <rect x="104" y="6" width="18" height="9" rx="2" fill="#FB923C"/>
        </g>
        <!-- Impact burst at Godzilla's feet -->
        <circle cx="394" cy="260" r="${(14 + 6 * Math.sin(lt * 9)).toFixed(1)}" fill="#FB923C" opacity="${(0.75 * b0).toFixed(2)}"/>
      </g>

      <!-- BEAT 1: Concrete Pump Trucks spraying Coagulant directly into Godzilla's mouth! -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="282" y="28" width="286" height="44" rx="14" fill="rgba(56,189,248,0.24)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="425" y="56" text-anchor="middle" fill="#7DD3FC" font-size="16.5" font-weight="900">② ポンプ車で凝固剤を口へ投与!</text>

        <!-- Yellow Concrete Pump Truck -->
        <g transform="translate(154, 276)">
          <rect x="0" y="12" width="76" height="28" rx="5" fill="#FACC15" stroke="#24231F" stroke-width="2.5"/>
          <rect x="52" y="16" width="18" height="12" rx="2" fill="#0F172A"/>
          <circle cx="18" cy="40" r="8" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
          <circle cx="58" cy="40" r="8" fill="#1E293B" stroke="#CBD5E1" stroke-width="2"/>
        </g>
        <!-- Tall Articulated Boom Crane Arm -->
        <polyline points="196,286 244,178 326,122 362,126" fill="none" stroke="#FACC15" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>
        <!-- Animated Coagulant Liquid Stream (八塩折之酒 parallel!) -->
        <line x1="362" y1="126" x2="394" y2="134" stroke="#38BDF8" stroke-width="8" stroke-dasharray="10 6" stroke-dashoffset="${sprayDash}" stroke-linecap="round"/>

        <!-- Frozen Stamp Badge -->
        <rect x="218" y="196" width="144" height="38" rx="19" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="2.8"/>
        <text x="290" y="221" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">活動凍結！！</text>
      </g>

      <rect x="14" y="356" width="572" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="384" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">巨災対が電車と建設機械を総動員！日常インフラが最強の武器に</text>
    </svg>`;
  });
})();
