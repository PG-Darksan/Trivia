// Trivia Lab v2 Visual Diagram Engine Suite
// 15+ narration-beat-synced animated diagram renderers (maps, cross-sections, mechanisms,
// physics waves, orbital simulators, clocks/calendars, proportional charts/gauges, anatomy callouts,
// etymology morphs, before/after wipes, networks, storyboards, scoreboards, visual versus, bespoke SVGs).
window.DIAGRAM_ENGINE = (function () {
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function easeOutCubic(x) { const t = clamp(x, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(x) { const t = clamp(x, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutBack(x) {
    const t = clamp(x, 0, 1);
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Beat-synchronized reveal progress (0..1) driven by exact narration line timings
  function beatProg(anim, beat, delay = 0) {
    const b = beat == null ? 0 : beat;
    const li = anim.lineIdx || 0;
    const lp = anim.lineP != null ? anim.lineP : 1;
    if (li < b) return 0;
    if (li > b) return 1;
    return easeOutCubic(clamp((lp - delay) / 0.36, 0, 1));
  }

  function isBeatActive(anim, beat) {
    if (beat == null) return true;
    return (anim.lineIdx || 0) === beat;
  }

  function iconSvg(name, size, c, a) {
    return window.ICON_BANK ? window.ICON_BANK.getSvg(name, size, c, a) : '';
  }

  function iconInner(name, c, a) {
    return window.ICON_BANK ? window.ICON_BANK.getInner(name, c, a) : '';
  }

  // ==================== 1. CROSS-SECTION / LAYERS ====================
  function renderLayers(spec, anim) {
    const W = 600, H = 410;
    const layers = spec.layers || [];
    const n = Math.max(1, layers.length);
    const padX = 22, topY = 18, botY = 342;
    const totalH = botY - topY;
    const weights = layers.map(l => l.ratio || 1);
    const wSum = weights.reduce((a, b) => a + b, 0);
    const lt = anim.lt || 0;

    let y = topY;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;
    const rects = [];
    for (let i = 0; i < n; i++) {
      const l = layers[i];
      const h = (weights[i] / wSum) * totalH;
      const bp = beatProg(anim, l.beat != null ? l.beat : 0, i * 0.08);
      const active = isBeatActive(anim, l.beat);
      const col = l.color || ['#0EA5E9', '#1E3A5F', '#7C2D12', '#450A0A'][i % 4];
      const textCol = l.textColor || '#FFFFFF';
      rects.push({ y, h, l });

      svg += `<g opacity="${(0.25 + 0.75 * bp).toFixed(3)}">
        <rect x="${padX}" y="${y.toFixed(1)}" width="${W - padX * 2}" height="${(h - 3).toFixed(1)}" rx="12" fill="${col}" stroke="${active ? '#FFDA4D' : 'rgba(255,255,255,0.28)'}" stroke-width="${active ? 3.2 : 1.8}"/>
        <text x="${padX + 18}" y="${(y + Math.min(34, h * 0.44)).toFixed(1)}" fill="${textCol}" font-size="${h < 68 ? 19 : 22}" font-weight="900">${esc(l.label || '')}</text>
        ${l.sub ? `<text x="${padX + 18}" y="${(y + Math.min(58, h * 0.78)).toFixed(1)}" fill="rgba(255,255,255,0.88)" font-size="16" font-weight="700">${esc(l.sub)}</text>` : ''}
        ${l.depth ? `<rect x="${W - padX - 134}" y="${(y + h / 2 - 15).toFixed(1)}" width="120" height="30" rx="10" fill="rgba(10,18,30,0.78)" stroke="rgba(255,218,77,0.7)" stroke-width="1.8"/>
        <text x="${W - padX - 74}" y="${(y + h / 2 + 5).toFixed(1)}" text-anchor="middle" fill="#FFDA4D" font-size="15.5" font-weight="900">${esc(l.depth)}</text>` : ''}
      </g>`;
      y += h;
    }

    // Animated light rays / penetrating arrows / rising objects
    for (let i = 0; i < (spec.rays || []).length; i++) {
      const r = spec.rays[i];
      const bp = beatProg(anim, r.beat != null ? r.beat : 0, i * 0.12);
      if (bp <= 0.02) continue;
      const x = r.x || (340 + i * 75);
      const y1 = r.y1 != null ? r.y1 : topY + 6;
      const y2 = r.y2 != null ? r.y2 : topY + totalH * 0.75;
      const curY = y1 + (y2 - y1) * bp;
      const col = r.color || '#FFDA4D';
      const dashOff = (-(lt * 46) % 28).toFixed(1);
      svg += `<g opacity="${bp.toFixed(3)}">
        <line x1="${x}" y1="${y1}" x2="${x}" y2="${curY.toFixed(1)}" stroke="${col}" stroke-width="5.5" stroke-dasharray="10 6" stroke-dashoffset="${dashOff}" stroke-linecap="round"/>
        <polygon points="${x},${(curY + 8).toFixed(1)} ${x - 9},${(curY - 6).toFixed(1)} ${x + 9},${(curY - 6).toFixed(1)}" fill="${col}"/>
        ${r.bounce ? `<path d="M${x} ${curY.toFixed(1)} Q${x + 26} ${(curY - 24).toFixed(1)} ${x + 36} ${y1}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="7 5" opacity="${clamp(bp * 1.4 - 0.3, 0, 1).toFixed(2)}"/>` : ''}
        ${r.label ? `<rect x="${x - 54}" y="${(curY - 38).toFixed(1)}" width="108" height="26" rx="10" fill="rgba(10,18,30,0.9)" stroke="${col}" stroke-width="2"/>
        <text x="${x}" y="${(curY - 20).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="14" font-weight="900">${esc(r.label)}</text>` : ''}
      </g>`;
    }

    // Animated rising/sinking icon marker (e.g. submarine, Everest, diamond, blood cell)
    for (let i = 0; i < (spec.movers || []).length; i++) {
      const m = spec.movers[i];
      const bp = beatProg(anim, m.beat != null ? m.beat : 0, 0.05);
      if (bp <= 0.02) continue;
      const mx = m.x || 400;
      const my = (m.fromY != null ? m.fromY : botY - 40) + ((m.toY != null ? m.toY : topY + 40) - (m.fromY != null ? m.fromY : botY - 40)) * bp;
      svg += `<g transform="translate(${(mx - 22).toFixed(1)},${(my - 22).toFixed(1)})" opacity="${bp.toFixed(3)}">
        <circle cx="22" cy="22" r="24" fill="rgba(10,20,34,0.86)" stroke="${m.color || '#FFDA4D'}" stroke-width="2.8"/>
        <g transform="translate(4,4) scale(0.56)">${iconInner(m.icon || 'spark', m.color || '#FFDA4D', '#FFFFFF')}</g>
      </g>`;
    }

    // Bottom takeaway banner
    if (spec.footer) {
      const fb = beatProg(anim, spec.footerBeat != null ? spec.footerBeat : Math.max(0, (anim.lineCount || 1) - 1), 0.05);
      svg += `<g opacity="${(0.35 + 0.65 * fb).toFixed(3)}">
        <rect x="${padX}" y="354" width="${W - padX * 2}" height="46" rx="14" fill="rgba(12,20,34,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="${W / 2}" y="384" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">${esc(spec.footer)}</text>
      </g>`;
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 2. MECHANISM / PROCESS / CYCLE ====================
  function renderMechanism(spec, anim) {
    const W = 600, H = 410;
    const steps = spec.steps || [];
    const layout = spec.layout || (steps.length === 4 ? 'cycle' : 'flow');
    const lt = anim.lt || 0;
    const dashOff = (-(lt * 40) % 28).toFixed(1);

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;

    if (layout === 'cycle' && steps.length >= 3) {
      const cx = 300, cy = 192, rx = 186, ry = 112;
      // Glowing orbital ring with animated traveling flow dashes
      svg += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(255,218,77,0.22)" stroke-width="8"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#FFDA4D" stroke-width="4" stroke-dasharray="14 14" stroke-dashoffset="${dashOff}"/>`;
      if (spec.centerLabel) {
        svg += `<circle cx="${cx}" cy="${cy}" r="56" fill="rgba(15,23,42,0.9)" stroke="#38BDF8" stroke-width="3"/>
          <text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">${esc(spec.centerLabel)}</text>`;
      }
      const angles = steps.length === 3 ? [-90, 30, 150] : [-90, 0, 90, 180];
      steps.forEach((st, i) => {
        const rad = (angles[i % angles.length]) * Math.PI / 180;
        const nx = cx + Math.cos(rad) * rx;
        const ny = cy + Math.sin(rad) * ry;
        const bp = beatProg(anim, st.beat != null ? st.beat : Math.min(i, (anim.lineCount || 2) - 1), (i % 2) * 0.14);
        const active = isBeatActive(anim, st.beat);
        const col = st.color || ['#38BDF8', '#2DD4BF', '#FFDA4D', '#FB7185'][i % 4];
        const bw = 176, bh = 86;
        svg += `<g transform="translate(${nx.toFixed(1)},${ny.toFixed(1)}) scale(${(0.75 + 0.25 * easeOutBack(bp)).toFixed(3)})" opacity="${(0.2 + 0.8 * bp).toFixed(3)}">
          <rect x="${-bw / 2}" y="${-bh / 2}" width="${bw}" height="${bh}" rx="18" fill="rgba(12,24,38,0.96)" stroke="${active ? '#FFDA4D' : col}" stroke-width="${active ? 3.8 : 2.6}"/>
          <g transform="translate(${-bw / 2 + 10},${-22}) scale(0.68)">${iconInner(st.icon || 'gear', col, '#FFDA4D')}</g>
          <text x="${-bw / 2 + 58}" y="-6" fill="#FFFFFF" font-size="17" font-weight="900">${esc(st.title || '')}</text>
          ${st.sub ? `<text x="${-bw / 2 + 58}" y="18" fill="${col}" font-size="13.5" font-weight="800">${esc(st.sub)}</text>` : ''}
        </g>`;
      });
    } else if (layout === 'converge' && steps.length >= 3) {
      // Top two inputs -> animated pipes -> bottom reaction / outcome box!
      const s0 = steps[0], s1 = steps[1], s2 = steps[2];
      const b0 = beatProg(anim, s0.beat || 0, 0), b1 = beatProg(anim, s1.beat || 0, 0.15), b2 = beatProg(anim, s2.beat != null ? s2.beat : 1, 0.05);
      // Connecting animated pipes
      svg += `<path d="M160 162 Q160 218 272 232" fill="none" stroke="${s0.color || '#38BDF8'}" stroke-width="6" stroke-dasharray="10 8" stroke-dashoffset="${dashOff}" opacity="${b0.toFixed(2)}"/>
        <path d="M440 162 Q440 218 328 232" fill="none" stroke="${s1.color || '#2DD4BF'}" stroke-width="6" stroke-dasharray="10 8" stroke-dashoffset="${dashOff}" opacity="${b1.toFixed(2)}"/>
        <circle cx="300" cy="216" r="24" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5" opacity="${b2.toFixed(2)}"/>
        <text x="300" y="225" text-anchor="middle" fill="#24231F" font-size="24" font-weight="900">${esc(spec.op || '＋')}</text>`;
      // Input cards
      [[s0, 24, b0, '#38BDF8'], [s1, 316, b1, '#2DD4BF']].forEach(([st, x, bp, defCol]) => {
        const col = st.color || defCol;
        svg += `<g transform="translate(${x},20) scale(${(0.86 + 0.14 * bp).toFixed(3)})" opacity="${bp.toFixed(3)}">
          <rect x="0" y="0" width="260" height="146" rx="20" fill="rgba(14,26,42,0.94)" stroke="${col}" stroke-width="3.2"/>
          <g transform="translate(104,12) scale(0.82)">${iconInner(st.icon || 'flask', col, '#FFDA4D')}</g>
          <text x="130" y="96" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">${esc(st.title || '')}</text>
          ${st.sub ? `<text x="130" y="124" text-anchor="middle" fill="${col}" font-size="15.5" font-weight="800">${esc(st.sub)}</text>` : ''}
        </g>`;
      });
      // Result card
      const col2 = s2.color || '#FFDA4D';
      svg += `<g transform="translate(300,318) scale(${(0.82 + 0.18 * easeOutBack(b2)).toFixed(3)}) translate(-300,-318)" opacity="${b2.toFixed(3)}">
        <rect x="36" y="250" width="528" height="126" rx="22" fill="${col2}" stroke="#24231F" stroke-width="4"/>
        <g transform="translate(56,281) scale(0.95)">${iconInner(s2.icon || 'spark', '#24231F', '#DC2626')}</g>
        <text x="136" y="304" fill="#24231F" font-size="25" font-weight="900">${esc(s2.title || '')}</text>
        ${s2.sub ? `<text x="136" y="340" fill="#44403C" font-size="18" font-weight="800">${esc(s2.sub)}</text>` : ''}
      </g>`;
    } else {
      // Vertical 3-step animated mechanism pipeline with moving energy pulse
      const m = steps.length;
      const hasFoot = !!spec.footer;
      const boxH = m <= 3 ? (hasFoot ? 88 : 98) : 72;
      const gap = m <= 3 ? (hasFoot ? 22 : 28) : 14;
      const availH = hasFoot ? 344 : H;
      const startY = Math.max(12, (availH - (m * boxH + (m - 1) * gap)) / 2);

      steps.forEach((st, i) => {
        const y = startY + i * (boxH + gap);
        const bp = beatProg(anim, st.beat != null ? st.beat : (i === 0 ? 0 : Math.min(1, (anim.lineCount || 2) - 1)), i * 0.12);
        const active = isBeatActive(anim, st.beat);
        const col = st.color || ['#38BDF8', '#2DD4BF', '#FFDA4D', '#FB7185'][i % 4];

        if (i < m - 1) {
          const ay1 = y + boxH + 2, ay2 = y + boxH + gap - 2;
          svg += `<line x1="300" y1="${ay1}" x2="300" y2="${ay2}" stroke="${col}" stroke-width="5" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" opacity="${bp.toFixed(2)}"/>
            <polygon points="300,${ay2 + 4} 291,${ay2 - 8} 309,${ay2 - 8}" fill="${col}" opacity="${bp.toFixed(2)}"/>`;
        }
        svg += `<g transform="translate(0,${((1 - bp) * 14).toFixed(1)})" opacity="${(0.2 + 0.8 * bp).toFixed(3)}">
          <rect x="28" y="${y}" width="544" height="${boxH}" rx="20" fill="${i === m - 1 ? 'rgba(255,218,77,0.16)' : 'rgba(15,28,44,0.92)'}" stroke="${active ? '#FFDA4D' : col}" stroke-width="${active ? 3.8 : 2.8}"/>
          <circle cx="80" cy="${y + boxH / 2}" r="32" fill="rgba(255,255,255,0.08)" stroke="${col}" stroke-width="2.5"/>
          <g transform="translate(56,${y + boxH / 2 - 24}) scale(0.75)">${iconInner(st.icon || 'gear', col, '#FFDA4D')}</g>
          ${st.badge ? `<rect x="128" y="${y + 13}" width="${Math.max(76, st.badge.length * 14 + 20)}" height="24" rx="12" fill="${col}"/>
          <text x="${128 + Math.max(76, st.badge.length * 14 + 20) / 2}" y="${y + 30}" text-anchor="middle" fill="#0F172A" font-size="13.5" font-weight="900">${esc(st.badge)}</text>` : ''}
          <text x="128" y="${y + (st.badge ? 60 : 44)}" fill="#FFFFFF" font-size="22" font-weight="900">${esc(st.title || '')}</text>
          ${st.sub ? `<text x="128" y="${y + (st.badge ? 84 : 74)}" fill="#CBD5E1" font-size="16" font-weight="700">${esc(st.sub)}</text>` : ''}
        </g>`;
      });
    }

    if (spec.footer && layout !== 'converge') {
      svg += `<rect x="24" y="356" width="552" height="44" rx="14" fill="rgba(12,20,34,0.92)" stroke="#FFDA4D" stroke-width="2.4"/>
        <text x="300" y="384" text-anchor="middle" fill="#FFDA4D" font-size="18.5" font-weight="900">${esc(spec.footer)}</text>`;
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 3. WAVE / OPTICS / SIGNAL SIMULATOR ====================
  function renderWave(spec, anim) {
    const W = 600, H = 410;
    const mode = spec.mode || 'cancel';
    const lt = anim.lt || 0;
    const b1 = beatProg(anim, 1, 0);

    function sinePath(y0, amp, freq, phase, x1 = 44, x2 = 556) {
      let d = '';
      for (let x = x1; x <= x2; x += 6) {
        const y = y0 + Math.sin((x - x1) * freq + phase) * amp;
        d += (x === x1 ? 'M' : 'L') + `${x},${y.toFixed(1)} `;
      }
      return d;
    }

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;
    if (mode === 'cancel') {
      // Wave A + Inverted Wave B = Flat Silent Line!
      const ph = lt * 5.2;
      const merge = easeInOutCubic(b1);
      svg += `<rect x="22" y="18" width="556" height="96" rx="16" fill="rgba(251,113,133,0.12)" stroke="#FB7185" stroke-width="2.5"/>
        <text x="40" y="45" fill="#FDA4AF" font-size="17" font-weight="900">${esc(spec.waveALabel || '① 周囲の騒音（元の波）')}</text>
        <path d="${sinePath(76, 24, 0.048, ph)}" fill="none" stroke="#FB7185" stroke-width="4.5" stroke-linecap="round"/>

        <rect x="22" y="130" width="556" height="96" rx="16" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" stroke-width="2.5"/>
        <text x="40" y="157" fill="#7DD3FC" font-size="17" font-weight="900">${esc(spec.waveBLabel || '② 逆位相の音（山と谷が真逆）')}</text>
        <path d="${sinePath(188, 24, 0.048, ph + Math.PI)}" fill="none" stroke="#38BDF8" stroke-width="4.5" stroke-linecap="round"/>

        <rect x="22" y="250" width="556" height="138" rx="20" fill="rgba(255,218,77,0.14)" stroke="#FFDA4D" stroke-width="3.2"/>
        <text x="300" y="282" text-anchor="middle" fill="#FFDA4D" font-size="20" font-weight="900">${esc(spec.resultLabel || '③ 2つの波が重なると打ち消し合う！')}</text>
        <path d="${sinePath(336, 22 * (1 - merge * 0.94), 0.048, ph)}" fill="none" stroke="#34D399" stroke-width="5.5" stroke-linecap="round"/>
        <text x="300" y="374" text-anchor="middle" fill="#A7F3D0" font-size="17" font-weight="800">${esc(spec.resultSub || '山 ＋ 谷 ＝ ゼロ（静寂）')}</text>`;
    } else if (mode === 'spectrum') {
      // Animated wavelength / light scattering diagram
      const bands = spec.bands || [
        { label: '青い光（短い波）', color: '#38BDF8', freq: 0.095, amp: 14, note: '散乱しやすい！', beat: 0 },
        { label: '赤い光（長い波）', color: '#FB7185', freq: 0.042, amp: 16, note: 'まっすぐ奥まで届く', beat: 1 },
      ];
      const bh = Math.min(115, Math.floor(300 / Math.max(1, bands.length)));
      bands.forEach((bd, i) => {
        const y = 24 + i * (bh + 18);
        const bp = beatProg(anim, bd.beat != null ? bd.beat : i, 0);
        const endX = 46 + (508 * (bd.reach != null ? bd.reach : 1.0)) * bp;
        svg += `<g opacity="${(0.25 + 0.75 * bp).toFixed(3)}">
          <rect x="22" y="${y}" width="556" height="${bh}" rx="18" fill="rgba(12,24,38,0.88)" stroke="${bd.color}" stroke-width="2.8"/>
          <text x="42" y="${y + 30}" fill="${bd.color}" font-size="19" font-weight="900">${esc(bd.label)}</text>
          ${bd.note ? `<text x="558" y="${y + 30}" text-anchor="end" fill="#FFFFFF" font-size="17" font-weight="800">${esc(bd.note)}</text>` : ''}
          <path d="${sinePath(y + bh * 0.66, bd.amp || 15, bd.freq || 0.06, -lt * 5.5, 46, Math.max(54, endX))}" fill="none" stroke="${bd.color}" stroke-width="4.5" stroke-linecap="round"/>
        </g>`;
      });
      if (spec.footer) {
        svg += `<rect x="22" y="346" width="556" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
          <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="20" font-weight="900">${esc(spec.footer)}</text>`;
      }
    } else {
      // Expanding shockwave / pulse rings (cavitation, Cherenkov, pulsar, echo)
      const cx = spec.cx || 210, cy = 195;
      svg += `<rect x="18" y="18" width="564" height="374" rx="22" fill="rgba(10,20,36,0.9)" stroke="#38BDF8" stroke-width="2.6"/>`;
      for (let k = 0; k < 5; k++) {
        const p = (lt * 0.9 + k * 0.2) % 1;
        const r = 24 + p * 155;
        svg += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="${spec.pulseColor || '#38BDF8'}" stroke-width="3.2" opacity="${((1 - p) * 0.85).toFixed(3)}"/>`;
      }
      svg += `<circle cx="${cx}" cy="${cy}" r="34" fill="${spec.coreColor || '#FFDA4D'}" stroke="#FFFFFF" stroke-width="3.5"/>
        <text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">${esc(spec.coreLabel || '発生源')}</text>`;
      (spec.callouts || []).forEach((co, i) => {
        const bp = beatProg(anim, co.beat != null ? co.beat : Math.min(i, 1), i * 0.12);
        const cy2 = 64 + i * 96;
        svg += `<g opacity="${bp.toFixed(3)}" transform="translate(${((1 - bp) * 18).toFixed(1)},0)">
          <rect x="358" y="${cy2}" width="206" height="78" rx="16" fill="rgba(255,255,255,0.1)" stroke="${co.color || '#FFDA4D'}" stroke-width="2.6"/>
          <text x="461" y="${cy2 + 32}" text-anchor="middle" fill="${co.color || '#FFDA4D'}" font-size="22" font-weight="900">${esc(co.val || '')}</text>
          <text x="461" y="${cy2 + 60}" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">${esc(co.label || '')}</text>
        </g>`;
      });
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 4. ORBIT / CELESTIAL / ROTATION SIMULATOR ====================
  function renderOrbit(spec, anim) {
    const W = 600, H = 410;
    const lt = anim.lt || 0;
    const cx = spec.cx || 300, cy = spec.cy || 195;
    const mode = spec.mode || 'orbit';

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="22" fill="rgba(8,14,34,0.9)" stroke="rgba(129,140,248,0.45)" stroke-width="2.6"/>`;

    if (mode === 'tilt') {
      // Axial tilt comparison (Earth 23.4° vs Uranus 98° / Venus retrograde)
      const items = spec.bodies || [];
      const bw = 256;
      items.slice(0, 2).forEach((b, i) => {
        const bx = i === 0 ? 164 : 436;
        const bp = beatProg(anim, b.beat != null ? b.beat : i, 0);
        const tilt = b.tilt || 0;
        const spin = (b.reverse ? -1 : 1) * lt * 70;
        svg += `<g opacity="${(0.25 + 0.75 * bp).toFixed(3)}">
          <rect x="${bx - bw / 2}" y="30" width="${bw}" height="296" rx="20" fill="rgba(255,255,255,0.06)" stroke="${b.color || '#38BDF8'}" stroke-width="2.8"/>
          <text x="${bx}" y="66" text-anchor="middle" fill="#FFFFFF" font-size="23" font-weight="900">${esc(b.name || '')}</text>
          <g transform="translate(${bx},178) rotate(${tilt})">
            <line x1="0" y1="-82" x2="0" y2="82" stroke="#FFDA4D" stroke-width="3.5" stroke-dasharray="6 4"/>
            <circle cx="0" cy="0" r="54" fill="${b.color || '#38BDF8'}" stroke="#FFFFFF" stroke-width="3"/>
            <ellipse cx="0" cy="0" rx="54" ry="15" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2.2" stroke-dasharray="6 5" stroke-dashoffset="${spin.toFixed(1)}"/>
            <polygon points="0,-88 -7,-74 7,-74" fill="#FFDA4D"/>
          </g>
          <rect x="${bx - 96}" y="274" width="192" height="38" rx="14" fill="${i === 1 ? '#FFDA4D' : 'rgba(56,189,248,0.25)'}"/>
          <text x="${bx}" y="299" text-anchor="middle" fill="${i === 1 ? '#24231F' : '#FFFFFF'}" font-size="19" font-weight="900">${esc(b.badge || '')}</text>
        </g>`;
      });
    } else {
      // Concentric orbital rings with live orbiting bodies
      const center = spec.centerBody || { label: '太陽', r: 36, color: '#FB923C' };
      const rings = spec.rings || [];
      rings.forEach((rg, i) => {
        const rx = rg.rx || (95 + i * 56);
        const ry = rg.ry || (rx * 0.56);
        const speed = rg.speed != null ? rg.speed : (1.2 - i * 0.3);
        const dir = rg.reverse ? -1 : 1;
        const ang = (rg.startDeg || 0) * Math.PI / 180 + dir * lt * speed;
        const px = cx + Math.cos(ang) * rx;
        const py = cy + Math.sin(ang) * ry;
        const bp = beatProg(anim, rg.beat != null ? rg.beat : 0, i * 0.1);
        svg += `<g opacity="${(0.25 + 0.75 * bp).toFixed(3)}">
          <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${rg.orbitColor || 'rgba(255,255,255,0.32)'}" stroke-width="2.5" stroke-dasharray="8 6"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${rg.r || 18}" fill="${rg.color || '#38BDF8'}" stroke="#FFFFFF" stroke-width="2.8"/>
          ${rg.label ? `<rect x="${(px - 44).toFixed(1)}" y="${(py - (rg.r || 18) - 30).toFixed(1)}" width="88" height="24" rx="10" fill="rgba(10,18,36,0.9)" stroke="${rg.color || '#38BDF8'}" stroke-width="1.8"/>
          <text x="${px.toFixed(1)}" y="${(py - (rg.r || 18) - 13).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="900">${esc(rg.label)}</text>` : ''}
        </g>`;
      });
      // Center body
      svg += `<circle cx="${cx}" cy="${cy}" r="${(center.r || 36) + 12}" fill="${center.color || '#FB923C'}" opacity="0.22"/>
        <circle cx="${cx}" cy="${cy}" r="${center.r || 36}" fill="${center.color || '#FB923C'}" stroke="#FFDA4D" stroke-width="3.5"/>
        <text x="${cx}" y="${cy + 6}" text-anchor="middle" fill="#0F172A" font-size="18" font-weight="900">${esc(center.label || '')}</text>`;

      // Corner info badges
      (spec.badges || []).forEach((bg, i) => {
        const bp = beatProg(anim, bg.beat != null ? bg.beat : i, 0);
        const bx = i % 2 === 0 ? 30 : 326;
        const by = i < 2 ? 28 : 326;
        svg += `<g opacity="${bp.toFixed(3)}">
          <rect x="${bx}" y="${by}" width="244" height="54" rx="14" fill="rgba(15,23,42,0.92)" stroke="${bg.color || '#FFDA4D'}" stroke-width="2.4"/>
          <text x="${bx + 122}" y="${by + 23}" text-anchor="middle" fill="${bg.color || '#FFDA4D'}" font-size="15" font-weight="900">${esc(bg.k || '')}</text>
          <text x="${bx + 122}" y="${by + 45}" text-anchor="middle" fill="#FFFFFF" font-size="18" font-weight="900">${esc(bg.v || '')}</text>
        </g>`;
      });
    }

    if (spec.footer) {
      svg += `<rect x="28" y="344" width="544" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="374" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">${esc(spec.footer)}</text>`;
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 5. CLOCK DIFF / CALENDAR VISUALIZER ====================
  function renderClockDiff(spec, anim) {
    const W = 600, H = 410;
    const lt = anim.lt || 0;
    const mode = spec.mode || 'clocks';

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;
    if (mode === 'calendar') {
      // Calendar flip / skipped days (e.g., Meiji Dec 2 -> Jan 1, Gregorian Oct 4 -> Oct 15)
      const left = spec.left || {}, right = spec.right || {};
      const b0 = beatProg(anim, 0, 0), b1 = beatProg(anim, 1, 0);
      [[left, 32, b0, '#38BDF8'], [right, 336, b1, '#FFDA4D']].forEach(([c, x, bp, defCol]) => {
        const col = c.color || defCol;
        svg += `<g transform="translate(${x + 116},176) scale(${(0.82 + 0.18 * easeOutBack(bp)).toFixed(3)}) translate(${-(x + 116)},-176)" opacity="${bp.toFixed(3)}">
          <rect x="${x}" y="42" width="232" height="258" rx="22" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
          <rect x="${x}" y="42" width="232" height="62" rx="18" fill="${col}" stroke="#24231F" stroke-width="3.5"/>
          <text x="${x + 116}" y="82" text-anchor="middle" fill="#24231F" font-size="23" font-weight="900">${esc(c.month || '')}</text>
          <text x="${x + 116}" y="198" text-anchor="middle" fill="#24231F" font-size="78" font-weight="900">${esc(c.day || '')}</text>
          <text x="${x + 116}" y="246" text-anchor="middle" fill="#B45309" font-size="20" font-weight="900">${esc(c.sub || '')}</text>
          <text x="${x + 116}" y="280" text-anchor="middle" fill="#57534E" font-size="16" font-weight="800">${esc(c.note || '')}</text>
        </g>`;
      });
      // Animated jump arrow
      svg += `<g opacity="${b1.toFixed(3)}">
        <path d="M268 172 L326 172" stroke="#FB7185" stroke-width="7" stroke-linecap="round"/>
        <polygon points="334,172 316,158 316,186" fill="#FB7185"/>
        <rect x="242" y="114" width="116" height="36" rx="18" fill="#FB7185" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="138" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">${esc(spec.jumpLabel || '翌日！')}</text>
      </g>`;
    } else {
      // Dual Analog + Digital Clocks (e.g., Diomede Sunday 09:00 vs Monday 06:00, Nepal UTC+5:45!)
      const clocks = spec.clocks || [];
      clocks.slice(0, 2).forEach((ck, i) => {
        const cx = i === 0 ? 156 : 444;
        const cy = 178;
        const bp = beatProg(anim, ck.beat != null ? ck.beat : i, 0);
        const col = ck.color || (i === 0 ? '#38BDF8' : '#FFDA4D');
        const hr = (ck.hour || 9) + (ck.min || 0) / 60;
        const mn = (ck.min || 0);
        const hAng = (hr % 12) * 30 - 90;
        const mAng = (mn % 60) * 6 - 90;
        const sAng = ((lt * 6) % 360) - 90;
        const hx = cx + Math.cos(hAng * Math.PI / 180) * 42;
        const hy = cy + Math.sin(hAng * Math.PI / 180) * 42;
        const mx = cx + Math.cos(mAng * Math.PI / 180) * 58;
        const my = cy + Math.sin(mAng * Math.PI / 180) * 58;
        const sx = cx + Math.cos(sAng * Math.PI / 180) * 62;
        const sy = cy + Math.sin(sAng * Math.PI / 180) * 62;

        svg += `<g opacity="${(0.25 + 0.75 * bp).toFixed(3)}">
          <rect x="${cx - 134}" y="18" width="268" height="314" rx="24" fill="rgba(14,26,42,0.92)" stroke="${col}" stroke-width="3.4"/>
          <rect x="${cx - 104}" y="32" width="208" height="34" rx="17" fill="${col}"/>
          <text x="${cx}" y="55" text-anchor="middle" fill="#0F172A" font-size="17.5" font-weight="900">${esc(ck.label || '')}</text>
          <circle cx="${cx}" cy="${cy}" r="76" fill="#0F172A" stroke="${col}" stroke-width="4"/>
          ${[0,30,60,90,120,150,180,210,240,270,300,330].map(d => {
            const rad = d * Math.PI / 180;
            const r1 = d % 90 === 0 ? 60 : 65;
            return `<line x1="${(cx + Math.cos(rad) * r1).toFixed(1)}" y1="${(cy + Math.sin(rad) * r1).toFixed(1)}" x2="${(cx + Math.cos(rad) * 70).toFixed(1)}" y2="${(cy + Math.sin(rad) * 70).toFixed(1)}" stroke="#CBD5E1" stroke-width="${d % 90 === 0 ? 3 : 1.5}"/>`;
          }).join('')}
          <line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${col}" stroke-width="4.2" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#FB7185" stroke-width="2" stroke-linecap="round"/>
          <circle cx="${cx}" cy="${cy}" r="6" fill="${col}"/>
          <text x="${cx}" y="286" text-anchor="middle" fill="#FFFFFF" font-size="25" font-weight="900">${esc(ck.timeText || '')}</text>
          ${ck.sub ? `<text x="${cx}" y="314" text-anchor="middle" fill="${col}" font-size="16" font-weight="800">${esc(ck.sub)}</text>` : ''}
        </g>`;
      });
      // Center diff badge
      if (spec.diffBadge) {
        const db = beatProg(anim, 1, 0.05);
        svg += `<g transform="translate(300,178) scale(${(0.75 + 0.25 * easeOutBack(db)).toFixed(3)})" opacity="${(0.4 + 0.6 * db).toFixed(3)}">
          <rect x="-56" y="-26" width="112" height="52" rx="26" fill="#FB7185" stroke="#FFF" stroke-width="3.2"/>
          <text x="0" y="7" text-anchor="middle" fill="#FFFFFF" font-size="20" font-weight="900">${esc(spec.diffBadge)}</text>
        </g>`;
      }
    }

    if (spec.footer) {
      svg += `<rect x="22" y="348" width="556" height="48" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="300" y="379" text-anchor="middle" fill="#24231F" font-size="19.5" font-weight="900">${esc(spec.footer)}</text>`;
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 6. SCALE CHART (BARS / GAUGE / RATIO) ====================
  function renderScaleChart(spec, anim) {
    const W = 600, H = 410;
    const mode = spec.mode || 'bars';

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;
    if (mode === 'gauge') {
      // Semicircle sweeping needle gauge + key callouts
      const bp = beatProg(anim, 0, 0);
      const valRatio = clamp(spec.ratio != null ? spec.ratio : 0.78, 0.05, 0.98) * bp;
      const cx = 300, cy = 228, R = 148;
      const startAng = Math.PI, endAng = Math.PI + Math.PI * valRatio;
      const nx = cx + Math.cos(endAng) * (R - 18);
      const ny = cy + Math.sin(endAng) * (R - 18);
      const col = spec.color || '#FFDA4D';

      svg += `<path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="28" stroke-linecap="round"/>
        <path d="M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${(cx + Math.cos(endAng) * R).toFixed(1)} ${(cy + Math.sin(endAng) * R).toFixed(1)}" fill="none" stroke="${col}" stroke-width="28" stroke-linecap="round"/>
        <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="14" fill="${col}" stroke="#24231F" stroke-width="3.5"/>
        <text x="${cx - R}" y="${cy + 36}" text-anchor="middle" fill="#94A3B8" font-size="16" font-weight="800">${esc(spec.minLabel || '0')}</text>
        <text x="${cx + R}" y="${cy + 36}" text-anchor="middle" fill="#94A3B8" font-size="16" font-weight="800">${esc(spec.maxLabel || 'MAX')}</text>
        <text x="${cx}" y="${cy - 34}" text-anchor="middle" fill="${col}" font-size="44" font-weight="900">${esc(spec.value || '')}</text>
        <text x="${cx}" y="${cy + 70}" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">${esc(spec.label || '')}</text>`;
      if (spec.sub) {
        svg += `<rect x="44" y="324" width="512" height="58" rx="16" fill="rgba(15,23,42,0.9)" stroke="${col}" stroke-width="2.6"/>
          <text x="300" y="360" text-anchor="middle" fill="#FFDA4D" font-size="19.5" font-weight="900">${esc(spec.sub)}</text>`;
      }
    } else if (mode === 'ratio') {
      // Proportional visual circle / scale comparison (e.g., Ganymede vs Mercury, Brain 1400g -> 50g)
      const items = spec.items || [];
      const maxVal = Math.max(1, ...items.map(it => Number(it.num) || 1));
      const centers = items.length === 2 ? [172, 428] : [118, 300, 482];
      items.slice(0, 3).forEach((it, i) => {
        const bp = beatProg(anim, it.beat != null ? it.beat : Math.min(i, 1), i * 0.12);
        const ratio = Math.sqrt(clamp((Number(it.num) || 1) / maxVal, 0.08, 1));
        const r = Math.max(26, ratio * (items.length === 2 ? 102 : 76)) * bp;
        const cx = centers[i];
        const cy = 172;
        const col = it.color || ['#38BDF8', '#FFDA4D', '#FB7185'][i % 3];
        svg += `<g opacity="${(0.2 + 0.8 * bp).toFixed(3)}">
          <circle cx="${cx}" cy="${cy}" r="${(r + 10).toFixed(1)}" fill="${col}" opacity="0.18"/>
          <circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${col}" stroke="#FFFFFF" stroke-width="3.5"/>
          <text x="${cx}" y="${cy + 7}" text-anchor="middle" fill="#0F172A" font-size="${r > 58 ? 26 : 19}" font-weight="900">${esc(it.val || '')}</text>
          <text x="${cx}" y="302" text-anchor="middle" fill="#FFFFFF" font-size="21" font-weight="900">${esc(it.label || '')}</text>
          ${it.sub ? `<text x="${cx}" y="328" text-anchor="middle" fill="${col}" font-size="15.5" font-weight="800">${esc(it.sub)}</text>` : ''}
        </g>`;
      });
      if (spec.footer) {
        svg += `<rect x="24" y="348" width="552" height="46" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
          <text x="300" y="378" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">${esc(spec.footer)}</text>`;
      }
    } else {
      // Animated Horizontal Proportional Bar Chart
      const items = spec.items || [];
      const maxVal = Math.max(1, ...items.map(it => Number(it.num) || 1));
      const n = Math.max(1, items.length);
      const rowH = Math.min(92, Math.floor(312 / n));
      const startY = 20;
      items.forEach((it, i) => {
        const y = startY + i * (rowH + 10);
        const bp = beatProg(anim, it.beat != null ? it.beat : (i === 0 ? 0 : Math.min(1, i)), i * 0.1);
        const barMaxW = 470;
        const bw = Math.max(36, ((Number(it.num) || 1) / maxVal) * barMaxW * bp);
        const col = it.color || (it.highlight ? '#FFDA4D' : ['#38BDF8', '#2DD4BF', '#FB7185', '#A78BFA'][i % 4]);
        svg += `<g opacity="${(0.25 + 0.75 * bp).toFixed(3)}">
          <text x="26" y="${y + 24}" fill="#FFFFFF" font-size="20" font-weight="900">${esc(it.label || '')}</text>
          <text x="574" y="${y + 24}" text-anchor="end" fill="${col}" font-size="22" font-weight="900">${esc(it.val || '')}</text>
          <rect x="26" y="${y + 34}" width="548" height="34" rx="12" fill="rgba(255,255,255,0.1)"/>
          <rect x="26" y="${y + 34}" width="${bw.toFixed(1)}" height="34" rx="12" fill="${col}"/>
          ${it.sub ? `<text x="38" y="${y + 57}" fill="#0F172A" font-size="15.5" font-weight="900">${esc(it.sub)}</text>` : ''}
        </g>`;
      });
      if (spec.footer) {
        svg += `<rect x="24" y="350" width="552" height="46" rx="14" fill="rgba(12,20,34,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
          <text x="300" y="380" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">${esc(spec.footer)}</text>`;
      }
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 7. ANATOMY / CALLOUT BLUEPRINT ====================
  function renderAnatomy(spec, anim) {
    const W = 600, H = 410;
    const lt = anim.lt || 0;
    const bob = Math.sin(lt * 2.2) * 4;
    const cx = spec.cx || 210, cy = spec.cy || 195;

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">
      <rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="22" fill="rgba(10,22,38,0.88)" stroke="rgba(56,189,248,0.4)" stroke-width="2.4"/>
      <g opacity="0.16" stroke="#38BDF8" stroke-width="1">
        ${[100,200,300,400,500].map(x => `<line x1="${x}" y1="18" x2="${x}" y2="392"/>`).join('')}
        ${[100,200,300].map(y => `<line x1="18" y1="${y}" x2="582" y2="${y}"/>`).join('')}
      </g>`;

    // Central illustrated subject (either custom svgFragment or scaled vector icon)
    svg += `<g transform="translate(${cx},${(cy + bob).toFixed(1)})">
      <circle cx="0" cy="0" r="102" fill="rgba(56,189,248,0.12)" stroke="rgba(255,218,77,0.5)" stroke-width="2.5" stroke-dasharray="8 6"/>
      ${spec.svgFragment ? spec.svgFragment : `<g transform="translate(-78,-78) scale(2.44)">${iconInner(spec.icon || 'spark', spec.iconColor || '#FFDA4D', spec.iconAccent || '#38BDF8')}</g>`}
    </g>`;

    // Beat-synced callout leader lines on the right
    const pins = spec.callouts || [];
    pins.slice(0, 3).forEach((p, i) => {
      const bp = beatProg(anim, p.beat != null ? p.beat : Math.min(i, 1), i * 0.14);
      const active = isBeatActive(anim, p.beat);
      const col = p.color || ['#FFDA4D', '#38BDF8', '#34D399'][i % 3];
      const py = 46 + i * 112;
      const ax = p.ax != null ? p.ax : (cx + 55);
      const ay = p.ay != null ? p.ay : (cy - 55 + i * 55);
      svg += `<g opacity="${(0.2 + 0.8 * bp).toFixed(3)}">
        <polyline points="${ax},${ay} 336,${py + 44} 352,${py + 44}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="5 3"/>
        <circle cx="${ax}" cy="${ay}" r="8" fill="${col}" stroke="#0F172A" stroke-width="2.5"/>
        <rect x="352" y="${py}" width="220" height="88" rx="16" fill="rgba(15,28,46,0.95)" stroke="${active ? '#FFDA4D' : col}" stroke-width="${active ? 3.6 : 2.5}"/>
        <text x="368" y="${py + 34}" fill="${col}" font-size="18.5" font-weight="900">${esc(p.title || '')}</text>
        <text x="368" y="${py + 64}" fill="#E2E8F0" font-size="15" font-weight="700">${esc(p.sub || '')}</text>
      </g>`;
    });

    if (spec.subjectLabel) {
      svg += `<rect x="${cx - 118}" y="330" width="236" height="42" rx="14" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
        <text x="${cx}" y="358" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">${esc(spec.subjectLabel)}</text>`;
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 8. ETYMOLOGY / WORD & SYMBOL MORPH ====================
  function renderEtymology(spec, anim) {
    const W = 600, H = 410;
    const mode = spec.mode || 'split';
    const b0 = beatProg(anim, 0, 0), b1 = beatProg(anim, 1, 0);

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;
    if (mode === 'morph') {
      // Visually animate flip/rotate/morph from Source Glyph -> Modern Glyph!
      const rot = (spec.rotateDeg || 180) * easeInOutCubic(b1);
      svg += `<rect x="20" y="20" width="246" height="232" rx="22" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" stroke-width="3"/>
        <text x="143" y="54" text-anchor="middle" fill="#7DD3FC" font-size="17" font-weight="900">${esc(spec.fromTag || '元の形・言葉')}</text>
        <g transform="translate(143,144) rotate(${(rot * 0.2).toFixed(1)})">
          ${spec.fromSvg ? spec.fromSvg : `<text x="0" y="22" text-anchor="middle" fill="#FFFFFF" font-size="${(spec.fromText || '').length > 5 ? 32 : 64}" font-weight="900">${esc(spec.fromText || '')}</text>`}
        </g>
        <text x="143" y="232" text-anchor="middle" fill="#CBD5E1" font-size="17" font-weight="800">${esc(spec.fromSub || '')}</text>

        <circle cx="300" cy="136" r="28" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
        <text x="300" y="145" text-anchor="middle" fill="#24231F" font-size="28" font-weight="900">➔</text>

        <g opacity="${(0.3 + 0.7 * b1).toFixed(3)}">
          <rect x="334" y="20" width="246" height="232" rx="22" fill="rgba(255,218,77,0.18)" stroke="#FFDA4D" stroke-width="3.6"/>
          <text x="457" y="54" text-anchor="middle" fill="#FFDA4D" font-size="17" font-weight="900">${esc(spec.toTag || '現在の姿')}</text>
          <g transform="translate(457,144) scale(${(0.75 + 0.25 * easeOutBack(b1)).toFixed(3)})">
            ${spec.toSvg ? spec.toSvg : `<text x="0" y="24" text-anchor="middle" fill="#FFDA4D" font-size="${(spec.toText || '').length > 5 ? 34 : 74}" font-weight="900">${esc(spec.toText || '')}</text>`}
          </g>
          <text x="457" y="232" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="900">${esc(spec.toSub || '')}</text>
        </g>
        <rect x="20" y="274" width="560" height="114" rx="20" fill="#FFFDF7" stroke="#24231F" stroke-width="4"/>
        <text x="300" y="320" text-anchor="middle" fill="#B45309" font-size="22" font-weight="900">${esc(spec.explainTitle || '')}</text>
        <text x="300" y="358" text-anchor="middle" fill="#24231F" font-size="20" font-weight="800">${esc(spec.explainSub || '')}</text>`;
    } else {
      // Root breakdown: 2 or 3 colorful root tiles combining into the target word!
      const parts = spec.parts || [];
      const m = Math.max(1, parts.length);
      const pw = m === 2 ? 248 : 172;
      const gap = m === 2 ? 48 : 20;
      const startX = (W - (m * pw + (m - 1) * gap)) / 2;

      parts.slice(0, 3).forEach((pt, i) => {
        const x = startX + i * (pw + gap);
        const bp = beatProg(anim, pt.beat != null ? pt.beat : 0, i * 0.14);
        const col = pt.color || ['#38BDF8', '#2DD4BF', '#FB7185'][i % 3];
        svg += `<g opacity="${bp.toFixed(3)}" transform="translate(0,${((1 - bp) * 16).toFixed(1)})">
          <rect x="${x}" y="22" width="${pw}" height="176" rx="20" fill="rgba(15,28,46,0.94)" stroke="${col}" stroke-width="3.2"/>
          <g transform="translate(${x + pw / 2 - 24},34) scale(0.75)">${iconInner(pt.icon || 'letter', col, '#FFDA4D')}</g>
          <text x="${x + pw / 2}" y="122" text-anchor="middle" fill="${col}" font-size="${(pt.word || '').length > 7 ? 20 : 27}" font-weight="900">${esc(pt.word || '')}</text>
          <text x="${x + pw / 2}" y="154" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800">${esc(pt.meaning || '')}</text>
          ${pt.lang ? `<text x="${x + pw / 2}" y="180" text-anchor="middle" fill="#94A3B8" font-size="13.5" font-weight="700">${esc(pt.lang)}</text>` : ''}
        </g>`;
        if (i < m - 1) {
          svg += `<circle cx="${x + pw + gap / 2}" cy="110" r="18" fill="#FFDA4D" stroke="#24231F" stroke-width="3"/>
            <text x="${x + pw + gap / 2}" y="117" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">${esc(spec.op || '＋')}</text>`;
        }
      });

      // Downward arrow into golden result plaque
      svg += `<g opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <polygon points="300,242 284,214 316,214" fill="#FFDA4D"/>
        <rect x="34" y="250" width="532" height="136" rx="24" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
        <text x="300" y="286" text-anchor="middle" fill="#9A3412" font-size="18" font-weight="900">${esc(spec.resultTag || '誕生した言葉・名前')}</text>
        <text x="300" y="330" text-anchor="middle" fill="#24231F" font-size="34" font-weight="900">${esc(spec.result || '')}</text>
        ${spec.resultSub ? `<text x="300" y="366" text-anchor="middle" fill="#44403C" font-size="18" font-weight="800">${esc(spec.resultSub)}</text>` : ''}
      </g>`;
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 9. BEFORE / AFTER (MYTH VS REALITY WIPE) ====================
  function renderBeforeAfter(spec, anim) {
    const W = 600, H = 410;
    const b0 = beatProg(anim, 0, 0), b1 = beatProg(anim, 1, 0);
    const L = spec.before || {}, R = spec.after || {};
    const splitX = 300;
    const revealW = 280 * easeOutCubic(b1);

    return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">
      <g opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="20" width="272" height="312" rx="22" fill="${L.bg || 'rgba(100,116,139,0.22)'}" stroke="${L.color || '#94A3B8'}" stroke-width="3.2"/>
        <rect x="66" y="36" width="172" height="34" rx="17" fill="${L.color || '#64748B'}"/>
        <text x="152" y="59" text-anchor="middle" fill="#FFFFFF" font-size="17" font-weight="900">${esc(L.badge || 'BEFORE / 誤解')}</text>
        <g transform="translate(108,88) scale(1.38)">${iconInner(L.icon || 'cross', L.color || '#FB7185', '#FFFFFF')}</g>
        <text x="152" y="218" text-anchor="middle" fill="#FFFFFF" font-size="24" font-weight="900">${esc(L.title || '')}</text>
        <text x="152" y="256" text-anchor="middle" fill="#CBD5E1" font-size="17.5" font-weight="700">${esc(L.sub || '')}</text>
        ${L.note ? `<text x="152" y="294" text-anchor="middle" fill="#94A3B8" font-size="16" font-weight="700">${esc(L.note)}</text>` : ''}
      </g>

      <clipPath id="baReveal"><rect x="308" y="14" width="${(revealW + 4).toFixed(1)}" height="328"/></clipPath>
      <g clip-path="url(#baReveal)">
        <rect x="312" y="20" width="272" height="312" rx="22" fill="${R.bg || 'rgba(255,218,77,0.18)'}" stroke="${R.color || '#FFDA4D'}" stroke-width="3.6"/>
        <rect x="362" y="36" width="172" height="34" rx="17" fill="${R.color || '#FFDA4D'}"/>
        <text x="448" y="59" text-anchor="middle" fill="#0F172A" font-size="17" font-weight="900">${esc(R.badge || 'AFTER / 真実')}</text>
        <g transform="translate(404,88) scale(1.38)">${iconInner(R.icon || 'check', R.color || '#34D399', '#FFFFFF')}</g>
        <text x="448" y="218" text-anchor="middle" fill="#FFDA4D" font-size="24" font-weight="900">${esc(R.title || '')}</text>
        <text x="448" y="256" text-anchor="middle" fill="#FFFFFF" font-size="17.5" font-weight="800">${esc(R.sub || '')}</text>
        ${R.note ? `<text x="448" y="294" text-anchor="middle" fill="#FDE68A" font-size="16" font-weight="800">${esc(R.note)}</text>` : ''}
      </g>

      <circle cx="${splitX}" cy="176" r="26" fill="#FFDA4D" stroke="#24231F" stroke-width="3.5"/>
      <text x="${splitX}" y="185" text-anchor="middle" fill="#24231F" font-size="25" font-weight="900">➔</text>

      ${spec.footer ? `<rect x="16" y="348" width="568" height="46" rx="14" fill="rgba(12,20,34,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="300" y="378" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">${esc(spec.footer)}</text>` : ''}
    </svg>`;
  }

  // ==================== 10. NETWORK / CAST / LINEAGE WEB ====================
  function renderNetwork(spec, anim) {
    const W = 600, H = 410;
    const lt = anim.lt || 0;
    const dashOff = (-(lt * 34) % 24).toFixed(1);
    const hub = spec.hub || { title: '中心', icon: 'star' };
    const nodes = (spec.nodes || []).slice(0, 4);
    const cx = 300, cy = nodes.length <= 3 ? 116 : 196;

    const positions = nodes.length === 2
      ? [[152, 290], [448, 290]]
      : nodes.length === 3
        ? [[106, 292], [300, 306], [494, 292]]
        : [[116, 86], [484, 86], [116, 308], [484, 308]];

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;
    // Connectors first
    nodes.forEach((nd, i) => {
      const [nx, ny] = positions[i];
      const bp = beatProg(anim, nd.beat != null ? nd.beat : (i < 2 ? 0 : 1), (i % 2) * 0.14);
      const col = nd.color || ['#38BDF8', '#2DD4BF', '#FB7185', '#A78BFA'][i % 4];
      svg += `<path d="M${cx} ${cy} Q${((cx + nx) / 2).toFixed(1)} ${cy} ${nx} ${ny}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="8 6" stroke-dashoffset="${dashOff}" opacity="${bp.toFixed(3)}"/>`;
    });

    // Central Hub
    const hubW = Math.max(176, (hub.title || '').length * 18 + 64);
    svg += `<g>
      <rect x="${(cx - hubW / 2).toFixed(1)}" y="${cy - 48}" width="${hubW}" height="96" rx="24" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <g transform="translate(${(cx - hubW / 2 + 12).toFixed(1)},${cy - 24}) scale(0.75)">${iconInner(hub.icon || 'star', '#24231F', '#DC2626')}</g>
      <text x="${(cx + 18).toFixed(1)}" y="${cy - 4}" text-anchor="middle" fill="#24231F" font-size="22" font-weight="900">${esc(hub.title || '')}</text>
      ${hub.sub ? `<text x="${(cx + 18).toFixed(1)}" y="${cy + 24}" text-anchor="middle" fill="#78350F" font-size="15" font-weight="800">${esc(hub.sub)}</text>` : ''}
    </g>`;

    // Surrounding Nodes
    const nw = nodes.length === 3 ? 176 : 206;
    const nh = nodes.length === 4 ? 104 : 114;
    nodes.forEach((nd, i) => {
      const [nx, ny] = positions[i];
      const bp = beatProg(anim, nd.beat != null ? nd.beat : (i < 2 ? 0 : 1), (i % 2) * 0.14);
      const col = nd.color || ['#38BDF8', '#2DD4BF', '#FB7185', '#A78BFA'][i % 4];
      svg += `<g transform="translate(${nx},${ny}) scale(${(0.78 + 0.22 * easeOutBack(bp)).toFixed(3)})" opacity="${bp.toFixed(3)}">
        <rect x="${-nw / 2}" y="${-nh / 2}" width="${nw}" height="${nh}" rx="18" fill="rgba(14,26,42,0.95)" stroke="${col}" stroke-width="3"/>
        <text x="0" y="${-nh / 2 + 28}" text-anchor="middle" fill="${col}" font-size="14.5" font-weight="900">${esc(nd.tag || '')}</text>
        <text x="0" y="${-nh / 2 + 58}" text-anchor="middle" fill="#FFFFFF" font-size="${(nd.title || '').length > 9 ? 17 : 20}" font-weight="900">${esc(nd.title || '')}</text>
        ${nd.sub ? `<text x="0" y="${-nh / 2 + 86}" text-anchor="middle" fill="#CBD5E1" font-size="14" font-weight="700">${esc(nd.sub)}</text>` : ''}
      </g>`;
    });

    svg += '</svg>';
    return svg;
  }

  // ==================== 11. STORYBOARD (3-PANEL VISUAL FILMSTRIP) ====================
  function renderStoryboard(spec, anim) {
    const W = 600, H = 410;
    const panels = (spec.panels || []).slice(0, 3);
    const n = Math.max(1, panels.length);
    const pw = n === 2 ? 268 : 178;
    const gap = n === 2 ? 28 : 15;
    const startX = (W - (n * pw + (n - 1) * gap)) / 2;

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">`;
    panels.forEach((p, i) => {
      const x = startX + i * (pw + gap);
      const bp = beatProg(anim, p.beat != null ? p.beat : (i === 0 ? 0 : Math.min(1, i - 1)), i * 0.14);
      const active = isBeatActive(anim, p.beat);
      const col = p.color || ['#38BDF8', '#2DD4BF', '#FFDA4D'][i % 3];
      const isLast = i === n - 1;

      svg += `<g transform="translate(${x + pw / 2},180) scale(${(active ? 1.03 : 0.96) * (0.85 + 0.15 * bp)}) translate(${-(x + pw / 2)},-180)" opacity="${(0.2 + 0.8 * bp).toFixed(3)}">
        <rect x="${x}" y="26" width="${pw}" height="304" rx="20" fill="${isLast ? 'rgba(255,218,77,0.16)' : 'rgba(14,26,42,0.92)'}" stroke="${active ? '#FFDA4D' : col}" stroke-width="${active ? 4 : 2.8}"/>
        <rect x="${x + 14}" y="40" width="${pw - 28}" height="30" rx="15" fill="${col}"/>
        <text x="${x + pw / 2}" y="61" text-anchor="middle" fill="#0F172A" font-size="15.5" font-weight="900">${esc(p.year || `STEP ${i + 1}`)}</text>
        <circle cx="${x + pw / 2}" cy="136" r="44" fill="rgba(255,255,255,0.08)" stroke="${col}" stroke-width="2.2"/>
        <g transform="translate(${x + pw / 2 - 32},104)">${iconInner(p.icon || 'spark', col, '#FFDA4D')}</g>
        <text x="${x + pw / 2}" y="216" text-anchor="middle" fill="#FFFFFF" font-size="${n === 3 ? 18.5 : 22}" font-weight="900">${esc(p.title || '')}</text>
        ${p.sub ? `<text x="${x + pw / 2}" y="250" text-anchor="middle" fill="#CBD5E1" font-size="14.5" font-weight="700">${esc(p.sub)}</text>` : ''}
        ${p.sub2 ? `<text x="${x + pw / 2}" y="276" text-anchor="middle" fill="${col}" font-size="14.5" font-weight="800">${esc(p.sub2)}</text>` : ''}
      </g>`;

      if (i < n - 1) {
        svg += `<polygon points="${x + pw + gap - 2},178 ${x + pw + 2},166 ${x + pw + 2},190" fill="#FFDA4D" opacity="${bp.toFixed(2)}"/>`;
      }
    });

    if (spec.footer) {
      svg += `<rect x="20" y="348" width="560" height="46" rx="14" fill="rgba(12,20,34,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="300" y="378" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">${esc(spec.footer)}</text>`;
    }
    svg += '</svg>';
    return svg;
  }

  // ==================== 12. SCOREBOARD / BROADCAST RECORD ====================
  function renderScoreboard(spec, anim) {
    const W = 600, H = 410;
    const b0 = beatProg(anim, 0, 0), b1 = beatProg(anim, 1, 0);
    const col = spec.color || '#FFDA4D';
    const rows = (spec.rows || []).slice(0, 3);

    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">
      <rect x="18" y="16" width="564" height="378" rx="24" fill="#0A1220" stroke="${col}" stroke-width="3.8"/>
      <rect x="18" y="16" width="564" height="54" rx="20" fill="${col}"/>
      <text x="300" y="51" text-anchor="middle" fill="#0F172A" font-size="22" font-weight="900">${esc(spec.header || 'OFFICIAL RECORD')}</text>
      <g transform="translate(300,148) scale(${(0.82 + 0.18 * easeOutBack(b0)).toFixed(3)})" opacity="${b0.toFixed(3)}">
        <rect x="-240" y="-56" width="480" height="112" rx="18" fill="#111C30" stroke="rgba(255,218,77,0.55)" stroke-width="2.6"/>
        <text x="0" y="12" text-anchor="middle" fill="${col}" font-size="${(spec.bigScore || '').length > 9 ? 42 : 58}" font-weight="900" letter-spacing="0.04em">${esc(spec.bigScore || '')}</text>
        ${spec.scoreSub ? `<text x="0" y="42" text-anchor="middle" fill="#E2E8F0" font-size="17" font-weight="800">${esc(spec.scoreSub)}</text>` : ''}
      </g>`;

    rows.forEach((r, i) => {
      const y = 224 + i * 52;
      const bp = beatProg(anim, r.beat != null ? r.beat : 1, i * 0.12);
      const rc = r.color || ['#38BDF8', '#34D399', '#FB7185'][i % 3];
      svg += `<g opacity="${bp.toFixed(3)}" transform="translate(${((1 - bp) * 16).toFixed(1)},0)">
        <rect x="42" y="${y}" width="516" height="42" rx="12" fill="rgba(255,255,255,0.08)" stroke="${rc}" stroke-width="2"/>
        <text x="62" y="${y + 27}" fill="#CBD5E1" font-size="17" font-weight="800">${esc(r.k || '')}</text>
        <text x="538" y="${y + 27}" text-anchor="end" fill="${rc}" font-size="19.5" font-weight="900">${esc(r.v || '')}</text>
      </g>`;
    });

    svg += '</svg>';
    return svg;
  }

  // ==================== 13. VISUAL VERSUS (ILLUSTRATED SPLIT COMPARE) ====================
  function renderVersus(spec, anim) {
    const W = 600, H = 410;
    const L = spec.left || {}, R = spec.right || {};
    const b0 = beatProg(anim, L.beat != null ? L.beat : 0, 0);
    const b1 = beatProg(anim, R.beat != null ? R.beat : (anim.lineCount > 1 ? 1 : 0), 0.12);
    const lc = L.color || '#38BDF8', rc = R.color || '#FFDA4D';

    return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">
      <g transform="translate(152,175) scale(${(0.86 + 0.14 * easeOutBack(b0)).toFixed(3)}) translate(-152,-175)" opacity="${(0.25 + 0.75 * b0).toFixed(3)}">
        <rect x="16" y="18" width="268" height="316" rx="24" fill="rgba(56,189,248,0.13)" stroke="${lc}" stroke-width="3.4"/>
        <rect x="64" y="34" width="172" height="32" rx="16" fill="${lc}"/>
        <text x="150" y="56" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">${esc(L.badge || '')}</text>
        <g transform="translate(110,80) scale(1.25)">${iconInner(L.icon || 'spark', lc, '#FFFFFF')}</g>
        <text x="150" y="196" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">${esc(L.title || '')}</text>
        ${L.big ? `<text x="150" y="236" text-anchor="middle" fill="${lc}" font-size="29" font-weight="900">${esc(L.big)}</text>` : ''}
        <text x="150" y="274" text-anchor="middle" fill="#E2E8F0" font-size="16.5" font-weight="700">${esc(L.desc || '')}</text>
        ${L.meter != null ? `<rect x="44" y="294" width="212" height="16" rx="8" fill="rgba(255,255,255,0.14)"/><rect x="44" y="294" width="${(212 * clamp(L.meter, 0.05, 1) * b0).toFixed(1)}" height="16" rx="8" fill="${lc}"/>` : ''}
      </g>

      <g transform="translate(448,175) scale(${(0.86 + 0.14 * easeOutBack(b1)).toFixed(3)}) translate(-448,-175)" opacity="${(0.25 + 0.75 * b1).toFixed(3)}">
        <rect x="316" y="18" width="268" height="316" rx="24" fill="rgba(255,218,77,0.14)" stroke="${rc}" stroke-width="3.6"/>
        <rect x="364" y="34" width="172" height="32" rx="16" fill="${rc}"/>
        <text x="450" y="56" text-anchor="middle" fill="#0F172A" font-size="16.5" font-weight="900">${esc(R.badge || '')}</text>
        <g transform="translate(410,80) scale(1.25)">${iconInner(R.icon || 'star', rc, '#FFFFFF')}</g>
        <text x="450" y="196" text-anchor="middle" fill="#FFFFFF" font-size="22" font-weight="900">${esc(R.title || '')}</text>
        ${R.big ? `<text x="450" y="236" text-anchor="middle" fill="${rc}" font-size="29" font-weight="900">${esc(R.big)}</text>` : ''}
        <text x="450" y="274" text-anchor="middle" fill="#E2E8F0" font-size="16.5" font-weight="700">${esc(R.desc || '')}</text>
        ${R.meter != null ? `<rect x="344" y="294" width="212" height="16" rx="8" fill="rgba(255,255,255,0.14)"/><rect x="344" y="294" width="${(212 * clamp(R.meter, 0.05, 1) * b1).toFixed(1)}" height="16" rx="8" fill="${rc}"/>` : ''}
      </g>

      <circle cx="300" cy="174" r="26" fill="#FFDA4D" stroke="#24231F" stroke-width="4"/>
      <text x="300" y="182" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">${esc(spec.center || 'VS')}</text>

      ${spec.footer ? `<rect x="16" y="348" width="568" height="46" rx="14" fill="rgba(12,20,34,0.92)" stroke="#FFDA4D" stroke-width="2.6"/>
        <text x="300" y="378" text-anchor="middle" fill="#FFDA4D" font-size="19" font-weight="900">${esc(spec.footer)}</text>` : ''}
    </svg>`;
  }

  // ==================== 14. ANIMATED HERO VISUAL (INTRO / POSTER) ====================
  function renderHeroScene(spec, anim) {
    const W = 600, H = 350;
    const lt = anim.lt || 0;
    const bob = Math.sin(lt * 2.5) * 6;
    const rot = (lt * 16) % 360;
    const mainCol = spec.color || '#FFDA4D';
    const subCol = spec.secondary || '#38BDF8';
    const leftBadge = spec.leftBadge || '';
    const rightBadge = spec.rightBadge || '';
    const stat = spec.stat || '';

    return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" style="display:block">
      <defs>
        <radialGradient id="heroG" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stop-color="${mainCol}" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="${mainCol}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="300" cy="175" r="158" fill="url(#heroG)"/>
      <g transform="translate(300,175) rotate(${rot.toFixed(1)})">
        <circle cx="0" cy="0" r="118" fill="none" stroke="${mainCol}" stroke-width="2.5" stroke-dasharray="14 10" opacity="0.55"/>
        <circle cx="0" cy="0" r="142" fill="none" stroke="${subCol}" stroke-width="1.8" stroke-dasharray="6 10" opacity="0.38"/>
      </g>
      <g transform="translate(300,${(172 + bob).toFixed(1)})">
        <circle cx="0" cy="0" r="92" fill="rgba(12,24,42,0.88)" stroke="${mainCol}" stroke-width="4"/>
        ${spec.svgFragment ? spec.svgFragment : `<g transform="translate(-62,-62) scale(1.94)">${iconInner(spec.icon || 'spark', mainCol, subCol)}</g>`}
      </g>
      ${leftBadge ? `<g transform="translate(0,${(-bob * 0.6).toFixed(1)})">
        <rect x="20" y="54" width="${Math.max(146, leftBadge.length * 16 + 28)}" height="46" rx="15" fill="#FFFDF7" stroke="#24231F" stroke-width="3.5"/>
        <text x="${20 + Math.max(146, leftBadge.length * 16 + 28) / 2}" y="84" text-anchor="middle" fill="#24231F" font-size="19" font-weight="900">${esc(leftBadge)}</text>
      </g>` : ''}
      ${rightBadge ? `<g transform="translate(0,${(bob * 0.6).toFixed(1)})">
        <rect x="${W - 20 - Math.max(146, rightBadge.length * 16 + 28)}" y="246" width="${Math.max(146, rightBadge.length * 16 + 28)}" height="46" rx="15" fill="${subCol}" stroke="#24231F" stroke-width="3.5"/>
        <text x="${W - 20 - Math.max(146, rightBadge.length * 16 + 28) / 2}" y="276" text-anchor="middle" fill="#0F172A" font-size="19" font-weight="900">${esc(rightBadge)}</text>
      </g>` : ''}
      ${stat ? `<rect x="190" y="290" width="220" height="42" rx="21" fill="${mainCol}" stroke="#24231F" stroke-width="3.2"/>
        <text x="300" y="318" text-anchor="middle" fill="#24231F" font-size="21" font-weight="900">${esc(stat)}</text>` : ''}
    </svg>`;
  }

  // ==================== MASTER DISPATCHER ====================
  function render(visual, anim) {
    if (!visual) return null;

    // 1) Custom bespoke animated SVG registered by name
    if (typeof visual === 'string') {
      if (window.BESPOKE_SCENES && typeof window.BESPOKE_SCENES[visual] === 'function') {
        return window.BESPOKE_SCENES[visual](anim.lt || 0, anim);
      }
      return null;
    }

    if (typeof visual !== 'object') return null;
    const kind = visual.kind;
    if (kind === 'custom' && visual.name && window.BESPOKE_SCENES && window.BESPOKE_SCENES[visual.name]) {
      return window.BESPOKE_SCENES[visual.name](anim.lt || 0, anim, visual);
    }
    if (kind === 'map' && window.MAP_ENGINE) return window.MAP_ENGINE.render(visual, anim);
    if (kind === 'layers') return renderLayers(visual, anim);
    if (kind === 'mechanism') return renderMechanism(visual, anim);
    if (kind === 'wave') return renderWave(visual, anim);
    if (kind === 'orbit') return renderOrbit(visual, anim);
    if (kind === 'clock_diff') return renderClockDiff(visual, anim);
    if (kind === 'scale_chart') return renderScaleChart(visual, anim);
    if (kind === 'anatomy') return renderAnatomy(visual, anim);
    if (kind === 'etymology') return renderEtymology(visual, anim);
    if (kind === 'before_after') return renderBeforeAfter(visual, anim);
    if (kind === 'network') return renderNetwork(visual, anim);
    if (kind === 'storyboard') return renderStoryboard(visual, anim);
    if (kind === 'scoreboard') return renderScoreboard(visual, anim);
    if (kind === 'versus') return renderVersus(visual, anim);
    if (kind === 'hero') return renderHeroScene(visual, anim);

    return null;
  }

  return { render, beatProg, isBeatActive, easeOutCubic, easeOutBack, easeInOutCubic, clamp, esc };
})();
