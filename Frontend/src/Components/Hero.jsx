import { useState } from "react";
import { NameLines, TITLE_POS, TITLE_TEXT } from "./BigName.jsx";
import { assets } from "../assets/assets.js";

const chips = ["What I build", "My best work", "My tech stack", "My process"];

const Hero = ({ revealed = true }) => {
  const [value, setValue] = useState("");
  const [avatarFailed, setAvatarFailed] = useState(false);

  const ask = (text) => {
    if (!text.trim()) return;
    // TODO: وصّلها بالـ backend / Claude API بعدين
    console.log("question:", text);
    setValue("");
  };

  return (
    <section
      className="sticky top-0 h-dvh min-h-[640px] w-full overflow-hidden bg-bg"
      style={{
        // لما Works يطلع فوقه: الهيرو بيصغر شوية وينزل لورا (--hero-p بيتحدث من Works.jsx)
        transformOrigin: "50% 40%",
        transform:
          "translateY(calc(var(--hero-p, 0) * 3vh)) scale(calc(1 - var(--hero-p, 0) * 0.05))",
      }}
    >
      {/* تغميق الهيرو وهو بيرجع ورا */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[40] bg-black"
        style={{ opacity: "calc(var(--hero-p, 0) * 0.5)" }}
      />
      {/* النص الكبير (ورا الأفاتار). نفس شكل ومكان اللى فى الـ Loader بالظبط */}
      <div className={`absolute z-0 ${TITLE_POS}`}>
        <h1
          aria-label="David Raoof Nesralla"
          className={`${TITLE_TEXT} transition-colors duration-[1200ms] ease-out ${
            revealed ? "text-ghost" : "text-cream"
          }`}
        >
          <NameLines />
        </h1>
      </div>

      {/* الأفاتار + الـ bubble + الـ input */}
      <div
        className={`absolute bottom-[10dvh] left-1/2 z-20 flex w-[91vw] -translate-x-1/2 flex-col items-center transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none md:bottom-[14dvh] md:w-[min(600px,90vw)] ${
          revealed
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-12 opacity-0"
        }`}
      >
        {/* الأفاتار */}
        <div className="relative -mb-px h-[clamp(240px,36dvh,440px)] w-auto md:h-[clamp(280px,43dvh,590px)]">
          {avatarFailed ? (
            <div className="flex h-full w-[260px] items-end justify-center">
              <div className="h-[70%] w-full rounded-t-full bg-ghost" />
            </div>
          ) : (
            <img
              src={assets.avatar}
              alt="avatar"
              onError={() => setAvatarFailed(true)}
              className="h-full w-auto object-contain object-bottom"
              draggable="false"
            />
          )}

          {/* الـ bubble: الـ div الخارجى للمكان، والداخلى للشكل والأنيميشن */}
          <div className="absolute bottom-full left-1/2 mb-3 ml-[13.5vw] w-[64vw] -translate-x-1/2 md:bottom-auto md:left-full md:top-[4%] md:mb-0 md:ml-0 md:w-[170px] md:translate-x-0 lg:w-[290px]">
            <div
              className={`rounded-[26px] rounded-bl-md bg-paper p-[3.8vw] text-[length:clamp(13px,3.9vw,17px)] leading-[1.35] text-paper-ink md:rounded-2xl md:rounded-bl-md md:p-[18px] md:text-[16px] ${
                revealed ? "animate-bubble" : "opacity-0"
              }`}
            >
              Hey! I'm an AI version of David Raoof, a web developer building
              full-stack apps{" "}
              <b className="font-semibold">Ask me anything about my work.</b>
            </div>
          </div>
        </div>

        {/* الـ input: border بيلف (شوف .ai-input فى index.css) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(value);
          }}
          className="ai-input w-full"
        >
          <div className="flex h-16 w-full items-center rounded-full bg-surface pl-6 pr-2.5 md:h-[56px] md:pr-2">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask me anything about my work..."
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              aria-label="Send"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-paper text-[20px] font-medium text-paper-ink transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:h-11 md:w-11"
            >
              ↑
            </button>
          </div>
        </form>

        {/* الـ chips: موبايل = صف واحد بيتسحب أفقى، ديسكتوب = متوسّط */}
        <div className="-mr-[4.5vw] mt-5 flex w-[calc(100%+4.5vw)] gap-2 overflow-x-auto pr-[4.5vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mr-0 md:w-full md:flex-wrap md:justify-center md:overflow-visible md:pr-0">
          {chips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => ask(c)}
              className="shrink-0 rounded-full border border-line px-4 py-2 text-[11px] font-semibold text-ink transition-colors hover:border-ink md:px-3.5 md:py-1.5 md:text-[13px]"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
