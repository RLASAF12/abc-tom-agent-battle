/**
 * Generates a professional "AI SPECIALIST" new-role title card Lottie.
 * Motion personality: Premium / Corporate
 * Preset: title-clean + commitment-premium
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("public/projects/ai-specialist/scene-1");
const W = 1080;
const H = 1080;
const FR = 60;
const OP = 180; // exclusive

const bg = [0.039, 0.086, 0.157, 1]; // #0A1628
const accent = [0.18, 0.769, 0.714, 1]; // #2EC4B6
const white = [0.961, 0.969, 0.98, 1]; // #F5F7FA
const muted = [0.561, 0.639, 0.722, 1]; // #8FA3B8

// cubic-bezier anchors from motion-taste
const E = {
  entranceSharp: { o: [0.2, 0.75], i: [0.34, 0.94] },
  settleSoft: { o: [0.0, 0.65], i: [0.51, 0.99] },
  travelBalanced: { o: [1.0, 0.49], i: [0.0, 0.55] },
  expressivePop: { o: [0.94, 0.75], i: [0.34, 0.94] },
};

/** triples: [t, value, easeToNext?] — ease o on start kf, i on destination kf */
function anim(triples) {
  const k = triples.map(([t, s, ease], idx) => {
    const frame = { t, s: Array.isArray(s) ? s : [s] };
    if (ease && idx < triples.length - 1) {
      frame.o = { x: [ease.o[0]], y: [ease.o[1]] };
    }
    if (idx > 0) {
      const prevEase = triples[idx - 1][2];
      if (prevEase) {
        frame.i = { x: [prevEase.i[0]], y: [prevEase.i[1]] };
      }
    }
    return frame;
  });
  return { a: 1, k };
}

function staticVal(v) {
  return { a: 0, k: v };
}

function ellipse(size, p = [0, 0]) {
  return { ty: "el", p: staticVal(p), s: staticVal(size) };
}

function rect(size, p = [0, 0], r = 0) {
  return { ty: "rc", p: staticVal(p), s: staticVal(size), r: staticVal(r) };
}

function fill(color, sid) {
  return { ty: "fl", c: sid ? { sid } : staticVal(color), o: staticVal(100), r: 1 };
}

function stroke(color, width, sid) {
  return {
    ty: "st",
    c: sid ? { sid } : staticVal(color),
    o: staticVal(100),
    w: staticVal(width),
    lc: 2,
    lj: 2,
    ml: 4,
  };
}

function trim(startK, endK) {
  return { ty: "tm", s: startK, e: endK, o: staticVal(0), m: 1 };
}

function tr(opts) {
  return {
    ty: "tr",
    p: opts.p ?? staticVal([0, 0]),
    a: opts.a ?? staticVal([0, 0]),
    s: opts.s ?? staticVal([100, 100]),
    r: opts.r ?? staticVal(0),
    o: opts.o ?? staticVal(100),
    sk: staticVal(0),
    sa: staticVal(0),
  };
}

function textDoc({ t, f, s, fc, j = 2, lh, ls = 0, sz, ps, tr: tracking = 0 }) {
  const doc = { t, f, s, j, tr: tracking, lh: lh ?? s * 1.2, ls, fc };
  if (sz) doc.sz = sz;
  if (ps) doc.ps = ps;
  return doc;
}

function textLayer({ nm, ind, doc, sid, ks, ip = 0 }) {
  return {
    ddd: 0,
    ind,
    ty: 5,
    nm,
    sr: 1,
    ks,
    ao: 0,
    ip,
    op: OP,
    st: 0,
    bm: 0,
    t: {
      d: { sid, k: [{ s: { ...doc }, t: 0 }] },
      p: {},
      m: { g: 1, a: staticVal([0, 0]) },
      a: [],
    },
  };
}

function ambientNodes() {
  const nodes = [
    { p: [180, 220], r: 6, delay: 0 },
    { p: [860, 260], r: 5, delay: 8 },
    { p: [240, 820], r: 7, delay: 14 },
    { p: [900, 780], r: 5, delay: 6 },
    { p: [160, 540], r: 4, delay: 18 },
    { p: [940, 500], r: 4, delay: 10 },
    { p: [520, 160], r: 5, delay: 4 },
    { p: [560, 920], r: 4, delay: 12 },
  ];

  return {
    ddd: 0,
    ind: 10,
    ty: 4,
    nm: "ambient-nodes",
    sr: 1,
    ks: {
      o: staticVal(100),
      r: staticVal(0),
      p: staticVal([W / 2, H / 2, 0]),
      a: staticVal([W / 2, H / 2, 0]),
      s: staticVal([100, 100, 100]),
    },
    ao: 0,
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
    shapes: nodes.map((n, idx) => ({
      ty: "gr",
      nm: `node-${idx}`,
      it: [
        ellipse([n.r * 2, n.r * 2]),
        fill(accent, "accentColor"),
        tr({
          p: staticVal(n.p),
          s: anim([
            [n.delay, [90, 90], E.travelBalanced],
            [n.delay + 50, [120, 120], E.travelBalanced],
            [n.delay + 100, [95, 95], E.travelBalanced],
            [n.delay + 150, [115, 115], E.travelBalanced],
            [OP - 1, [100, 100]],
          ]),
          o: anim([
            [0, 0, E.settleSoft],
            [18 + n.delay, 40, E.settleSoft],
            [90 + n.delay, 22, E.travelBalanced],
            [150, 32, E.travelBalanced],
            [OP - 1, 28],
          ]),
        }),
      ],
    })),
  };
}

