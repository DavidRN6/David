import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { createServer } from "vite";
import React, { act } from "react";
import { quickReplies } from "../src/data/quickReplies.js";

test("hero renders local answers, verified project links, follow-ups and cancellation", async t => {
  const dom = new JSDOM("<div id='root'></div>", { pretendToBeVisual: true });
  globalThis.window = dom.window;
  globalThis.document = window.document;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  window.scrollTo = () => {};
  // Exercise the Canvas fallback when the browser has no WebGL context.
  const pupils = [];
  window.HTMLImageElement.prototype.decode = async () => {};
  const context = {
    drawImage() {}, save() {}, restore() {}, beginPath() {}, moveTo() {},
    bezierCurveTo() {}, clip() {}, fillRect() {}, arc() {}, fill() {},
    ellipse(x, y) { pupils.push([x, y]); },
    createRadialGradient: () => ({ addColorStop() {} }),
    createLinearGradient: () => ({ addColorStop() {} }),
  };
  window.HTMLCanvasElement.prototype.getContext = () => context;
  const motion = { matches: true, addEventListener() {}, removeEventListener() {} };
  window.matchMedia = () => motion;
  globalThis.requestAnimationFrame = window.requestAnimationFrame;
  globalThis.cancelAnimationFrame = window.cancelAnimationFrame;
  const { createRoot } = await import("react-dom/client");
  const vite = await createServer({ configFile: false, envFile: false, esbuild: { jsx: "automatic" },
    server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true } });
  const get = selector => document.querySelector(selector);
  const root = createRoot(get("#root"));
  t.after(async () => {
    await act(async () => root.unmount());
    await vite.close();
    dom.window.close();
  });
  const { default: Hero } = await vite.ssrLoadModule("/src/Components/Hero.jsx");
  function Harness() {
    const [active, setActive] = React.useState(false);
    return React.createElement(Hero, { active, setActive, revealed: true });
  }
  let resolve, signal, messages;
  const calls = t.mock.method(globalThis, "fetch", async (_, options) => {
    signal = options.signal;
    messages = JSON.parse(options.body).messages;
    return new Promise(done => { resolve = done; });
  });
  const click = async el => act(async () => el.click());
  async function ask(text) {
    await act(async () => {
      Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(get("input"), text);
      get("input").dispatchEvent(new window.Event("input", { bubbles: true }));
    });
    await click(get(".hero-send"));
  }
  await act(async () => root.render(React.createElement(Harness)));
  const portrait = get(".hero-portrait");
  portrait.getBoundingClientRect = () => ({ left: 200, top: 100, width: 300, height: 340 });
  const outfit = get(".portrait-frame img").src;
  assert.match(outfit, /avatar.webp/);
  for (const reduced of [true, false]) {
    motion.matches = reduced;
    const canvas = get(".portrait-frame canvas");
    window.dispatchEvent(new window.MouseEvent("pointermove", { clientX: 720, clientY: 100 }));
    await new Promise(done => window.requestAnimationFrame(done));
    const first = canvas.style.transform;
    const firstPupil = pupils.at(-1);
    await new Promise(done => window.requestAnimationFrame(done));
    assert.match(first, /rotateY\([0-9.]+deg\)/);
    assert.notEqual(canvas.style.transform, first);
    assert.ok(pupils.at(-1)[0] > firstPupil[0]);
    window.dispatchEvent(new window.Event("blur"));
    await new Promise(done => window.requestAnimationFrame(done));
  }
  for (const chip of document.querySelectorAll(".hero-chips button")) {
    await click(chip);
    assert.equal(get(".chat-label").textContent, "You asked");
    assert.equal(get(".portrait-frame img").src, outfit);
    assert.equal(get(".david-reply p").textContent, quickReplies[chip.textContent]);
    if (chip.textContent === "My best work") {
      assert.equal(get(".reply-project").hostname, "hospital-system-pi-eight.vercel.app");
      assert.equal(get(".reply-project:last-child").hostname, "wanda-frontend.vercel.app");
      assert.ok(get(".reply-project img").src.includes("Recovery"));
    }
    await click(get(".chat-close"));
  }
  await ask("my process?");
  assert.equal(calls.mock.callCount(), 0);
  await ask("What projects have you built?");
  assert.ok(get(".chat-thinking"));
  assert.equal(messages.length, 3);
  await act(async () => resolve(new Response('{"text":"I built **Recovery Knights**."}\n{"done":true}\n')));
  assert.equal(get(".chat-turn:last-child .reply-project").hostname, "www.recoveryknights.com");
  assert.equal(get(".chat-turn:last-child p").textContent, "I built Recovery Knights.");
  await ask("Tell me more");
  await click(get(".chat-close"));
  assert.ok(signal.aborted);
  assert.ok(!get(".is-chat"));
});
