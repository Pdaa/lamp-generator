// Lamp geometry: every cross-section is a polar curve r(θ) around the lamp axis, so each layer is
// star-shaped from the centre and the side surface can never cross itself. The bottom is a flat plate
// with a round hole for an E27 lampholder (clamped between its two shade rings). The solid is watertight,
// which is what slicers want, also for vase mode (spiralize outer contour).
// Pure functions, no DOM: the app and the Node tests both import this file.

// Tall lamps: the shade stands on its plate, the bulb inside.
export const PRESETS = {
  drum:      [0.92, 0.94, 0.95, 0.95, 0.94, 0.92],
  lantern:   [0.72, 0.92, 1.00, 1.00, 0.92, 0.72],
  globe:     [0.45, 0.85, 1.00, 0.98, 0.80, 0.45],
  cone:      [1.00, 0.92, 0.83, 0.74, 0.65, 0.56],
  bell:      [1.00, 0.86, 0.70, 0.62, 0.60, 0.50],
  tulip:     [0.50, 0.66, 0.84, 0.96, 1.00, 0.94],
  hourglass: [0.95, 0.80, 0.62, 0.62, 0.80, 0.95],
  onion:     [0.60, 0.90, 1.00, 0.85, 0.55, 0.38],
  pagoda:    [1.00, 0.82, 0.90, 0.70, 0.76, 0.52],
  flare:     [0.55, 0.55, 0.60, 0.70, 0.85, 1.00],
  pillar:    [1.00, 1.00, 1.00, 1.00, 1.00, 1.00],
  wave:      [0.75, 0.95, 0.75, 0.92, 0.75, 0.88],
};

// Wide lamps: low and broad, like a mushroom or a dome lamp. At the default 130 × 220 mm none leans out more
// than 45°, so safe mode leaves them as drawn.
export const WIDE_PRESETS = {
  dome:      [0.55, 0.70, 0.83, 0.93, 0.99, 1.00],
  mushroom:  [0.50, 0.62, 0.74, 0.86, 0.96, 1.00],
  saucer:    [0.55, 0.70, 0.84, 0.95, 1.00, 0.98],
  bowl:      [0.45, 0.58, 0.70, 0.81, 0.91, 1.00],
  drum:      [0.95, 0.98, 1.00, 1.00, 0.98, 0.95],
  cushion:   [0.74, 0.88, 0.98, 1.00, 0.90, 0.76],
  tiered:    [0.55, 0.70, 0.72, 0.88, 0.90, 1.00],
  cone:      [1.00, 0.90, 0.80, 0.70, 0.60, 0.50],
};
export const MODES = { tall: { presets: PRESETS, height: [60, 300, 180], diameter: [70, 250, 140], profile: 'lantern', patternCount: 14 },
                       wide: { presets: WIDE_PRESETS, height: [60, 200, 130], diameter: [100, 300, 220], profile: 'dome', patternCount: 24 } };

/* ---------- socket and bulb ---------- */
// Bulb sizes (mm): largest diameter and length of the glass above the E27 base, which sits inside the lampholder.
export const BULBS = {
  none: null,
  C35:  { d: 35, glass: 72 },     // candle
  G45:  { d: 45, glass: 52 },     // small globe
  P45:  { d: 45, glass: 58 },     // golf ball
  A60:  { d: 60, glass: 82 },
  ST64: { d: 64, glass: 116 },
  G80:  { d: 80, glass: 96 },
  G95:  { d: 95, glass: 112 },
  G125: { d: 125, glass: 150 },
};
export const BULB_NAMES = Object.keys(BULBS);
// Lampholders: the usual hole in a shade for their shade rings, the holder body's width (preview and fit check),
// and the bulbs that fit them.
export const SOCKETS = {
  E27: { hole: 40.5, body: 40, bulbs: ['A60', 'ST64', 'G80', 'G95', 'G125', 'G45', 'P45', 'C35'] },
  E26: { hole: 38, body: 37, bulbs: ['A60', 'ST64', 'G80', 'G95', 'G125', 'G45', 'P45', 'C35'] },
  B22: { hole: 29.5, body: 36, bulbs: ['A60', 'G80', 'G95', 'G125', 'G45', 'P45', 'C35'] },
  E14: { hole: 29, body: 30, bulbs: ['P45', 'G45', 'C35'] },
};
export const SOCKET_NAMES = Object.keys(SOCKETS);
/** Width of the lampholder body. */
export function socketBody(p) { return (SOCKETS[p.socket] || SOCKETS.E27).body; }
export const TOPS = ['open', 'lid', 'closed'];
export const TIP = 0.4;          // mm, radius at the very top of a closed lamp
/** Closed top: how steeply the roof leans in, from vertical. Never more than the overhang limit, nor (in safe
 *  mode) more than the layers can lean and still rest on each other. */
export function roofAngle(p) {
  let a = Math.min(p.roof, p.overhang);
  if (p.safe) a = Math.min(a, maxLean(p) - 1);
  return Math.max(a, 10);
}
// Closed-top shapes: roof height (share of the lamp), shoulder (higher: stays full longer, then falls),
// point (low: round dome top, high: slim spire) and bulge (onion).
export const ROOFS = {
  dome:  { roofH: 0.50, roofP: 2.0, roofQ: 0.6, roofBulge: 0 },
  ogive: { roofH: 0.55, roofP: 1.8, roofQ: 1.0, roofBulge: 0 },
  cone:  { roofH: 0.50, roofP: 1.15, roofQ: 1.0, roofBulge: 0 },
  spire: { roofH: 0.70, roofP: 1.5, roofQ: 2.4, roofBulge: 0 },
  onion: { roofH: 0.65, roofP: 2.4, roofQ: 1.8, roofBulge: 0.35 },
  bell:  { roofH: 0.60, roofP: 1.3, roofQ: 2.0, roofBulge: -0.2 },
  flat:  { roofH: 0.30, roofP: 4.0, roofQ: 0.6, roofBulge: 0 },
};
export const ROOF_NAMES = Object.keys(ROOFS);
/** Roof outline as a share of the body's width, u = 0 where the roof starts to 1 at the top. Leaves the body
 *  with no kink (flat start) for any setting. */
export function roofShape(p, u) {
  if (u <= 0) return 1;
  if (u >= 1) return 0;
  const P = Math.max(p.roofP, 1.05), Q = Math.max(p.roofQ, 0.2);
  return Math.pow(1 - Math.pow(u, P), Q) * (1 + p.roofBulge * Math.sin(Math.PI * u) ** 2);
}
/** Closed top on one column of radii (heights j * dz, bottom to top): scale by the roof outline, then make it
 *  printable and closed: from the tip down, no ring may be wider than the ring above plus dz × tan(tip angle),
 *  so the roof never leans in more than that. Then smooth it up and down (an average can't lean more than what
 *  it averages, so it stays printable) and close it again at the very top. Changes col in place. */
