import { useEffect, useState } from "react";

const links = ["Work", "About", "Experience", "Contact"];

const Navbar = ({ visible = true }) => {
  const [open, setOpen] = useState(false);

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
        className={`fixed inset-0 flex flex-col justify-center gap-2 bg-bg px-[4.5vw] pt-24 text-ink transition-[clip-path] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none md:hidden ${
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
            className={`border-b border-line py-4 text-[44px] font-medium leading-none tracking-tight transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${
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
