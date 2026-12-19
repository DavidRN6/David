import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiX } from "react-icons/fi";
import { NameLines, TITLE_POS, TITLE_TEXT } from "./BigName.jsx";
import { assets } from "../assets/assets.js";
import { questionLength } from "../data/chatLimits.js";
import { useChat } from "../hooks/useChat.js";
import { Conversation } from "./Chat.jsx";
import "./Hero.css";

import { quickReplies } from "../data/quickReplies.js";
import { useGaze } from "../hooks/useGaze.js";

const chips = Object.keys(quickReplies);

export default function Hero({ revealed, active, setActive }) {
  const [value, setValue] = useState("");
  const portrait = useGaze();
  const input = useRef(null);
  const closeButton = useRef(null);
  const { turns, pending, ask, reset, full } = useChat();
  const thinking = pending && !turns.at(-1)?.answer;

  function submit(text) {
    if (!text.trim() || pending || full) return;
    if (!active) {
      window.scrollTo({ top: 0, behavior: "instant" });
      setActive(true);
    }
    setValue("");
    if (active && document.activeElement !== input.current) closeButton.current.focus({ preventScroll: true });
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
    <section className={`portfolio-hero ${active ? "is-chat" : ""} ${revealed ? "revealed" : ""}`}
      role={active ? "dialog" : undefined} aria-modal={active || undefined}
      aria-label={active ? "David’s AI replica" : undefined}
      onKeyDown={event => {
        if (active && event.key === "Escape" && !event.nativeEvent.isComposing) close();
      }}>
      <div className={`hero-title absolute ${TITLE_POS}`} aria-hidden={active}>
        <h1 aria-label="David Raoof Nesralla" className={TITLE_TEXT}><NameLines /></h1>
      </div>
      {active && (
        <button className="chat-close" ref={closeButton} onClick={close}>
          Close <FiX aria-hidden="true" size={18} />
        </button>
      )}
      <div className="hero-stage">
        <div className="hero-scene">
          <div ref={portrait} className="hero-portrait">
            <div className={`portrait-frame ${thinking ? "thinking" : ""}`}>
              <img src={assets.avatar} alt="" draggable="false" />
              <span className="gaze" style={{ backgroundImage: `url(${assets.avatar})` }} />
              <img className={active && !thinking && !turns.at(-1)?.error ? "smiling" : ""}
                src={assets.avatar3} alt="" draggable="false" />
            </div>
            <div className="hero-greeting" aria-hidden={active}>
              Hey! I’m David’s AI replica. <strong>Ask me anything about my work.</strong>
            </div>
          </div>
          {active && <Conversation turns={turns} thinking={thinking} retry={submit} />}
        </div>
        <form className="ai-input" onSubmit={event => { event.preventDefault(); submit(value); }}>
          <div className="hero-field">
            <input ref={input} dir="auto" aria-label={active ? "Follow-up question" : "Ask about David"}
              autoComplete="off" maxLength={questionLength} value={value}
              onChange={event => setValue(event.target.value)}
              placeholder={full ? "Start a new chat to keep asking" : active ? "Ask a follow-up…" : "Ask me anything about my work…"}
              readOnly={full} />
            {full ? (
              <button type="button" className="chat-reset" onClick={() => {
                reset();
                input.current.focus();
              }}>New chat</button>
            ) : (
              <button className="hero-send" type="submit" aria-label="Send" disabled={pending || !value.trim()}>
                <FiArrowUp size={23} aria-hidden="true" />
              </button>
            )}
          </div>
        </form>
        <div className="hero-chips">
          {chips.map(chip => (
            <button key={chip} disabled={pending} onClick={() => {
              if (full) {
                reset();
                setValue("");
                closeButton.current.focus({ preventScroll: true });
                ask(chip, []);
              } else submit(chip);
            }}>{chip}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
