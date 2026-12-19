import { Buffer } from "node:buffer";
import { selectModel } from "./model.js";
import { streamText } from "ai";
import { maxQuestions, questionLength } from "../src/data/chatLimits.js";
import { createLimiter, inScope, projectOverview } from "./guards.js";
import { quickReply, refusal } from "../src/data/quickReplies.js";
import { system } from "./profile.js";

async function readBody(req) {
  if (req.body !== undefined) return req.body;
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 65536) throw new Error("Body too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString());
}

function validHistory(messages) {
  return Array.isArray(messages) && messages.length % 2 === 1 &&
    messages.length < 2 * maxQuestions && messages.every((m, i) =>
      m?.role === (i % 2 ? "assistant" : "user") &&
      typeof m.content === "string" && m.content.trim() &&
      m.content.length <= (i % 2 ? 3500 : questionLength));
}

export function createChat(env, providerFetch) {
  const acquire = createLimiter();
  const model = selectModel(env, providerFetch);
  return async function chat(req, res) {
    res.setHeader("Cache-Control", "no-store");
    const reject = (status) => {
      res.statusCode = status;
      res.end();
    };
    if (req.method !== "POST") return reject(405);
    const { origin, host } = req.headers;
    if (!host || ![`https://${host}`, `http://${host}`].includes(origin)) return reject(403);
    if (req.headers["content-type"]?.split(";")[0] !== "application/json") return reject(415);
    let history;
    try {
      history = (await readBody(req))?.messages;
    } catch {
      return reject(400);
    }
    if (!validHistory(history)) return reject(400);
    const question = history.at(-1).content;
    const cached = quickReply(question) || projectOverview(question);
    res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
    if (cached || !inScope(history)) {
      const text = cached || refusal;
      return res.end(JSON.stringify({ text }) + '\n{"done":true}\n');
    }
    if (!model) return reject(503);
    const ip = (env.VERCEL === "1" && req.headers["x-vercel-forwarded-for"]?.split(",")[0]) ||
      req.socket.remoteAddress;
    const release = acquire(ip, question);
    if (!release) return reject(429);

    const controller = new AbortController();
    res.on("close", () => controller.abort());
    const timer = setTimeout(() => controller.abort(), 27000);
    const send = (data) => res.write(JSON.stringify(data) + "\n");
    try {
      const result = streamText({
        model,
        system,
        messages: history.map(({ role, content }) => ({ role, content })),
        maxOutputTokens: 500,
        maxRetries: 0,
        abortSignal: controller.signal,
        onError: () => {}, // Keep provider details out of logs and responses.
      });
      let answered = false;
      for await (const part of result.fullStream) {
        if (part.type === "error" || part.type === "abort") throw new Error();
        if (part.type === "text-delta" && part.text) {
          send({ text: part.text });
          answered = true;
        }
      }
      if (!answered || controller.signal.aborted) throw new Error();
      send({ done: true });
    } catch {
      if (!res.destroyed) send({ error: true });
    } finally {
      release();
      clearTimeout(timer);
      res.end();
    }
  };
}