function aiMark() {
  // Upright constellation: apex up, base down
  const c = [540, 330];
  const a = [540, 268]; // apex
  const b = [478, 378]; // base-left
  const d = [602, 378]; // base-right

  return {
    ddd: 0,
    ind: 9,
    ty: 4,
    nm: "ai-mark",
    sr: 1,
    ks: {
      o: anim([
        [6, 0, E.settleSoft],
        [36, 100],
      ]),
      r: staticVal(0),
      p: staticVal([W / 2, H / 2, 0]),
      a: staticVal([W / 2, H / 2, 0]),
      s: anim([
        [6, [88, 88, 100], E.expressivePop],
        [42, [100, 100, 100]],
      ]),
    },
    ao: 0,
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
    shapes: [
      {
        ty: "gr",
        nm: "links",
        it: [
          {
            ty: "sh",
            ks: {
              a: 0,
              k: {
                c: true,
                v: [a, b, d],
                i: [
                  [0, 0],
                  [0, 0],
                  [0, 0],
                ],
                o: [
                  [0, 0],
                  [0, 0],
                  [0, 0],
                ],
              },
            },
          },
          stroke(accent, 2, "accentColor"),
          trim(
            staticVal(0),
            anim([
              [10, 0, E.entranceSharp],
              [48, 100],
            ]),
          ),
          tr({ o: staticVal(85) }),
        ],
      },
      ...[a, b, d].map((p, i) => ({
        ty: "gr",
        nm: `mark-node-${i}`,
        it: [
          ellipse([i === 2 ? 14 : 11, i === 2 ? 14 : 11]),
          fill(accent, "accentColor"),
          tr({
            p: staticVal(p),
            s: anim([
              [14 + i * 5, [0, 0], E.expressivePop],
              [36 + i * 5, [110, 110], E.settleSoft],
              [48 + i * 5, [100, 100]],
            ]),
          }),
        ],
      })),
      {
        ty: "gr",
        nm: "center-ring",
        it: [
          ellipse([36, 36], c),
          stroke(accent, 1.5, "accentColor"),
          tr({
            s: anim([
              [28, [70, 70], E.settleSoft],
              [70, [100, 100], E.travelBalanced],
              [140, [108, 108], E.travelBalanced],
              [OP - 1, [100, 100]],
            ]),
            o: anim([
              [28, 0, E.settleSoft],
              [50, 70, E.settleSoft],
              [OP - 1, 45],
            ]),
          }),
        ],
      },
    ],
  };
}

function accentLine() {
  return {
    ddd: 0,
    ind: 8,
    ty: 4,
    nm: "accent-line",
    sr: 1,
    ks: {
      o: staticVal(100),
      r: staticVal(0),
      p: staticVal([W / 2, 470, 0]),
      a: staticVal([0, 0, 0]),
      s: anim([
        [28, [0, 100, 100], E.entranceSharp],
        [58, [100, 100, 100]],
      ]),
    },
    ao: 0,
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
    shapes: [
      {
        ty: "gr",
        nm: "line",
        it: [rect([160, 3], [0, 0], 2), fill(accent, "accentColor"), tr({})],
      },
    ],
  };
}

function dividerLine() {
  return {
    ddd: 0,
    ind: 4,
    ty: 4,
    nm: "divider",
    sr: 1,
    ks: {
      o: anim([
        [78, 0, E.settleSoft],
        [100, 100],
      ]),
      r: staticVal(0),
      p: staticVal([W / 2, 690, 0]),
      a: staticVal([0, 0, 0]),
      s: anim([
        [78, [0, 100, 100], E.entranceSharp],
        [108, [100, 100, 100]],
      ]),
    },
    ao: 0,
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
    shapes: [
      {
        ty: "gr",
        nm: "hairline",
        it: [rect([220, 1.5], [0, 0], 1), fill(muted), tr({ o: staticVal(55) })],
      },
    ],
  };
}

function background() {
  return {
    ddd: 0,
    ind: 11,
    ty: 4,
    nm: "background",
    sr: 1,
    ks: {
      o: staticVal(100),
      r: staticVal(0),
      p: staticVal([W / 2, H / 2, 0]),
      a: staticVal([0, 0, 0]),
      s: staticVal([100, 100, 100]),
    },
    ao: 0,
    ip: 0,
    op: OP,
    st: 0,
    bm: 0,
    shapes: [
      {
        ty: "gr",
        nm: "bg",
        it: [
          rect([W, H]),
          { ty: "fl", c: { sid: "bgColor" }, o: staticVal(100), r: 1 },
          tr({}),
        ],
      },
    ],
  };
}

