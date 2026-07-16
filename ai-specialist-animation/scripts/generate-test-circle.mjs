/**
 * Phase 5 setup verification: scale-in / hold / fade-out circle.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("public/projects/main-project/scene-1");
const W = 512;
const H = 512;
const OP = 90;

const E = {
  easeOut: { o: [0.0, 0.65], i: [0.51, 0.99] },
  easeIn: { o: [1.0, 0.02], i: [0.54, 0.42] },
};

function anim(triples) {
  const k = triples.map(([t, s, ease], idx) => {
    const frame = { t, s: Array.isArray(s) ? s : [s] };
    if (ease && idx < triples.length - 1) {
      frame.o = { x: [ease.o[0]], y: [ease.o[1]] };
    }
    if (idx > 0 && triples[idx - 1][2]) {
      const e = triples[idx - 1][2];
      frame.i = { x: [e.i[0]], y: [e.i[1]] };
    }
    return frame;
  });
  return { a: 1, k };
}

function staticVal(v) {
  return { a: 0, k: v };
}

const bg = [0.102, 0.102, 0.18, 1]; // #1a1a2e
const c1 = [0.914, 0.271, 0.376, 1]; // #e94560
const c2 = [0.961, 0.651, 0.137, 1]; // #f5a623

const lottie = {
  v: "5.7.0",
  fr: 60,
  ip: 0,
  op: OP,
  w: W,
  h: H,
  nm: "Setup Test — Scale Circle",
  ddd: 0,
  assets: [],
  slots: {
    bgColor: { p: staticVal(bg) },
    circleColor: { p: staticVal(c1) },
  },
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "circle",
      sr: 1,
      ks: {
        o: anim([
          [0, 100],
          [60, 100, E.easeIn],
          [89, 0],
        ]),
        r: staticVal(0),
        p: staticVal([256, 256, 0]),
        a: staticVal([0, 0, 0]),
        s: anim([
          [0, [0, 0, 100], E.easeOut],
          [30, [100, 100, 100]],
          [89, [100, 100, 100]],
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
          nm: "circle-group",
          it: [
            {
              ty: "el",
              p: staticVal([0, 0]),
              s: staticVal([220, 220]),
            },
            {
              ty: "gf",
              o: staticVal(100),
              r: 1,
              bm: 0,
              g: {
                p: 3,
                k: {
                  a: 0,
                  k: [
                    0,
                    c1[0],
                    c1[1],
                    c1[2],
                    0.5,
                    (c1[0] + c2[0]) / 2,
                    (c1[1] + c2[1]) / 2,
                    (c1[2] + c2[2]) / 2,
                    1,
                    c2[0],
                    c2[1],
                    c2[2],
                  ],
                },
              },
              s: staticVal([-110, 0]),
              e: staticVal([110, 0]),
              t: 1,
              // solid fill fallback via slot for controls
            },
            {
              ty: "fl",
              c: { sid: "circleColor" },
              o: staticVal(0),
              r: 1,
            },
            {
              ty: "tr",
              p: staticVal([0, 0]),
              a: staticVal([0, 0]),
              s: staticVal([100, 100]),
              r: staticVal(0),
              o: staticVal(100),
              sk: staticVal(0),
              sa: staticVal(0),
            },
          ],
        },
      ],
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "background",
      sr: 1,
      ks: {
        o: staticVal(100),
        r: staticVal(0),
        p: staticVal([256, 256, 0]),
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
            {
              ty: "rc",
              p: staticVal([0, 0]),
              s: staticVal([512, 512]),
              r: staticVal(0),
            },
            {
              ty: "fl",
              c: { sid: "bgColor" },
              o: staticVal(100),
              r: 1,
            },
            {
              ty: "tr",
              p: staticVal([0, 0]),
              a: staticVal([0, 0]),
              s: staticVal([100, 100]),
              r: staticVal(0),
              o: staticVal(100),
              sk: staticVal(0),
              sa: staticVal(0),
            },
          ],
        },
      ],
    },
  ],
};

const controls = {
  controls: [
    { sid: "bgColor", label: "Background" },
    { sid: "circleColor", label: "Circle color" },
  ],
};

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "lottie.json"), JSON.stringify(lottie, null, 2));
fs.writeFileSync(path.join(OUT, "controls.json"), JSON.stringify(controls, null, 2));
console.log("Wrote test animation to", OUT);
