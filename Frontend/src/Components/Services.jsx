import { useEffect, useRef } from "react";
import { services } from "../data/services.js";

const Services = () => {
  const ref = useRef(null);

  // العناصر بتطلع بنعومة (fade + حركة لفوق) لما تظهر فى الشاشة
  useEffect(() => {
    const els = Array.from(ref.current?.querySelectorAll(".rise") ?? []);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.in = "1";
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="dark-section relative z-[25] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-[4.5vw] pb-[clamp(72px,9vw,150px)] pt-[clamp(40px,6vw,100px)] md:px-10 lg:px-14">
        {/* Heading */}
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="rise">
            <p className="flex items-center gap-3 text-[13px] text-works-muted">
              <span
                className="h-[2px] w-10"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-wave-1), var(--color-wave-3), var(--color-wave-4))",
                }}
              />
              {services.label}
            </p>
            <h2 className="mt-6 text-[clamp(44px,6.6vw,96px)] font-medium leading-[0.96] tracking-[-0.035em]">
              {services.title[0]}
              <br />
              {services.title[1]}
            </h2>
          </div>
          <p className="rise max-w-[400px] text-[17px] leading-snug text-works-muted lg:pb-3">
            {services.intro}
          </p>
        </header>

        {/* Rows */}
        <ul className="mt-[clamp(56px,8vw,112px)] border-b border-[color:var(--color-dark-rule)]">
          {services.items.map((s, i) => (
            <li
              key={s.title}
              className="rise group grid gap-5 border-t border-[color:var(--color-dark-rule)] py-9 transition-colors lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-x-20 lg:py-11"
              style={{ transitionDelay: `${(i % 3) * 70}ms` }}
            >
              <div>
                <p className="text-[13px] tracking-wide text-works-muted">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[clamp(28px,3.2vw,48px)] font-medium leading-[1.02] tracking-[-0.03em] transition-transform duration-500 ease-out motion-reduce:transition-none [@media(hover:hover)]:group-hover:translate-x-2">
                  {s.title}
                </h3>
              </div>

              <div className="lg:max-w-[620px]">
                <p className="text-[16px] leading-[1.6] text-works-muted lg:text-[18px]">
                  {s.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-[color:var(--color-dark-rule)] px-3.5 py-1.5 text-[13px] font-medium"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