export function roofColumn(p, col, dz, tanA = Math.tan(roofAngle(p) * Math.PI / 180)) {
  const L = col.length - 1, H = p.height, rh = Math.min(Math.max(p.roofH, 0.05), 0.9) * H, z0 = H - rh;
  const ref = Float64Array.from(col);
  for (let j = 0; j <= L; j++) col[j] *= roofShape(p, (j * dz - z0) / rh);
  const step = dz * tanA;
  const clamp = () => { col[L] = TIP; for (let j = L - 1; j >= 0; j--) col[j] = Math.min(col[j], col[j + 1] + step); };
  clamp();
  // smooth the scale (1 below the roof, so nothing below it changes), wider for a sharp shoulder
  const sc = new Float64Array(L + 1), tmp = new Float64Array(L + 1);
  for (let j = 0; j <= L; j++) sc[j] = ref[j] > 1e-9 ? col[j] / ref[j] : 0;
  const w = Math.max(1, Math.round(Math.max(4, rh * 0.18) / dz));
  for (let pass = 0; pass < 3; pass++) {                 // three box blurs ≈ a gentle Gaussian
    for (let j = 0; j <= L; j++) {
      let sum = 0;
      for (let k = -w; k <= w; k++) sum += sc[Math.min(L, Math.max(0, j + k))];
      tmp[j] = sum / (2 * w + 1);
    }
    sc.set(tmp);
  }
  for (let j = 0; j <= L; j++) col[j] = ref[j] * Math.min(sc[j], 1);
  clamp();                                               // closed and printable again at the tip
  // round the tip: roll a ball of radius `roofTip` inside the roof (a morphological opening of the outline),
  // which turns the point into a round cap that runs smoothly into the roof. That lowers the top, so the roof
  // is then stretched back up to the full height (which only makes it lean less).
  const rho = Math.min(Math.max(p.roofTip || 0, 0), rh * 0.6);
  if (rho >= dz * 2) {
    const w = Math.ceil(rho / dz), e = new Float64Array(L + 1), g = new Float64Array(L + 1);
    for (let j = 0; j <= L; j++) {           // the ball's centre may sit this far out at height j (−1: no room)
      let m = j * dz + rho > H + 1e-9 ? -1 : Infinity;
      if (m > 0) for (let k = -w; k <= w; k++) {
        const q = j + k; if (q < 0 || q > L) continue;
        const h = Math.sqrt(Math.max(rho * rho - (k * dz) ** 2, 0));
        m = Math.min(m, col[q] - h);
      }
      e[j] = m;
    }
    let apex = 0;                            // the very top of the cap: the highest ball's top
    for (let j = 0; j <= L; j++) if (e[j] >= 0) apex = Math.max(apex, j * dz + rho);
    for (let j = 0; j <= L; j++) {           // the outline the balls sweep
      let m = 0;
      for (let k = -w; k <= w; k++) {
        const q = j + k; if (q < 0 || q > L || e[q] < 0) continue;
        m = Math.max(m, e[q] + Math.sqrt(Math.max(rho * rho - (k * dz) ** 2, 0)));
      }
      g[j] = Math.min(m, col[j]);
    }
    // stretch the roof from where it starts up to the new top, so the lamp keeps its height
    const zTop = Math.min(H, apex || H), zs = Math.max(0, z0 - rh * 0.1);
    for (let j = 0; j <= L; j++) {
      const z = j * dz;
      if (z <= zs) { col[j] = g[j]; continue; }
      const zz = zs + (z - zs) * (zTop - zs) / (H - zs);
      if (zz >= zTop - 1e-9) { col[j] = 0; continue; }
      // the cap is a ball: take its height exactly near the top, where sampling would leave a stub
      const f = zz / dz, q = Math.min(L - 1, Math.floor(f)), t = f - q, lin = g[q] * (1 - t) + g[q + 1] * t;
      const ball = Math.sqrt(Math.max(rho * rho - (rho - (zTop - zz)) ** 2, 0));
      const u = Math.min(1, Math.max(0, (rho * 0.6 - (zTop - zz)) / (rho * 0.4))), wgt = u * u * (3 - 2 * u);   // fade in over the top
      col[j] = lin * (1 - wgt) + Math.min(Math.max(lin, ball * 0.98), ball) * wgt;
    }
    col[L] = 0;
  }
  for (let j = 0; j <= L; j++) col[j] = Math.max(col[j], TIP);
  return col;
}
/** Closed top with a rounded tip: radius of the part of the cap that leans in more than the tip angle (it closes
 *  over like a small ceiling). 0 when the tip is a point. */
export function capRadius(p) { return p.top === 'closed' && p.roofTip > 0 ? Math.min(p.roofTip, roofHeight(p) * 0.6) * Math.sin(roofAngle(p) * Math.PI / 180) : 0; }
/** Roof height in mm. */
export function roofHeight(p) { return Math.min(Math.max(p.roofH, 0.05), 0.9) * p.height; }

export const UNIFORM_T = [0, 0.2, 0.4, 0.6, 0.8, 1];   // even heights of the 6 profile points

export const SHAPES = ['circle', 'polygon', 'star', 'flower', 'oval'];
// Low-poly side patterns: pyramids of flat facets on a square, triangle or hex grid, or the whole wall in flat triangles.
export const PATTERNS = ['none', 'square', 'triangle', 'hex', 'lowpoly'];
export const RIDGE_STYLES = ['wave', 'scallop', 'pleat', 'saw'];
export const TWIST_MODES = ['linear', 'ease', 'swirl', 'zigzag'];

export const DEFAULTS = {
  height: 180, diameter: 140,
  profile: PRESETS.lantern.slice(), profileT: UNIFORM_T.slice(),
  shape: 'circle', sides: 6, points: 5, starDepth: 0.3, petals: 6, petalDepth: 0.25, aspect: 0.7, round: 0.3,
  ridges: 24, ridgeDepth: 3, ridgeStyle: 'wave', ridgeTaper: 0, ridgeTwist: 0,
  twist: 90, twistMode: 'linear',
  bandAmp: 0, bands: 4, bandSpiral: 0,
  wobble: 0, seed: 1,
  mode: 'tall',
  pattern: 'none', patternCount: 14, patternDepth: 2, patternStretch: 1,
  // socket: hole for the lampholder in a flat bottom plate; bulb and holder height only for the preview and checks
  socket: 'E27', hole: 40.5, plate: 3, socketH: 30, bulb: 'A60',
  // top: open, or a separate lid with a plug that fits inside the rim (fit = gap on each side), optional vent hole
  top: 'open', roof: 45, roofShapeName: 'ogive', roofH: 0.55, roofP: 1.8, roofQ: 1, roofBulge: 0, roofTip: 12, lidT: 2, lidPlug: 8, lidFit: 0.3, lidVent: 0,
  safe: 1, overhang: 45,      // safe mode: no part of the wall leans out more than `overhang` degrees,
  lineWidth: 0.6, layerHeight: 0.2,  // and no layer shifts sideways more than half a line width from the one below
  wall: 0,                    // 0: single wall (vase mode). 0.8-5 mm: hollow shell with this wall and a solid floor, printed normally
  // Voronoi: holes cut through a thick wall (never vase mode)
  voronoi: 0, vCells: 9, vStretch: 1.4, vStrut: 3, vOrganic: 0.6, vJitter: 0.85, vSeed: 1, vRim: 8,
  // Holes: a grid of shaped holes cut through a thick wall (never at the same time as Voronoi)
  holes: 0, hShape: 'round', hCount: 12, hStretch: 1.2, hSize: 0.65, hOffset: 1,
};
export const VORONOI_MIN_WALL = 1.6;
export const HOLE_SHAPES = ['round', 'square', 'diamond', 'triangle', 'hex', 'slot', 'drop'];
/** Voronoi or holes: the wall is cut through. */
export function isCut(p) { return !!(p.voronoi || p.holes); }
/** The wall a design really has. A cut wall must print as at least two lines side by side, and at least 1.6 mm. */
export function wallOf(p) {
  if (!isCut(p)) return p.wall > 0 ? p.wall : 0;
  return Math.max(p.wall > 0 ? p.wall : VORONOI_MIN_WALL, 2 * p.lineWidth, VORONOI_MIN_WALL);
}
/** Thinnest material allowed between two holes: two line widths, at least 1.2 mm. */
export function minStrut(p) { return Math.max(2 * p.lineWidth, 1.2); }
export const MIN_INNER = 0.3;   // mm, the inner wall never comes closer to the axis than this
/** Thickness of the bottom plate that holds the lampholder. */
export function floorOf(p) { return Math.min(Math.max(p.plate, 1.2), p.height / 3); }
/** Radius of the lampholder hole. */
export function holeR(p) { return Math.max(p.hole, 10) / 2; }
/** Smallest outer radius anywhere: the hole, a wall, and 2 mm of plate around the hole. */
export function minRadius(p) { return holeR(p) + Math.max(wallOf(p), p.lineWidth) + 2; }
/** Where the bulb's glass starts: on top of the lampholder, which stands on the plate. */
export function bulbBase(p) { return floorOf(p) + p.socketH; }
/** Radius of the bulb's glass at height z (0 outside the bulb). Neck of 14 mm widening into a round top. */
export function bulbRadiusAt(p, z) {
  const b = BULBS[p.bulb]; if (!b) return 0;
  const s = z - bulbBase(p), R = b.d / 2, s1 = Math.max(b.glass - R, 1);
  if (s < 0 || s > b.glass) return 0;
  if (s <= s1) { const u = s / s1; return 14 + (R - 14) * Math.sin(u * Math.PI / 2); }
  return Math.sqrt(Math.max(R * R - (s - s1) ** 2, 0));
}
/** Top of the bulb's glass. */
export function bulbTop(p) { const b = BULBS[p.bulb]; return b ? bulbBase(p) + b.glass : bulbBase(p); }
export const MAX_SHIFT = 0.5;   // share of the line width a layer may shift sideways and still sit on the one below
/** Steepest lean from vertical (degrees, either way) at which consecutive layers still overlap. */
export function maxLean(p) { return Math.atan(MAX_SHIFT * p.lineWidth / p.layerHeight) * 180 / Math.PI; }


export const MIN_R = 2;           // mm, smallest radius anywhere
const TAU = Math.PI * 2;

