// Bespoke animated SVG scenes for category: music
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. Piano Hammer Action: Key press -> felt hammer strikes steel string -> instant rebound escapement -> sustained vibration
  window.registerScene('piano_hammer_action', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Smooth repeating strike-and-rebound cycle (~1.8s period)
    const cyc = (lt * 0.62) % 1;
    let keyDown = 0;
    let hammerLift = 0;
    let strikeFlash = 0;
    let vibAmp = 0;

    if (cyc < 0.24) {
      const p = easeInOutCubic(cyc / 0.24);
      keyDown = p;
      hammerLift = p;
    } else if (cyc < 0.34) {
      keyDown = 1;
      // Instant rebound (escapement!) so hammer drops back even while key stays pressed
      const p = easeOutCubic((cyc - 0.24) / 0.10);
      hammerLift = 1 - p * 0.62;
      strikeFlash = 1 - p;
      vibAmp = 1;
    } else if (cyc < 0.78) {
      keyDown = 1 - clamp((cyc - 0.60) / 0.18, 0, 1);
      hammerLift = 0.38 * (1 - clamp((cyc - 0.56) / 0.22, 0, 1));
      vibAmp = Math.max(0, 1 - (cyc - 0.34) / 0.44);
    } else {
      keyDown = 0;
      hammerLift = 0;
      vibAmp = 0;
    }

    // Vibrating steel string path (x=54..554, y=104)
    let stringD = '';
    for (let x = 54; x <= 554; x += 8) {
      const env = Math.sin(((x - 54) / 500) * Math.PI);
      const dy = vibAmp * env * 13 * Math.sin(lt * 46 + x * 0.045);
      stringD += (x === 54 ? 'M' : 'L') + `${x},${(104 + dy).toFixed(1)} `;
    }

    // Key tilt angle & hammer angle
    const keyAng = (keyDown * 7.5).toFixed(2);
    const hammerAng = (-46 + hammerLift * 44).toFixed(2);
    const pushY = (keyDown * 22).toFixed(1);

    // Radiating sound rings on strike
    let rings = '';
    if (vibAmp > 0.05) {
      for (let k = 0; k < 3; k++) {
        const rp = ((cyc - 0.24 + k * 0.14) / 0.55) % 1;
        if (rp > 0 && rp < 1) {
          rings += `<ellipse cx="366" cy="104" rx="${(24 + rp * 110).toFixed(1)}" ry="${(12 + rp * 44).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.4" opacity="${((1 - rp) * vibAmp * 0.8).toFixed(2)}"/>`;
        }
      }
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="musPianoBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1E1136"/><stop offset="100%" stop-color="#110920"/>
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="382" rx="22" fill="url(#musPianoBg)" stroke="#F472B6" stroke-width="2.8"/>

      <!-- String pegs & frame -->
      <rect x="34" y="88" width="22" height="32" rx="6" fill="#B45309" stroke="#FFDA4D" stroke-width="2"/>
      <rect x="544" y="88" width="22" height="32" rx="6" fill="#B45309" stroke="#FFDA4D" stroke-width="2"/>
      <text x="80" y="64" fill="#7DD3FC" font-size="16" font-weight="900">金属の弦（ピンと張った状態）</text>

      <!-- Sound ripples & vibrating steel string -->
      ${rings}
      <path d="${stringD}" fill="none" stroke="${vibAmp > 0.1 ? '#FFDA4D' : '#CBD5E1'}" stroke-width="${vibAmp > 0.1 ? 4.8 : 3.6}" stroke-linecap="round"/>

      <!-- Strike impact flash -->
      ${strikeFlash > 0.05 ? `<circle cx="366" cy="104" r="${(12 + strikeFlash * 22).toFixed(1)}" fill="#FFDA4D" opacity="${(strikeFlash * 0.75).toFixed(2)}"/>` : ''}

      <!-- Pivot bracket & Hammer assembly (pivots around 248, 208) -->
      <circle cx="248" cy="208" r="9" fill="#94A3B8" stroke="#0F172A" stroke-width="2.5"/>
      <g transform="translate(248,208) rotate(${hammerAng})">
        <!-- Wooden shank -->
        <rect x="0" y="-5" width="118" height="10" rx="4" fill="#D97706" stroke="#451A03" stroke-width="2"/>
        <!-- Felt-wrapped teardrop hammer head -->
        <g transform="translate(118,-26)">
          <path d="M-16,24 C-16,-4 -6,-18 0,-20 C6,-18 16,-4 16,24 Z" fill="#FFFDF7" stroke="#24231F" stroke-width="2.8"/>
          <path d="M-8,22 C-8,4 -3,-8 0,-10 C3,-8 8,4 8,22 Z" fill="#F43F5E"/>
        </g>
      </g>

      <!-- Jack / Escapement linkage rod -->
      <line x1="210" y1="${(270 - Number(pushY)).toFixed(1)}" x2="262" y2="${(220 - Number(pushY) * 0.7).toFixed(1)}" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>
      <circle cx="210" cy="${(270 - Number(pushY)).toFixed(1)}" r="6" fill="#FFDA4D"/>

      <!-- Piano Key Lever (fulcrum at x=160, y=288) -->
      <polygon points="150,322 160,294 170,322" fill="#94A3B8"/>
      <g transform="translate(160,288) rotate(${keyAng})">
        <rect x="-126" y="-14" width="210" height="26" rx="6" fill="#FFFDF7" stroke="#24231F" stroke-width="3"/>
        <rect x="-78" y="-26" width="54" height="14" rx="4" fill="#1E293B"/>
        <text x="-102" y="5" fill="#1E293B" font-size="14" font-weight="900">鍵盤</text>
      </g>
      <!-- Downward finger arrow on key -->
      <g opacity="${(0.45 + 0.55 * keyDown).toFixed(2)}">
        <line x1="68" y1="224" x2="68" y2="262" stroke="#F472B6" stroke-width="5" stroke-linecap="round"/>
        <polygon points="68,268 58,252 78,252" fill="#F472B6"/>
        <text x="68" y="214" text-anchor="middle" fill="#F9A8D4" font-size="15" font-weight="900">押す!</text>
      </g>

      <!-- Beat 0 Callout: Danger if hammer stayed glued -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="34" y="128" width="186" height="60" rx="14" fill="rgba(244,63,94,0.18)" stroke="#FB7185" stroke-width="2.4"/>
        <text x="127" y="152" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">くっついたままだと…</text>
        <text x="127" y="176" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">振動が即ストップ✕</text>
      </g>

      <!-- Beat 1 Callout: Instant rebound escapement -->
      <g opacity="${b1.toFixed(3)}" transform="translate(0,${((1 - b1) * 10).toFixed(1)})">
        <path d="M406 138 Q426 164 410 194" fill="none" stroke="#34D399" stroke-width="4.5" stroke-dasharray="6 4"/>
        <polygon points="407,200 403,184 418,190" fill="#34D399"/>
        <rect x="344" y="216" width="222" height="106" rx="16" fill="rgba(16,185,129,0.16)" stroke="#34D399" stroke-width="3"/>
        <text x="455" y="244" text-anchor="middle" fill="#34D399" font-size="16" font-weight="900">✓ 瞬時に跳ね返る仕組み</text>
        <text x="455" y="274" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">弦が自由に振動し続ける</text>
        <text x="455" y="302" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">美しい余韻 ＋ 高速連打！</text>
      </g>

      <rect x="24" y="344" width="552" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="372" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">叩いた瞬間に弦から離れる精巧機構がピアノの命！</text>
    </svg>`;
  });

  // 2. Piano 88 Keys Range: 52 white + 36 black = 88 keys, 27.5Hz-4186Hz human ear pitch bounds vs old 54-key range
  window.registerScene('piano_88_keys_range', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const sweepIdx = Math.floor((lt * 16) % 52);

    // Draw 52 white keys (x=40..560, w=10 each) and 36 authentic black keys (A0..C8)
    const kx0 = 40, ky0 = 166, kw = 10, kh = 76;
    // White key note index mod 7 starting at A (0=A,1=B,2=C,3=D,4=E,5=F,6=G): black key follows A,C,D,F,G (0,2,3,5,6)
    let whiteSvg = '';
    let blackSvg = '';
    for (let i = 0; i < 52; i++) {
      const x = kx0 + i * kw;
      const inOld54 = i >= 10 && i < 42; // 32 white + 22 black = 54 keys
      const isLit = Math.abs(i - sweepIdx) <= 1;
      const fill = isLit ? '#FFDA4D' : (inOld54 ? '#FFFDF7' : '#E0F2FE');
      whiteSvg += `<rect x="${x}" y="${ky0}" width="${kw - 1}" height="${kh}" rx="2" fill="${fill}" stroke="#1E293B" stroke-width="0.9"/>`;
    }
    for (let i = 0; i < 51; i++) {
      const noteMod = i % 7; // A=0,B=1,C=2,D=3,E=4,F=5,G=6
      if (noteMod === 0 || noteMod === 2 || noteMod === 3 || noteMod === 5 || noteMod === 6) {
        const bx = kx0 + (i + 1) * kw - 3.6;
        blackSvg += `<rect x="${bx.toFixed(1)}" y="${ky0}" width="6.2" height="46" rx="1.5" fill="#1E1B2E" stroke="#475569" stroke-width="0.6"/>`;
      }
    }

    // Frequency wave strip above keyboard (slow low-freq on left -> ultra-dense high-freq on right)
    let freqWave = '';
    for (let x = 40; x <= 560; x += 3) {
      const u = (x - 40) / 520;
      const freq = 0.03 + u * u * 0.34;
      const y = 112 + Math.sin((x - 40) * freq - lt * 5.2) * (16 - u * 5);
      freqWave += (x === 40 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#150C28" stroke="#38BDF8" stroke-width="2.8"/>

      <!-- Top Human Ear Hearing Zone -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="40" y="30" width="520" height="44" rx="14" fill="rgba(52,211,153,0.18)" stroke="#34D399" stroke-width="2.6"/>
        <text x="300" y="59" text-anchor="middle" fill="#A7F3D0" font-size="19" font-weight="900">人間の耳が音程を聞き分けられる範囲</text>
      </g>

      <!-- Frequency chirp waveform -->
      <path d="${freqWave}" fill="none" stroke="#FFDA4D" stroke-width="3.2" stroke-linecap="round" opacity="0.9"/>
      <text x="42" y="152" fill="#38BDF8" font-size="15.5" font-weight="900">最低音 27.5 Hz</text>
      <text x="300" y="152" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">白鍵52 ＋ 黒鍵36 ＝ 88鍵</text>
      <text x="558" y="152" text-anchor="end" fill="#F472B6" font-size="15.5" font-weight="900">最高音 4186 Hz</text>

      <!-- 88-key Piano Strip -->
      <rect x="36" y="162" width="528" height="84" rx="6" fill="#0F172A" stroke="#FFDA4D" stroke-width="2.4"/>
      ${whiteSvg}
      ${blackSvg}

      <!-- Old 54-key comparison bracket -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M140 250 V264 H460 V250" fill="none" stroke="#38BDF8" stroke-width="3"/>
        <rect x="206" y="254" width="188" height="26" rx="13" fill="#0284C7"/>
        <text x="300" y="272" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">昔の初期ピアノ（54鍵）</text>
      </g>

      <!-- Beat 1: Left & Right Ear Limits -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="26" y="286" width="256" height="52" rx="14" fill="rgba(251,113,133,0.18)" stroke="#FB7185" stroke-width="2.4"/>
        <text x="154" y="308" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">◀ 27.5Hzより低いと…</text>
        <text x="154" y="329" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">ただの「ブーン」振動に</text>

        <rect x="318" y="286" width="256" height="52" rx="14" fill="rgba(251,113,133,0.18)" stroke="#FB7185" stroke-width="2.4"/>
        <text x="446" y="308" text-anchor="middle" fill="#FDA4AF" font-size="15" font-weight="900">4186Hzより高いと… ▶</text>
        <text x="446" y="329" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">音程が曖昧で聴き分け不可</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">88鍵は人間の聴覚の限界にピタリ一致する黄金範囲！</text>
    </svg>`;
  });

  // 3. French Horn Uncoiled 3.6m + Right Hand inside Bell mellowing sound
  window.registerScene('horn_uncoiled_360', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const dashOff = (-(lt * 44) % 28).toFixed(1);
    const uncoilW = 290 * easeOutCubic(b0);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#180F2C" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- TOP HALF: Coiled Horn -> Uncoiled 3.6m Straight Tube -->
      <rect x="28" y="28" width="544" height="148" rx="16" fill="rgba(255,218,77,0.08)" stroke="rgba(255,218,77,0.35)" stroke-width="2"/>
      <!-- Coiled French Horn Illustration -->
      <g transform="translate(104,102)">
        <circle cx="0" cy="0" r="44" fill="none" stroke="#F59E0B" stroke-width="9"/>
        <circle cx="0" cy="0" r="32" fill="none" stroke="#FDE68A" stroke-width="6"/>
        <circle cx="0" cy="0" r="20" fill="none" stroke="#D97706" stroke-width="4.5"/>
        <!-- 3 rotary valves (left hand) -->
        <rect x="-15" y="-8" width="9" height="16" rx="3" fill="#FFFDF7" stroke="#78350F" stroke-width="1.5"/>
        <rect x="-4" y="-8" width="9" height="16" rx="3" fill="#FFFDF7" stroke="#78350F" stroke-width="1.5"/>
        <rect x="7" y="-8" width="9" height="16" rx="3" fill="#FFFDF7" stroke="#78350F" stroke-width="1.5"/>
        <!-- Flared bell -->
        <path d="M26 30 Q46 44 58 26 L44 52 Q30 48 16 38 Z" fill="#FFDA4D" stroke="#78350F" stroke-width="2"/>
        <text x="0" y="64" text-anchor="middle" fill="#FDE68A" font-size="14" font-weight="900">丸いF管</text>
      </g>

      <!-- Unwind arrow -->
      <text x="188" y="110" text-anchor="middle" fill="#FFDA4D" font-size="28" font-weight="900">➔</text>

      <!-- Uncoiled 3.6m brass tube + human scale -->
      <g opacity="${b0.toFixed(3)}">
        <text x="380" y="56" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">伸ばすと全長 約 3.6 m！</text>
        <!-- Straight brass pipe expanding smoothly -->
        <rect x="220" y="76" width="${Math.max(20, uncoilW).toFixed(1)}" height="14" rx="5" fill="#F59E0B" stroke="#FEF08A" stroke-width="2"/>
        <polygon points="${(220 + Math.max(20, uncoilW)).toFixed(1)},76 ${(244 + Math.max(20, uncoilW)).toFixed(1)},64 ${(244 + Math.max(20, uncoilW)).toFixed(1)},102 ${(220 + Math.max(20, uncoilW)).toFixed(1)},90" fill="#FFDA4D" stroke="#78350F" stroke-width="2"/>
        <!-- Air flow inside pipe -->
        <line x1="228" y1="83" x2="${(215 + Math.max(20, uncoilW)).toFixed(1)}" y2="83" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="9 7" stroke-dashoffset="${dashOff}"/>
        <!-- Ruler vs adult height (1.7m) -->
        <line x1="220" y1="120" x2="365" y2="120" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
        <circle cx="220" cy="120" r="5" fill="#38BDF8"/><circle cx="365" cy="120" r="5" fill="#38BDF8"/>
        <text x="292" y="144" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">大人の身長（約1.7m）の2倍超</text>
      </g>

      <!-- BOTTOM HALF (Beat 1): Left Hand Valves + Right Hand inside Bell -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="28" y="190" width="544" height="144" rx="16" fill="rgba(244,114,182,0.12)" stroke="#F472B6" stroke-width="2.6"/>

        <!-- Left hand valve badge -->
        <rect x="44" y="210" width="138" height="104" rx="14" fill="rgba(15,23,42,0.88)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="113" y="238" text-anchor="middle" fill="#38BDF8" font-size="16" font-weight="900">左手：操作</text>
        <text x="113" y="268" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">レバーを押して</text>
        <text x="113" y="294" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="800">管の長さを切替</text>

        <!-- Bell Cross Section with Right Hand cupped inside -->
        <path d="M204 246 L296 242 Q348 238 380 206 L380 318 Q348 286 296 282 L204 278 Z" fill="rgba(245,158,11,0.34)" stroke="#FFDA4D" stroke-width="3.2"/>
        <!-- Cupped Right Hand silhouette inside bell -->
        <path d="M358 292 C338 288 326 276 326 260 C326 244 338 236 352 240 C362 244 366 254 366 268 C366 282 366 292 358 292 Z" fill="#FDE68A" stroke="#78350F" stroke-width="2.5"/>
        <text x="272" y="268" text-anchor="middle" fill="#FFFDF7" font-size="15" font-weight="900">ベルの中</text>
        <rect x="292" y="292" width="110" height="26" rx="13" fill="#F472B6"/>
        <text x="347" y="310" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">右手を挿入！</text>

        <!-- Warm glowing sound waves radiating out -->
        ${[0, 1, 2].map(k => {
          const p = (lt * 0.9 + k * 0.33) % 1;
          const rx = 18 + p * 66;
          return `<path d="M${(386 + p * 54).toFixed(1)} ${(262 - rx * 0.7).toFixed(1)} Q${(408 + p * 68).toFixed(1)} 262 ${(386 + p * 54).toFixed(1)} ${(262 + rx * 0.7).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3.6" opacity="${((1 - p) * 0.9).toFixed(2)}"/>`;
        }).join('')}

        <text x="498" y="242" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">温かい音色へ！</text>
        <text x="498" y="272" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="800">木管と金管をつなぐ</text>
        <text x="498" y="296" text-anchor="middle" fill="#F9A8D4" font-size="15" font-weight="800">柔らかい響きと音程</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">長い管を丸く折り畳み、右手で響きを優しく整える！</text>
    </svg>`;
  });

  // 4. Piano String Tension 20 Tons: Grand piano cast-iron harp frame holding ~230 strings = 2 full-size buses!
  window.registerScene('piano_tension_20tons', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.0);
    const dashOff = (-(lt * 38) % 24).toFixed(1);

    // Draw fan of steel strings inside grand piano harp
    let strings = '';
    for (let i = 0; i < 16; i++) {
      const x1 = 56 + i * 11.5;
      const x2 = 76 + i * 10.2;
      const y2 = 64 + (i < 6 ? i * 5 : 30 + (i - 6) * 14);
      const isBass = i < 4;
      strings += `<line x1="${x1.toFixed(1)}" y1="274" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isBass ? '#FB923C' : '#E2E8F0'}" stroke-width="${isBass ? 2.4 : 1.5}" opacity="0.88"/>`;
    }

    // Helper for stylized full-size bus silhouette
    function busSvg(x, y, col) {
      return `<g transform="translate(${x},${y})">
        <rect x="0" y="8" width="166" height="58" rx="10" fill="${col}" stroke="#FFFDF7" stroke-width="2.5"/>
        <rect x="12" y="18" width="26" height="20" rx="4" fill="#0F172A"/>
        <rect x="44" y="18" width="26" height="20" rx="4" fill="#0F172A"/>
        <rect x="76" y="18" width="26" height="20" rx="4" fill="#0F172A"/>
        <rect x="108" y="18" width="26" height="20" rx="4" fill="#0F172A"/>
        <rect x="140" y="18" width="18" height="26" rx="3" fill="#38BDF8"/>
        <circle cx="36" cy="68" r="11" fill="#1E293B" stroke="#CBD5E1" stroke-width="3"/>
        <circle cx="130" cy="68" r="11" fill="#1E293B" stroke="#CBD5E1" stroke-width="3"/>
        <text x="74" y="57" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">大型バス 10t</text>
      </g>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#160D28" stroke="#FB923C" stroke-width="2.8"/>

      <!-- Left: Grand Piano Harp & 230 Taut Strings -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <path d="M40 286 V100 C40 46 118 32 152 66 C182 96 176 144 212 172 C240 194 252 216 252 286 Z" fill="#2A1845" stroke="#FFDA4D" stroke-width="4"/>
        <!-- Golden cast-iron frame struts -->
        <path d="M52 276 V102 C52 58 116 46 144 74 C168 98 164 146 202 176 C226 196 238 214 238 276 Z" fill="rgba(245,158,11,0.22)" stroke="#F59E0B" stroke-width="3"/>
        ${strings}
        <!-- Keyboard edge at bottom -->
        <rect x="44" y="278" width="204" height="22" rx="4" fill="#FFFDF7" stroke="#24231F" stroke-width="2.4"/>
        <!-- Animated opposing tension arrows -->
        <line x1="142" y1="118" x2="142" y2="246" stroke="#FB7185" stroke-width="5" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" opacity="${pulse.toFixed(2)}"/>
        <polygon points="142,108 132,126 152,126" fill="#FB7185"/>
        <polygon points="142,256 132,238 152,238" fill="#FB7185"/>

        <rect x="34" y="308" width="224" height="28" rx="14" fill="#0F172A" stroke="#FFDA4D" stroke-width="2"/>
        <text x="146" y="327" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">鋼鉄の弦 約230本 × 約85kg</text>
      </g>

      <!-- Center Equals Badge -->
      <g opacity="${b1.toFixed(3)}">
        <circle cx="300" cy="182" r="24" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="300" y="191" text-anchor="middle" fill="#24231F" font-size="26" font-weight="900">＝</text>
      </g>

      <!-- Right: 2 Full-Size Buses (~20 Tons) -->
      <g opacity="${b1.toFixed(3)}" transform="translate(${((1 - b1) * 18).toFixed(1)},0)">
        <rect x="340" y="34" width="228" height="296" rx="18" fill="rgba(251,146,60,0.14)" stroke="#FB923C" stroke-width="3"/>
        <text x="454" y="68" text-anchor="middle" fill="#FFDA4D" font-size="28" font-weight="900">総張力 約20トン</text>
        <text x="454" y="94" text-anchor="middle" fill="#FDE68A" font-size="15.5" font-weight="800">なんと大型バス2台分！</text>
        ${busSvg(371, 112, '#38BDF8')}
        ${busSvg(371, 206, '#FFDA4D')}
        <text x="454" y="314" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">頑丈な鋳鉄フレームが支える</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">88鍵の中身は、約20トンに耐える「超ハイテクな力持ち」</text>
    </svg>`;
  });

  // 5. Violin Soundpost Cutaway: Glue-free wooden soundpost wedged purely by string pressure; topples if all strings removed!
  window.registerScene('violin_soundpost_cutaway', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 5.2);
    const fallAng = (easeOutCubic(b1) * 66 + Math.sin(lt * 4) * 2 * b1).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#190E24" stroke="#FB923C" stroke-width="2.8"/>

      <!-- Left/Main: Violin Body Cross-Section (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="26" y="28" width="346" height="304" rx="18" fill="rgba(251,146,60,0.09)" stroke="#F59E0B" stroke-width="2.4"/>
        <text x="199" y="56" text-anchor="middle" fill="#FFDA4D" font-size="18" font-weight="900">ヴァイオリン内部の断面図</text>

        <!-- 4 taut strings across bridge -->
        <line x1="48" y1="116" x2="196" y2="96" stroke="#E2E8F0" stroke-width="3.2"/>
        <line x1="196" y1="96" x2="348" y2="116" stroke="#E2E8F0" stroke-width="3.2"/>
        <text x="108" y="92" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="900">4本の弦の張力</text>

        <!-- Downward pressure arrows onto bridge -->
        <line x1="196" y1="64" x2="196" y2="90" stroke="#FFDA4D" stroke-width="4.5" opacity="${pulse.toFixed(2)}"/>
        <polygon points="196,95 188,82 204,82" fill="#FFDA4D"/>

        <!-- Carved wooden bridge (駒) -->
        <polygon points="178,144 186,98 206,98 214,144" fill="#FDE68A" stroke="#78350F" stroke-width="2.4"/>
        <text x="234" y="124" fill="#FDE68A" font-size="14" font-weight="900">駒</text>

        <!-- Arched Spruce Top Plate (表板) -->
        <path d="M46 164 Q199 130 352 164 L352 178 Q199 144 46 178 Z" fill="#D97706" stroke="#FEF08A" stroke-width="2"/>
        <text x="86" y="168" fill="#FFFDF7" font-size="14" font-weight="900">表板</text>

        <!-- Violin hollow resonance chamber -->
        <path d="M52 178 Q199 146 346 178 V256 Q199 286 52 256 Z" fill="#1E1128"/>
        <!-- Arched Maple Back Plate (裏板) -->
        <path d="M46 256 Q199 288 352 256 L352 270 Q199 302 46 270 Z" fill="#B45309" stroke="#FDBA74" stroke-width="2"/>
        <text x="86" y="274" fill="#FFFDF7" font-size="14" font-weight="900">裏板</text>

        <!-- Sound ripples radiating through soundpost -->
        <circle cx="218" cy="214" r="${(26 + (lt * 26) % 32).toFixed(1)}" fill="none" stroke="#38BDF8" stroke-width="2.2" opacity="${(1 - ((lt * 26) % 32) / 32).toFixed(2)}"/>

        <!-- THE SOUNDPOST (魂柱): Glue-free spruce cylinder wedged tightly! -->
        <rect x="210" y="162" width="16" height="106" rx="4" fill="#FFDA4D" stroke="#78350F" stroke-width="2.6"/>
        <!-- Pressure squeeze arrows top & bottom -->
        <polygon points="218,162 211,150 225,150" fill="#FB7185"/>
        <polygon points="218,268 211,280 225,280" fill="#FB7185"/>

        <rect x="236" y="186" width="124" height="58" rx="12" fill="rgba(15,23,42,0.92)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="298" y="210" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">魂柱（こんちゅう）</text>
        <text x="298" y="232" text-anchor="middle" fill="#34D399" font-size="14" font-weight="900">接着剤ゼロ！</text>
        <text x="199" y="316" text-anchor="middle" fill="#E2E8F0" font-size="15" font-weight="800">弦の圧力だけで絶妙に挟まって直立</text>
      </g>

      <!-- Right Panel (Beat 1): All 4 strings removed -> Soundpost topples! -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="386" y="28" width="188" height="304" rx="18" fill="rgba(244,63,94,0.16)" stroke="#FB7185" stroke-width="3"/>
        <rect x="404" y="42" width="152" height="30" rx="15" fill="#FB7185"/>
        <text x="480" y="62" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">弦を全部外すと…</text>

        <!-- Crossed-out loose strings -->
        <line x1="406" y1="108" x2="554" y2="108" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="6 5"/>
        <text x="480" y="98" text-anchor="middle" fill="#FDA4AF" font-size="14" font-weight="900">圧力ゼロ！</text>

        <!-- Cutaway cavity with toppling soundpost -->
        <rect x="404" y="130" width="152" height="122" rx="12" fill="#140A1E" stroke="#F59E0B" stroke-width="2.2"/>
        <g transform="translate(466,242) rotate(${fallAng})">
          <rect x="-7" y="-92" width="14" height="92" rx="4" fill="#FFDA4D" stroke="#78350F" stroke-width="2.2"/>
        </g>
        <text x="518" y="176" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">コロン!</text>

        <text x="480" y="284" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">中で倒れてしまう</text>
        <text x="480" y="312" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">弦は1本ずつ交換！</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">接着剤を使わず「圧力で挟むだけ」がヴァイオリンの常識！</text>
    </svg>`;
  });

  // 6. Horagai vs Saxophone Acoustic Physics: Lip vibration (Brass) vs Wooden Reed / Air Eddy (Woodwind)
  window.registerScene('horagai_vs_sax_physics', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const buzz = Math.sin(lt * 26) * 3.5;
    const reedFlex = Math.sin(lt * 22) * 5;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- LEFT CARD: Horagai (Shell -> Brass via vibrating lips) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="18" width="272" height="316" rx="22" fill="#221238" stroke="#FB923C" stroke-width="3.2"/>
        <rect x="50" y="32" width="204" height="34" rx="17" fill="#FB923C"/>
        <text x="152" y="55" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">法螺貝（素材：貝殻）</text>

        <!-- Vibrating lips on left feeding spiral conch shell -->
        <g transform="translate(46,144)">
          <path d="M0 -14 Q16 ${(-8 + buzz).toFixed(1)} 28 0 Q16 ${(8 - buzz).toFixed(1)} 0 14" fill="#FB7185" stroke="#FFF" stroke-width="2"/>
          <text x="14" y="36" text-anchor="middle" fill="#FDA4AF" font-size="13.5" font-weight="900">唇が振動!</text>
        </g>
        <!-- Spiral Conch Shell Illustration -->
        <g transform="translate(172,146)">
          <path d="M-86 0 L-54 -16 C-26 -42 30 -44 64 -18 C82 -4 84 22 62 36 C32 54 -28 46 -56 18 L-86 4 Z" fill="#FFF1E6" stroke="#C2410C" stroke-width="3"/>
          <path d="M-36 -22 Q-12 0 -36 24 M-8 -30 Q20 0 -8 32 M26 -30 Q52 2 22 36" fill="none" stroke="#EA580C" stroke-width="3" opacity="0.72"/>
          <!-- Golden vibration waves spiraling through shell -->
          <path d="M-74 0 Q-54 ${(-10 + buzz * 1.5).toFixed(1)} -34 0 T6 0 T46 0" fill="none" stroke="#FFDA4D" stroke-width="3.5"/>
        </g>

        <rect x="34" y="218" width="236" height="52" rx="14" fill="rgba(15,23,42,0.86)" stroke="#FFDA4D" stroke-width="2.2"/>
        <text x="152" y="241" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">発音：唇を直接震わせる</text>
        <text x="152" y="262" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">トランペットと同じ原理！</text>

        <rect x="52" y="284" width="200" height="36" rx="18" fill="#FFDA4D"/>
        <text x="152" y="308" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">分類 ＝ 金管楽器！</text>
      </g>

      <!-- RIGHT CARD: Saxophone & Flute (Metal -> Woodwind via wooden reed / air eddy) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="312" y="18" width="272" height="316" rx="22" fill="#12213B" stroke="#38BDF8" stroke-width="3.2"/>
        <rect x="346" y="32" width="204" height="34" rx="17" fill="#38BDF8"/>
        <text x="448" y="55" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">サックス（素材：金属）</text>

        <!-- Saxophone mouthpiece + flexing wooden reed -->
        <g transform="translate(344,126)">
          <!-- Dark mouthpiece -->
          <path d="M10 12 L84 -10 L106 8 L96 34 L12 24 Z" fill="#1E293B" stroke="#CBD5E1" stroke-width="2.4"/>
          <!-- Vibrating wooden reed attached underneath -->
          <line x1="94" y1="30" x2="12" y2="${(28 + reedFlex).toFixed(1)}" stroke="#D97706" stroke-width="6.5" stroke-linecap="round"/>
          <!-- Golden metal sax neck curving right -->
          <path d="M102 2 Q156 12 174 52 L198 42 Q178 -10 112 -18 Z" fill="#F59E0B" stroke="#FEF08A" stroke-width="2.4"/>
          <text x="58" y="58" text-anchor="middle" fill="#FDE68A" font-size="14.5" font-weight="900">1枚の木のリードが振動!</text>
        </g>

        <!-- Flute bonus callout -->
        <rect x="330" y="218" width="236" height="52" rx="14" fill="rgba(15,23,42,0.86)" stroke="#34D399" stroke-width="2.2"/>
        <text x="448" y="241" text-anchor="middle" fill="#34D399" font-size="16" font-weight="900">フルートも唇は震わせない</text>
        <text x="448" y="262" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="800">空気の渦＋元木製の歴史</text>

        <rect x="348" y="284" width="200" height="36" rx="18" fill="#34D399"/>
        <text x="448" y="308" text-anchor="middle" fill="#0F172A" font-size="18.5" font-weight="900">分類 ＝ 木管楽器！</text>
      </g>

      <!-- Center VS Emblem -->
      <circle cx="300" cy="172" r="24" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
      <text x="300" y="180" text-anchor="middle" fill="#24231F" font-size="18" font-weight="900">原理</text>

      <rect x="16" y="348" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="376" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">分類のルールは「金属か木か」ではなく「発音の仕組み」！</text>
    </svg>`;
  });

  // 7. Haydn's Farewell Symphony: Orchestra candles extinguish one by one until ONLY 2 violinists remain!
  window.registerScene('haydn_farewell_candles', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Progress 0..1 drives extinguishing of outer 5 musicians while center 2 remain lit!
    const extinguishProg = clamp(b0 * 0.45 + b1 * 0.65, 0, 1);

    // 7 orchestra seats: indices 0,1,2,3,4 leave sequentially; indices 5,6 are the final 2 violinists!
    const seats = [
      { x: 86,  y: 238, leaveAt: 0.12, label: 'ホルン' },
      { x: 514, y: 238, leaveAt: 0.28, label: 'オーボエ' },
      { x: 152, y: 204, leaveAt: 0.44, label: 'チェロ' },
      { x: 448, y: 204, leaveAt: 0.60, label: 'コントラ' },
      { x: 214, y: 266, leaveAt: 0.76, label: 'ヴィオラ' },
      { x: 266, y: 232, leaveAt: 9.9,  label: 'Vn①' },
      { x: 334, y: 232, leaveAt: 9.9,  label: 'Vn②' },
    ];

    let seatsSvg = '';
    seats.forEach((s, i) => {
      const isFinalTwo = s.leaveAt > 5;
      const gone = isFinalTwo ? 0 : clamp((extinguishProg - s.leaveAt) / 0.16, 0, 1);
      const lit = 1 - gone;
      const flick = Math.sin(lt * 8.5 + i * 1.9) * 2.4;
      const smokeY = (gone * 28 + (lt * 16) % 14).toFixed(1);

      seatsSvg += `<g transform="translate(${s.x},${s.y})">
        <!-- Music stand -->
        <line x1="0" y1="8" x2="0" y2="52" stroke="#94A3B8" stroke-width="3"/>
        <rect x="-18" y="-4" width="36" height="16" rx="3" fill="#475569" stroke="#CBD5E1" stroke-width="1.5"/>
        <!-- Musician silhouette fading as they walk away -->
        <g opacity="${(0.18 + 0.82 * lit).toFixed(2)}" transform="translate(${(gone * (s.x < 300 ? -24 : 24)).toFixed(1)},0)">
          <circle cx="0" cy="-34" r="10" fill="${isFinalTwo ? '#FFDA4D' : '#CBD5E1'}"/>
          <path d="M-14 -4 C-14 -22 14 -22 14 -4 Z" fill="${isFinalTwo ? '#F472B6' : '#64748B'}"/>
        </g>
        <!-- Wax candle on stand -->
        <rect x="-4" y="-22" width="8" height="18" rx="2" fill="#FFFDF7" stroke="#94A3B8" stroke-width="1"/>
        <!-- Glowing candle flame & halo when lit -->
        ${lit > 0.08 ? `<g opacity="${lit.toFixed(2)}">
          <circle cx="0" cy="-30" r="${(26 + flick).toFixed(1)}" fill="#FFDA4D" opacity="${(isFinalTwo ? 0.28 : 0.18)}"/>
          <path d="M0 ${(-42 - flick * 0.6).toFixed(1)} Q8 -30 0 -22 Q-8 -30 0 ${(-42 - flick * 0.6).toFixed(1)} Z" fill="#FB923C"/>
          <path d="M0 -36 Q4 -29 0 -23 Q-4 -29 0 -36 Z" fill="#FEF08A"/>
        </g>` : ''}
        <!-- Rising smoke wisp after candle blown out -->
        ${gone > 0.15 ? `<path d="M0 -24 Q${(Math.sin(lt * 4 + i) * 7).toFixed(1)} -42 0 ${(-24 - Number(smokeY)).toFixed(1)}" fill="none" stroke="#94A3B8" stroke-width="2.2" opacity="${((1 - gone * 0.4) * 0.65).toFixed(2)}"/>` : ''}
        <text x="0" y="68" text-anchor="middle" fill="${isFinalTwo ? '#FFDA4D' : '#94A3B8'}" font-size="13" font-weight="900">${isFinalTwo ? s.label : (gone > 0.6 ? '退場' : s.label)}</text>
      </g>`;
    });

    // Floating gentle musical notes from the final 2 violinists
    const noteY = (Math.sin(lt * 3.0) * 6).toFixed(1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="haydnSpot" cx="50%" cy="58%" r="44%">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="${(0.24 * (0.4 + 0.6 * b1)).toFixed(2)}"/>
          <stop offset="100%" stop-color="#0B0718" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#0F091E" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- Baroque palace stage arch & floor -->
      <path d="M36 160 Q300 40 564 160" fill="none" stroke="rgba(255,218,77,0.22)" stroke-width="3"/>
      <ellipse cx="300" cy="296" rx="258" ry="42" fill="#23163D" stroke="rgba(244,114,182,0.35)" stroke-width="2"/>
      <rect x="16" y="16" width="568" height="330" rx="20" fill="url(#haydnSpot)"/>

      <!-- Top status narrative pills -->
      <rect x="34" y="30" width="234" height="44" rx="14" fill="rgba(15,23,42,0.9)" stroke="#FB923C" stroke-width="2.4" opacity="${b0.toFixed(3)}"/>
      <text x="151" y="58" text-anchor="middle" fill="#FDBA74" font-size="16" font-weight="900">1人ずつろうそくを消して退場</text>

      <g opacity="${b1.toFixed(3)}">
        <rect x="316" y="30" width="250" height="44" rx="14" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="441" y="58" text-anchor="middle" fill="#FFDA4D" font-size="16" font-weight="900">最後はヴァイオリン2人だけ！</text>
      </g>

      <!-- Orchestra seats & candles -->
      ${seatsSvg}

      <!-- Floating soft notes above final 2 violinists on Beat 1 -->
      <g opacity="${b1.toFixed(3)}" transform="translate(300,${(142 + Number(noteY)).toFixed(1)})">
        <text x="-24" y="0" fill="#FFDA4D" font-size="24" font-weight="900">♪</text>
        <text x="16" y="-12" fill="#F472B6" font-size="22" font-weight="900">♫</text>
        <rect x="-78" y="-44" width="156" height="26" rx="13" fill="rgba(15,23,42,0.9)" stroke="#FFDA4D" stroke-width="1.8"/>
        <text x="0" y="-26" text-anchor="middle" fill="#FFFDF7" font-size="13.5" font-weight="900">弱音器で静かに終演</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">暗闇と静寂で「帰りたい」を伝えたハイドンの名演出！</text>
    </svg>`;
  });

  // 8. Franklin's Glass Armonica: Horizontal spinning spindle with nested color-coded glass bowls + foot treadle
  window.registerScene('music_glass_armonica_spin', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const spinBand = ((lt * 48) % 28);
    const pedalTilt = Math.sin(lt * 4.6) * 12;

    // 11 visible nested bowls representing the 37 color-coded glass bowls (left=large bass, right=small treble)
    const rimColors = ['#EF4444', '#FB923C', '#FFDA4D', '#34D399', '#38BDF8', '#818CF8', '#F472B6', '#EF4444', '#FB923C', '#FFDA4D', '#34D399'];
    let bowlsSvg = '';
    for (let i = 0; i < 11; i++) {
      const x = 98 + i * 36;
      const ry = 66 - i * 3.6;
      const rx = 20 - i * 0.7;
      const col = rimColors[i];
      bowlsSvg += `<g>
        <ellipse cx="${x}" cy="176" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="rgba(186,230,253,0.22)" stroke="${col}" stroke-width="3.2"/>
        <path d="M${(x - rx * 0.5).toFixed(1)} ${(176 - ry * 0.65 + (spinBand % 16)).toFixed(1)} Q${x} ${(176 - ry * 0.45 + (spinBand % 16)).toFixed(1)} ${(x + rx * 0.4).toFixed(1)} ${(176 - ry * 0.6 + (spinBand % 16)).toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.65"/>
      </g>`;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#130E29" stroke="#38BDF8" stroke-width="2.8"/>

      <!-- Wooden stand & horizontal iron spindle -->
      <rect x="48" y="114" width="18" height="176" rx="5" fill="#92400E" stroke="#FDE68A" stroke-width="2"/>
      <rect x="534" y="114" width="18" height="176" rx="5" fill="#92400E" stroke="#FDE68A" stroke-width="2"/>
      <rect x="44" y="258" width="512" height="22" rx="8" fill="#78350F" stroke="#F59E0B" stroke-width="2"/>
      <!-- Spinning horizontal iron shaft -->
      <line x1="56" y1="176" x2="544" y2="176" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>

      <!-- Nested Glass Bowls -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        ${bowlsSvg}
        <text x="108" y="88" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">大きい器＝低音</text>
        <text x="482" y="102" text-anchor="middle" fill="#F9A8D4" font-size="14.5" font-weight="900">小さい器＝高音</text>
      </g>

      <!-- Foot treadle rocking at bottom -->
      <g transform="translate(172,306) rotate(${pedalTilt.toFixed(1)})">
        <rect x="-46" y="-8" width="92" height="16" rx="6" fill="#D97706" stroke="#FEF08A" stroke-width="2"/>
      </g>
      <text x="298" y="314" text-anchor="middle" fill="#FDE68A" font-size="15.5" font-weight="900">足踏みペダルで横軸を回転！</text>

      <!-- Beat 1: Wet fingertips touching rims & ethereal sound rings -->
      <g opacity="${b1.toFixed(3)}">
        <!-- Left & right wet fingertips -->
        <circle cx="206" cy="116" r="10" fill="#FDE68A" stroke="#38BDF8" stroke-width="3"/>
        <circle cx="386" cy="134" r="10" fill="#FDE68A" stroke="#F472B6" stroke-width="3"/>
        <!-- Expanding ethereal rings -->
        <circle cx="206" cy="116" r="${(14 + (lt * 34) % 34).toFixed(1)}" fill="none" stroke="#38BDF8" stroke-width="2.6" opacity="${(1 - ((lt * 34) % 34) / 34).toFixed(2)}"/>
        <circle cx="386" cy="134" r="${(14 + ((lt * 34 + 17) % 34)).toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="2.6" opacity="${(1 - ((lt * 34 + 17) % 34) / 34).toFixed(2)}"/>

        <rect x="174" y="34" width="252" height="38" rx="19" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="2.4"/>
        <text x="300" y="59" text-anchor="middle" fill="#FFFFFF" font-size="16.5" font-weight="900">濡れた両指で和音を奏でる！</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">37個の色分けガラス器を横軸に通した画期的デザイン！</text>
    </svg>`;
  });

  // 9. Phonautograph (1857): Mechanical acoustic horn -> vibrating needle -> etching white waveform on soot-blackened drum
  window.registerScene('music_phonautograph_drum', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const needleY = Math.sin(lt * 15) * 14;

    // Live etched white waveform scrolling right across soot drum (x=312..536)
    let traceD = '';
    const traceLen = 224 * b1;
    for (let dx = 0; dx <= traceLen; dx += 5) {
      const x = 312 + dx;
      const y = 186 + Math.sin(lt * 15 - dx * 0.14) * (14 * Math.sin(dx * 0.04 + 0.8) + 6);
      traceD += (dx === 0 ? 'M' : 'L') + `${x.toFixed(1)},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#170E29" stroke="#FFDA4D" stroke-width="2.8"/>

      <!-- Top Zero-Electricity Badge -->
      <rect x="166" y="28" width="268" height="34" rx="17" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2.2"/>
      <text x="300" y="51" text-anchor="middle" fill="#7DD3FC" font-size="16" font-weight="900">電気いらず・純機械式メカニズム</text>

      <!-- Beat 0: Voice waves + Vintage Brass Horn + Vibrating Membrane + Stylus Needle -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <!-- Incoming voice arcs -->
        ${[0, 1, 2].map(k => {
          const p = (lt * 1.1 + k * 0.33) % 1;
          return `<path d="M${(46 + p * 34).toFixed(1)} ${(166 - p * 12).toFixed(1)} Q${(58 + p * 34).toFixed(1)} 186 ${(46 + p * 34).toFixed(1)} ${(206 + p * 12).toFixed(1)}" fill="none" stroke="#F472B6" stroke-width="3.4" opacity="${(1 - p).toFixed(2)}"/>`;
        }).join('')}
        <text x="64" y="138" text-anchor="middle" fill="#F9A8D4" font-size="15.5" font-weight="900">声の振動</text>

        <!-- Acoustic Horn -->
        <path d="M88 124 L232 162 V210 L88 248 Q74 186 88 124 Z" fill="#B45309" stroke="#FFDA4D" stroke-width="3"/>
        <ellipse cx="88" cy="186" rx="12" ry="62" fill="#78350F" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="158" y="192" text-anchor="middle" fill="#FFFDF7" font-size="16" font-weight="900">ホーン</text>

        <!-- Vibrating diaphragm & stylus needle -->
        <line x1="234" y1="158" x2="234" y2="214" stroke="#38BDF8" stroke-width="5"/>
        <line x1="234" y1="186" x2="312" y2="${(186 + needleY).toFixed(1)}" stroke="#FFDA4D" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="312" cy="${(186 + needleY).toFixed(1)}" r="5.5" fill="#FFFFFF" stroke="#FB7185" stroke-width="2"/>
        <text x="268" y="246" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">針が振動</text>
      </g>

      <!-- Beat 1: Rotating Soot-Blackened Paper Drum + White Etched Waveform -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="304" y="102" width="244" height="168" rx="18" fill="#090B12" stroke="#94A3B8" stroke-width="3.2"/>
        <!-- Subtle rotating cylinder stripes -->
        ${[0, 1, 2, 3].map(k => {
          const sy = 114 + ((k * 42 + lt * 34) % 146);
          return `<line x1="312" y1="${sy.toFixed(1)}" x2="540" y2="${sy.toFixed(1)}" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>`;
        }).join('')}
        <!-- Glowing white etched sound waveform -->
        ${traceD ? `<path d="${traceD}" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>` : ''}

        <rect x="330" y="280" width="194" height="44" rx="14" fill="rgba(255,255,255,0.1)" stroke="#FFFFFF" stroke-width="2"/>
        <text x="427" y="300" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="900">煤を塗った黒い紙</text>
        <text x="427" y="318" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="800">音波を白い線で記録！</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">電気なしで「音波を紙に刻む」世界最古の録音技術！</text>
    </svg>`;
  });

  // 10. Tritone Octave Split: 12-semitone keyboard split cleanly in half (6 semitones F <-> B) with clashing tension wave
  window.registerScene('music_tritone_octave_split', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const pulse = 0.65 + 0.35 * Math.sin(lt * 6.5);

    // 13 chromatic step blocks (0=C .. 5=F .. 11=B .. 12=C')
    const notes = ['ド', 'C#', 'レ', 'D#', 'ミ', 'ファ', 'F#', 'ソ', 'G#', 'ラ', 'A#', 'シ', 'ド'];
    let keysSvg = '';
    for (let i = 0; i < 13; i++) {
      const x = 34 + i * 41;
      const isF = i === 5;
      const isB = i === 11;
      const isSharp = notes[i].includes('#');
      const fill = (isF || isB) ? '#FB7185' : (isSharp ? '#1E293B' : '#FFFDF7');
      const txtCol = (isF || isB) ? '#FFFFFF' : (isSharp ? '#94A3B8' : '#0F172A');
      keysSvg += `<rect x="${x}" y="102" width="37" height="72" rx="6" fill="${fill}" stroke="${(isF || isB) ? '#FFDA4D' : '#475569'}" stroke-width="${(isF || isB) ? 3.2 : 1.5}"/>
        <text x="${x + 18.5}" y="156" text-anchor="middle" fill="${txtCol}" font-size="${isSharp ? 11.5 : 14}" font-weight="900">${notes[i]}</text>`;
    }

    // Clashing dissonant beat wave on Beat 1
    let clashD = '';
    for (let x = 52; x <= 548; x += 5) {
      const w1 = Math.sin(x * 0.055 - lt * 7);
      const w2 = Math.sin(x * 0.078 - lt * 9.9); // ~sqrt(2) ratio = tritone!
      const y = 276 + (w1 + w2) * 18;
      clashD += (x === 52 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#1A0B24" stroke="#FB7185" stroke-width="2.8"/>

      <!-- Octave bracket 0..12 -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M52 94 V78 H544 V94" fill="none" stroke="#38BDF8" stroke-width="2.8"/>
        <rect x="190" y="64" width="220" height="28" rx="14" fill="#0284C7"/>
        <text x="300" y="83" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">1オクターブ ＝ 半音12個</text>
      </g>

      <!-- 13-step chromatic keyboard strip -->
      ${keysSvg}

      <!-- 6-semitone Exact Halfway Arc between F (index 5, x=257) and B (index 11, x=503) -->
      <g opacity="${b0.toFixed(3)}">
        <path d="M257 178 Q380 226 503 178" fill="none" stroke="#FFDA4D" stroke-width="4.5" opacity="${pulse.toFixed(2)}"/>
        <rect x="282" y="184" width="196" height="32" rx="16" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
        <text x="380" y="206" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">ちょうど半分：半音6個！</text>
      </g>

      <!-- Beat 1: Clashing Dissonant Waveform Box -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="34" y="232" width="532" height="100" rx="16" fill="rgba(251,113,133,0.14)" stroke="#FB7185" stroke-width="2.6"/>
        <text x="52" y="258" fill="#FDA4AF" font-size="15.5" font-weight="900">ファ × シ の合成波（周波数比 1 : √2）</text>
        <text x="548" y="258" text-anchor="end" fill="#FFDA4D" font-size="15.5" font-weight="900">強い不安定さ・緊張感！</text>
        <path d="${clashD}" fill="none" stroke="#FB7185" stroke-width="4" stroke-linecap="round"/>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">上下どちらにも着地できない宙ぶらりんの響き＝音楽の悪魔</text>
    </svg>`;
  });

  // 11. Beethoven Eroica Scratched Cover: 1804 manuscript title page with furious animated scratching tearing a hole!
  window.registerScene('music_eroica_scratched_cover', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Animated scratch strokes across "Bonaparte"
    const scratchProg = easeInOutCubic(b1);
    const scratchPaths = [
      'M192 206 L408 192',
      'M404 208 L196 196',
      'M198 188 L402 214',
      'M398 186 L202 216',
      'M190 200 L410 202',
      'M214 184 L388 218',
    ];
    const numStrokes = Math.floor(scratchProg * scratchPaths.length);
    const quillX = 200 + ((lt * 340) % 190);
    const quillY = 198 + Math.sin(lt * 28) * 10;

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#1C1022" stroke="#F59E0B" stroke-width="2.8"/>

      <!-- Archival Vienna Display Plaque -->
      <rect x="136" y="30" width="328" height="302" rx="10" fill="#FDE68A" stroke="#78350F" stroke-width="4" opacity="${(0.25 + 0.75 * b0).toFixed(3)}"/>
      <rect x="150" y="44" width="300" height="274" rx="6" fill="none" stroke="#92400E" stroke-width="1.8" stroke-dasharray="6 4"/>

      <!-- 1804 Title Page Typography -->
      <text x="300" y="88" text-anchor="middle" fill="#451A03" font-size="25" font-weight="900">Sinfonia Grande</text>
      <text x="300" y="122" text-anchor="middle" fill="#78350F" font-size="16" font-weight="800">intitolata</text>

      <!-- Target Name: Bonaparte -->
      <text x="300" y="210" text-anchor="middle" fill="#1C1917" font-size="38" font-weight="900" letter-spacing="0.06em">Bonaparte</text>

      <!-- Furious Scratching & Torn Hole in Parchment on Beat 1! -->
      <g opacity="${b1.toFixed(3)}">
        ${scratchPaths.slice(0, Math.max(1, numStrokes)).map(d =>
          `<path d="${d}" stroke="#1E1B2E" stroke-width="8.5" stroke-linecap="round"/>`
        ).join('')}
        ${scratchProg > 0.55 ? `<path d="M254 190 L292 184 L334 192 L346 208 L314 218 L268 214 L244 202 Z" fill="#1C1022" stroke="#DC2626" stroke-width="2.8"/>` : ''}
        ${scratchProg > 0.05 && scratchProg < 0.98 ? `<g transform="translate(${quillX.toFixed(1)},${quillY.toFixed(1)}) rotate(-32)">
          <path d="M0 0 L48 -38 Q62 -28 24 0 Z" fill="#FFFDF7" stroke="#24231F" stroke-width="2"/>
          <line x1="0" y1="0" x2="18" y2="-14" stroke="#DC2626" stroke-width="3"/>
        </g>` : ''}
      </g>

      <text x="300" y="268" text-anchor="middle" fill="#451A03" font-size="16" font-weight="800">del Sigr. Louis van Beethoven</text>
      <text x="300" y="296" text-anchor="middle" fill="#92400E" font-size="14" font-weight="900">1804年・ウィーン現存の表紙</text>

      <!-- Side Callout Badges -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="24" y="106" width="102" height="64" rx="14" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="75" y="132" text-anchor="middle" fill="#7DD3FC" font-size="13.5" font-weight="900">当初は献呈</text>
        <text x="75" y="156" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="900">英雄の名</text>
      </g>
      <g opacity="${b1.toFixed(3)}">
        <rect x="472" y="156" width="104" height="86" rx="14" fill="rgba(220,38,38,0.25)" stroke="#FB7185" stroke-width="2.6"/>
        <text x="524" y="184" text-anchor="middle" fill="#FDA4AF" font-size="14" font-weight="900">紙に穴！</text>
        <text x="524" y="208" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">すさまじい</text>
        <text x="524" y="230" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">筆圧の怒り</text>
      </g>

      <rect x="24" y="346" width="552" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="373" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">現存する楽譜に今も残る、裏切られた巨匠の激怒の跡！</text>
    </svg>`;
  });

  // 12. Liszt Stage Acoustics: Old piano placement (back to crowd, lid off-axis) vs Liszt sideways placement (profile + sound reflection!)
  window.registerScene('music_liszt_stage_acoustics', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);

    // Audience seat rows helper
    function seatsRow(x0, y0) {
      let s = '';
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 6; c++) {
          s += `<circle cx="${x0 + c * 36}" cy="${y0 + r * 24}" r="9" fill="#334155" stroke="#94A3B8" stroke-width="1.5"/>`;
        }
      }
      return s;
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- LEFT: Old Placement (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="18" width="272" height="316" rx="22" fill="#181228" stroke="#94A3B8" stroke-width="2.8"/>
        <rect x="62" y="32" width="180" height="32" rx="16" fill="#64748B"/>
        <text x="152" y="54" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">昔のピアノ配置</text>

        <!-- Vertical Piano facing away from audience -->
        <path d="M126 92 H178 V186 H126 Z" fill="#0F172A" stroke="#CBD5E1" stroke-width="2.6"/>
        <rect x="130" y="172" width="44" height="10" fill="#FFFDF7"/>
        <!-- Pianist's BACK to audience -->
        <circle cx="152" cy="204" r="11" fill="#94A3B8"/>
        <text x="152" y="138" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="900">音は奥へ</text>
        <!-- Blocked sound arrows going up/away -->
        <path d="M152 88 V72" stroke="#FB7185" stroke-width="3.5"/>
        <polygon points="152,66 144,78 160,78" fill="#FB7185"/>

        <text x="152" y="236" text-anchor="middle" fill="#FDA4AF" font-size="14.5" font-weight="900">客席に背中＆手元見えず</text>
        ${seatsRow(62, 266)}
        <text x="152" y="322" text-anchor="middle" fill="#94A3B8" font-size="14" font-weight="900">客席</text>
      </g>

      <!-- RIGHT: Liszt Sideways Revolution (Beat 1) -->
      <g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="312" y="18" width="272" height="316" rx="22" fill="#23123A" stroke="#FFDA4D" stroke-width="3.4"/>
        <rect x="352" y="32" width="192" height="32" rx="16" fill="#FFDA4D"/>
        <text x="448" y="54" text-anchor="middle" fill="#24231F" font-size="16" font-weight="900">リストの横向き革命！</text>

        <!-- Sideways Grand Piano with Open Lid reflecting sound straight down to audience! -->
        <path d="M398 92 H524 C554 92 558 148 516 156 C486 162 478 176 446 176 H398 Z" fill="#0F172A" stroke="#FFDA4D" stroke-width="3"/>
        <!-- Keyboard facing left -->
        <rect x="398" y="96" width="12" height="76" fill="#FFFDF7"/>
        <!-- Open lid reflection edge facing audience -->
        <line x1="414" y1="176" x2="536" y2="146" stroke="#38BDF8" stroke-width="4.5"/>
        <!-- Pianist in glowing profile -->
        <circle cx="372" cy="134" r="12" fill="#F472B6" stroke="#FFF" stroke-width="2"/>
        <text x="368" y="168" text-anchor="middle" fill="#F9A8D4" font-size="13" font-weight="900">横顔＆手元</text>

        <!-- Radiating golden acoustic waves straight down to audience -->
        ${[0, 1, 2].map(k => {
          const p = (lt * 0.9 + k * 0.33) % 1;
          const y = 178 + p * 64;
          const w = 36 + p * 64;
          return `<path d="M${(468 - w).toFixed(1)} ${y.toFixed(1)} Q468 ${(y + 18).toFixed(1)} ${(468 + w).toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3.6" opacity="${((1 - p) * 0.95).toFixed(2)}"/>`;
        }).join('')}

        <text x="468" y="242" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">大屋根から音が客席へ直進！</text>
        ${seatsRow(358, 266)}
        <text x="448" y="322" text-anchor="middle" fill="#FFDA4D" font-size="14" font-weight="900">熱狂する客席</text>
      </g>

      <circle cx="300" cy="176" r="24" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
      <text x="300" y="185" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">➔</text>

      <rect x="16" y="348" width="568" height="44" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="376" text-anchor="middle" fill="#24231F" font-size="18.5" font-weight="900">横顔・華麗な指さばき・音の響きを客席へ届ける大発明！</text>
    </svg>`;
  });
})();
