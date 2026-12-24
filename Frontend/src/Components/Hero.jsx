import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiX } from "react-icons/fi";
import { NameLines, TITLE_POS, TITLE_TEXT } from "./BigName.jsx";
import avatar from "../assets/avatar.webp";
import { questionLength } from "../data/chatLimits.js";
import { useChat } from "../hooks/useChat.js";
import { Conversation } from "./Chat.jsx";
import { quickReplies } from "../data/quickReplies.js";

const chips = Object.keys(quickReplies);

/*
  كل ستايل الهيرو بـ Tailwind. أسماء زى hero-send و chat-close هى "علامات" بس
  (للتست والقراءة)، مفيش CSS وراها.

  الـ variants المخصصة (short / tiny) معرّفة فى tailwind.config.js:
    short = الشاشات القصيرة (ارتفاع 600px أو أقل)
    tiny  = ارتفاع 500px أو أقل وعرض 540px أو أكتر
*/
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";

export default function Hero({ revealed, active, setActive }) {
  const [value, setValue] = useState("");
  const input = useRef(null);
  const closeButton = useRef(null);
  const { turns, pending, ask, reset, full } = useChat();
  const thinking = pending && !turns.at(-1)?.answer;

  // لما الشات يفتح الصفحة ماتتسكرولش
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [active]);

  function submit(text) {
    if (!text.trim() || pending || full) return;
    if (!active) {
      window.scrollTo({ top: 0, behavior: "instant" });
      setActive(true);
    }
    setValue("");
    if (active && document.activeElement !== input.current)
      closeButton.current.focus({ preventScroll: true });
    ask(text.trim());
  }

  function close() {
    reset();
    setValue("");
    setActive(false);
    input.current.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (active) closeButton.current.focus({ preventScroll: true });
  }, [active]);

  return (
    <section
      className={`${active ? "is-chat" : ""} ${revealed ? "revealed" : ""} sticky top-0 h-dvh origin-[50%_40%] overflow-hidden bg-bg [transform:translateY(calc(var(--hero-p,0)*3vh))_scale(calc(1_-_var(--hero-p,0)*.05))] motion-reduce:[&_*::before]:!transition-none motion-reduce:[&_*]:!animate-none motion-reduce:[&_*]:!transition-none`}
      role={active ? "dialog" : undefined}
      aria-modal={active || undefined}
      aria-label={active ? "David’s AI replica" : undefined}
      onKeyDown={(event) => {
        if (active && event.key === "Escape" && !event.nativeEvent.isComposing)
          close();
      }}
    >
      {/* الاسم الكبير (بيتغبّش لما الشات يفتح) */}
      <div
        className={`hero-title absolute ${TITLE_POS} [transition:color_1.2s,opacity_.55s,filter_.55s,transform_.7s_cubic-bezier(.22,1,.36,1)] ${
          revealed ? "text-ghost" : "text-cream"
        } ${active ? "scale-[1.035] opacity-[.36] blur-[10px]" : ""}`}
        aria-hidden={active}
      >
        <h1 aria-label="David Raoof Nesralla" className={TITLE_TEXT}>
          <NameLines />
        </h1>
      </div>

      {active && (
        <button
          className={`chat-close absolute right-[4.5vw] top-[max(20px,env(safe-area-inset-top))] z-[2] flex items-center gap-[9px] whitespace-nowrap rounded-full border border-line px-4 py-2.5 text-[13px] font-[550] leading-[1.25] text-ink transition-colors duration-200 hover:border-muted hover:bg-ghost short:top-3 ${focusRing}`}
          ref={closeButton}
          onClick={close}
        >
          Close <FiX aria-hidden="true" size={18} />
        </button>
      )}

      <div
        className={`hero-stage relative mx-auto flex h-full w-[min(620px,91vw)] flex-col pb-[clamp(40px,13dvh,160px)] pt-[max(80px,10dvh)] [transition:opacity_.8s,transform_1.1s_cubic-bezier(.22,1,.36,1)] max-[979px]:pb-[max(8dvh,22px)] short:pb-3 short:pt-[68px] ${
          revealed ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div
          className={`hero-scene relative flex min-h-0 flex-1 ${
            active ? "max-[979px]:pt-12 short:pt-0" : ""
          }`}
        >
          {/* الصورة ثابتة (من غير حركة). بتصغر وتروح جنب لما الشات يفتح */}
          <div
            className={`hero-portrait absolute aspect-[824/968] transition-[width,bottom,left,transform] duration-[680ms] ease-[cubic-bezier(.22,1,.36,1)] ${
              active
                ? "pointer-events-none bottom-0 left-[-24px] w-[132px] -translate-x-full translate-y-0 max-[979px]:bottom-full max-[979px]:left-0 max-[979px]:w-[74px] max-[979px]:translate-x-0 max-[979px]:translate-y-[35px] short:bottom-full short:left-0 short:w-[50px] short:translate-x-0 short:translate-y-0"
                : "bottom-[-1px] left-1/2 w-[min(37dvh,38vw,475px)] -translate-x-1/2 max-md:w-[min(32dvh,65vw)] short:w-[min(32dvh,48vw)]"
            }`}
          >
            <div
              className={`portrait-frame absolute inset-0 origin-bottom ${
                active
                  ? "[-webkit-mask-image:linear-gradient(black_72%,transparent)] [mask-image:linear-gradient(black_72%,transparent)]"
                  : ""
              }`}
            >
              <img
                src={avatar}
                alt="David in a black polo"
                draggable="false"
                className="pointer-events-none absolute bottom-0 h-auto w-full origin-bottom"
              />
            </div>

            <div
              className={`hero-greeting absolute left-[96%] top-[6%] w-[clamp(188px,19vw,254px)] origin-bottom-left rounded-[22px_22px_22px_5px] bg-paper p-[16px_19px] text-[length:clamp(14px,1.15vw,17px)] leading-[1.38] tracking-[-.02em] text-paper-ink [transition:opacity_.2s,transform_.32s_cubic-bezier(.22,1,.36,1)] max-md:bottom-[calc(100%_+_10px)] max-md:left-[40%] max-md:top-auto max-md:w-[min(49vw,225px)] max-md:p-[12px_15px] max-md:text-[14px] short:p-[9px_12px] short:text-[12px] tiny:bottom-auto tiny:left-[95%] tiny:top-0 tiny:w-[175px] ${
                active
                  ? "scale-[.6] opacity-0"
                  : revealed
                    ? "animate-[bubble-in_.55s_.3s_cubic-bezier(.22,1,.36,1)_both]"
                    : ""
              }`}
              aria-hidden={active}
            >
              Hey! I’m David’s AI replica.{" "}
              <strong className="font-[650]">
                Ask me anything about my work.
              </strong>
            </div>
          </div>

          {active && (
            <Conversation turns={turns} thinking={thinking} retry={submit} />
          )}
        </div>

        {/* خانة السؤال (الحدود اللى بتلف من .ai-input فى index.css) */}
        <form
          className="ai-input flex-none !p-[1.5px] before:!opacity-[.28] before:!blur-[12px] focus-within:before:!opacity-[.55]"
          onSubmit={(event) => {
            event.preventDefault();
            submit(value);
          }}
        >
          <div className="hero-field flex h-[61px] items-center gap-2 rounded-[inherit] bg-surface py-[7px] pl-6 pr-2 max-md:h-14 max-md:pl-[17px] max-md:pr-1.5">
            <input
              ref={input}
              dir="auto"
              aria-label={active ? "Follow-up question" : "Ask about David"}
              autoComplete="off"
              maxLength={questionLength}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              placeholder={
                full
                  ? "Start a new chat to keep asking"
                  : active
                    ? "Ask a follow-up…"
                    : "Ask me anything about my work…"
              }
              readOnly={full}
              className="h-full w-full min-w-0 bg-transparent text-[16px] tracking-[-.015em] outline-none placeholder:text-muted"
            />
            {full ? (
              <button
                type="button"
                className={`chat-reset grid h-[45px] flex-none place-items-center rounded-full bg-paper px-4 text-[14px] text-paper-ink transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-accent ${focusRing}`}
                onClick={() => {
                  reset();
                  input.current.focus();
                }}
              >
                New chat
              </button>
            ) : (
              <button
                className={`hero-send grid h-[45px] w-[45px] flex-none place-items-center rounded-full bg-paper text-paper-ink transition-[transform,background-color] duration-200 enabled:hover:scale-105 enabled:hover:bg-accent max-md:h-11 max-md:w-11 ${focusRing}`}
                type="submit"
                aria-label="Send"
                disabled={pending || !value.trim()}
              >
                <FiArrowUp size={23} aria-hidden="true" />
              </button>
            )}
          </div>
        </form>

        <div className="hero-chips mt-[18px] flex flex-none justify-center gap-2 max-md:-mx-[4.5vw] max-md:mt-2.5 max-md:overflow-x-auto max-md:px-[4.5vw] max-md:py-1.5 max-md:[justify-content:safe_center] max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden short:mt-1.5">
          {chips.map((chip) => (
            <button
              key={chip}
              disabled={pending}
              className={`whitespace-nowrap rounded-full border border-line px-[15px] py-2 text-[13px] font-[550] leading-[1.25] text-ink transition-colors duration-200 enabled:hover:border-muted enabled:hover:bg-ghost disabled:opacity-[.65] max-md:px-[13px] max-md:text-[12px] ${focusRing}`}
              onClick={() => {
                if (full) {
                  reset();
                  setValue("");
                  closeButton.current.focus({ preventScroll: true });
                  ask(chip, []);
                } else submit(chip);
              }}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* تغميق الهيرو وهو بيرجع ورا لما Works يطلع فوقه (--hero-p من Works.jsx) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 bg-bg opacity-[calc(var(--hero-p,0)*.5)]"
      />
    </section>
  );
}
