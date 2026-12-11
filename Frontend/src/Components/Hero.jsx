import { useEffect, useState } from "react";
import Navbar from "./Navbar.jsx";
import Loader from "./Loader.jsx";
import { assets } from "../assets/assets.js";

const chips = ["What I build", "My best work", "My tech stack", "My process"];

/*
  مراحل اللودينج (phase):
  0 = شاشة بيج + الخطوط السودا بتبدأ
  1 = ظهور الـ caption
  2 = الخطوط خلصت (الـ Loader بيتشال)
  3 = الاسم بيتحول رمادى والهيرو بيطلع
*/
const TIMINGS = [1700, 2300, 3400];

const Hero = () => {
  const [value, setValue] = useState("");
  const [avatarFailed, setAvatarFailed] = useState(false);

  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [phase, setPhase] = useState(reduced ? 3 : 0);

  useEffect(() => {
    if (reduced) return;
    const timers = TIMINGS.map((ms, i) =>
      setTimeout(() => setPhase(i + 1), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  const revealed = phase >= 3;

  const ask = (text) => {
    if (!text.trim()) return;
    // TODO: وصّلها بالـ backend / Claude API بعدين
    console.log("question:", text);
    setValue("");
  };

  return (
    <section className="relative h-dvh min-h-[640px] w-full overflow-hidden bg-bg">
      {phase < 2 && <Loader />}

      <Navbar visible={revealed} />

      {/* النص الكبير + الـ caption
          أثناء اللودينج: فوق الـ Loader وبـ mix-blend-difference
          بعد كده: بيرجع ورا الأفاتار */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-[14dvh] select-none px-[4.5vw] md:top-[17dvh] md:px-0 ${
          phase < 2 ? "z-[60] mix-blend-difference" : "z-0"
        }`}
      >
        <h1
          aria-label="David Raoof Nesralla"
          className={`title-in text-left font-semibold uppercase leading-[0.85] tracking-[-0.04em] transition-colors duration-[1200ms] ease-out md:text-center ${
            revealed ? "text-ghost" : "text-cream"
          }`}
        >
          {/* سطر 1: موبايل = David فوق Raoof / ديسكتوب = David Raoof جنب بعض */}
          <span className="block md:whitespace-nowrap">
            <span className="block whitespace-nowrap text-[30vw] md:inline md:text-[14vw]">
              David
            </span>{" "}
            <span className="block whitespace-nowrap text-[27vw] md:inline md:text-[14vw]">
              Raoof
            </span>
          </span>
          {/* سطر 2 */}
          <span className="block whitespace-nowrap text-[18vw] md:text-[14vw]">
            Nesralla
          </span>
        </h1>

        <p
          className={`mt-5 text-center text-[13px] tracking-tight text-muted transition-opacity duration-700 md:mt-6 md:text-[14px] ${
            phase >= 1 && !revealed ? "opacity-100" : "opacity-0"
          }`}
        >
          Web Developer · MERN Stack
        </p>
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
          <div className="flex h-[60px] w-full items-center rounded-full bg-surface pl-6 pr-2.5 md:h-14 md:pr-2">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ask me anything about my work."
              className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-muted placeholder:text-[15px]"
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

        {/* Chips */}
        <div className="-mr-[4.5vw] mt-5 flex w-[calc(100%+4.5vw)] gap-2 overflow-x-auto pr-[4.5vw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mr-0 md:w-full md:flex-wrap md:justify-center md:overflow-visible md:pr-0">
          {chips.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => ask(c)}
              className="shrink-0 rounded-full border border-line px-4 py-2 text-[15px] font-semibold text-ink transition-colors hover:border-ink md:px-3.5 md:py-1.5 md:text-[13px]"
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
