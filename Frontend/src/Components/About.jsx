import { useEffect, useRef } from "react";
import { assets } from "../assets/assets.js";

/* ================== بيانات About (غيّر هنا) ================== */
const about = {
  label: "About me",
  title: ["Web", "Developer"],
  paragraph:
    "I'm David Raoof Nesralla, a web developer building full-stack products with the MERN stack. I graduated from the Faculty of Law, but programming kept pulling me in, so I spent my time studying web development until I could work in the field I love.",
  cta: { label: "GitHub", href: "https://github.com/DavidRN6" },
};

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/* صورتك: من assets.about (فى assets.js) */
const photo = assets.about;

const About = () => {
  const paraRef = useRef(null);
  const words = about.paragraph.split(" ");

  // الكلمات بتنوّر واحدة واحدة (من رمادى لغامق) كل ما الفقرة تطلع فى الشاشة
  useEffect(() => {
    const el = paraRef.current;
    if (!el) return;
    const spans = Array.from(el.children);
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const p = clamp01((vh * 0.88 - top) / (vh * 0.45));
      const lit = p * (spans.length + 1);
      spans.forEach((s, i) => {
        s.dataset.lit = i < lit ? "1" : "0";
      });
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
    };
  }, []);

  return (
    <section
      id="about"
      className="light-section relative z-[25] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-[4.5vw] py-[clamp(96px,12vw,200px)] md:px-10 lg:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-x-20">
          {/* الصورة */}
          <div
            className="aspect-square w-full max-w-[340px] overflow-hidden rounded-[22px]"
            style={{ background: "var(--color-about-tile)" }}
          >
            {photo && (
              <img
                src={photo}
                alt="David Raoof Nesralla"
                className="h-full w-full object-cover object-top"
                draggable="false"
              />
            )}
          </div>

          {/* النص */}
          <div>
            <p className="flex items-center gap-3 text-[13px] text-works-muted">
              <span
                className="h-[2px] w-10"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-wave-1), var(--color-wave-3), var(--color-wave-4))",
                }}
              />
              {about.label}
            </p>

            <h2 className="mt-6 text-[clamp(44px,6vw,92px)] font-medium leading-[0.96] tracking-[-0.04em]">
              {about.title[0]}
              <br />
              {about.title[1]}
            </h2>

            <p
              ref={paraRef}
              className="mt-8 max-w-[620px] text-[clamp(17px,1.6vw,22px)] leading-[1.45]"
            >
              {words.map((w, i) => (
                <span key={i} className="reveal-word" data-lit="0">
                  {w}{" "}
                </span>
              ))}
            </p>

            <a
              href={about.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-works-muted px-5 py-2.5 text-[14px] font-medium transition-colors hover:bg-works-fg hover:text-works-bg"
            >
              {about.cta.label} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