const labelDoc = textDoc({
  t: "NEW ROLE",
  f: "Inter-Medium",
  s: 22,
  fc: accent,
  j: 2,
  lh: 28,
  ls: 6,
  sz: [600, 40],
  ps: [-300, -14],
  tr: 80,
});

const aiDoc = textDoc({
  t: "AI",
  f: "Inter-Bold",
  s: 96,
  fc: white,
  j: 2,
  lh: 110,
  ls: 2,
  sz: [900, 120],
  ps: [-450, -50],
});

const specialistDoc = textDoc({
  t: "SPECIALIST",
  f: "Inter-Bold",
  s: 72,
  fc: white,
  j: 2,
  lh: 86,
  ls: 8,
  sz: [900, 100],
  ps: [-450, -40],
});

const taglineDoc = textDoc({
  t: "Crafting intelligent systems that ship",
  f: "Inter-Regular",
  s: 28,
  fc: muted,
  j: 2,
  lh: 36,
  ls: 0,
  sz: [820, 50],
  ps: [-410, -18],
});

const lottie = {
  v: "5.7.0",
  fr: FR,
  ip: 0,
  op: OP,
  w: W,
  h: H,
  nm: "AI Specialist — New Role",
  ddd: 0,
  assets: [],
  fonts: {
    list: [
      { fName: "Inter-Bold", fFamily: "Inter", fStyle: "Bold", ascent: 75 },
      {
        fName: "Inter-Medium",
        fFamily: "Inter Medium",
        fStyle: "Regular",
        ascent: 75,
      },
      { fName: "Inter-Regular", fFamily: "Inter", fStyle: "Regular", ascent: 75 },
    ],
  },
  slots: {
    bgColor: { p: staticVal(bg) },
    accentColor: { p: staticVal(accent) },
    labelText: { p: { a: 1, k: [{ t: 0, s: { ...labelDoc } }] } },
    headlineAI: { p: { a: 1, k: [{ t: 0, s: { ...aiDoc } }] } },
    headlineTitle: { p: { a: 1, k: [{ t: 0, s: { ...specialistDoc } }] } },
    taglineText: { p: { a: 1, k: [{ t: 0, s: { ...taglineDoc } }] } },
  },
  layers: [
    textLayer({
      nm: "tagline",
      ind: 1,
      sid: "taglineText",
      doc: taglineDoc,
      ks: {
        o: anim([
          [88, 0, E.settleSoft],
          [120, 100],
        ]),
        r: staticVal(0),
        p: anim([
          [88, [W / 2, 760, 0], E.settleSoft],
          [122, [W / 2, 740, 0]],
        ]),
        a: staticVal([0, 0, 0]),
        s: staticVal([100, 100, 100]),
      },
    }),
    dividerLine(),
    textLayer({
      nm: "specialist",
      ind: 3,
      sid: "headlineTitle",
      doc: specialistDoc,
      ks: {
        o: anim([
          [52, 0, E.settleSoft],
          [82, 100],
        ]),
        r: staticVal(0),
        p: anim([
          [52, [W / 2, 640, 0], E.settleSoft],
          [86, [W / 2, 610, 0]],
        ]),
        a: staticVal([0, 0, 0]),
        s: anim([
          [52, [96, 96, 100], E.settleSoft],
          [86, [100, 100, 100]],
        ]),
      },
    }),
    textLayer({
      nm: "ai-word",
      ind: 5,
      sid: "headlineAI",
      doc: aiDoc,
      ks: {
        o: anim([
          [38, 0, E.entranceSharp],
          [68, 100],
        ]),
        r: staticVal(0),
        p: anim([
          [38, [W / 2, 560, 0], E.expressivePop],
          [74, [W / 2, 530, 0]],
        ]),
        a: staticVal([0, 0, 0]),
        s: anim([
          [38, [88, 88, 100], E.expressivePop],
          [74, [100, 100, 100]],
        ]),
      },
    }),
    textLayer({
      nm: "label",
      ind: 6,
      sid: "labelText",
      doc: labelDoc,
      ks: {
        o: anim([
          [20, 0, E.settleSoft],
          [48, 100],
        ]),
        r: staticVal(0),
        p: anim([
          [20, [W / 2, 460, 0], E.settleSoft],
          [50, [W / 2, 440, 0]],
        ]),
        a: staticVal([0, 0, 0]),
        s: staticVal([100, 100, 100]),
      },
    }),
    accentLine(),
    aiMark(),
    ambientNodes(),
    background(),
  ],
};

const controls = {
  controls: [
    { sid: "bgColor", label: "Background" },
    { sid: "accentColor", label: "Accent" },
    { sid: "labelText", label: "Label" },
    { sid: "headlineAI", label: "Headline (AI)" },
    { sid: "headlineTitle", label: "Headline (title)" },
    { sid: "taglineText", label: "Tagline" },
  ],
};

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "lottie.json"), JSON.stringify(lottie, null, 2));
fs.writeFileSync(path.join(OUT, "controls.json"), JSON.stringify(controls, null, 2));
console.log("Wrote", path.join(OUT, "lottie.json"));
console.log("Wrote", path.join(OUT, "controls.json"));
