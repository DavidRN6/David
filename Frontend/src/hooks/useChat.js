import { useEffect, useRef, useState } from "react";
import { quickReply, refusal } from "../data/quickReplies.js";
import { maxQuestions } from "../data/chatLimits.js";

async function streamAnswer(messages, signal, update) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
    signal,
  });
  if (!response.ok) throw new Error(String(response.status));
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  let answer = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) throw new Error("Interrupted");
    const lines = (buffer + value).split("\n");
    buffer = lines.pop();
    for (const line of lines) {
      const part = JSON.parse(line);
      if (part.error) throw new Error("Unavailable");
      if (part.done) return answer;
      answer += part.text;
      update(answer);
    }
  }
}

export function useChat() {
  const request = useRef(null);
  const [turns, setTurns] = useState([]);
  const [pending, setPending] = useState(false);

  useEffect(() => () => request.current?.abort(), []);

  function reset() {
    request.current?.abort();
    request.current = null;
    setPending(false);
    setTurns([]);
  }

  async function ask(question, history = turns) {
    if (request.current) return;
    const previous = history.filter(turn => !turn.error);
    const cached = quickReply(question);
    if (cached) {
      setTurns([...previous, { question, answer: cached }]);
      return;
    }
    const messages = previous.filter(turn => turn.answer !== refusal).flatMap(turn => [
      { role: "user", content: turn.question },
      { role: "assistant", content: turn.answer },
    ]);
    messages.push({ role: "user", content: question });

    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    function update(answer, error) {
      if (!controller.signal.aborted) setTurns([...previous, { question, answer, error }]);
    }
    update("");
    try {
      const answer = await streamAnswer(messages, controller.signal, update);
      update(answer);
    } catch (err) {
      update("", err.message === "503" ? "AI chat isn’t configured yet." :
        err.message === "429" ? "Too many requests. Please try again later." :
        "I couldn’t finish that answer. Please try again.");
    } finally {
      if (request.current === controller) {
        request.current = null;
        setPending(false);
      }
    }
  }

  const full = !pending && turns.length >= maxQuestions && !turns.at(-1).error;
  return { turns, pending, ask, reset, full };
}
