import { useEffect, useRef, useState } from "react";

const links = ["Work", "About", "Experience", "Contact"];

/*
  الـ navbar بتبص على الخلفية اللى وراها فعلاً (مش على سيكشن معين):
  بتدوّر على أول عنصر عريض وصلب تحت نقطة الـ navbar وتقيس إضاءة لونه.
  فاتح -> الـ navbar والقايمة بيبقوا فاتحين، غامق -> غامقين.
  ده بيشتغل مع أى سيكشن جديد من غير ما تضيف له حاجة.
*/
const parseColor = (css) => {
  const alpha = (a) =>
    a === undefined ? 1 : a.endsWith("%") ? parseFloat(a) / 100 : parseFloat(a);
  let m = css.match(
    /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)/,
  );
  if (m) return [+m[1], +m[2], +m[3], alpha(m[4])];
  m = css.match(
    /color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)/,
  );
  if (m) return [m[1] * 255, m[2] * 255, m[3] * 255, alpha(m[4])];
  return null;
};

const detectTone = (nav) => {
  if (!nav) return "dark";
  const r = nav.getBoundingClientRect();
  const x = window.innerWidth / 2;
  const y = r.top + r.height / 2;
  const minWidth = window.innerWidth * 0.6; // بنتجاهل الكروت والتاجات الصغيرة

  for (const el of document.elementsFromPoint(x, y)) {
    if (el.getBoundingClientRect().width < minWidth) continue;
    const cs = getComputedStyle(el);
    if (cs.position === "fixed") continue; // الـ navbar نفسها والقايمة والـ Loader
    const c = parseColor(cs.backgroundColor);
    if (c && c[3] >= 0.85) {
      return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255 < 0.5
        ? "dark"
        : "light";
    }
  }
  return "dark";
};

const Navbar = ({ visible = true }) => {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState("dark"); // لون الخلفية اللى وراها
  const headerRef = useRef(null);

  // بنحدّث الـ tone مع السكرول، ولما تحول اللون بتاع Works يحصل (transition ~ ثانية)
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let until = 0;

    const run = () => {
      const t = detectTone(headerRef.current);
      setTone((prev) => (prev === t ? prev : t));
    };
    const loop = () => {
      run();
      raf = performance.now() < until ? requestAnimationFrame(loop) : 0;
    };
    const pulse = (ms) => {
      until = Math.max(until, performance.now() + ms);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onScroll = () => pulse(0);

    pulse(1200);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const mo = new MutationObserver(() => pulse(1100));
    mo.observe(root, { attributes: true, attributeFilter: ["data-works"] });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mo.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [visible]);

  // فوق خالص (الهوم) الـ navbar شفاف تماماً وجزء من الهيرو، وبعد أى سكرول بيبقى glass
  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      root.dataset.scrolled = window.scrollY > 4 ? "true" : "false";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      delete root.dataset.scrolled;
    };
  }, []);

  // Escape يقفل القايمة + منع سكرول الصفحة وهى مفتوحة
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* شريط شفاف (glass): لونه ولون النص بيتبعوا اللى وراه (شوف .nav-glass فى index.css) */}
      <header
        ref={headerRef}
        data-tone={tone}
        className={`nav-glass fixed inset-x-0 top-0 z-30 flex h-16 items-center justify-between px-[4.5vw] md:h-14 md:px-12 ${
          visible ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <a
          href="#"
          className="text-[19px] font-medium tracking-tight md:text-[17px] md:font-semibold"
        >
          David Raoof Nesralla
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-[15px] font-semibold transition-opacity hover:opacity-60"
            >
              {l}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger (بتتحول لـ X) */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-8 w-8 items-center justify-center md:hidden"
        >
          <span
            className={`absolute h-[2px] w-7 bg-current transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none ${
              open ? "rotate-45" : "-translate-y-[5px]"
            }`}
          />
          <span
            className={`absolute h-[2px] w-7 bg-current transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none ${
              open ? "-rotate-45" : "translate-y-[5px]"
            }`}
          />
        </button>
      </header>

      {/* Mobile menu: شاشة كاملة بتنزل من فوق، واللينكات بتطلع واحد ورا التانى */}
      <nav
        aria-hidden={!open}
        data-tone={tone}
        className={`nav-overlay fixed inset-0 flex flex-col justify-center gap-2 px-[4.5vw] pt-24 md:hidden ${
          open
            ? "pointer-events-auto [clip-path:inset(0_0_0_0)]"
            : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        style={{ zIndex: 28 }}
      >
        {links.map((l, i) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${200 + i * 80}ms` : "0ms" }}
            className={`border-b py-4 text-[44px] font-medium leading-none tracking-tight transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
              open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {l}
          </a>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
