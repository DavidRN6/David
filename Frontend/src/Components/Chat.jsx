import { useEffect, useRef, useState } from "react";
import { Reply } from "./Reply.jsx";
import { contact } from "../data/contact.js";

const phrases = ["Let me think…", "Looking through my projects…", "Connecting the dots…", "Putting it into words…"];

function Thinking() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % phrases.length), 1900);
    return () => clearInterval(id);
  }, []);
  return <p className="chat-thinking" role="status"><span key={index}>{phrases[index]}</span></p>;
}

export function Conversation({ turns, thinking, retry }) {
  const log = useRef(null);
  const follow = useRef(true);
  const current = turns.at(-1);

  useEffect(() => {
    follow.current = true;
  }, [turns.length, current?.question]);

  useEffect(() => {
    if (log.current && follow.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns]);

  if (!current) return <p className="chat-empty">What would you like to know about my work?</p>;
  return (
    <div className="chat-log" ref={log} tabIndex={0} role="log" aria-label="Conversation"
      onScroll={({ currentTarget: el }) => {
        follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
      }}>
      {turns.map(({ question, answer, error }, i) => (
        <article key={i} className="chat-turn">
          <div className="chat-label">You asked</div>
          <h2 dir="auto">{question}</h2>
          {error ? (
            <p role="alert">{error} <button onClick={() => retry(question)}>Retry</button>
              {" · "}<a href={`mailto:${contact.email.address}`}>Email David</a>
            </p>
          ) : thinking && i === turns.length - 1 ? <Thinking /> : <Reply answer={answer} />}
        </article>
      ))}
    </div>
  );
}