export function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* ---------- profile: smooth curve through the control points, bottom (t=0) to top (t=1) ---------- */
export const MIN_T_GAP = 0.04;   // control points stay at least this far apart in height
/** Valid control-point heights for a profile: first 0, last 1, increasing with a minimum gap; else even spacing. */
export function profileHeights(pts, ts) {
  const n = pts.length - 1;
  if (!ts || ts.length !== pts.length || ts[0] !== 0 || ts[n] !== 1) return pts.map((_, i) => i / n);
  for (let i = 1; i <= n; i++) if (!(ts[i] - ts[i - 1] >= MIN_T_GAP - 1e-9)) return pts.map((_, i) => i / n);
  return ts;
}
/** Smooth curve through the points at heights ts (Catmull-Rom with uneven spacing; same as before for even spacing). */
export function profileAt(pts, t, ts) {
  const n = pts.length - 1;
  const T = profileHeights(pts, ts);
  t = Math.min(Math.max(t, 0), 1);
  let k = 0;
  while (k < n - 1 && t > T[k + 1]) k++;
  const h = T[k + 1] - T[k], u = (t - T[k]) / h;
  // the ends behave as if the first and last points were repeated one step further out
  const tm = k > 0 ? T[k - 1] : T[0] - h, pm = k > 0 ? pts[k - 1] : pts[0];
  const tp = k + 2 <= n ? T[k + 2] : T[n] + h, pp = k + 2 <= n ? pts[k + 2] : pts[n];
  const m1 = (pts[k + 1] - pm) / (T[k + 1] - tm) * h, m2 = (pp - pts[k]) / (tp - T[k]) * h;
  const u2 = u * u, u3 = u2 * u;
  const v = (2 * u3 - 3 * u2 + 1) * pts[k] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * pts[k + 1] + (u3 - u2) * m2;
  return Math.max(v, 0.04);
}

/* ---------- cross-section: tabulated polar radius, max = 1 ---------- */
const M = 2048;
const shapeCache = new Map();

function polyRadius(radii, th) {
  // radius along the ray at angle th of the closed polygon whose vertices sit at equal angles
  const V = radii.length, step = TAU / V;
  let a = ((th % TAU) + TAU) % TAU;
  const k = Math.min(Math.floor(a / step), V - 1);
  const p0 = k * step, p1 = p0 + step;
  const ax = radii[k] * Math.cos(p0), ay = radii[k] * Math.sin(p0);
  const b = radii[(k + 1) % V];
  const bx = b * Math.cos(p1), by = b * Math.sin(p1);
  const ex = bx - ax, ey = by - ay, dx = Math.cos(a), dy = Math.sin(a);
  return (ax * ey - ay * ex) / (dx * ey - dy * ex);
}

export function shapeKey(p) {
  switch (p.shape) {
    case 'polygon': return `polygon|${p.sides}|${p.round}`;
    case 'star': return `star|${p.points}|${p.starDepth}|${p.round}`;
    case 'flower': return `flower|${p.petals}|${p.petalDepth}|${p.round}`;
    case 'oval': return `oval|${p.aspect}`;
    default: return 'circle';
  }
}

export function shapeTable(p) {
  const key = shapeKey(p);
  if (shapeCache.has(key)) return shapeCache.get(key);
  let tab = new Float64Array(M);
  let period = TAU;
  for (let i = 0; i < M; i++) {
    const th = TAU * i / M;
    let r = 1;
    switch (p.shape) {
      case 'polygon': {
        const n = p.sides | 0; period = TAU / n;
        // rotate so a flat side faces +x (front)
        r = polyRadius(new Array(n).fill(1), th + Math.PI / n);
        break;
      }
      case 'star': {
        const n = p.points | 0; period = TAU / n;
        const radii = []; for (let k = 0; k < n; k++) radii.push(1, 1 - p.starDepth);
        r = polyRadius(radii, th);
        break;
      }
      case 'flower': {
        const n = p.petals | 0; period = TAU / n;
        r = (1 - p.petalDepth) + p.petalDepth * Math.abs(Math.cos(n * th / 2));
        break;
      }
      case 'oval': {
        const a = 1, b = p.aspect, c = Math.cos(th), s = Math.sin(th);
        r = 1 / Math.sqrt((c / a) ** 2 + (s / b) ** 2);
        break;
      }
    }
    tab[i] = r;
  }
  const round = p.shape === 'circle' || p.shape === 'oval' ? 0 : p.round;
  if (round > 0) {
    // round the corners: circular Gaussian blur, width a share of one repeat of the shape
    const sigma = round * 0.3 * period / TAU * M;
    const h = Math.ceil(sigma * 3);
    const w = []; let ws = 0;
    for (let k = -h; k <= h; k++) { const v = Math.exp(-0.5 * (k / sigma) ** 2); w.push(v); ws += v; }
    const out = new Float64Array(M);
    for (let i = 0; i < M; i++) {
      let s = 0;
      for (let k = -h; k <= h; k++) s += tab[(i + k + M * 8) % M] * w[k + h];
      out[i] = s / ws;
    }
    tab = out;
  }
  let mx = 0; for (let i = 0; i < M; i++) mx = Math.max(mx, tab[i]);
  for (let i = 0; i < M; i++) tab[i] /= mx;
  shapeCache.set(key, tab);
  if (shapeCache.size > 40) shapeCache.delete(shapeCache.keys().next().value);
  return tab;
}

function sampleTab(tab, th) {
  let x = (th / TAU) * M; x = ((x % M) + M) % M;
  const i = Math.floor(x), f = x - i;
  return tab[i] * (1 - f) + tab[(i + 1) % M] * f;
}

/* ---------- surface details ---------- */
function ridgeWave(style, u) {
  // u = phase in radians; returns 0..1 (1 = ridge crest)
  switch (style) {
    case 'scallop': return Math.abs(Math.cos(u / 2));
    case 'pleat': { const f = ((u / TAU) % 1 + 1) % 1; return 1 - Math.abs(2 * f - 1); }
    case 'saw': { const f = ((u / TAU) % 1 + 1) % 1; const s = 0.82; return f < s ? f / s : (1 - f) / (1 - s); }
    default: return 0.5 + 0.5 * Math.cos(u);
  }
}

export function twistAt(p, t) {
  const A = p.twist * Math.PI / 180;
  switch (p.twistMode) {
    case 'ease': return A * t * t * (3 - 2 * t);
    case 'swirl': return A * Math.sin(Math.PI * t);
    case 'zigzag': { const q = t * 4, f = q % 1; return A * (q % 2 < 1 ? f : 1 - f); }   // back and forth, twice
    default: return A * t;
  }
}

function wobbleTerms(seed) {
  const rnd = mulberry32(seed * 7919 + 17);
  const terms = [];
  for (let k = 0; k < 5; k++) terms.push({ m: 1 + Math.floor(rnd() * 4), f: 0.4 + rnd() * 1.8, a: 0.4 + rnd() * 0.6, ph: rnd() * TAU, ph2: rnd() * TAU });
  const s = terms.reduce((q, x) => q + x.a, 0);
  terms.forEach(x => x.a /= s);
  return terms;
}

