import { useId } from "react";

/* ================== التحكم فى الـ waves (غيّر هنا) ==================
   speed  : السرعة.      1 = السرعة الأصلية.  0.5 = أبطأ للنص.  2 = أسرع مرتين
   height : ارتفاع الموجات (السعة). 1 = الأصلى. 1.3 = أعلى.  0.7 = أوطى
   length : طول الموجة.  1 = الأصلى. 1.5 = موجة أطول وأهدى. 0.7 = موجات أقصر وأكتر

   ملحوظتين:
   - الارتفاع الكلى لمنطقة الـ waves: --wave-h فى src/index.css
   - سُمك الشريط بعد ما يستقر مع السكرول: WAVE_MIN_SCALE فى Works.jsx
   ================================================================== */
const WAVE_CONFIG = {
  speed: 0.55,
  height: 0.85,
  length: 1,
};

const W = 1440;
const H = 200;
const SEG = 14; // عدد قطع الـ path
const FRAMES = 12; // عدد الـ keyframes فى الدورة الواحدة
const TAU = Math.PI * 2;

/*
  3 طبقات زى الفيديو (من ورا لقدام):
  1) جرادينت شفاف (الخلفية)
  2) جرادينت أساسى (الشريط الملون)
  3) لون خلفية السيكشن (الحافة الموجية) — بيتحول من أبيض لأسود مع السيكشن

  كل طبقة موجة بتسافر أفقياً:
    base   : مستوى الموجة (0 فوق، 200 تحت)
    comps  : [سعة الموجة, تكرار (1 أو 2), إزاحة] — زوّد السعة = موجة أعلى
    period : طول الموجة (بالنسبة لعرض 1440)
    dir    : اتجاه الحركة (1 يمين، -1 شمال)
    dur    : ثوانى الدورة بالسرعة الأصلية (والسرعة الفعلية = dur ÷ speed)
*/
const layers = [
  {
    fill: "gradient",
    opacity: 0.45,
    base: 60,
    comps: [
      [36, 1, 0],
      [10, 2, 1.3],
    ],
    period: W * 1.3,
    dir: 1,
    dur: 6,
  },
  {
    fill: "gradient",
    opacity: 0.92,
    base: 108,
    comps: [
      [44, 1, 2.0],
      [12, 2, 0.4],
    ],
    period: W,
    dir: 1,
    dur: 4.2,
  },
  {
    fill: "bg",
    opacity: 1,
    base: 158,
    comps: [
      [24, 1, 4.0],
      [6, 2, 2.2],
    ],
    period: W * 1.15,
    dir: -1,
    dur: 4.8,
  },
];

// نقط الموجة عند إزاحة shift (0..1 = دورة كاملة)
const points = (l, shift) =>
  Array.from({ length: SEG + 1 }, (_, i) => {
    const x = (i / SEG) * W;
    const period = l.period * WAVE_CONFIG.length;
    let y = l.base;
    for (const [amp, k, ph] of l.comps) {
      y +=
        amp *
        WAVE_CONFIG.height *
        Math.sin(TAU * k * (x / period - l.dir * shift) + ph);
    }
    return Math.max(2, Math.min(H - 2, y));
  });

// path ناعم (Catmull-Rom → Bézier) من النقط
const toPath = (ys) => {
  const n = ys.length;
  const step = W / (n - 1);
  let d = `M 0,${ys[0].toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = ys[Math.max(i - 1, 0)];
    const p1 = ys[i];
    const p2 = ys[i + 1];
    const p3 = ys[Math.min(i + 2, n - 1)];
    const x0 = i * step;
    const x1 = (i + 1) * step;
    d += ` C ${(x0 + step / 3).toFixed(1)},${(p1 + (p2 - p0) / 6).toFixed(1)} ${(
      x1 -
      step / 3
    ).toFixed(
      1,
    )},${(p2 - (p3 - p1) / 6).toFixed(1)} ${x1.toFixed(1)},${p2.toFixed(1)}`;
  }
  return `${d} L ${W},${H} L 0,${H} Z`;
};

// بتتحسب مرة واحدة عند تحميل الملف
const frames = layers.map((l) =>
  Array.from({ length: FRAMES + 1 }, (_, i) => toPath(points(l, i / FRAMES))),
);

const Waves = ({ animate = true }) => {
  const gid = "wg" + useId().replace(/:/g, "");

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 block h-full w-full will-change-transform"
      style={{
        transformOrigin: "50% 100%",
        transform: "scaleY(var(--wave-scale, 1))",
      }}
    >
      <defs>
        <linearGradient id={gid} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--color-wave-1)" }} />
          <stop offset="0.35" style={{ stopColor: "var(--color-wave-2)" }} />
          <stop offset="0.72" style={{ stopColor: "var(--color-wave-3)" }} />
          <stop offset="1" style={{ stopColor: "var(--color-wave-4)" }} />
        </linearGradient>
      </defs>

      {layers.map((layer, i) => (
        <path
          key={i}
          d={frames[i][0]}
          opacity={layer.opacity}
          fill={layer.fill === "bg" ? undefined : `url(#${gid})`}
          style={layer.fill === "bg" ? { fill: "var(--works-bg)" } : undefined}
        >
          {animate && (
            <animate
              attributeName="d"
              dur={`${(layer.dur / WAVE_CONFIG.speed).toFixed(2)}s`}
              repeatCount="indefinite"
              values={frames[i].join(";")}
            />
          )}
        </path>
      ))}
    </svg>
  );
};

export default Waves;
