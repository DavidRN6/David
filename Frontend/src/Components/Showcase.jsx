import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects.js";

/* ================== إعدادات (غيّر هنا) ==================
   HEADLINE : العنوان الكبير. بيتبدل من الأول للتانى فى نص السكرول
   SPEED    : سرعة الكروت مقارنة بالسكرول. 1 = بنفس سرعة السكرول، 2 = أسرع مرتين
   ARC      : عمق القوس (نسبة من عرض الشاشة). زوّده = الأطراف تنزل أكتر
   ROTATE   : زاوية دوران الكارت وهو عند طرف الشاشة (فى النص = 0)
   SMOOTH   : نعومة الحركة بالمللى ثانية. 0 = من غير تنعيم
   START    : مكان أول كارت فى البداية (0.86 = باين حتة منه على اليمين)
   END      : مكان نهاية آخر كارت فى الآخر (0.04 = باين حتة منه على الشمال)
   ======================================================== */
const HEADLINE = ["From idea", "to launch"];

const SPEED = 1.5;
const SWITCH_AT = 0.5;
const ARC = 0.075;
const ROTATE = 10;
const SMOOTH = 110;
const START = 0.86;
const END = 0.04;

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

const Showcase = () => {
  const items = projects.filter((p) => !p.featured);

  const trackRef = useRef(null);
  const stripRef = useRef(null);
  const cardRefs = useRef([]);
  const [second, setSecond] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const strip = stripRef.current;
    if (!track || !strip) return;
    const sticky = track.firstElementChild;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let raf = 0;
    let last = 0;
    let current = null; // التقدم المعروض (بيلحق السكرول بنعومة)
    let vw = 0;
    let startX = 0;
    let travel = 0;
    let scrollLen = 1;
    let centers = [];

    const getTarget = () =>
      clamp(-track.getBoundingClientRect().top / scrollLen, 0, 1);

    // كل كارت مكانه على القوس بيتحسب من مكانه الأفقى على الشاشة
    const draw = (p) => {
      const x = startX - p * travel;
      strip.style.transform = `translate3d(${x}px,0,0)`;

      centers.forEach((center, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const d = clamp((x + center - vw / 2) / (vw / 2), -1.5, 1.5);
        const y = d * d * vw * ARC;
        el.style.transform = `translate3d(0,${y.toFixed(1)}px,0) rotate(${(
          -d * ROTATE
        ).toFixed(2)}deg)`;
      });

      setSecond(p > SWITCH_AT);
    };

    const tick = (now) => {
      const target = getTarget();
      const dt = last ? now - last : 16;
      last = now;
      const k = reduced || !SMOOTH ? 1 : 1 - Math.exp(-dt / SMOOTH);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0002) current = target;
      draw(current);
      raf = current === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    const measure = () => {
      vw = document.documentElement.clientWidth;
      const cards = cardRefs.current.slice(0, items.length).filter(Boolean);
      if (!cards.length) return;
      centers = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
      const lastCard = cards[cards.length - 1];
      startX = vw * START;
      travel = startX - (vw * END - lastCard.offsetLeft - lastCard.offsetWidth);
      scrollLen = travel / SPEED;
      track.style.height = `${sticky.offsetHeight + scrollLen}px`;
      current = getTarget();
      draw(current);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items.length]);

  return (
    <section
      id="more"
      ref={trackRef}
      className="light-section relative z-[25] overflow-x-clip"
    >
      <div className="sticky top-0 h-svh min-h-[320px] w-full overflow-clip">
        {/* العنوان الكبير: بيتبدل فى نص السكرول */}
        <h2 className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[clamp(52px,7.4vw,118px)] font-medium leading-none tracking-[-0.045em]">
          <span
            className={`block transition-[opacity,transform] duration-500 ease-out ${
              second ? "-translate-y-4 opacity-0" : "opacity-100"
            }`}
          >
            {HEADLINE[0]}
          </span>
          <span
            className={`absolute inset-x-0 top-0 block transition-[opacity,transform] duration-500 ease-out ${
              second ? "opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            {HEADLINE[1]}
          </span>
        </h2>

        {/* شريط الكروت (بيتحرك يمين → شمال مع السكرول)
            --card-w : عرض الكارت على كل الشاشات */}
        <div
          ref={stripRef}
          className="absolute bottom-1/2 left-0 flex will-change-transform [--card-w:clamp(220px,21vw,440px)]"
        >
          {items.map((p, i) => (
            <a
              key={p.id}
              ref={(el) => (cardRefs.current[i] = el)}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title} — open live site`}
              className="group relative block aspect-[16/10] w-[var(--card-w)] shrink-0"
              style={{
                marginLeft: i === 0 ? 0 : "calc(var(--card-w) * -0.055)",
                zIndex: i,
              }}
            >
              <div
                className="h-full w-full overflow-hidden rounded-[14px] shadow-[0_24px_60px_-16px_var(--color-card-shadow)] transition-transform duration-300 ease-out group-focus-visible:-translate-y-4 motion-reduce:transition-none [@media(hover:hover)]:group-hover:-translate-y-4"
                style={{ background: p.bg }}
              >
                {p.image?.src && (
                  <img
                    src={p.image.src}
                    alt={p.image.alt ?? p.title}
                    loading="lazy"
                    draggable="false"
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