/* ---------- low-poly patterns, in cell units: u around (period 1, `patternCount` cells), v up ---------- */
const S3 = Math.sqrt(3);
function patSquare(u, v) {                 // square pyramid, 4 flat facets
  const fu = u - Math.floor(u) - 0.5, fv = v - Math.floor(v) - 0.5;
  return 1 - 2 * Math.max(Math.abs(fu), Math.abs(fv));
}
function triCell(u, v) {                   // equilateral triangle (side 1) holding (u,v): lattice i, j, upper?, barycentric weights
  const s = v * 2 / S3, t = u - s / 2, i = Math.floor(t), j = Math.floor(s), ft = t - i, fs = s - j;
  return ft + fs < 1 ? [i, j, 0, 1 - ft - fs, ft, fs] : [i, j, 1, ft + fs - 1, 1 - ft, 1 - fs];
}
function patTri(u, v) { const c = triCell(u, v); return 3 * Math.min(c[3], c[4], c[5]); }   // 3 facets
function patHex(u, v) {                    // hexagon pyramid, 6 facets; hexes 1 wide, rows offset by half
  const rowH = S3 / 2, j0 = Math.floor(v / rowH);
  let best = Infinity;
  for (let j = j0 - 1; j <= j0 + 2; j++) {
    const off = (j & 1) ? 0.5 : 0, dy = v - j * rowH, i0 = Math.round(u - off);
    for (let i = i0 - 1; i <= i0 + 1; i++) {
      const dx = u - (i + off);
      const d = 2 * Math.max(Math.abs(dx), Math.abs(dx / 2 + dy * rowH), Math.abs(dx / 2 - dy * rowH));
      if (d < best) best = d;
    }
  }
  return Math.max(0, 1 - best);
}
function hash2(i, j, seed) {
  let h = Math.imul(i * 374761393 + j * 668265263 + seed * 2246822519, 3266489917) ^ 0x5bd1e995;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** Radius function for a parameter set: returns (t 0..1, θ in shape frame) -> radius in mm. */
export function radiusFn(p) {
  const tab = shapeTable(p);
  const R = p.diameter / 2;
  const rt = p.ridgeTwist * Math.PI / 180;
  const wob = p.wobble > 0 ? wobbleTerms(p.seed) : null;
  const MR = Math.max(MIN_R, minRadius(p));   // never narrower than the lampholder hole and its plate
  const raw = (t, th) => {
    let r = R * profileAt(p.profile, t, p.profileT) * sampleTab(tab, th);
    if (p.ridges > 0 && p.ridgeDepth > 0) {
      const tp = p.ridgeTaper;
      const mul = tp >= 0 ? 1 - tp * (1 - t) : 1 + tp * t;
      r += p.ridgeDepth * mul * ridgeWave(p.ridgeStyle, p.ridges * (th - rt * t));
    }
    if (p.bandAmp > 0 && p.bands > 0) r += p.bandAmp * Math.sin(TAU * p.bands * t + p.bandSpiral * th);
    if (wob) {
      let w = 0;
      for (const q of wob) w += q.a * Math.sin(q.m * th + q.ph) * Math.sin(TAU * q.f * t + q.ph2);
      r += p.wobble * w * R * 0.25;
    }
    return r;
  };
  if (!p.pattern || p.pattern === 'none') return (t, th) => Math.max(raw(t, th), MR);
  // cells: `patternCount` around; cell height = cell width at the average radius × stretch
  const n = Math.max(3, Math.round(p.patternCount));
  const avg = p.profile.reduce((a, b) => a + b, 0) / p.profile.length;
  const cellW = TAU * R * avg / n, cellH = cellW * p.patternStretch;
  const toU = th => th / TAU * n, toV = t => t * p.height / cellH;
  if (p.pattern === 'lowpoly') {
    // the whole wall in flat triangles: the shape is sampled at the corners of a triangle grid, and each
    // point lies on the flat plane through its triangle's three corners (not just a blend of their radii,
    // which would stay round)
    const corner = (i, j) => {
      const ii = ((i % n) + n) % n, th = (ii + j / 2) / n * TAU, z = j * S3 / 2 * cellH;
      const r = Math.max(raw(Math.min(Math.max(z / p.height, 0), 1), th) + (hash2(ii, j, p.seed) - 0.5) * p.patternDepth, MR);
      const thw = (i + j / 2) / n * TAU;   // unwrapped angle, so the triangle doesn't jump across the seam
      return [r * Math.cos(thw), r * Math.sin(thw), z, r];
    };
    return (t, th) => {
      const [i, j, up, a, b, c] = triCell(toU(th), toV(t));
      const P = up ? [corner(i + 1, j + 1), corner(i, j + 1), corner(i + 1, j)] : [corner(i, j), corner(i + 1, j), corner(i, j + 1)];
      const z = t * p.height;
      const ux = P[1][0] - P[0][0], uy = P[1][1] - P[0][1], uz = P[1][2] - P[0][2];
      const vx = P[2][0] - P[0][0], vy = P[2][1] - P[0][1], vz = P[2][2] - P[0][2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const den = nx * Math.cos(th) + ny * Math.sin(th);
      let r = a * P[0][3] + b * P[1][3] + c * P[2][3];
      if (Math.abs(den) > 1e-9 * Math.hypot(nx, ny, nz)) {
        const rp = (nx * P[0][0] + ny * P[0][1] + nz * (P[0][2] - z)) / den;
        if (rp > 0 && rp < r * 2) r = rp;
      }
      return Math.max(r, MR);
    };
  }
  const f = p.pattern === 'square' ? patSquare : p.pattern === 'triangle' ? patTri : patHex;
  return (t, th) => Math.max(raw(t, th) + p.patternDepth * f(toU(th), toV(t)), MR);
}

/** How finely to sample, from the amount of detail around and up the vase. */
export function resolution(p, fine) {
  let around = 1;
  if (p.ridges > 0 && p.ridgeDepth > 0) around = Math.max(around, p.ridges);
  if (p.shape === 'polygon') around = Math.max(around, p.sides);
  if (p.shape === 'star') around = Math.max(around, p.points * 2);
  if (p.shape === 'flower') around = Math.max(around, p.petals * 2);
  if (p.bandAmp > 0) around = Math.max(around, Math.abs(p.bandSpiral));
  let patRows = 0;
  if (p.pattern && p.pattern !== 'none') {
    around = Math.max(around, p.patternCount * (p.pattern === 'square' ? 1.5 : 2));
    const avg = p.profile.reduce((a, b) => a + b, 0) / p.profile.length;
    patRows = p.height / (Math.PI * p.diameter * avg / p.patternCount * p.patternStretch);
  }
  const perFeature = fine ? 28 : 14;
  const shell = wallOf(p) > 0;   // a shell has two walls: keep the STL size in check
  if (p.voronoi) around = Math.max(around, p.vCells * 8);
  if (p.holes) around = Math.max(around, p.hCount * 10);
  const N = Math.min(fine ? (shell ? 640 : 1024) : 512, Math.max(fine ? 360 : 180, Math.ceil(around * perFeature / 4) * 4));
  // up: twist moves features sideways, bands add vertical waves
  const twistTurns = Math.abs(p.twist) / 360 * (p.twistMode === 'zigzag' ? 4 : 1) + Math.abs(p.ridgeTwist) / 360;
  const sideways = twistTurns * Math.max(around, 1) * 6;
  const vert = (p.bandAmp > 0 ? p.bands * 16 : 0) + (p.wobble > 0 ? 24 : 0) + patRows * 20;
  const want = Math.max(p.height / (fine ? 0.6 : 1.2), 60 + sideways + vert);
  const L = Math.min(fine ? (shell ? 360 : 500) : 240, Math.ceil(want));
  return { N, L };
}

/** Side surface grid: (L+1) rings of N points, ring j at z = j/L * height.
 *  Every ring is sampled along the same N rays from the axis; twist turns the shape, not the rays,
 *  so the wall's triangles always stand straight up between two rings (no shearing on strong twist).
 *  Safe mode, bottom to top, per point and the point below it on the same ray:
 *  - outwards it may stick out at most step × tan(min(overhang, lean limit)): no overhang beyond the limit;
 *  - inwards it may pull in at most step × tan(lean limit): every printed layer still rests on at least
 *    half a line width of the layer below, so no gaps open up going upwards.
 *  A triangle between two rings then can't lean (either way) more than these limits. */
export function buildGrid(p, N, L) {
  const rf = radiusFn(p);
  const pos = new Float32Array((L + 1) * N * 3);
  const cosT = new Float64Array(N), sinT = new Float64Array(N);
  for (let i = 0; i < N; i++) { cosT[i] = Math.cos(TAU * i / N); sinT[i] = Math.sin(TAU * i / N); }
  const dz = p.height / L, rad = d => (d - 0.5) * Math.PI / 180;
  const lean = maxLean(p);
  const out = p.safe ? Math.tan(rad(Math.min(Math.min(Math.max(p.overhang, 10), 80), lean))) * dz : Infinity;
  const inn = p.safe ? Math.tan(rad(lean)) * dz : Infinity;
  let raw = null;
  if (p.top === 'closed') {          // closed top: work out each ray's whole column first, then shape its roof
    raw = new Float64Array((L + 1) * N);
    // the roof is shaped on the widest ray of each ring, and the whole ring is scaled by the same amount, so
    // the cross-section, ridges and twist taper smoothly into the tip instead of being clipped ray by ray
    // A surface pattern keeps most of its depth up the roof (it only fades right at the tip), so it reads all
    // the way to the top instead of shrinking away with the ring.
    const ref = new Float64Array(L + 1), pat = p.pattern && p.pattern !== 'none';
    const base = pat ? new Float64Array((L + 1) * N) : null, rb = pat ? radiusFn({ ...p, pattern: 'none' }) : null;
    for (let j = 0; j <= L; j++) {
      const t = j / L, tw = twistAt(p, t);
      for (let i = 0; i < N; i++) {
        const a = TAU * i / N - tw, r = rf(t, a); raw[j * N + i] = r;
        const b = pat ? rb(t, a) : r; if (pat) base[j * N + i] = b;
        if (b > ref[j]) ref[j] = b;
      }
    }
    const col = roofColumn(p, Float64Array.from(ref), dz);
    for (let j = 0; j <= L; j++) {
      const k = col[j] / ref[j], kp = Math.pow(Math.min(k, 1), 0.3);   // pattern depth fades much later than the ring
      for (let i = 0; i < N; i++) {
        const q = j * N + i;
        raw[q] = Math.max(pat ? base[q] * k + (raw[q] - base[q]) * kp : raw[q] * k, TIP);
      }
    }
  }
  const capZ = p.top === 'closed' && p.roofTip > 0 ? p.height - Math.min(p.roofTip, roofHeight(p) * 0.6) * 1.2 : Infinity;   // the rounded cap may close faster
  const prev = new Float64Array(N);
  let trimmed = 0, filled = 0, o = 0;
  for (let j = 0; j <= L; j++) {
    const t = j / L, z = t * p.height;
    const tw = twistAt(p, t);
    for (let i = 0; i < N; i++) {
      let r = raw ? raw[j * N + i] : rf(t, TAU * i / N - tw);
      if (j > 0) {
        if (r > prev[i] + out) { trimmed = Math.max(trimmed, r - prev[i] - out); r = prev[i] + out; }
        else if (r < prev[i] - inn && z < capZ) { filled = Math.max(filled, prev[i] - inn - r); r = prev[i] - inn; }
      }
      prev[i] = r;
      pos[o++] = r * cosT[i]; pos[o++] = r * sinT[i]; pos[o++] = z;
    }
  }
  return { pos, N, L, trimmed, filled };
}

/** Triangle indices of the side wall (outward facing), wrapping around. */
export function sideIndex(N, L) {
  const idx = new Uint32Array(L * N * 6);
  let o = 0;
  for (let j = 0; j < L; j++) for (let i = 0; i < N; i++) {
    const i1 = (i + 1) % N;
    const a = j * N + i, b = j * N + i1, c = (j + 1) * N + i1, d = (j + 1) * N + i;
    idx[o++] = a; idx[o++] = b; idx[o++] = c;
    idx[o++] = a; idx[o++] = c; idx[o++] = d;
  }
  return idx;
}

/* Surfaces of revolution-like strips between two rings on the same N rays. Going round the solid's outline
   (radius right, height up) anticlockwise, from ring A to ring B, the faces point to the right of the way
   travelled: up the outside they face out, along the bottom outwards they face down. */
function bridge(idx, A, B, N) {
  for (let i = 0; i < N; i++) { const i1 = (i + 1) % N; idx.push(A + i, A + i1, B + i1, A + i, B + i1, B + i); }
}
function fanIn(idx, A, C, N) { for (let i = 0; i < N; i++) idx.push(A + i, A + (i + 1) % N, C); }    // ring A to centre C
function fanOut(idx, C, B, N) { for (let i = 0; i < N; i++) idx.push(C, B + (i + 1) % N, B + i); }   // centre C to ring B
function pushRing(P, N, r, z) {          // r: one radius or one per ray; returns the first vertex index
  const s = P.length / 3;
  for (let i = 0; i < N; i++) { const a = TAU * i / N, rr = typeof r === 'number' ? r : r[i]; P.push(rr * Math.cos(a), rr * Math.sin(a), z); }
  return s;
}

/** Watertight solid. Single wall: side wall, top, and a flat bottom with the lampholder hole as a pocket as
 *  deep as the plate, so the plate prints as the bottom layers and above it vase mode sees one outline. */
export function buildSolid(p, fine = true) {
  const { N, L } = resolution(p, fine);
  const g = buildGrid(p, N, L);
  if (isCut(p)) return buildVoronoi(p, g);
  if (wallOf(p) > 0) return buildShell(p, g);
  const P = Array.from(g.pos), idx = Array.from(sideIndex(N, L));
  const H0 = pushRing(P, N, holeR(p), 0), HP = pushRing(P, N, holeR(p), floorOf(p));
  const cP = P.length / 3; P.push(0, 0, floorOf(p));
  const cT = P.length / 3; P.push(0, 0, p.height);
  bridge(idx, H0, 0, N);                  // bottom: from the hole out to the wall
  fanIn(idx, L * N, cT, N);               // top
  fanOut(idx, cP, HP, N);                 // ceiling of the hole
  bridge(idx, HP, H0, N);                 // side of the hole
  return { pos: new Float32Array(P), idx: new Uint32Array(idx), N, L };
}

/** The lid: a plate with the outline of the lamp's top, and a plug ring underneath that fits inside the rim
 *  with `lidFit` mm of play. Built the way it prints: flat side down at z = 0, plug pointing up.
 *  Optional round vent hole in the middle. */
export function buildLid(p, g) {
  const { pos, N, L } = g;
  const R = new Float64Array(N);
  for (let i = 0; i < N; i++) R[i] = Math.hypot(pos[(L * N + i) * 3], pos[(L * N + i) * 3 + 1]);
  const rimW = wallOf(p) > 0 ? wallOf(p) : p.lineWidth, plugW = Math.max(2 * p.lineWidth, 1.2);
  const Po = erodeRing(R, N, rimW + p.lidFit), Pi = erodeRing(R, N, rimW + p.lidFit + plugW);
  let minPi = Infinity;
  for (let i = 0; i < N; i++) { Pi[i] = Math.min(Pi[i], Po[i] - 0.4); minPi = Math.min(minPi, Pi[i]); }
  const T = p.lidT, D = p.lidPlug, vent = Math.min(p.lidVent / 2, minPi - 2);
  const P = [], idx = [];
  const o0 = pushRing(P, N, R, 0), o1 = pushRing(P, N, R, T);
  const a0 = pushRing(P, N, Po, T), a1 = pushRing(P, N, Po, T + D);
  const b1 = pushRing(P, N, Pi, T + D), b0 = pushRing(P, N, Pi, T);
  bridge(idx, o0, o1, N); bridge(idx, o1, a0, N); bridge(idx, a0, a1, N);
  bridge(idx, a1, b1, N); bridge(idx, b1, b0, N);
  if (vent >= 1) {
    const v1 = pushRing(P, N, vent, T), v0 = pushRing(P, N, vent, 0);
    bridge(idx, b0, v1, N); bridge(idx, v1, v0, N); bridge(idx, v0, o0, N);
  } else {
    const cT = P.length / 3; P.push(0, 0, T); const c0 = P.length / 3; P.push(0, 0, 0);
    fanIn(idx, b0, cT, N); fanOut(idx, c0, o0, N);
  }
  return { pos: new Float32Array(P), idx: new Uint32Array(idx), height: T + D, vent: vent >= 1 ? vent * 2 : 0 };
}

/* ---------- thick walls: a hollow shell ---------- */

/** Inner outline of one layer: along each ray, the furthest point that is at least `w` away from the outer
 *  outline (its corners and its edges), i.e. the outline eroded by w and read back along the same rays.
 *  Sharp crests and narrow ridges are simply filled; nothing can cross over. */
export function erodeRing(R, N, w) {
  const out = new Float64Array(N);
  const step = TAU / N;
  const qx = new Float64Array(N), qy = new Float64Array(N);
  for (let i = 0; i < N; i++) { qx[i] = R[i] * Math.cos(i * step); qy[i] = R[i] * Math.sin(i * step); }
  for (let i = 0; i < N; i++) {
    const ux = Math.cos(i * step), uy = Math.sin(i * step);
    let rho = R[i] - w;
    // moving inward for one constraint can bring the point closer to a corner checked earlier, so repeat until settled
    for (let pass = 0, before = Infinity; pass < 12 && rho > MIN_INNER && rho < before - 1e-7; pass++) {
      before = rho;
      const K = Math.min(N >> 1, Math.ceil((Math.asin(Math.min(1, w / Math.max(rho, 1e-6))) + step) / step) + 1);
      for (let k = -K; k <= K; k++) {
        const a = ((i + k) % N + N) % N, b = (a + 1) % N;
        // corner a
        const ud = ux * qx[a] + uy * qy[a], q2 = qx[a] * qx[a] + qy[a] * qy[a];
        if (q2 - 2 * rho * ud + rho * rho < w * w) {
          const disc = ud * ud - q2 + w * w;
          rho = Math.min(rho, disc > 0 ? ud - Math.sqrt(disc) : 0);
        }
        // edge a-b: stay w inside its line, where the closest point lies on the edge
        const ex = qx[b] - qx[a], ey = qy[b] - qy[a], el = Math.hypot(ex, ey);
        if (el < 1e-9) continue;
        const nx = ey / el, ny = -ex / el;           // outward normal (outline runs counter-clockwise)
        const nu = nx * ux + ny * uy;
        if (nu <= 1e-9) continue;
        const c = nx * qx[a] + ny * qy[a];
        const lim = (c - w) / nu;
        if (rho > lim) {
          const px = lim * ux - qx[a], py = lim * uy - qy[a], f = (px * ex + py * ey) / (el * el);
          if (f > 0 && f < 1) rho = lim;
        }
      }
    }
    out[i] = Math.min(Math.max(rho, MIN_INNER), Math.max(R[i] - 0.2, MIN_INNER * 0.5));
  }
  return out;
}

/** The inner wall: rings from the floor up, on the same rays and heights as the outer grid. */
export function innerGrid(p, g) {
  const { pos, N, L } = g;
  const j0 = Math.min(L - 1, Math.ceil(floorOf(p) / (p.height / L) - 1e-9));
  const rows = L - j0 + 1;
  const inner = new Float32Array(rows * N * 3);
  const R = new Float64Array(N);
  let collapsed = 0;
  for (let j = j0; j <= L; j++) {
    const base = j * N * 3;
    for (let i = 0; i < N; i++) R[i] = Math.hypot(pos[base + i * 3], pos[base + i * 3 + 1]);
    const r = erodeRing(R, N, wallOf(p));
    const o = (j - j0) * N * 3, z = pos[base + 2];
    const keep = j === j0 ? holeR(p) + 0.8 : 0;   // the floor must stay outside the lampholder hole
    for (let i = 0; i < N; i++) {
      if (r[i] < keep) { collapsed++; r[i] = Math.min(keep, R[i] - 0.2); }
      const a = i * TAU / N;
      inner[o + i * 3] = r[i] * Math.cos(a); inner[o + i * 3 + 1] = r[i] * Math.sin(a); inner[o + i * 3 + 2] = z;
    }
  }
  return { inner, j0, rows, floorZ: j0 * p.height / L, collapsed: collapsed / (rows * N) };
}

/** Watertight hollow shell: outer wall, bottom plate with the lampholder hole, inner wall, flat rim on top. */
export function buildShell(p, g) {
  const { N, L } = g;
  const { inner, j0, rows } = innerGrid(p, g);
  const G = (L + 1) * N;
  const P = Array.from(g.pos); for (let k = 0; k < inner.length; k++) P.push(inner[k]);
  const H0 = pushRing(P, N, holeR(p), 0), HF = pushRing(P, N, holeR(p), j0 * p.height / L);
  const idx = Array.from(sideIndex(N, L)), inn = sideIndex(N, rows - 1);
  for (let k = 0; k < inn.length; k += 3) idx.push(G + inn[k], G + inn[k + 2], G + inn[k + 1]);   // facing the cavity
  const oTop = L * N, iTop = G + (rows - 1) * N;
  for (let i = 0; i < N; i++) {
    const i1 = (i + 1) % N;
    idx.push(oTop + i, oTop + i1, iTop + i1, oTop + i, iTop + i1, iTop + i);   // rim, facing up
  }
  bridge(idx, H0, 0, N);       // bottom
  bridge(idx, G, HF, N);       // top of the plate, from the inner wall in to the hole
  bridge(idx, HF, H0, N);      // side of the hole
  return { pos: new Float32Array(P), idx: new Uint32Array(idx), N, L };
}

/* ---------- Voronoi: holes cut through a thick wall ---------- */

/** Solid/hole field on the wall from the floor up, one value per grid point (mm): > 0 solid, < 0 hole.
 *  Cells: `vCells` around, `vStretch` × as tall, seeds jittered by `vJitter` (0: honeycomb). The distance to
 *  the cell edge is measured in mm at the wall's own radius; struts are `vStrut` wide. `vOrganic` softens
 *  the edge distance (soft minimum), which rounds the holes and webs the struts. A band of `vRim` mm above
 *  the floor and below the top stays solid. Safe mode turns hole ceilings into pointed arches. */
export function voronoiField(p, g, j0) {
  const { pos, N, L } = g;
  const n = Math.max(3, Math.round(p.vCells));
  const rows = L - j0 + 1, f = new Float32Array(rows * N);
  const avg = p.profile.reduce((a, b) => a + b, 0) / p.profile.length;
  const Rref = p.diameter / 2 * avg;
  const cellA = TAU / n;                                  // cell width as an angle
  const cellH = TAU * Rref / n * p.vStretch * 0.866;      // cell height in mm
  const rowsOfCells = Math.ceil(p.height / cellH) + 3;
  const rnd = mulberry32(p.vSeed * 104729 + 7);
  const jit = Math.min(Math.max(p.vJitter, 0), 1);
  const seeds = [];                                       // [cell row][cell col] -> [angle, z]
  for (let b = -1; b < rowsOfCells; b++) {
    const row = [];
    for (let a = 0; a < n; a++) {
      const ja = (rnd() - 0.5) * jit * 0.9, jb = (rnd() - 0.5) * jit * 0.9;
      row.push([(a + 0.5 + ((b & 1) ? 0.5 : 0) + ja) * cellA, (b + 0.5 + jb) * cellH]);
    }
    seeds.push(row);
  }
  const w = Math.max(p.vStrut, minStrut(p)) / 2, floorZ = j0 * p.height / L;
  const k = Math.max(p.vOrganic, 0) * Math.min(cellA * Rref, cellH) * 0.07;
  const ds = [], cand = [];
  for (let j = j0; j <= L; j++) {
    const z = j * p.height / L, o = (j - j0) * N;
    if (z <= floorZ + p.vRim || z >= p.height - topRim(p)) { for (let i = 0; i < N; i++) f[o + i] = w; continue; }
    let rAvg = 0;
    for (let i = 0; i < N; i++) rAvg += Math.hypot(pos[(j * N + i) * 3], pos[(j * N + i) * 3 + 1]);
    rAvg /= N;
    const b0 = Math.floor(z / cellH) + 1;              // seed row index (+1 for the row at -1)
    for (let i = 0; i < N; i++) {
      const th = TAU * i / N, a0 = Math.floor(th / cellA);
      cand.length = 0;
      for (let bb = b0 - 2; bb <= b0 + 2; bb++) {
        if (bb < 0 || bb >= seeds.length) continue;
        for (let aa = a0 - 2; aa <= a0 + 2; aa++) {
          const s = seeds[bb][((aa % n) + n) % n];
          let dth = s[0] - th; dth -= TAU * Math.round(dth / TAU);     // wraps around the vase
          cand.push([dth * rAvg, s[1] - z]);
        }
      }
      // nearest seed, then the distance to each bisector with it
      let best = 0, bd = Infinity;
      for (let c = 0; c < cand.length; c++) { const d = cand[c][0] ** 2 + cand[c][1] ** 2; if (d < bd) { bd = d; best = c; } }
      const s1 = cand[best];
      ds.length = 0; let emin = Infinity;
      for (let c = 0; c < cand.length; c++) {
        if (c === best) continue;
        const sx = cand[c][0] - s1[0], sy = cand[c][1] - s1[1], sl = Math.hypot(sx, sy);
        if (sl < 1e-9) continue;
        const e = (cand[c][0] ** 2 + cand[c][1] ** 2 - bd) / (2 * sl);
        ds.push(e); if (e < emin) emin = e;
      }
      let e = emin;
      // soft minimum: rounds the hole corners and webs the struts (never makes a strut thinner)
      if (k > 1e-6) { let sum = 0; for (const d of ds) if (d < emin + 8 * k) sum += Math.exp(-(d - emin) / k); e = emin - k * Math.log(sum); }
      let v = w - e;
      if (Math.abs(v) < 1e-4) v = v < 0 ? -1e-4 : 1e-4;
      f[o + i] = v;
    }
  }
  if (p.safe) archTops(p, g, j0, f, w);
  return f;
}

/** Solid band under the top: the rim of an open lamp (or under a lid), just a little at the tip of a closed
 *  one, where the cutout runs up into the roof. */
export function topRim(p) { return p.top === 'closed' ? Math.min(p.vRim, 3) : p.vRim; }

/** Shaped holes on a grid: `hCount` around, `hStretch` × as tall, rows offset by half a cell if `hOffset`.
 *  Each hole fills `hSize` of its cell, but never so much that less than minStrut(p) of wall stays between
 *  holes: the width is checked at every height at the wall's own radius, so holes shrink in a narrow neck.
 *  Field in mm: > 0 solid, < 0 hole. A band of `vRim` mm above the floor and below the top stays solid. */
export function holeField(p, g, j0) {
  const { pos, N, L } = g;
  const n = Math.max(3, Math.round(p.hCount));
  const rows = L - j0 + 1, f = new Float32Array(rows * N);
  const avg = p.profile.reduce((a, b) => a + b, 0) / p.profile.length;
  const cellA = TAU / n, cellH0 = TAU * p.diameter / 2 * avg / n * p.hStretch;
  const gap = minStrut(p), floorZ = j0 * p.height / L, solid = gap / 2 + 2;
  const zLo = floorZ + p.vRim, zHi = p.height - topRim(p);
  // rows of holes from the bottom rim right up to the top one: the lowest hole starts at the bottom rim, the
  // highest ends at the top rim, and the rows between are spread evenly
  const size = Math.min(Math.max(p.hSize, 0.05), 1), span = Math.max(zHi - zLo, 0);
  let hyRow = Math.min(size * cellH0 / 2, Math.max(0, (cellH0 - gap) / 2), span / 2);
  const nRows = Math.max(1, Math.round((span + cellH0 - 2 * hyRow) / cellH0));
  const pitch = nRows > 1 ? (span - 2 * hyRow) / (nRows - 1) : 0;
  if (nRows > 1) hyRow = Math.min(hyRow, Math.max(0, (pitch - gap) / 2));
  const firstC = nRows > 1 ? zLo + hyRow : (zLo + zHi) / 2, cellH = nRows > 1 ? pitch : span;
  for (let j = j0; j <= L; j++) {
    const z = j * p.height / L, o = (j - j0) * N;
    const b = nRows > 1 ? Math.min(nRows - 1, Math.max(0, Math.round((z - firstC) / pitch))) : 0;
    if (z <= zLo || z >= zHi) { for (let i = 0; i < N; i++) f[o + i] = solid; continue; }
    let rAvg = 0;
    for (let i = 0; i < N; i++) rAvg += Math.hypot(pos[(j * N + i) * 3], pos[(j * N + i) * 3 + 1]);
    rAvg /= N;
    const cellW = cellA * rAvg;
    const hx = Math.max(0, Math.min(size * cellW, cellW - gap) / 2), hy = hyRow;
    const yc = z - (firstC + b * pitch), off = (p.hOffset && (b & 1)) ? 0.5 : 0;
    for (let i = 0; i < N; i++) {
      if (hx < 0.2 || hy < 0.2) { f[o + i] = solid; continue; }
      const u = TAU * i / N / cellA - off, a = Math.floor(u);
      const x = (u - a - 0.5) * cellW;
      let v = holeSDF(p.hShape, x, yc, hx, hy);
      if (Math.abs(v) < 1e-4) v = v < 0 ? -1e-4 : 1e-4;
      f[o + i] = Math.min(v, solid);
    }
  }
  if (p.safe) archTops(p, g, j0, f, gap / 2);
  return f;
}

/** Signed distance (mm, roughly) to a hole of half-width hx and half-height hy centred at 0: < 0 inside. */
export function holeSDF(shape, x, y, hx, hy) {
  const ax = Math.abs(x), ay = Math.abs(y), m = Math.min(hx, hy);
  switch (shape) {
    case 'square': return Math.max(ax - hx, ay - hy);
    case 'diamond': return (ax / hx + ay / hy - 1) * m / Math.SQRT2;
    case 'triangle': {                                   // point up: its sloping sides print without support
      const side = (ax / hx + (y + hy) / (2 * hy) - 1) * m * 0.8;
      return Math.max(-hy - y, side);
    }
    case 'hex': return (Math.max(ax / hx, ax / hx * 0.5 + ay / hy * 0.75) - 1) * m;   // point up and down
    case 'slot': {                                       // stadium: rounded at both ends
      if (hy >= hx) return Math.hypot(ax, Math.max(ay - (hy - hx), 0)) - hx;
      return Math.hypot(Math.max(ax - (hx - hy), 0), ay) - hy;
    }
    case 'drop': {                                       // round below, 45° point on top (the point meets the circle smoothly)
      const r = Math.min(hx, 2 * hy / (1 + Math.SQRT2)), cy = -hy + r, apex = cy + r * Math.SQRT2;
      const circle = Math.hypot(x, y - cy) - r;
      const cone = Math.max((ax + y - apex) / Math.SQRT2, cy + r / Math.SQRT2 - y);
      return Math.min(circle, cone);
    }
    default: {                                           // round (an ellipse when the cell is stretched)
      const q = Math.hypot(x / hx, y / hy);
      return (q - 1) * m;
    }
  }
}

// Safe mode: holes get pointed-arch tops. Each row's holes are intervals around the vase (with exact ends from
// the field). Going down, a hole may only widen by layer-step × tan(overhang) beyond the hole in the row above;
// a hole that starts in a row starts as a point. The row's field is then rewritten as the distance to the kept
// intervals, so the hole edges land exactly there: smooth arches, no flat steps.
function rowHoles(f, o, N) {
  let s0 = -1;
  for (let i = 0; i < N; i++) if (f[o + i] > 0) { s0 = i; break; }
  if (s0 < 0) return null;                                  // the whole row is hole
  const out = [];
  let a = null;
  for (let k = 1; k <= N; k++) {
    const i0 = (s0 + k - 1) % N, i1 = (s0 + k) % N, v0 = f[o + i0], v1 = f[o + i1];
    if (v0 > 0 && v1 <= 0) a = s0 + k - 1 + v0 / (v0 - v1);
    else if (v0 <= 0 && v1 > 0 && a !== null) { out.push([a, s0 + k - 1 + v0 / (v0 - v1)]); a = null; }
  }
  return out;
}
function mergeIntervals(list) {
  list.sort((x, y) => x[0] - y[0]);
  const out = [];
  for (const iv of list) {
    const last = out[out.length - 1];
    if (last && iv[0] <= last[1]) last[1] = Math.max(last[1], iv[1]); else out.push([iv[0], iv[1]]);
  }
  return out;
}
function archTops(p, g, j0, f, w) {
  const { pos, N, L } = g;
  const dz = p.height / L, tanA = Math.tan((Math.min(Math.max(p.overhang, 10), 80) - 1) * Math.PI / 180);
  let above = null;                                         // kept holes of the row above (vertex units, unwrapped)
  for (let j = L; j >= j0; j--) {
    const o = (j - j0) * N;
    const holes = rowHoles(f, o, N);
    if (!holes) { above = null; continue; }
    let rAvg = 0;
    for (let i = 0; i < N; i++) rAvg += Math.hypot(pos[(j * N + i) * 3], pos[(j * N + i) * 3 + 1]);
    const du = TAU * (rAvg / N) / N, grow = dz * tanA / du;
    const allowedRaw = [];
    if (above) for (const [a, b] of above) for (const sh of [-N, 0, N]) allowedRaw.push([a + sh - grow, b + sh + grow]);
    const allowed = mergeIntervals(allowedRaw);
    let kept = [];
    for (const [a, b] of holes) {
      let hit = false;
      for (const [c, d] of allowed) {
        const lo = Math.max(a, c), hi = Math.min(b, d);
        if (hi > lo) { kept.push([lo, hi]); hit = true; }
      }
      if (!hit) { const m = (a + b) / 2; kept.push([m - 1e-3, m + 1e-3]); }   // a new hole starts as a point
    }
    // back into one turn of the vase, without overlaps
    kept = mergeIntervals(kept.map(([a, b]) => { const sh = Math.floor(a / N) * N; return [a - sh, b - sh]; }));
    // rewrite the row as the distance (mm) to the kept holes: negative inside
    for (let i = 0; i < N; i++) {
      let d = Infinity, inside = false;
      for (const [a, b] of kept) for (const sh of [-N, 0, N]) {
        const x = i - sh;
        if (x >= a && x <= b) { inside = true; d = Math.min(d, x - a, b - x); }
        else if (!inside) d = Math.min(d, x < a ? a - x : x - b);
      }
      const v = (inside ? -d : d) * du;
      const cap = w + 2;
      f[o + i] = Math.max(-cap, Math.min(cap, Math.abs(v) < 1e-4 ? (inside ? -1e-4 : 1e-4) : v));
    }
    above = kept;
  }
}

/** Watertight Voronoi vase: outer and inner wall with the holes cut out (marching squares on the wall
 *  grid, so hole edges are smooth), the hole sides, solid bottom, inner floor and flat rim. */
export function buildVoronoi(p, g) {
  const { N, L } = g;
  const { inner, j0, rows } = innerGrid(p, g);
  const f = p.voronoi ? voronoiField(p, g, j0) : holeField(p, g, j0);
  const G = (L + 1) * N, I = rows * N;
  const P = [];                       // positions, grows with the hole-edge points
  for (let k = 0; k < G * 3; k++) P.push(g.pos[k]);
  for (let k = 0; k < I * 3; k++) P.push(inner[k]);
  const H0 = pushRing(P, N, holeR(p), 0), HF = pushRing(P, N, holeR(p), j0 * p.height / L);
  const idx = [];
  const out = (i, j) => j * N + i, inn = (i, j) => G + (j - j0) * N + i, fv = (i, j) => f[(j - j0) * N + i];
  const cross = new Map();            // grid edge -> [outer, inner] point where the field is 0
  const X = (i0, j0_, i1, j1) => {
    const a = j0_ * N + i0, b = j1 * N + i1, key = a < b ? a * G + b : b * G + a;
    let v = cross.get(key);
    if (!v) {
      const fa = fv(i0, j0_), fb = fv(i1, j1);
      const t = Math.min(0.99, Math.max(0.01, fa / (fa - fb)));
      const oa = out(i0, j0_) * 3, ob = out(i1, j1) * 3, ia = inn(i0, j0_) * 3, ib = inn(i1, j1) * 3;
      const vo = P.length / 3; for (let c = 0; c < 3; c++) P.push(P[oa + c] + (P[ob + c] - P[oa + c]) * t);
      const vi = P.length / 3; for (let c = 0; c < 3; c++) P.push(P[ia + c] + (P[ib + c] - P[ia + c]) * t);
      v = [vo, vi]; cross.set(key, v);
    }
    return v;
  };
  // solid wall below the floor: plain outer quads
  for (let j = 0; j < j0; j++) for (let i = 0; i < N; i++) {
    const i1 = (i + 1) % N;
    idx.push(out(i, j), out(i1, j), out(i1, j + 1), out(i, j), out(i1, j + 1), out(i, j + 1));
  }
  let holes = 0;
  const emit = (poly) => {            // poly: counter-clockwise list of [outer, inner, isEdgePoint]
    for (let q = 1; q + 1 < poly.length; q++) {
      idx.push(poly[0][0], poly[q][0], poly[q + 1][0]);
      idx.push(poly[0][1], poly[q + 1][1], poly[q][1]);
    }
    for (let q = 0; q < poly.length; q++) {
      const a = poly[q], b = poly[(q + 1) % poly.length];
      if (a[2] && b[2]) idx.push(b[0], a[0], a[1], b[0], a[1], b[1]);   // hole side, from a to b
    }
  };
  for (let j = j0; j < L; j++) for (let i = 0; i < N; i++) {
    const i1 = (i + 1) % N;
    const C = [[i, j], [i1, j], [i1, j + 1], [i, j + 1]];
    const s = C.map(([a, b]) => fv(a, b) > 0);
    const n = s.filter(Boolean).length;
    if (n === 0) { holes++; continue; }
    const corner = q => [out(C[q][0], C[q][1]), inn(C[q][0], C[q][1]), false];
    const edge = (q, r) => { const v = X(C[q][0], C[q][1], C[r][0], C[r][1]); return [v[0], v[1], true]; };
    if (n === 2 && s[0] === s[2]) {   // saddle: the centre decides whether the two solid corners join
      const centre = C.reduce((a, [x, y]) => a + fv(x, y), 0) / 4;
      if (centre <= 0) {
        if (s[0]) { emit([corner(0), edge(0, 1), edge(3, 0)]); emit([corner(2), edge(2, 3), edge(1, 2)]); }
        else { emit([corner(1), edge(1, 2), edge(0, 1)]); emit([corner(3), edge(3, 0), edge(2, 3)]); }
        continue;
      }
    }
    const poly = [];
    for (let q = 0; q < 4; q++) {
      if (s[q]) poly.push(corner(q));
      if (s[q] !== s[(q + 1) % 4]) poly.push(edge(q, (q + 1) % 4));
    }
    emit(poly);
  }
  const oTop = L * N, iTop = G + (rows - 1) * N;
  for (let i = 0; i < N; i++) {
    const i1 = (i + 1) % N;
    idx.push(oTop + i, oTop + i1, iTop + i1, oTop + i, iTop + i1, iTop + i);   // rim
  }
  bridge(idx, H0, 0, N); bridge(idx, G, HF, N); bridge(idx, HF, H0, N);   // plate with the lampholder hole
  return { pos: new Float32Array(P), idx: new Uint32Array(idx), N, L, open: holes / (N * (L - j0)) };
}

/** Binary STL from indexed triangles. */
export function toSTL(pos, idx, name = 'lamp') {
  const T = idx.length / 3;
  const buf = new ArrayBuffer(84 + T * 50);
  const dv = new DataView(buf);
  const head = `lamp-generator ${name}`.slice(0, 79);
  for (let i = 0; i < head.length; i++) dv.setUint8(i, head.charCodeAt(i) & 127);
  dv.setUint32(80, T, true);
  let o = 84;
  for (let f = 0; f < T; f++) {
    const a = idx[f * 3] * 3, b = idx[f * 3 + 1] * 3, c = idx[f * 3 + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    dv.setFloat32(o, nx / l, true); dv.setFloat32(o + 4, ny / l, true); dv.setFloat32(o + 8, nz / l, true); o += 12;
    for (const v of [a, b, c]) { dv.setFloat32(o, pos[v], true); dv.setFloat32(o + 4, pos[v + 1], true); dv.setFloat32(o + 8, pos[v + 2], true); o += 12; }
    o += 2;
  }
  return buf;
}

/** Print facts about the side wall: size, overhangs, area, narrowest radius. */
export function analyze(p, grid, limitDeg = 45) {
  const { pos, N, L } = grid;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minR = Infinity;
  for (let k = 0; k < pos.length; k += 3) {
    const x = pos[k], y = pos[k + 1];
    if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
    const r = Math.hypot(x, y); if (r < minR) minR = r;
  }
  const lim = Math.sin(limitDeg * Math.PI / 180);
  let area = 0, overArea = 0, worst = 0, steep = 0;
  const idx = sideIndex(N, L);
  for (let f = 0; f < idx.length; f += 3) {
    const a = idx[f] * 3, b = idx[f + 1] * 3, c = idx[f + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz); if (!l) continue;
    const A = l / 2; area += A;
    const down = -nz / l;                      // sine of overhang angle from vertical
    if (Math.abs(nz / l) > steep) steep = Math.abs(nz / l);   // lean either way
    if (down > worst) worst = down;
    if (down > lim) overArea += A;
  }
  // bottom area (shoelace of first ring)
  let bot = 0;
  for (let i = 0; i < N; i++) { const a = i * 3, b = ((i + 1) % N) * 3; bot += pos[a] * pos[b + 1] - pos[b] * pos[a + 1]; }
  return {
    width: maxX - minX, depth: maxY - minY, height: p.height, minR,
    sideArea: area, bottomArea: Math.max(Math.abs(bot) / 2 - Math.PI * holeR(p) ** 2, 0),
    overhangMax: Math.asin(Math.min(worst, 1)) * 180 / Math.PI,
    overhangShare: area ? overArea / area : 0,
    leanMax: Math.asin(Math.min(steep, 1)) * 180 / Math.PI,
    layerShift: p.layerHeight * Math.tan(Math.min(Math.asin(Math.min(steep, 1)), 1.5607)),   // mm per printed layer
  };
}

/* ---------- random designs ---------- */
export function randomParams(keep, rnd = Math.random) {
  const pick = a => a[Math.floor(rnd() * a.length)];
  const between = (a, b, step = 0) => { const v = a + rnd() * (b - a); return step ? Math.round(v / step) * step : v; };
  const mode = MODES[keep.mode] ? keep.mode : 'tall';
  const presets = MODES[mode].presets;
  const base = presets[pick(Object.keys(presets))];
  const profile = base.map(v => +Math.min(1, Math.max(0.25, v + between(-0.1, 0.1))).toFixed(3));
  let profileT = UNIFORM_T.slice();
  if (rnd() < 0.4) for (let i = 1; i < 5; i++) profileT[i] = +(UNIFORM_T[i] + between(-0.07, 0.07)).toFixed(3);
  const p = { ...DEFAULTS, height: keep.height, diameter: keep.diameter, profile, profileT, mode, voronoi: keep.voronoi ?? 0, holes: keep.holes ?? 0, wall: keep.wall ?? 0, safe: keep.safe ?? 1, overhang: keep.overhang ?? 45, lineWidth: keep.lineWidth ?? 0.6, layerHeight: keep.layerHeight ?? 0.2 };
  for (const k of ['socket', 'hole', 'plate', 'socketH', 'bulb', 'top', 'roof', 'roofShapeName', 'roofH', 'roofP', 'roofQ', 'roofBulge', 'roofTip', 'lidT', 'lidPlug', 'lidFit', 'lidVent']) if (keep[k] !== undefined) p[k] = keep[k];
  p.shape = pick(['circle', 'circle', 'polygon', 'polygon', 'star', 'flower', 'oval']);
  p.sides = between(3, 10, 1); p.points = between(4, 10, 1); p.starDepth = +between(0.12, 0.4).toFixed(2);
  p.petals = between(3, 10, 1); p.petalDepth = +between(0.1, 0.35).toFixed(2);
  p.aspect = +between(0.55, 0.9).toFixed(2); p.round = +between(0, 0.8).toFixed(2);
  const ridgeOn = rnd() < 0.75;
  p.ridges = ridgeOn ? between(6, 48, 1) : 0;
  p.ridgeDepth = ridgeOn ? +between(1, Math.min(8, keep.diameter / 22)).toFixed(1) : 0;
  p.ridgeStyle = pick(RIDGE_STYLES);
  p.ridgeTaper = rnd() < 0.3 ? +between(-0.8, 0.8).toFixed(2) : 0;
  p.ridgeTwist = rnd() < 0.25 ? between(-180, 180, 15) : 0;
  p.twist = rnd() < 0.8 ? between(-240, 240, 15) : 0;
  p.twistMode = pick(TWIST_MODES);
  const bandsOn = rnd() < 0.3;
  p.bandAmp = bandsOn ? +between(0.8, 4).toFixed(1) : 0;
  p.bands = between(2, 12, 1); p.bandSpiral = rnd() < 0.4 ? between(-6, 6, 1) : 0;
  p.wobble = rnd() < 0.25 ? +between(0.1, 0.6).toFixed(2) : 0;
  p.seed = Math.floor(rnd() * 9999) + 1;
  if (rnd() < 0.35) {
    p.pattern = pick(['square', 'triangle', 'hex', 'hex', 'lowpoly', 'lowpoly']);
    p.patternCount = between(6, 30, 1);
    p.patternStretch = +between(0.7, 1.5).toFixed(2);
    if (p.pattern === 'lowpoly') { p.patternDepth = +between(0, 3).toFixed(1); p.ridges = 0; p.bandAmp = 0; p.wobble = rnd() < 0.5 ? p.wobble : 0; }
    else { p.patternDepth = +(between(1, 4) * (rnd() < 0.3 ? -1 : 1)).toFixed(1); if (rnd() < 0.6) p.ridges = 0; }
  }
  if (p.holes) {
    p.hShape = pick(HOLE_SHAPES); p.hCount = between(6, 24, 1); p.hStretch = +between(0.8, 2).toFixed(2);
    p.hSize = +between(0.4, 0.85).toFixed(2); p.hOffset = rnd() < 0.6 ? 1 : 0;
    p.ridges = 0; p.pattern = 'none'; p.bandAmp = 0;
  }
  if (p.voronoi) {
    p.vCells = between(5, 16, 1); p.vStretch = +between(0.9, 2).toFixed(2); p.vStrut = +between(2, 5).toFixed(1);
    p.vOrganic = +between(0, 1.2).toFixed(2); p.vJitter = +between(0.3, 1).toFixed(2); p.vSeed = between(1, 999, 1);
    p.ridges = 0; p.pattern = 'none'; p.bandAmp = 0;
  }
  return p;
}
