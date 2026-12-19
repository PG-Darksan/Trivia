// True Cartographic Map Renderer for Trivia Lab v2
// Uses Natural Earth 50m/110m World TopoJSON + Japan 47 Prefectures TopoJSON + d3-geo.
// Supports smooth animated camera fly-in, world/Japan locator mini-map ("日本から見るとここ！"),
// zero-antimeridian-bug projections (Bering Strait, Diomede, Kiribati, Pacific), pulsing pins,
// animated borders/Date Line/routes/ocean currents, and beat-synced callouts.
window.MAP_ENGINE = (function () {
  let _world50 = null;
  let _world110 = null;
  let _japanPref = null;
  const _baseCache = new Map();

  function reverseGeoRings(geom) {
    if (!geom) return;
    if (geom.type === 'Polygon') {
      geom.coordinates.forEach(ring => ring.reverse());
    } else if (geom.type === 'MultiPolygon') {
      geom.coordinates.forEach(poly => poly.forEach(ring => ring.reverse()));
    }
  }

  function ensureGeo() {
    if (!_world50 && window.WORLD_50M && window.topojson) {
      _world50 = window.topojson.feature(window.WORLD_50M, window.WORLD_50M.objects.countries);
    }
    if (!_world110 && window.WORLD_110M && window.topojson) {
      _world110 = window.topojson.feature(window.WORLD_110M, window.WORLD_110M.objects.countries);
    }
    if (!_japanPref && window.JAPAN_PREF && window.topojson) {
      _japanPref = window.topojson.feature(window.JAPAN_PREF, window.JAPAN_PREF.objects.prefectures);
      // RFC 7946 GeoJSON uses CCW exterior rings, while d3-geo spherical paths expect CW rings.
      for (const feat of _japanPref.features) {
        if (d3.geoArea(feat) > Math.PI * 2) reverseGeoRings(feat.geometry);
      }
    }
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function easeOutCubic(x) { const t = clamp(x, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeOutBack(x) {
    const t = clamp(x, 0, 1);
    const c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Match country feature by English name (case-insensitive substring or exact) or ISO numeric id
  function matchCountry(feat, target) {
    if (!target) return false;
    const t = String(target).toLowerCase();
    const name = String((feat.properties && feat.properties.name) || '').toLowerCase();
    const id = String(feat.id || '');
    return name === t || id === t || (t.length >= 4 && name.includes(t));
  }

  function matchPref(feat, target) {
    if (!target) return false;
    const name = String((feat.properties && feat.properties.name) || '');
    return name === target || name.startsWith(target);
  }

  // Build projection centered cleanly at [centerLon, centerLat] with zero antimeridian artifacts!
  function buildProjection(spec, W, H, zoomMult) {
    const scope = spec.scope || 'regional';
    const [lon, lat] = spec.center || [139.7, 35.7];
    const baseScale = spec.scale || (scope === 'world' ? 115 : scope === 'japan' ? 1500 : scope === 'globe' ? 175 : 420);
    const s = baseScale * (zoomMult || 1);

    if (scope === 'globe') {
      return d3.geoOrthographic()
        .rotate([-lon, -lat, spec.roll || 0])
        .scale(s)
        .translate([W / 2, H / 2])
        .clipAngle(90);
    }
    if (scope === 'world') {
      return d3.geoNaturalEarth1()
        .rotate([-lon, 0])
        .scale(s)
        .translate([W / 2, H / 2]);
    }
    // Azimuthal Equidistant rotated to [lon, lat] is AMAZING for regional & polar/Bering/Japan maps:
    // true distances from center, zero polar distortion, zero ±180° antimeridian tearing!
    return d3.geoAzimuthalEquidistant()
      .rotate([-lon, -lat])
      .scale(s)
      .translate([W / 2, H / 2]);
  }

  // Pre-render the static geographic base map (ocean + graticule + landmasses + highlights + inset)
  // onto an offscreen canvas (or cached data URL) ONCE per spec so per-frame animation is <1ms!
  function getOrBuildBaseLayer(spec, W, H) {
    ensureGeo();
    const cacheKey = JSON.stringify({
      scope: spec.scope,
      center: spec.center,
      scale: spec.scale,
      roll: spec.roll,
      hc: spec.highlightCountries,
      hp: spec.highlightPrefectures,
      inset: spec.inset,
      insetFocus: spec.insetFocus,
      ocean: spec.oceanColor,
      land: spec.landColor,
      W, H
    });
    if (_baseCache.has(cacheKey)) return _baseCache.get(cacheKey);
    if (_baseCache.size > 40) {
      const firstKey = _baseCache.keys().next().value;
      _baseCache.delete(firstKey);
    }

    const canvas = document.createElement('canvas');
    const dpr = 1.5;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const scope = spec.scope || 'regional';
    const proj = buildProjection(spec, W, H, 1.0);
    const path = d3.geoPath(proj, ctx);

    // 1) Ocean background with subtle bathymetry radial gradient
    const ocGrad = ctx.createRadialGradient(W * 0.5, H * 0.45, 20, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
    ocGrad.addColorStop(0, spec.oceanLight || '#123A52');
    ocGrad.addColorStop(1, spec.oceanColor || '#071B29');
    ctx.fillStyle = ocGrad;
    ctx.fillRect(0, 0, W, H);

    // Globe sphere backdrop
    if (scope === 'globe') {
      ctx.save();
      ctx.beginPath();
      path({ type: 'Sphere' });
      const gGrad = ctx.createRadialGradient(W * 0.42, H * 0.36, 15, W * 0.5, H * 0.5, spec.scale || 175);
      gGrad.addColorStop(0, '#1B5A7A');
      gGrad.addColorStop(0.75, '#0D2F47');
      gGrad.addColorStop(1, '#051524');
      ctx.fillStyle = gGrad;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.stroke();
      ctx.clip();
    }

    // 2) Graticule grid
    ctx.beginPath();
    const gratStep = scope === 'japan' ? [2, 2] : scope === 'regional' && (spec.scale || 420) > 1200 ? [5, 5] : [15, 15];
    path(d3.geoGraticule().step(gratStep)());
    ctx.strokeStyle = 'rgba(148, 210, 235, 0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 3) Equator & Date Line reference if globe/world
    if (scope === 'globe' || scope === 'world') {
      ctx.beginPath();
      path({ type: 'LineString', coordinates: [[-180, 0], [-90, 0], [0, 0], [90, 0], [180, 0]] });
      ctx.strokeStyle = 'rgba(255, 218, 77, 0.25)';
      ctx.setLineDash([6, 5]);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 4) Draw base countries (for world/regional/globe AND nearby Asia for japan)
    const worldFc = (scope === 'world' && (spec.scale || 115) < 160) ? (_world110 || _world50) : _world50;
    const hCountries = spec.highlightCountries || [];
    if (worldFc) {
      for (const feat of worldFc.features) {
        if (scope === 'japan' && matchCountry(feat, 'Japan')) continue; // draw high-res Japan prefectures on top
        const hl = hCountries.find(h => matchCountry(feat, h.name || h));
        ctx.beginPath();
        path(feat);
        ctx.fillStyle = hl ? (hl.color || '#F59E0B') : (spec.landColor || '#264653');
        if (hl && hl.alpha != null) {
          ctx.save();
          ctx.globalAlpha = hl.alpha;
          ctx.fill();
          ctx.restore();
        } else {
          ctx.fill();
        }
        ctx.strokeStyle = hl ? '#FFFFFF' : 'rgba(203, 229, 240, 0.42)';
        ctx.lineWidth = hl ? 1.8 : 0.9;
        ctx.stroke();
      }
    }

    // 5) Draw Japan 47 Prefectures when scope === 'japan'
    if (scope === 'japan' && _japanPref) {
      const hPrefs = spec.highlightPrefectures || [];
      for (const feat of _japanPref.features) {
        const hl = hPrefs.find(h => matchPref(feat, h.name || h));
        ctx.beginPath();
        path(feat);
        ctx.fillStyle = hl ? (hl.color || '#FFDA4D') : '#2B5160';
        ctx.fill();
        ctx.strokeStyle = hl ? '#FFFFFF' : 'rgba(226, 242, 248, 0.55)';
        ctx.lineWidth = hl ? 2.0 : 1.0;
        ctx.stroke();
      }
    }

    if (scope === 'globe') {
      ctx.restore();
      // Outer atmospheric halo
      ctx.beginPath();
      path({ type: 'Sphere' });
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    const rawDataUrl = canvas.toDataURL('image/png');
    let blobUrl = rawDataUrl;
    try {
      const b64 = rawDataUrl.split(',')[1];
      const bin = atob(b64);
      const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      blobUrl = URL.createObjectURL(new Blob([u8], { type: 'image/png' }));
    } catch (_) {}
    const entry = { dataUrl: blobUrl, proj };
    _baseCache.set(cacheKey, entry);
    return entry;
  }

  function pickBestInsetPos(spec, proj, W, H) {
    const iw = 158, ih = 96;
    const corners = {
      tl: [12, 12],
      tr: [W - iw - 12, 12],
      bl: [12, H - ih - 12],
      br: [W - iw - 12, H - ih - 12],
    };
    const pts = [];
    for (const p of (spec.pins || [])) {
      const xy = proj([p.lon, p.lat]);
      if (xy) {
        pts.push(xy);
        pts.push([xy[0] + (p.dx || 0), xy[1] + (p.dy != null ? p.dy : -38)]);
      }
    }
    function score(pos) {
      const [rx, ry] = corners[pos];
      let pen = 0;
      for (const [px, py] of pts) {
        if (px >= rx - 58 && px <= rx + iw + 58 && py >= ry - 32 && py <= ry + ih + 32) {
          pen += 100;
        }
      }
      // Slight preference against bottom corners if chips exist
      if ((spec.chips || []).length > 0 && (pos === 'bl' || pos === 'br')) pen += 20;
      return pen;
    }
    const pref = spec.insetPos && corners[spec.insetPos] ? spec.insetPos : 'tl';
    if (score(pref) === 0) return pref;
    const order = [pref, 'tl', 'tr', 'bl', 'br'];
    let best = pref, bestScore = score(pref);
    for (const c of order) {
      const sc = score(c);
      if (sc < bestScore) { bestScore = sc; best = c; }
    }
    return best;
  }

  // Render crisp corner Locator Mini-Map ("世界地図で見るとここ！" or "日本地図で見るとここ！")
  function renderInsetSvg(spec, mainProj, W, H) {
    ensureGeo();
    const insetMode = spec.inset;
    if (!insetMode) return { svg: '', pos: null };

    const pos = pickBestInsetPos(spec, mainProj, W, H);
    const iw = 158, ih = 96;
    const ix = (pos === 'tr' || pos === 'br') ? W - iw - 12 : 12;
    const iy = (pos === 'bl' || pos === 'br') ? H - ih - 12 : 12;

    const [tLon, tLat] = spec.insetFocus || spec.center || [139.7, 35.7];
    let proj, fc, title;
    if (insetMode === 'japan' && _japanPref) {
      proj = d3.geoMercator().center([137.2, 37.6]).scale(245).translate([iw * 0.50, ih * 0.58]);
      fc = _japanPref;
      title = '日本全体での位置';
    } else {
      const rotLon = insetMode === 'atlantic' ? 10 : -150;
      proj = d3.geoNaturalEarth1().rotate([rotLon, 0]).scale(29).translate([iw / 2, ih * 0.58]);
      fc = _world110 || _world50;
      title = '世界での位置';
    }
    const pGen = d3.geoPath(proj);
    const landD = fc ? pGen(fc) : '';
    const pt = proj([tLon, tLat]);
    const jpPt = insetMode !== 'japan' ? proj([138.2, 36.2]) : null;

    const svg = `<g transform="translate(${ix},${iy})">
      <rect x="0" y="0" width="${iw}" height="${ih}" rx="12" fill="rgba(6, 18, 28, 0.92)" stroke="rgba(255, 218, 77, 0.78)" stroke-width="2.2"/>
      <clipPath id="insetClip_${ix}_${iy}"><rect x="2" y="18" width="${iw - 4}" height="${ih - 20}" rx="10"/></clipPath>
      <rect x="2" y="2" width="${iw - 4}" height="18" rx="8" fill="rgba(255,218,77,0.16)"/>
      <text x="${iw / 2}" y="14" text-anchor="middle" fill="#FFDA4D" font-size="11.5" font-weight="900">${title}</text>
      <g clip-path="url(#insetClip_${ix}_${iy})">
        <path d="${landD}" fill="#4A7A8C" stroke="rgba(255,255,255,0.42)" stroke-width="0.6"/>
        ${jpPt ? `<circle cx="${jpPt[0].toFixed(1)}" cy="${jpPt[1].toFixed(1)}" r="2.6" fill="#34D399"/>
        <text x="${(jpPt[0] - 4).toFixed(1)}" y="${(jpPt[1] + 11).toFixed(1)}" text-anchor="middle" fill="#A7F3D0" font-size="9.5" font-weight="800">日本</text>` : ''}
        ${pt ? `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="10" fill="rgba(251,113,133,0.32)" stroke="#FB7185" stroke-width="1.8"/>
        <circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="3.6" fill="#FFDA4D" stroke="#24231F" stroke-width="1.4"/>` : ''}
      </g>
    </g>`;
    return { svg, pos };
  }

  function render(spec, anim) {
    const W = spec.width || 600;
    const H = spec.height || (anim && anim.isIntro ? 328 : 410);
    const lt = anim.lt || 0;
    const lineIdx = anim.lineIdx || 0;
    const lineP = anim.lineP != null ? anim.lineP : 1;

    // Gentle camera fly-in zoom from 0.90 -> 1.0 over first 1.2s (subtle, ultra-crisp, zero blur!)
    const zoomEase = easeOutCubic(lt / 1.2);
    const startZoom = spec.zoomFrom || 0.91;
    const endZoom = spec.zoomTo || 1.0;
    const curZoom = startZoom + (endZoom - startZoom) * zoomEase;

    const base = getOrBuildBaseLayer(spec, W, H);
    const proj = base.proj;
    const pGen = d3.geoPath(proj);

    // Helper: check if an overlay's beat has started and compute its local reveal progress (0..1)
    function beatProg(beat, delaySec = 0) {
      const b = beat == null ? 0 : beat;
      if (lineIdx < b) return 0;
      if (lineIdx > b) return 1;
      return easeOutCubic(clamp((lineP - delaySec * 0.15) / 0.42, 0, 1));
    }

    // Build animated geographic overlays (zones, routes, borders, datelines, country labels, pins)
    let overlays = '';

    // 1) Highlight zones (circles / polygons)
    for (const z of (spec.zones || [])) {
      const bp = beatProg(z.beat, 0);
      if (bp <= 0.01) continue;
      const pt = proj([z.lon, z.lat]);
      if (!pt) continue;
      const r = (z.radiusPx || 44) * (0.55 + 0.45 * bp);
      const col = z.color || '#FFDA4D';
      overlays += `<g opacity="${bp.toFixed(3)}">
        <circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${col}" fill-opacity="0.20" stroke="${col}" stroke-width="2.6" stroke-dasharray="7 5"/>
        ${z.label ? `<text x="${pt[0].toFixed(1)}" y="${(pt[1] + (z.labelDy || 4)).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" stroke="#071B29" stroke-width="4" paint-order="stroke" font-size="${z.fontSize || 16}" font-weight="900">${esc(z.label)}</text>` : ''}
      </g>`;
    }

    // 2) Routes, Borders, Date Line, Ocean Currents (animated drawing!)
    for (const rt of (spec.routes || [])) {
      const bp = beatProg(rt.beat, 0.05);
      if (bp <= 0.01) continue;
      const coords = rt.points || (rt.from && rt.to ? [rt.from, rt.to] : null);
      if (!coords || coords.length < 2) continue;
      let dStr = '';
      if (rt.straight) {
        const pts = coords.map(c => proj(c)).filter(Boolean);
        if (pts.length >= 2) {
          dStr = 'M' + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
        }
      } else {
        dStr = pGen({ type: 'LineString', coordinates: coords }) || '';
      }
      if (!dStr) continue;
      const col = rt.color || (rt.style === 'dateline' ? '#FB7185' : '#FFDA4D');
      const sw = rt.width || (rt.style === 'dateline' ? 4 : 3.5);
      const dash = rt.style === 'dateline' ? '10 6' : rt.style === 'dashed' ? '8 6' : rt.style === 'current' ? '12 7' : '';
      const flowOff = rt.animated ? (-(lt * 34) % 36).toFixed(1) : '0';

      overlays += `<g opacity="${bp.toFixed(3)}">
        <path d="${dStr}" fill="none" stroke="rgba(7,27,41,0.75)" stroke-width="${sw + 3}" stroke-linecap="round"/>
        <path d="${dStr}" fill="none" stroke="${col}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ''} ${rt.animated ? `stroke-dashoffset="${flowOff}"` : ''} stroke-linecap="round"/>`;

      if (rt.label) {
        const midCoord = rt.labelAt || coords[Math.floor(coords.length / 2)];
        const mp = proj(midCoord);
        if (mp) {
          const lx = mp[0] + (rt.dx || 0);
          const ly = mp[1] + (rt.dy || -14);
          const tw = Math.max(82, rt.label.length * 14 + 22);
          overlays += `<rect x="${(lx - tw / 2).toFixed(1)}" y="${(ly - 15).toFixed(1)}" width="${tw}" height="28" rx="14" fill="rgba(7,27,41,0.92)" stroke="${col}" stroke-width="2.2"/>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="14.5" font-weight="900">${esc(rt.label)}</text>`;
        }
      }
      overlays += '</g>';
    }

    // 3) Region / Country static text labels (subtle cartographic typography)
    for (const lb of (spec.labels || [])) {
      const bp = beatProg(lb.beat, 0);
      if (bp <= 0.01) continue;
      const pt = proj([lb.lon, lb.lat]);
      if (!pt) continue;
      const col = lb.color || '#CBD5E1';
      overlays += `<text x="${pt[0].toFixed(1)}" y="${pt[1].toFixed(1)}" text-anchor="middle" fill="${col}" stroke="#071B29" stroke-width="4.5" paint-order="stroke" font-size="${lb.size || 16}" font-weight="900" opacity="${bp.toFixed(3)}">${esc(lb.text)}</text>`;
    }

    // 4) Pulsing Locator Pins with crisp callout pills
    const pins = spec.pins || [];
    for (let i = 0; i < pins.length; i++) {
      const pin = pins[i];
      const bp = beatProg(pin.beat, i * 0.08);
      if (bp <= 0.01) continue;
      const pt = proj([pin.lon, pin.lat]);
      if (!pt) continue;
      const col = pin.color || (i === 0 ? '#FFDA4D' : '#38BDF8');
      const pulsePhase = (lt * 1.4 + i * 0.45) % 1;
      const pulseR = 8 + pulsePhase * 24;
      const pulseOp = (1 - pulsePhase) * 0.72 * bp;
      const popScale = 0.4 + 0.6 * easeOutBack(bp);

      const dx = pin.dx != null ? pin.dx : 0;
      const dy = pin.dy != null ? pin.dy : -38;
      const bx = clamp(pt[0] + dx, 84, W - 84);
      const by = clamp(pt[1] + dy, 34, H - 34);
      const labelStr = pin.label || '';
      const subStr = pin.sub || '';
      const boxW = Math.max(92, Math.max(labelStr.length * 15, subStr.length * 12) + 26);
      const boxH = subStr ? 46 : 30;

      overlays += `<g opacity="${bp.toFixed(3)}">
        <circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="${pulseR.toFixed(1)}" fill="none" stroke="${col}" stroke-width="2.6" opacity="${pulseOp.toFixed(3)}"/>
        ${(Math.abs(bx - pt[0]) > 10 || Math.abs(by - pt[1]) > 18) ? `<line x1="${pt[0].toFixed(1)}" y1="${pt[1].toFixed(1)}" x2="${bx.toFixed(1)}" y2="${(by + (by < pt[1] ? boxH / 2 - 2 : -boxH / 2 + 2)).toFixed(1)}" stroke="${col}" stroke-width="2.4" stroke-dasharray="4 3"/>` : ''}
        <g transform="translate(${pt[0].toFixed(1)},${pt[1].toFixed(1)}) scale(${popScale.toFixed(3)})">
          <circle cx="0" cy="0" r="8.5" fill="${col}" stroke="#071B29" stroke-width="3"/>
          <circle cx="0" cy="0" r="3.2" fill="#FFFFFF"/>
        </g>
        ${labelStr ? `<g transform="translate(${bx.toFixed(1)},${by.toFixed(1)}) scale(${popScale.toFixed(3)})">
          <rect x="${(-boxW / 2).toFixed(1)}" y="${(-boxH / 2).toFixed(1)}" width="${boxW}" height="${boxH}" rx="12" fill="rgba(10, 22, 34, 0.94)" stroke="${col}" stroke-width="2.6"/>
          <text x="0" y="${subStr ? -3 : 5}" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="900">${esc(labelStr)}</text>
          ${subStr ? `<text x="0" y="15" text-anchor="middle" fill="${col}" font-size="13" font-weight="800">${esc(subStr)}</text>` : ''}
        </g>` : ''}
      </g>`;
    }

    // 5) Bottom Metric / Legend Callout Strip (beat-synced)
    let calloutStrip = '';
    const chips = spec.chips || [];
    if (chips.length > 0) {
      const chipEls = chips.map((ch, idx) => {
        const bp = beatProg(ch.beat, idx * 0.1);
        if (bp <= 0.01) return '';
        const col = ch.color || '#FFDA4D';
        return `<span style="display:inline-flex;align-items:center;gap:6px;background:rgba(7,22,34,0.92);border:2.4px solid ${col};border-radius:999px;padding:5px 14px;font-size:15.5px;font-weight:900;color:#FFF;opacity:${bp.toFixed(3)};transform:translateY(${((1 - bp) * 8).toFixed(1)}px)"><span style="width:9px;height:9px;border-radius:50%;background:${col}"></span>${esc(ch.text || ch)}</span>`;
      }).join('');
      calloutStrip = `<div style="position:absolute;left:12px;right:12px;bottom:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px;pointer-events:none">${chipEls}</div>`;
    }

    const insetRes = renderInsetSvg(spec, proj, W, H);
    const compassX = insetRes.pos === 'tr' ? 32 : W - 32;
    const compassY = 34;
    const compassSvg = `<g transform="translate(${compassX},${compassY})" opacity="0.72">
      <circle cx="0" cy="0" r="18" fill="rgba(7,27,41,0.75)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
      <polygon points="0,-13 4,0 0,-3 -4,0" fill="#FB7185"/>
      <polygon points="0,13 4,0 0,3 -4,0" fill="#CBD5E1"/>
      <text x="0" y="-17" text-anchor="middle" fill="#FFDA4D" font-size="10" font-weight="900">N</text>
    </g>`;

    const boxH = anim && anim.isIntro ? 328 : H;

    return `<div style="position:relative;width:100%;height:${boxH}px;border-radius:18px;overflow:hidden;border:3px solid rgba(125,211,252,0.35);background:#071B29;box-shadow:inset 0 0 28px rgba(0,0,0,0.45)">
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="display:block">
        <g transform="translate(${W / 2},${H / 2}) scale(${curZoom.toFixed(4)}) translate(${-W / 2},${-H / 2})">
          <image href="${base.dataUrl}" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none"/>
          ${overlays}
        </g>
        ${compassSvg}
        ${insetRes.svg}
      </svg>
      ${calloutStrip}
    </div>`;
  }

  return { render };
})();
