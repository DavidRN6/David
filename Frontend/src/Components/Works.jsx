import { useEffect, useRef, useState } from "react";
import Waves from "./Waves.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/projects.js";

/*
  كل القيم نسبة من ارتفاع الشاشة. top = مكان بداية السيكشن من أعلى الشاشة
  (1 = لسه تحت الشاشة، 0 = وصل لأعلى الشاشة).

  COLOR_TRIGGER : لما عنوان "Projects & case studies" يعدّى النقطة دى من أعلى الشاشة،
                  اللون بيتحول (أبيض ↔ أسود) بـ transition زمنى. زوّد الرقم = التحول بيحصل بدرى.
  WAVE_SETTLE   : الـ wave بتبدأ سميكة وبتتسطّح لحد ما top توصل للرقم ده.
  WAVE_MIN_SCALE: سُمك الـ wave بعد ما تستقر.
  LIGHT_TRIGGER : لما سيكشن المشاريع التانية يطلع لحد النقطة دى، اللون يرجع أبيض.
  NAV_HEIGHT    : ارتفاع الـ navbar بالـ px (لما السيكشن يوصل تحته، الـ navbar بيبدّل لونه).
*/
const COLOR_TRIGGER = 0.12;
const WAVE_SETTLE = 0.55;
const WAVE_MIN_SCALE = 0.6;
const NAV_HEIGHT = 56;
const LIGHT_TRIGGER = 0.45; // لما سيكشن "More" يطلع لحد النقطة دى، الخلفية ترجع فاتحة

const clamp01 = (n) => Math.min(1, Math.max(0, n));

const Works = () => {
  const sectionRef = useRef(null);
  const zoneRef = useRef(null);
  const headRef = useRef(null);
  const [animateWaves] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const section = sectionRef.current;
    const root = document.documentElement;
    if (!section) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = section.getBoundingClientRect().top / vh;

      // الـ wave: سميكة فى الأول وبتتسطّح بعد ما تطلع (الحركة الأفقية جوه Waves.jsx)
      const rise = clamp01((1 - top) / (1 - WAVE_SETTLE));
      const eased = 1 - Math.pow(1 - rise, 3);
      section.style.setProperty(
        "--wave-scale",
        (1 - (1 - WAVE_MIN_SCALE) * eased).toFixed(3),
      );

      // الهيرو بيرجع ورا (بيصغر ويغمّق) كل ما السيكشن يطلع فوقه
      root.style.setProperty("--hero-p", clamp01(1 - top).toFixed(3));

      // التحول لأسود: نقطة معينة، والـ transition فى CSS
      const headTop = headRef.current?.getBoundingClientRect().top ?? Infinity;
      const moreTop =
        document.getElementById("more")?.getBoundingClientRect().top ??
        Infinity;
      root.dataset.works =
        headTop < vh * COLOR_TRIGGER && moreTop > vh * LIGHT_TRIGGER
          ? "dark"
          : "light";

      // الـ navbar: لما الجزء الصلب من السيكشن يوصل تحته
      const solidTop =
        zoneRef.current?.getBoundingClientRect().bottom ?? Infinity;
      if (solidTop <= NAV_HEIGHT) root.dataset.nav = "works";
      else delete root.dataset.nav;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.style.removeProperty("--hero-p");
      delete root.dataset.works;
      delete root.dataset.nav;
    };
  }, []);

  const featured = projects.filter((p) => p.featured);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="works-theme relative z-[25] overflow-x-clip"
    >
      {/* منطقة الـ waves: شفافة (الهيرو باين من تحتها) وآخرها بيتصل بخلفية السيكشن */}
      <div
        ref={zoneRef}
        className="relative -mb-px h-[var(--wave-h)] overflow-x-clip"
      >
        <Waves animate={animateWaves} />
      </div>

      <div className="bg-works-bg">
        <div className="mx-auto max-w-[1240px] px-[4.5vw] pb-[clamp(96px,12vw,200px)] pt-[clamp(24px,4vw,64px)] md:px-10 lg:px-14">
          {/* Heading */}
          <header
            ref={headRef}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12 mt-20"
          >
            <div>
              <p className="flex items-center gap-3 text-[13px] text-works-muted">
                <span
                  className="h-[2px] w-10"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--color-wave-1), var(--color-wave-3), var(--color-wave-4))",
                  }}
                />
                Selected work
              </p>
              <h2 className="mt-6 text-[clamp(44px,6.6vw,96px)] font-medium leading-[0.96] tracking-[-0.035em]">
                Projects &amp;
                <br />
                case studies
              </h2>
            </div>
            <p className="max-w-[470px] lg:max-w-[400px] text-[17px] leading-snug text-works-muted lg:pb-3 lg:text-[17px]">
              Websites, dashboards and full-stack systems, from idea to
              production.
            </p>
          </header>

          {/* Cards */}
          <div className="mt-[clamp(64px,9vw,128px)] flex flex-col gap-[clamp(72px,10vw,150px)]">
            {featured.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                total={featured.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;
