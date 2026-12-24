import { useEffect, useRef, useState } from "react";
import { Reply, bodyText } from "./Reply.jsx";
import { contact } from "../data/contact.js";

const phrases = [
  "Let me think…",
  "Looking through my projects…",
  "Connecting the dots…",
  "Putting it into words…",
];

const link =
  "text-accent underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";

/* صندوق المحادثة: بيلزق تحت، وهوامشه بتصغر على الشاشات القصيرة */
const box =
  "mb-8 max-h-[calc(100%_-_32px)] w-full self-end overflow-y-auto overscroll-contain [overflow-wrap:anywhere] [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin] max-[979px]:mb-[22px] max-[979px]:max-h-[calc(100%_-_22px)] short:mb-3 short:max-h-[calc(100%_-_12px)]";

function Thinking() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % phrases.length),
      1900,
    );
    return () => clearInterval(id);
  }, []);
  return (
    <p
      className={`chat-thinking ${bodyText} before:mr-2.5 before:inline-block before:size-2 before:animate-pulse before:rounded-full before:bg-accent before:shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_55%,transparent)] before:content-['']`}
      role="status"
    >
      <span
        key={index}
        className="inline-block animate-[bubble-in_.35s_ease-out]"
      >
        {phrases[index]}
      </span>
    </p>
  );
}

export function Conversation({ turns, thinking, retry }) {
  const log = useRef(null);
  const follow = useRef(true);
  const current = turns.at(-1);

  useEffect(() => {
    follow.current = true;
  }, [turns.length, current?.question]);

  useEffect(() => {
    if (log.current && follow.current)
      log.current.scrollTop = log.current.scrollHeight;
  }, [turns]);

  if (!current)
    return (
      <p className={`chat-empty ${box} ${bodyText}`}>
        What would you like to know about my work?
      </p>
    );
  return (
    <div
      className={`chat-log ${box} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent`}
      ref={log}
      tabIndex={0}
      role="log"
      aria-label="Conversation"
      onScroll={({ currentTarget: el }) => {
        follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
      }}
    >
      {turns.map(({ question, answer, error }, i) => (
        <article
          key={i}
          className={`chat-turn animate-[bubble-in_.42s_cubic-bezier(.22,1,.36,1)_both] pr-3 ${
            i > 0 ? "mt-8 border-t border-line pt-[26px]" : ""
          }`}
        >
          <div className="chat-label mb-1.5 text-[13px] font-medium text-muted">
            You asked
          </div>
          <h2
            dir="auto"
            className="mb-[18px] text-[length:clamp(22px,2.3vw,32px)] font-[550] leading-[1.18] tracking-[-.04em]"
          >
            {question}
          </h2>
          {error ? (
            <p role="alert" className={bodyText}>
              {error}{" "}
              <button className={link} onClick={() => retry(question)}>
                Retry
              </button>
              {" · "}
              <a className={link} href={`mailto:${contact.email.address}`}>
                Email David
              </a>
            </p>
          ) : thinking && i === turns.length - 1 ? (
            <Thinking />
          ) : (
            <Reply answer={answer} />
          )}
        </article>
      ))}
    </div>
  );
}
