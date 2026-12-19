// Bespoke animated SVG scenes for category: anime
(function () {
  const { clamp, easeOutCubic, easeInOutCubic, easeOutBack, beatProg, esc } = window.SCENE_UTILS;

  // 1. 1988 Ghibli Double Feature Marquee (Totoro Light vs Grave of the Fireflies Shadow)
  window.registerScene('anm_double_feature_marquee', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const bulbs = [];
    for (let i = 0; i < 16; i++) {
      const bx = 42 + i * 34.4;
      const lit = ((Math.floor(lt * 4) + i) % 2) === 0;
      bulbs.push(`<circle cx="${bx.toFixed(1)}" cy="30" r="5" fill="${lit ? '#FFDA4D' : '#78350F'}" stroke="#FFFDF7" stroke-width="1"/>`);
    }
    const fireflies = [
      [345, 118, 1.3], [385, 152, 1.7], [435, 108, 1.1], [492, 146, 1.9],
      [538, 122, 1.4], [368, 212, 1.6], [428, 224, 1.2], [516, 204, 1.8],
      [464, 178, 1.5], [548, 174, 1.1]
    ].map(([fx, fy, sp], idx) => {
      const x = fx + Math.sin(lt * sp + idx * 1.4) * 10;
      const y = fy + Math.cos(lt * (sp * 0.8) + idx) * 8;
      const op = 0.45 + 0.55 * Math.sin(lt * 3.4 + idx * 0.9);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#FBBF24" opacity="${(op * 0.35).toFixed(2)}"/>
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="#FEF08A" opacity="${op.toFixed(2)}"/>`;
    }).join('');
    const rayShift = Math.sin(lt * 1.6) * 8;
    const pulse = 1 + 0.04 * Math.sin(lt * 4.0);

    return `<svg viewBox="0 0 600 370" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="anmTotBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="55%" stop-color="#34D399"/>
          <stop offset="100%" stop-color="#065F46"/>
        </linearGradient>
        <linearGradient id="anmFireBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0F172A"/>
          <stop offset="60%" stop-color="#1E1B4B"/>
          <stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
      </defs>

      <!-- Retro Cinema Marquee Frame -->
      <rect x="14" y="14" width="572" height="342" rx="22" fill="#18122B" stroke="#FFDA4D" stroke-width="3.6"/>
      <rect x="26" y="18" width="548" height="24" rx="10" fill="#2A1B47"/>
      ${bulbs.join('')}
      <rect x="148" y="46" width="304" height="30" rx="15" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
      <text x="300" y="67" text-anchor="middle" fill="#24231F" font-size="16.5" font-weight="900">1988.4.16 ジブリ奇跡の2本立て</text>

      <!-- Left Screen: Totoro (Light) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="28" y="88" width="262" height="208" rx="16" fill="url(#anmTotBg)" stroke="#A7F3D0" stroke-width="2.8"/>
        <!-- Sun & dappled rays -->
        <circle cx="72" cy="126" r="20" fill="#FEF08A" opacity="0.9"/>
        <polygon points="72,126 ${(132 + rayShift).toFixed(1)},296 ${(182 + rayShift).toFixed(1)},296" fill="#FEF08A" opacity="0.16"/>
        <polygon points="72,126 ${(196 - rayShift).toFixed(1)},296 ${(242 - rayShift).toFixed(1)},296" fill="#FEF08A" opacity="0.12"/>
        <!-- Forest hills -->
        <ellipse cx="110" cy="276" rx="92" ry="38" fill="#047857"/>
        <ellipse cx="222" cy="280" rx="80" ry="34" fill="#065F46"/>
        <!-- Leaf umbrella silhouette -->
        <path d="M118 192 Q158 156 198 192 Q158 184 118 192 Z" fill="#10B981" stroke="#064E3B" stroke-width="2.5"/>
        <line x1="158" y1="184" x2="158" y2="232" stroke="#064E3B" stroke-width="4" stroke-linecap="round"/>
        <rect x="44" y="242" width="230" height="44" rx="12" fill="rgba(6,78,59,0.92)" stroke="#A7F3D0" stroke-width="2"/>
        <text x="159" y="262" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">となりのトトロ</text>
        <text x="159" y="280" text-anchor="middle" fill="#A7F3D0" font-size="13" font-weight="800">光・ほのぼのした昭和の自然</text>
      </g>

      <!-- Right Screen: Grave of the Fireflies (Shadow) -->
      <g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="310" y="88" width="262" height="208" rx="16" fill="url(#anmFireBg)" stroke="#FBBF24" stroke-width="2.8"/>
        ${fireflies}
        <!-- Distant hills -->
        <path d="M310 264 Q390 238 456 260 T572 252 L572 296 L310 296 Z" fill="#1E1B4B"/>
        <!-- Glowing drops tin silhouette -->
        <rect x="424" y="170" width="34" height="46" rx="6" fill="rgba(251,191,36,0.22)" stroke="#FBBF24" stroke-width="2.5"/>
        <circle cx="441" cy="193" r="8" fill="#FEF08A" opacity="0.8"/>
        <rect x="326" y="242" width="230" height="44" rx="12" fill="rgba(15,23,42,0.92)" stroke="#FBBF24" stroke-width="2"/>
        <text x="441" y="262" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">火垂るの墓</text>
        <text x="441" y="280" text-anchor="middle" fill="#FDE68A" font-size="13" font-weight="800">影・高畑勲監督の文芸大作</text>
      </g>

      <!-- Center Dual Badge -->
      <g transform="translate(300,184) scale(${pulse.toFixed(3)})">
        <circle cx="0" cy="0" r="30" fill="#FB7185" stroke="#FFFDF7" stroke-width="3.5"/>
        <text x="0" y="-2" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">同時</text>
        <text x="0" y="14" text-anchor="middle" fill="#FFDA4D" font-size="13.5" font-weight="900">上映</text>
      </g>

      <!-- Bottom Ticket Banner -->
      <rect x="28" y="306" width="544" height="38" rx="12" fill="rgba(255,218,77,0.16)" stroke="#FFDA4D" stroke-width="2.2"/>
      <text x="300" y="331" text-anchor="middle" fill="#FFDA4D" font-size="17.5" font-weight="900">光と影の正反対な2作品が同じ日に公開された！</text>
    </svg>`;
  });

  // 2. Balus Tweet Spike Telemetry Graph (143,199 tweets/sec World Record in 2013)
  window.registerScene('balus_tweet_spike', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const spikeP = easeOutCubic(b1);
    const peakY = 304 - 226 * spikeP; // 304 -> 78
    const baseWave = Math.sin(lt * 5.0) * 3.5;

    // Build curve points: flat noisy baseline -> colossal sharp peak at x=366 -> decay
    const pts = [
      [78, 304 + baseWave * 0.4],
      [130, 302 - baseWave * 0.5],
      [184, 300 + baseWave * 0.6],
      [238, 297 - baseWave * 0.5],
      [286, 293 + baseWave * 0.4],
      [330, 286 - 10 * spikeP],
      [354, 268 - 40 * spikeP],
      [366, peakY],
      [382, 232 - 36 * spikeP],
      [414, 276 - 14 * spikeP],
      [464, 292 + baseWave * 0.5],
      [536, 298 - baseWave * 0.4],
    ];
    const lineD = 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
    const areaD = `${lineD} L536,312 L78,312 Z`;

    // Expanding shock rings at the summit when beat 1 hits
    let shockRings = '';
    if (b1 > 0.35) {
      for (let k = 0; k < 3; k++) {
        const ph = (lt * 1.15 + k * 0.33) % 1;
        const r = 10 + ph * 56;
        shockRings += `<circle cx="366" cy="${peakY.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#FFDA4D" stroke-width="3" opacity="${((1 - ph) * 0.8 * b1).toFixed(2)}"/>`;
      }
    }

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <linearGradient id="balusArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFDA4D" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.04"/>
        </linearGradient>
      </defs>

      <!-- Monitor Frame -->
      <rect x="14" y="14" width="572" height="328" rx="22" fill="#091224" stroke="#38BDF8" stroke-width="3"/>
      <rect x="30" y="26" width="218" height="30" rx="15" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="48" cy="41" r="5" fill="#FB7185" opacity="${(0.5 + 0.5 * Math.sin(lt * 6)).toFixed(2)}"/>
      <text x="146" y="46" text-anchor="middle" fill="#E0F2FE" font-size="14.5" font-weight="900">2013年8月 バルス祭り計測</text>

      <!-- Horizontal Grid & Y-axis Labels -->
      ${[
        [80, '15万'],
        [156, '10万'],
        [232, '5万'],
        [312, '0'],
      ].map(([gy, lbl]) => `
        <line x1="76" y1="${gy}" x2="554" y2="${gy}" stroke="rgba(148,163,184,0.22)" stroke-width="1.5" stroke-dasharray="6 5"/>
        <text x="68" y="${gy + 5}" text-anchor="end" fill="#94A3B8" font-size="13.5" font-weight="800">${lbl}</text>
      `).join('')}
      <text x="30" y="69" fill="#7DD3FC" font-size="12.5" font-weight="900">件/秒</text>

      <!-- X-axis Timestamps -->
      <text x="112" y="330" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">23:19</text>
      <text x="242" y="330" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">23:20</text>
      <text x="366" y="330" text-anchor="middle" fill="#FFDA4D" font-size="14.5" font-weight="900">23:21 バルス!</text>
      <text x="496" y="330" text-anchor="middle" fill="#94A3B8" font-size="13" font-weight="800">23:23</text>

      <!-- Beat 0: TV Broadcast Countdown Bubbles -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="92" y="198" width="154" height="58" rx="14" fill="rgba(15,23,42,0.92)" stroke="#38BDF8" stroke-width="2.2"/>
        <text x="169" y="222" text-anchor="middle" fill="#7DD3FC" font-size="14.5" font-weight="900">TV放送で待機中…</text>
        <text x="169" y="244" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">通常 約6,000件/秒</text>
      </g>

      <!-- Animated Area & Neon Line -->
      <path d="${areaD}" fill="url(#balusArea)" opacity="${(0.35 + 0.65 * b0).toFixed(3)}"/>
      <path d="${lineD}" fill="none" stroke="${b1 > 0.3 ? '#FFDA4D' : '#38BDF8'}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>

      <!-- Peak Shockwave & World Record Callout (Beat 1) -->
      ${shockRings}
      <circle cx="366" cy="${peakY.toFixed(1)}" r="9" fill="#FB7185" stroke="#FFFFFF" stroke-width="3" opacity="${b1.toFixed(3)}"/>
      <g transform="translate(366,120) scale(${(0.7 + 0.3 * easeOutBack(b1)).toFixed(3)}) translate(-366,-120)" opacity="${b1.toFixed(3)}">
        <rect x="394" y="42" width="174" height="96" rx="16" fill="rgba(15,23,42,0.96)" stroke="#FFDA4D" stroke-width="3.2"/>
        <rect x="412" y="52" width="138" height="24" rx="12" fill="#FB7185"/>
        <text x="481" y="69" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="900">当時の世界記録!</text>
        <text x="481" y="104" text-anchor="middle" fill="#FFDA4D" font-size="24" font-weight="900">143,199</text>
        <text x="481" y="126" text-anchor="middle" fill="#E2E8F0" font-size="14" font-weight="800">ツイート / 秒</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="352" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">テレビ放送で日本中が一斉投稿する社会現象に！</text>
    </svg>`;
  });

  // 3. 24fps Filmstrip: Standard 1-Koma (24 drawings/s) vs Japanese 3-Koma-Uchi (8 drawings/s)
  window.registerScene('koma_uchi_3_filmstrip', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const totalFrames = 24;
    const curFrame = Math.floor((lt * 9.5) % totalFrames);
    const curBlock = Math.floor(curFrame / 3);
    const stripX = 34;
    const cellW = 22.1; // 24 * 22.1 = 530.4px -> ends at 564.4
    const playX = stripX + curFrame * cellW + cellW / 2;

    // Top filmstrip: 24 individual frames
    let topCells = '';
    for (let i = 0; i < totalFrames; i++) {
      const x = stripX + i * cellW;
      const isActive = i === curFrame;
      const dotY = 124 - Math.abs(Math.sin((i / 24) * Math.PI * 2)) * 22;
      topCells += `<rect x="${x.toFixed(1)}" y="96" width="${(cellW - 1.6).toFixed(1)}" height="42" rx="3" fill="${isActive ? '#38BDF8' : 'rgba(56,189,248,0.16)'}" stroke="${isActive ? '#FFFFFF' : 'rgba(148,163,184,0.4)'}" stroke-width="${isActive ? 2.2 : 1}"/>
        <circle cx="${(x + (cellW - 1.6) / 2).toFixed(1)}" cy="${dotY.toFixed(1)}" r="${isActive ? 4.2 : 2.6}" fill="${isActive ? '#0F172A' : '#7DD3FC'}"/>`;
    }

    // Bottom filmstrip: 8 grouped blocks of 3 frames each
    const blockColors = ['#FFDA4D', '#34D399', '#FB7185', '#38BDF8', '#A78BFA', '#FB923C', '#2DD4BF', '#F472B6'];
    let botBlocks = '';
    for (let b = 0; b < 8; b++) {
      const bx = stripX + b * (cellW * 3);
      const bw = cellW * 3 - 2.6;
      const isAct = b === curBlock;
      const col = blockColors[b % blockColors.length];
      const dotY = 262 - Math.abs(Math.sin((b / 8) * Math.PI * 2)) * 22;
      botBlocks += `<rect x="${bx.toFixed(1)}" y="232" width="${bw.toFixed(1)}" height="52" rx="8" fill="${isAct ? col : 'rgba(255,255,255,0.08)'}" stroke="${isAct ? '#FFFFFF' : col}" stroke-width="${isAct ? 3.2 : 2}"/>
        <line x1="${(bx + cellW).toFixed(1)}" y1="234" x2="${(bx + cellW).toFixed(1)}" y2="282" stroke="rgba(15,23,42,0.35)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="${(bx + cellW * 2).toFixed(1)}" y1="234" x2="${(bx + cellW * 2).toFixed(1)}" y2="282" stroke="rgba(15,23,42,0.35)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="${(bx + bw / 2).toFixed(1)}" y="253" text-anchor="middle" fill="${isAct ? '#0F172A' : col}" font-size="14" font-weight="900">絵${b + 1}</text>
        <text x="${(bx + bw / 2).toFixed(1)}" y="273" text-anchor="middle" fill="${isAct ? '#0F172A' : '#CBD5E1'}" font-size="11.5" font-weight="800">3コマ</text>
        <circle cx="${(bx + bw / 2).toFixed(1)}" cy="${(dotY - 40).toFixed(1)}" r="0"/>`;
    }

    // Sprocket holes helper
    const sprockets = (y) => Array.from({ length: 18 }, (_, i) =>
      `<rect x="${36 + i * 29.8}" y="${y}" width="12" height="6" rx="2" fill="rgba(255,255,255,0.28)"/>`
    ).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Top Panel: 24fps Standard (Beat 0) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="16" width="568" height="150" rx="20" fill="#0C192C" stroke="#38BDF8" stroke-width="2.8"/>
        <rect x="32" y="28" width="290" height="30" rx="15" fill="#38BDF8"/>
        <text x="177" y="49" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">① アニメ標準：1秒 ＝ 24コマ</text>
        <rect x="424" y="28" width="142" height="30" rx="15" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" stroke-width="2"/>
        <text x="495" y="49" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">コマ #${String(curFrame + 1).padStart(2, '0')} / 24</text>
        <!-- Film ribbon -->
        <rect x="28" y="76" width="544" height="76" rx="8" fill="#17253D"/>
        ${sprockets(82)}
        ${topCells}
        ${sprockets(142)}
      </g>

      <!-- Bottom Panel: 3-Koma-Uchi (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="16" y="182" width="568" height="156" rx="20" fill="#18122B" stroke="#FFDA4D" stroke-width="3.2"/>
        <rect x="32" y="194" width="320" height="30" rx="15" fill="#FFDA4D"/>
        <text x="192" y="215" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">② 3コマ打ち：24 ÷ 3 ＝ 毎秒8枚</text>
        <rect x="424" y="194" width="142" height="30" rx="15" fill="rgba(255,218,77,0.2)" stroke="#FFDA4D" stroke-width="2"/>
        <text x="495" y="215" text-anchor="middle" fill="#FFDA4D" font-size="15" font-weight="900">作画 ${curBlock + 1}枚目 / 8</text>
        ${botBlocks}
        <text x="300" y="318" text-anchor="middle" fill="#FDE68A" font-size="15.5" font-weight="800">同じ絵を3コマ連続表示して8枚で1秒を動かす！</text>
      </g>

      <!-- Synchronized Vertical Playhead -->
      <line x1="${playX.toFixed(1)}" y1="72" x2="${playX.toFixed(1)}" y2="294" stroke="#FB7185" stroke-width="3.2" stroke-dasharray="6 4" opacity="${(0.4 + 0.6 * b0).toFixed(2)}"/>
      <polygon points="${playX.toFixed(1)},74 ${(playX - 7).toFixed(1)},62 ${(playX + 7).toFixed(1)},62" fill="#FB7185"/>

      <!-- Footer -->
      <rect x="16" y="352" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">毎秒24コマを8枚の絵でリズムよく動かす技法！</text>
    </svg>`;
  });

  // 4. 1-Cour 12-Month Calendar Ring (4 × 3-month Quarters & ~12-13 Weekly Episodes)
  window.registerScene('one_cour_calendar_grid', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cx = 192, cy = 186, R = 126, rIn = 62;
    const activeQ = Math.floor((lt * 0.65) % 4);

    const seasons = [
      { name: '冬クール', months: '1〜3月', start: -90, end: 0, color: '#38BDF8', labelAng: -45 },
      { name: '春クール', months: '4〜6月', start: 0, end: 90, color: '#F472B6', labelAng: 45 },
      { name: '夏クール', months: '7〜9月', start: 90, end: 180, color: '#34D399', labelAng: 135 },
      { name: '秋クール', months: '10〜12月', start: 180, end: 270, color: '#FB923C', labelAng: 225 },
    ];

    function arcSector(r1, r2, degA, degB) {
      const a = degA * Math.PI / 180, b = degB * Math.PI / 180;
      const x1 = cx + Math.cos(a) * r2, y1 = cy + Math.sin(a) * r2;
      const x2 = cx + Math.cos(b) * r2, y2 = cy + Math.sin(b) * r2;
      const x3 = cx + Math.cos(b) * r1, y3 = cy + Math.sin(b) * r1;
      const x4 = cx + Math.cos(a) * r1, y4 = cy + Math.sin(a) * r1;
      return `M${x1.toFixed(1)},${y1.toFixed(1)} A${r2},${r2} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${r1},${r1} 0 0 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z`;
    }

    const wedges = seasons.map((s, idx) => {
      const isAct = idx === activeQ;
      const rad = s.labelAng * Math.PI / 180;
      const lx = cx + Math.cos(rad) * 95;
      const ly = cy + Math.sin(rad) * 95;
      return `<g opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <path d="${arcSector(rIn, isAct ? R + 8 : R, s.start + 2, s.end - 2)}" fill="${s.color}" fill-opacity="${isAct ? '0.92' : '0.32'}" stroke="${isAct ? '#FFFFFF' : s.color}" stroke-width="${isAct ? 3.2 : 2}"/>
        <text x="${lx.toFixed(1)}" y="${(ly - 4).toFixed(1)}" text-anchor="middle" fill="${isAct ? '#0F172A' : '#FFFFFF'}" font-size="14.5" font-weight="900">${s.name}</text>
        <text x="${lx.toFixed(1)}" y="${(ly + 14).toFixed(1)}" text-anchor="middle" fill="${isAct ? '#0F172A' : '#E2E8F0'}" font-size="12.5" font-weight="800">${s.months}</text>
      </g>`;
    }).join('');

    // Weekly episode pips (1..13) on right card
    const activeEp = Math.floor((lt * 4.5) % 13);
    const pips = Array.from({ length: 13 }, (_, i) => {
      const col = i % 5, row = Math.floor(i / 5);
      const px = 384 + col * 38;
      const py = 128 + row * 34;
      const lit = i <= activeEp;
      return `<rect x="${px}" y="${py}" width="32" height="26" rx="7" fill="${lit ? '#FFDA4D' : 'rgba(255,255,255,0.12)'}" stroke="${lit ? '#FFF' : 'rgba(255,218,77,0.45)'}" stroke-width="1.6"/>
        <text x="${px + 16}" y="${py + 18}" text-anchor="middle" fill="${lit ? '#0F172A' : '#CBD5E1'}" font-size="12.5" font-weight="900">${i + 1}話</text>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <rect x="14" y="16" width="572" height="324" rx="22" fill="#0F172A" stroke="rgba(255,218,77,0.42)" stroke-width="2.8"/>

      <!-- Left: 12-Month 4-Season Ring -->
      ${wedges}
      <circle cx="${cx}" cy="${cy}" r="${rIn - 6}" fill="#0F172A" stroke="#FFDA4D" stroke-width="3"/>
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">1年間</text>
      <text x="${cx}" y="${cy + 19}" text-anchor="middle" fill="#FFFFFF" font-size="14.5" font-weight="800">4クール制</text>

      <!-- Right Panel: Episode Breakdown (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}" transform="translate(${((1 - b1) * 16).toFixed(1)},0)">
        <rect x="366" y="34" width="204" height="206" rx="18" fill="rgba(30,41,59,0.95)" stroke="#FFDA4D" stroke-width="2.8"/>
        <rect x="382" y="46" width="172" height="30" rx="15" fill="#FFDA4D"/>
        <text x="468" y="67" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">1クール ＝ 3か月</text>
        <text x="468" y="106" text-anchor="middle" fill="#7DD3FC" font-size="15.5" font-weight="900">週1放送で約12〜13話</text>
        ${pips}

        <!-- 2-Cour comparison card -->
        <rect x="366" y="254" width="204" height="68" rx="16" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" stroke-width="2.6"/>
        <text x="468" y="282" text-anchor="middle" fill="#7DD3FC" font-size="15" font-weight="900">2クール連続なら</text>
        <text x="468" y="308" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900">約半年間（24話〜）</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="352" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">1・4・7・10月の年4回で番組が一斉改編される！</text>
    </svg>`;
  });

  // 5. Doraemon 129.3 Blueprint Spec Ruler
  window.registerScene('doraemon_1293_ruler', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const bob = Math.sin(lt * 2.6) * 3.5;
    const speedBarW = 240 * easeOutCubic(b1);
    const dashOff = (-(lt * 42) % 24).toFixed(1);

    // Vertical ruler ticks from 0cm (y=282) to 150cm (y=58) -> 1.493 px/cm -> 129.3cm is at y=89
    const topY = 89;
    const baseY = 282;
    let ticks = '';
    for (let cm = 0; cm <= 150; cm += 10) {
      const ty = baseY - (cm / 150) * (baseY - 58);
      const major = cm % 50 === 0;
      ticks += `<line x1="${major ? 44 : 54}" y1="${ty.toFixed(1)}" x2="68" y2="${ty.toFixed(1)}" stroke="${major ? '#FFDA4D' : '#64748B'}" stroke-width="${major ? 2.6 : 1.5}"/>`;
      if (major) {
        ticks += `<text x="40" y="${(ty + 4).toFixed(1)}" text-anchor="end" fill="#CBD5E1" font-size="12" font-weight="800">${cm}</text>`;
      }
    }

    const specs = [
      { k: '身長', v: '129.3 cm', col: '#38BDF8', y: 42 },
      { k: '体重', v: '129.3 kg', col: '#2DD4BF', y: 106 },
      { k: '頭囲・胸囲', v: '129.3 cm', col: '#FFDA4D', y: 170 },
      { k: 'ジャンプ力', v: '129.3 cm', col: '#A78BFA', y: 234 },
    ];

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Blueprint Grid Backdrop -->
      <rect x="14" y="14" width="572" height="382" rx="22" fill="#0B1B32" stroke="#38BDF8" stroke-width="2.8"/>
      <g opacity="0.14" stroke="#38BDF8" stroke-width="1">
        ${[80,160,240,320,400,480,540].map(x => `<line x1="${x}" y1="18" x2="${x}" y2="392"/>`).join('')}
        ${[80,150,220,290].map(y => `<line x1="18" y1="${y}" x2="582" y2="${y}"/>`).join('')}
      </g>

      <!-- Vertical Ruler -->
      <line x1="68" y1="48" x2="68" y2="288" stroke="#94A3B8" stroke-width="2.5"/>
      ${ticks}
      <text x="52" y="38" text-anchor="middle" fill="#FFDA4D" font-size="12.5" font-weight="900">cm</text>

      <!-- 129.3cm Laser Reference Line -->
      <line x1="68" y1="${topY}" x2="318" y2="${topY}" stroke="#FFDA4D" stroke-width="3" stroke-dasharray="8 5" stroke-dashoffset="${dashOff}"/>
      <rect x="74" y="${topY - 28}" width="112" height="24" rx="10" fill="#FFDA4D"/>
      <text x="130" y="${topY - 11}" text-anchor="middle" fill="#0F172A" font-size="14" font-weight="900">129.3 cm</text>

      <!-- Ground line -->
      <line x1="68" y1="${baseY}" x2="320" y2="${baseY}" stroke="#38BDF8" stroke-width="3"/>

      <!-- Geometric Blueprint Silhouette of Round Blue Robot -->
      <g transform="translate(204,${(192 + bob).toFixed(1)})" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <!-- Head -->
        <circle cx="0" cy="-48" r="52" fill="#0284C7" stroke="#E0F2FE" stroke-width="3.5"/>
        <ellipse cx="0" cy="-38" rx="40" ry="34" fill="#F8FAFC"/>
        <!-- Eyes & Red Nose -->
        <ellipse cx="-11" cy="-58" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
        <ellipse cx="11" cy="-58" rx="9" ry="12" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
        <circle cx="-8" cy="-57" r="3.2" fill="#0F172A"/>
        <circle cx="8" cy="-57" r="3.2" fill="#0F172A"/>
        <circle cx="0" cy="-44" r="6" fill="#EF4444" stroke="#0F172A" stroke-width="1.8"/>
        <path d="M-20 -26 Q0 -12 20 -26" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Body -->
        <rect x="-38" y="-2" width="76" height="72" rx="28" fill="#0284C7" stroke="#E0F2FE" stroke-width="3"/>
        <circle cx="0" cy="30" r="28" fill="#F8FAFC"/>
        <!-- 4D Pocket -->
        <path d="M-19 28 H19 A19 19 0 0 1 -19 28 Z" fill="none" stroke="#0284C7" stroke-width="2.6"/>
        <!-- Red Collar & Gold Bell -->
        <rect x="-38" y="-6" width="76" height="10" rx="5" fill="#EF4444"/>
        <circle cx="0" cy="6" r="8" fill="#FFDA4D" stroke="#24231F" stroke-width="2"/>
        <!-- Round White Hands & Feet -->
        <circle cx="-48" cy="26" r="11" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>
        <circle cx="48" cy="26" r="11" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>
        <ellipse cx="-19" cy="76" rx="18" ry="11" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.2"/>
        <ellipse cx="19" cy="76" rx="18" ry="11" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.2"/>
      </g>

      <!-- Right Callout Stack (Beat 0) -->
      ${specs.map((sp, i) => {
        const bp = beatProg(anim, 0, i * 0.1);
        return `<g opacity="${bp.toFixed(3)}" transform="translate(${((1 - bp) * 18).toFixed(1)},0)">
          <rect x="334" y="${sp.y}" width="234" height="52" rx="14" fill="rgba(15,28,48,0.94)" stroke="${sp.col}" stroke-width="2.6"/>
          <text x="352" y="${sp.y + 32}" fill="#CBD5E1" font-size="16" font-weight="800">${sp.k}</text>
          <text x="552" y="${sp.y + 34}" text-anchor="end" fill="${sp.col}" font-size="22" font-weight="900">${sp.v}</text>
        </g>`;
      }).join('')}

      <!-- Bottom Speedometer Bar: Mouse Flee Speed (Beat 1) -->
      <g opacity="${(0.2 + 0.8 * b1).toFixed(3)}">
        <rect x="30" y="308" width="540" height="72" rx="16" fill="rgba(251,113,133,0.16)" stroke="#FB7185" stroke-width="3"/>
        <text x="48" y="336" fill="#FDA4AF" font-size="16" font-weight="900">ネズミに驚いて逃げる速さまで…</text>
        <text x="552" y="338" text-anchor="end" fill="#FFDA4D" font-size="23" font-weight="900">時速 129.3 km/h !</text>
        <rect x="48" y="350" width="504" height="16" rx="8" fill="rgba(255,255,255,0.12)"/>
        <rect x="48" y="350" width="${(264 + speedBarW).toFixed(1)}" height="16" rx="8" fill="#FB7185"/>
      </g>
    </svg>`;
  });

  // 6. Genga (Keyframes A & B) vs Douga (Animated In-Between Ghost Frames!)
  window.registerScene('genga_vs_douga_anim', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const cycleT = (lt * 0.72) % 1;
    const activeGhost = Math.floor(cycleT * 6); // 0=A, 1..4=douga, 5=B

    function drawRunner(cx, cy, phase, col, opacity, scale = 1) {
      // phase: 0 (crouch start) -> 0.5 (high leap) -> 1 (landing)
      const lean = -18 + phase * 36;
      const legA = Math.sin(phase * Math.PI) * 20;
      const armA = Math.cos(phase * Math.PI) * 16;
      return `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${scale})" opacity="${opacity.toFixed(3)}">
        <circle cx="${(lean * 0.15).toFixed(1)}" cy="-28" r="10" fill="${col}"/>
        <line x1="0" y1="-18" x2="${(-lean * 0.15).toFixed(1)}" y2="8" stroke="${col}" stroke-width="6" stroke-linecap="round"/>
        <!-- Arms -->
        <line x1="0" y1="-12" x2="${(16 + armA * 0.4).toFixed(1)}" y2="${(-4 - Math.abs(armA) * 0.5).toFixed(1)}" stroke="${col}" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="0" y1="-12" x2="${(-16 - armA * 0.3).toFixed(1)}" y2="${(0 + armA * 0.3).toFixed(1)}" stroke="${col}" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Legs -->
        <line x1="${(-lean * 0.15).toFixed(1)}" y1="8" x2="${(14 + legA * 0.5).toFixed(1)}" y2="${(28 - legA * 0.5).toFixed(1)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
        <line x1="${(-lean * 0.15).toFixed(1)}" y1="8" x2="${(-14 - legA * 0.5).toFixed(1)}" y2="${(28 - legA * 0.25).toFixed(1)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
      </g>`;
    }

    // 4 In-between ghost frames along parabolic arc between x=112 (A) and x=488 (B)
    const ghosts = [1, 2, 3, 4].map((idx) => {
      const u = idx / 5;
      const gx = 112 + (488 - 112) * u;
      const gy = 236 - Math.sin(u * Math.PI) * 92;
      const isLit = activeGhost === idx;
      const gProg = beatProg(anim, 1, (idx - 1) * 0.1);
      return `<g opacity="${gProg.toFixed(3)}">
        <rect x="${(gx - 30).toFixed(1)}" y="${(gy - 52).toFixed(1)}" width="60" height="94" rx="10" fill="${isLit ? 'rgba(56,189,248,0.28)' : 'rgba(56,189,248,0.08)'}" stroke="${isLit ? '#FFFFFF' : '#38BDF8'}" stroke-width="${isLit ? 3 : 1.8}" stroke-dasharray="${isLit ? '' : '5 3'}"/>
        ${drawRunner(gx, gy, u, isLit ? '#FFFFFF' : '#38BDF8', isLit ? 0.98 : 0.62, 0.85)}
        <text x="${gx.toFixed(1)}" y="${(gy + 58).toFixed(1)}" text-anchor="middle" fill="#7DD3FC" font-size="12.5" font-weight="900">動画${idx}</text>
      </g>`;
    }).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Animator Light-Table Board -->
      <rect x="14" y="14" width="572" height="326" rx="22" fill="#0B1628" stroke="rgba(148,163,184,0.45)" stroke-width="2.8"/>
      <!-- Peg Bar (タップ穴) at Top -->
      <rect x="210" y="24" width="180" height="16" rx="8" fill="#1E293B" stroke="#64748B" stroke-width="1.8"/>
      <circle cx="242" cy="32" r="4" fill="#94A3B8"/>
      <rect x="288" y="29" width="24" height="6" rx="3" fill="#94A3B8"/>
      <circle cx="358" cy="32" r="4" fill="#94A3B8"/>

      <!-- Arc trajectory connecting Keyframe A -> Keyframe B -->
      <path d="M112 236 Q300 52 488 236" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-dasharray="8 6" opacity="${b1.toFixed(3)}"/>

      <!-- Top Badge: In-Between (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <rect x="172" y="54" width="256" height="34" rx="17" fill="#38BDF8" stroke="#0F172A" stroke-width="2.5"/>
        <text x="300" y="77" text-anchor="middle" fill="#0F172A" font-size="16" font-weight="900">動画 ＝ インビトゥイーン（中割り）</text>
      </g>

      <!-- 4 Animated In-Between Frames (Beat 1) -->
      ${ghosts}

      <!-- Keyframe A (Left - Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="40" y="152" width="144" height="166" rx="16" fill="${activeGhost === 0 ? 'rgba(255,218,77,0.22)' : 'rgba(15,23,42,0.92)'}" stroke="#FFDA4D" stroke-width="3.6"/>
        <rect x="58" y="164" width="108" height="26" rx="13" fill="#FFDA4D"/>
        <text x="112" y="182" text-anchor="middle" fill="#0F172A" font-size="14.5" font-weight="900">原画 A（始点）</text>
        ${drawRunner(112, 244, 0, '#FFDA4D', 1, 1.05)}
        <text x="112" y="304" text-anchor="middle" fill="#FDE68A" font-size="13.5" font-weight="800">決めポーズ①</text>
      </g>

      <!-- Keyframe B (Right - Beat 0) -->
      <g opacity="${b0.toFixed(3)}">
        <rect x="416" y="152" width="144" height="166" rx="16" fill="${activeGhost === 5 ? 'rgba(255,218,77,0.22)' : 'rgba(15,23,42,0.92)'}" stroke="#FFDA4D" stroke-width="3.6"/>
        <rect x="434" y="164" width="108" height="26" rx="13" fill="#FFDA4D"/>
        <text x="488" y="182" text-anchor="middle" fill="#0F172A" font-size="14.5" font-weight="900">原画 B（終点）</text>
        ${drawRunner(488, 244, 1, '#FFDA4D', 1, 1.05)}
        <text x="488" y="304" text-anchor="middle" fill="#FDE68A" font-size="13.5" font-weight="800">決めポーズ②</text>
      </g>

      <!-- Footer -->
      <rect x="16" y="352" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">原画の間を清書＆描き足して滑らかな動きを生む！</text>
    </svg>`;
  });

  // 7. Satoshi Kon Match-Cut Cinema Viewport (Reality <-> Dream Seamless Shape Morph)
  window.registerScene('match_cut_kon_satoshi', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    // Smooth oscillating cut wipe showing seamless continuity between Reality & Dream
    const wipeWave = 0.5 + 0.36 * Math.sin(lt * 1.9);
    const seamX = 300 + (wipeWave - 0.5) * 180 * b1;
    const pulse = 0.65 + 0.35 * Math.sin(lt * 4.5);

    // Musical wave ribbon (Susumu Hirasawa soundtrack) on Beat 1
    let musicD = '';
    for (let x = 44; x <= 556; x += 8) {
      const y = 304 + Math.sin(x * 0.055 - lt * 6.5) * (10 * b1);
      musicD += (x === 44 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
    }

    const sprockets = (y) => Array.from({ length: 16 }, (_, i) =>
      `<rect x="${34 + i * 33.8}" y="${y}" width="16" height="8" rx="2" fill="rgba(255,255,255,0.28)"/>`
    ).join('');

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <defs>
        <clipPath id="konLeftClip"><rect x="26" y="42" width="${Math.max(20, seamX - 26).toFixed(1)}" height="236"/></clipPath>
        <clipPath id="konRightClip"><rect x="${seamX.toFixed(1)}" y="42" width="${Math.max(20, 574 - seamX).toFixed(1)}" height="236"/></clipPath>
        <linearGradient id="konDreamBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#701A75"/>
          <stop offset="50%" stop-color="#BE185D"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>

      <!-- 35mm Cinema Frame -->
      <rect x="14" y="14" width="572" height="328" rx="20" fill="#0F172A" stroke="#F472B6" stroke-width="3"/>
      ${sprockets(22)}

      <!-- LEFT LAYER: REALITY (Modern City / Office Corridor) -->
      <g clip-path="url(#konLeftClip)" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="26" y="42" width="548" height="236" fill="#1E293B"/>
        <!-- Perspective corridor lines -->
        <line x1="26" y1="42" x2="230" y2="112" stroke="#475569" stroke-width="2"/>
        <line x1="26" y1="278" x2="230" y2="236" stroke="#475569" stroke-width="2"/>
        <line x1="574" y1="42" x2="370" y2="112" stroke="#475569" stroke-width="2"/>
        <line x1="574" y1="278" x2="370" y2="236" stroke="#475569" stroke-width="2"/>
        <!-- Matching Central Arch Doorway (Reality) -->
        <path d="M236 250 V142 A64 64 0 0 1 364 142 V250 Z" fill="#0F172A" stroke="#38BDF8" stroke-width="4.5"/>
        <circle cx="300" cy="142" r="34" fill="none" stroke="#7DD3FC" stroke-width="3"/>
        <line x1="300" y1="142" x2="300" y2="120" stroke="#E0F2FE" stroke-width="3" stroke-linecap="round"/>
        <line x1="300" y1="142" x2="318" y2="142" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
        <rect x="44" y="56" width="128" height="30" rx="15" fill="#38BDF8"/>
        <text x="108" y="76" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">現実の場面</text>
      </g>

      <!-- RIGHT LAYER: DREAM / ANOTHER ERA (Vivid Surreal Portal) -->
      <g clip-path="url(#konRightClip)" opacity="${(0.3 + 0.7 * b0).toFixed(3)}">
        <rect x="26" y="42" width="548" height="236" fill="url(#konDreamBg)"/>
        <!-- Surreal radiating rays -->
        ${[0,30,60,90,120,150,180,210,240,270,300,330].map(d => {
          const rad = (d + lt * 12) * Math.PI / 180;
          return `<line x1="300" y1="142" x2="${(300 + Math.cos(rad) * 260).toFixed(1)}" y2="${(142 + Math.sin(rad) * 180).toFixed(1)}" stroke="rgba(255,218,77,0.22)" stroke-width="6"/>`;
        }).join('')}
        <!-- Exact Same Central Arch Portal (Dream!) -->
        <path d="M236 250 V142 A64 64 0 0 1 364 142 V250 Z" fill="#4A044E" stroke="#FFDA4D" stroke-width="4.5"/>
        <circle cx="300" cy="142" r="34" fill="#FFDA4D" opacity="0.9"/>
        <circle cx="300" cy="142" r="22" fill="#FB7185"/>
        <rect x="428" y="56" width="128" height="30" rx="15" fill="#FFDA4D"/>
        <text x="492" y="76" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">夢・別の時代</text>
      </g>

      <!-- Matching Shape Alignment Reticle -->
      <circle cx="300" cy="142" r="46" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="7 5" opacity="${pulse.toFixed(2)}"/>

      <!-- Animated Match-Cut Seam Blade -->
      <line x1="${seamX.toFixed(1)}" y1="40" x2="${seamX.toFixed(1)}" y2="280" stroke="#FFDA4D" stroke-width="5"/>
      <rect x="${(seamX - 64).toFixed(1)}" y="218" width="128" height="30" rx="15" fill="#FFDA4D" stroke="#24231F" stroke-width="2.5"/>
      <text x="${seamX.toFixed(1)}" y="238" text-anchor="middle" fill="#24231F" font-size="14.5" font-weight="900">マッチカット!</text>

      <!-- Soundtrack Ribbon (Beat 1) -->
      <g opacity="${b1.toFixed(3)}">
        <path d="${musicD}" fill="none" stroke="#F472B6" stroke-width="4" stroke-linecap="round"/>
        <rect x="196" y="290" width="208" height="28" rx="14" fill="rgba(15,23,42,0.92)" stroke="#F472B6" stroke-width="2"/>
        <text x="300" y="309" text-anchor="middle" fill="#FBCFE8" font-size="14" font-weight="900">♪ 平沢進の音楽と融合</text>
      </g>
      ${sprockets(324)}

      <!-- Footer -->
      <rect x="16" y="352" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">似た構図で一瞬ワープ！夢と現実を繋ぐ神業編集</text>
    </svg>`;
  });

  // 8. Spirited Away: Aburaya Bathhouse Architectural Cross-Section
  window.registerScene('anm_aburaya_cross_section', (lt, anim) => {
    const b0 = beatProg(anim, 0, 0);
    const b1 = beatProg(anim, 1, 0);
    const emberPulse = 0.65 + 0.35 * Math.sin(lt * 5.2);

    // Rising steam wisps from bathhouse & boiler
    const steam = [0, 1, 2, 3].map(i => {
      const p = (lt * 0.55 + i * 0.25) % 1;
      const sx = 128 + i * 36 + Math.sin(p * 6 + i) * 7;
      const sy = 210 - p * 92;
      const r = 8 + p * 12;
      return `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${r.toFixed(1)}" fill="#E0F2FE" opacity="${((1 - p) * 0.42).toFixed(2)}"/>`;
    }).join('');

    // Ascending golden path for Chihiro ("千") growth on Beat 1
    const pathLen = 190 * easeOutCubic(b1);

    return `<svg viewBox="0 0 600 410" width="100%" height="100%" style="display:block">
      <!-- Night Sky Backdrop -->
      <rect x="14" y="14" width="572" height="328" rx="22" fill="#0F172A" stroke="#FB7185" stroke-width="2.8"/>

      <!-- Animated Steam -->
      ${steam}

      <!-- Aburaya 3-Story Cutaway Building (Left: x=36..316) -->
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <!-- Top Roof & Penthouse (湯婆婆の洋風部屋) -->
        <polygon points="88,68 176,26 264,68" fill="#1E3A5F" stroke="#FFDA4D" stroke-width="3"/>
        <rect x="106" y="68" width="140" height="72" rx="6" fill="#4C1D95" stroke="#FFDA4D" stroke-width="3"/>
        <!-- Ornate Western Arched Windows -->
        <path d="M126 128 V92 A14 14 0 0 1 154 92 V128 Z" fill="#FDE68A" opacity="0.88"/>
        <path d="M198 128 V92 A14 14 0 0 1 226 92 V128 Z" fill="#FDE68A" opacity="0.88"/>
        <text x="176" y="114" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="900">洋風</text>

        <!-- Middle Eaves & Grand Bathhouse (中層・浴場) -->
        <polygon points="50,152 302,152 276,138 76,138" fill="#991B1B" stroke="#FFDA4D" stroke-width="2.5"/>
        <rect x="66" y="152" width="220" height="86" rx="6" fill="#B91C1C" stroke="#FFDA4D" stroke-width="3"/>
        <!-- Warm lantern windows & bath pool -->
        <rect x="86" y="166" width="38" height="30" rx="4" fill="#FEF08A" opacity="0.9"/>
        <rect x="157" y="166" width="38" height="30" rx="4" fill="#FEF08A" opacity="0.9"/>
        <rect x="228" y="166" width="38" height="30" rx="4" fill="#FEF08A" opacity="0.9"/>
        <rect x="86" y="206" width="180" height="22" rx="8" fill="#38BDF8" opacity="0.78"/>
        <text x="176" y="222" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">八百万の神の大浴場</text>

        <!-- Underground Boiler Room (地下ボイラー室) -->
        <rect x="52" y="242" width="248" height="84" rx="8" fill="#451A03" stroke="#FB923C" stroke-width="3"/>
        <path d="M132 326 V282 A44 36 0 0 1 220 282 V326 Z" fill="#EA580C" opacity="${emberPulse.toFixed(2)}"/>
        <path d="M148 326 V294 A28 24 0 0 1 204 294 V326 Z" fill="#FFDA4D" opacity="${emberPulse.toFixed(2)}"/>
        <text x="176" y="268" text-anchor="middle" fill="#FDBA74" font-size="14" font-weight="900">地下ボイラー室（釜爺）</text>
      </g>

      <!-- Ascending Growth Path (Beat 1: 千尋 -> 千) -->
      <g opacity="${b1.toFixed(3)}">
        <line x1="306" y1="294" x2="306" y2="${(294 - pathLen).toFixed(1)}" stroke="#FFDA4D" stroke-width="5.5" stroke-linecap="round"/>
        <polygon points="306,${(286 - pathLen).toFixed(1)} 297,${(302 - pathLen).toFixed(1)} 315,${(302 - pathLen).toFixed(1)}" fill="#FFDA4D"/>
      </g>

      <!-- Right Callout Stack -->
      ${[
        { y: 42, title: '最上階：湯婆婆の部屋', sub: '豪華な和洋折衷の空間', col: '#A78BFA', beat: 0 },
        { y: 142, title: '中層：神々の大浴場', sub: '八百万の神が疲れを癒やす', col: '#FB7185', beat: 0 },
        { y: 242, title: '地下：釜爺ボイラー室', sub: '千尋が働き成長する原点', col: '#FB923C', beat: 1 },
      ].map((c, idx) => {
        const bp = beatProg(anim, c.beat, idx * 0.1);
        return `<g opacity="${(0.2 + 0.8 * bp).toFixed(3)}" transform="translate(${((1 - bp) * 16).toFixed(1)},0)">
          <rect x="330" y="${c.y}" width="240" height="82" rx="16" fill="rgba(15,23,42,0.95)" stroke="${c.col}" stroke-width="2.8"/>
          <text x="348" y="${c.y + 32}" fill="${c.col}" font-size="17.5" font-weight="900">${c.title}</text>
          <text x="348" y="${c.y + 60}" fill="#E2E8F0" font-size="14.5" font-weight="700">${c.sub}</text>
        </g>`;
      }).join('')}

      <!-- Footer -->
      <rect x="16" y="352" width="568" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
      <text x="300" y="382" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">名前を奪われた千尋が生きる強さを掴む巨大迷宮！</text>
    </svg>`;
  });
})();
