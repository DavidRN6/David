import { useLayoutEffect, useRef } from "react";

/* ================== بيانات الـ Footer (غيّر هنا) ================== */
const NAME = "David Raoof Nesralla";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "GitHub", href: "https://github.com/DavidRN6" },
  { label: "Email", href: "mailto:david.raoofz@gmail.com" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/david-raoof-08b643258/",
  },
];

const Footer = () => {
  const boxRef = useRef(null);
  const nameRef = useRef(null);

  // بيظبط حجم الخط علشان الاسم يملا العرض بالظبط على أى شاشة
  useLayoutEffect(() => {
    const box = boxRef.current;
    const name = nameRef.current;
    if (!box || !name) return;

    const fit = () => {
      name.style.fontSize = "100px";
      const width = name.getBoundingClientRect().width;
      name.style.fontSize = `${(100 * box.clientWidth) / width}px`;
    };

    fit();
    document.fonts?.ready.then(fit); // بعد ما الخط يحمّل
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative z-[25] overflow-x-clip bg-bg">
      <div className="mx-auto max-w-[1240px] px-[4.5vw] pb-[clamp(20px,2.5vw,40px)] pt-10 md:px-10 lg:px-6">
        <div className="flex flex-col gap-4 text-[15px] text-[#a3a39e] sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap gap-x-[26px] gap-y-2">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <p>
            © {new Date().getFullYear()} {NAME}
          </p>
        </div>

        {/* الاسم الكبير */}
        <div
          ref={boxRef}
          aria-hidden="true"
          className="mt-[clamp(40px,5vw,88px)] select-none"
        >
          <span
            ref={nameRef}
            className="inline-block whitespace-nowrap font-medium leading-[1.05] tracking-[-0.06em] text-ghost"
          >
            {NAME}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
