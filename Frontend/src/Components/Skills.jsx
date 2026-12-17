import { useRef } from "react";
import { tools } from "../data/tools.js";
import useReveal from "../hooks/useReveal.js";

/* شريط متحرك: العناصر بتتكرر مرتين عشان اللف يبقى بلا نهاية */
const Marquee = ({ items, reverse = false, outline = false }) => {
  const row = (hidden) => (
    <div
      className="marquee-set flex shrink-0 items-center"
      aria-hidden={hidden}
    >
      {items.map((t, i) => (
        <span
          key={`${t}-${i}`}
          className="flex items-center whitespace-nowrap pr-[clamp(28px,3.4vw,56px)]"
        >
          <span
            className={`text-[clamp(30px,4.6vw,68px)] font-medium leading-[1.1] tracking-[-0.03em] transition-colors duration-300 ${
              outline
                ? "text-transparent [-webkit-text-stroke:1px_var(--color-dark-muted)] hover:text-works-fg"
                : "text-works-fg hover:text-works-muted"
            }`}
          >
            {t}
          </span>
          <span
            aria-hidden="true"
            className="ml-[clamp(28px,3.4vw,56px)] h-[10px] w-[10px] shrink-0 rounded-full"
            style={{
              background:
                "linear-gradient(135deg, var(--color-wave-1), var(--color-wave-3), var(--color-wave-4))",
            }}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee [-webkit-mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}
        style={{ animationDuration: reverse ? "70s" : "55s" }}
      >
        {row(false)}
        <div className="marquee-dup flex">{row(true)}</div>
      </div>
    </div>
  );
};

const Skills = () => {
  const ref = useRef(null);
  useReveal(ref);

  // الإضاءة اللى بتتبع الماوس جوه الكارت
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const toolNames = [
    ...tools.groups.flatMap((g) => g.items.map((i) => i.name)),
    ...tools.extra,
  ];

  return (
    <section
      id="skills"
      ref={ref}
      data-dark-section
      className="dark-section relative z-[25] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1240px] px-[4.5vw] pb-[clamp(56px,7vw,110px)] pt-[clamp(80px,10vw,170px)] md:px-10 lg:px-14">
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
              {tools.label}
            </p>
            <h2 className="mt-6 text-[clamp(44px,6.6vw,96px)] font-medium leading-[0.96] tracking-[-0.035em]">
              {tools.title[0]}
              <br />
              {tools.title[1]}
            </h2>
          </div>
          <p className="rise max-w-[400px] text-[17px] leading-snug text-works-muted lg:pb-3">
            {tools.intro}
          </p>
        </header>

        {/* Cards */}
        <div className="mt-[clamp(48px,7vw,104px)] grid gap-4 md:grid-cols-2">
          {tools.groups.map((g, gi) => (
            <div
              key={g.title}
              onPointerMove={spot}
              className="rise spot rounded-[24px] border border-[color:var(--color-dark-rule)] bg-[color:var(--color-dark-surface)] p-6 md:p-8"
              style={{ transitionDelay: `${(gi % 2) * 90}ms` }}
            >
              <div className="relative z-[1]">
                <p className="text-[13px] tracking-wide text-works-muted">
                  {String(gi + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[clamp(28px,3vw,42px)] font-medium leading-none tracking-[-0.03em]">
                  {g.title}
                </h3>

                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {g.items.map(({ name, icon: Icon }) => (
                    <li
                      key={name}
                      className="group flex items-center gap-2.5 rounded-full border border-[color:var(--color-dark-rule)] px-4 py-2.5 text-[14px] font-medium transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--color-wave-3)] md:text-[15px]"
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-[18px] w-[18px] text-works-muted transition-colors duration-300 group-hover:text-[color:var(--color-wave-3)]"
                      />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* الشريطين المتحركين (بعرض الشاشة كلها) */}
      <div className="flex flex-col gap-3 pb-[clamp(72px,9vw,150px)] md:gap-5">
        <Marquee items={tools.skills} />
        <Marquee items={toolNames} reverse outline />
      </div>
    </section>
  );
};

export default Skills;
