import { useEffect, useRef } from "react";
import { drawEyes, height, width } from "../Components/portraitRig.js";

// Map each half of the viewport independently, even when chat moves David left.
export function targetAt(dx, dy, horizontal, vertical = horizontal) {
  function axis(offset, extent) {
    if (Math.abs(offset) <= 4) return 0;
    return Math.sign(offset) * Math.min(1, (Math.abs(offset) - 4) / Math.max(80, extent - 4));
  }
  return { x: axis(dx, horizontal), y: axis(dy, vertical) };
}

// Match a 15% approach per 60 Hz frame at any display refresh rate.
export const trackingDelay = -(1000 / 60) / Math.log(.85);

export function easeToward(state, target, dt, delay) {
  const amount = 1 - Math.exp(-dt / delay);
  for (const axis of ["x", "y"]) {
    state[axis] += (target[axis] - state[axis]) * amount;
    if (Math.abs(target[axis] - state[axis]) < .001) state[axis] = target[axis];
  }
}

export function useGaze() {
  const portrait = useRef(null);
  useEffect(() => {
    const el = portrait.current;
    const canvas = el.querySelector("canvas");
    const image = el.querySelector("img");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const eyes = { x: 0, y: 0 }, head = { ...eyes }, torso = { ...eyes };
    const texture = document.createElement("canvas");
    texture.width = width;
    texture.height = height;
    let frame, previousTime, pointer, renderer, ctx, disposed = false;
    let dirty = true;

    function schedule() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function tick(now) {
      frame = null;
      const dt = previousTime ? Math.min(50, now - previousTime) : 16;
      previousTime = now;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * .283;
      const aim = pointer ? targetAt(pointer.x - cx, pointer.y - cy,
        pointer.x < cx ? cx : window.innerWidth - cx,
        pointer.y < cy ? cy : window.innerHeight - cy) : { x: 0, y: 0 };
      const oldX = eyes.x, oldY = eyes.y;
      easeToward(eyes, aim, dt, trackingDelay * .8);
      easeToward(head, aim, dt, trackingDelay);
      easeToward(torso, aim, dt, trackingDelay * 1.5);
      const amount = motion.matches ? .72 : 1;
      const body = { x: torso.x * amount, y: torso.y * amount };
      const turn = { x: head.x * amount, y: head.y * amount };
      const changed = dirty || oldX !== eyes.x || oldY !== eyes.y;
      if (ctx && changed) {
        ctx.drawImage(image, 296, 243, 233, 64, 296, 243, 233, 64);
        drawEyes(ctx, eyes, image);
        dirty = false;
      }
      if (renderer) {
        renderer.draw(turn, body, changed);
      } else {
        // Keep continuous eye tracking on machines without WebGL.
        if (ctx) canvas.getContext("2d").drawImage(texture, 0, 64);
        canvas.style.transform = `perspective(650px) rotateY(${turn.x * 7}deg) rotateX(${-turn.y * 6}deg) rotateZ(${body.x * .8}deg)`;
      }
      if (ctx) image.style.visibility = "hidden";
      if ([eyes, head, torso].some(part => part.x !== aim.x || part.y !== aim.y)) schedule();
      else previousTime = null;
    }

    async function prepare() {
      await image.decode();
      if (disposed) return;
      const context = texture.getContext("2d");
      context.drawImage(image, 0, 0);
      if (window.WebGL2RenderingContext) {
        const module = await import("../Components/portraitRenderer.js").catch(() => null);
        if (disposed) return;
        if (module && canvas.getContext("webgl2", { alpha: true, antialias: true })) {
          renderer = module.createRenderer(canvas, texture);
          canvas.style.transform = "";
        }
      }
      ctx = context;
      dirty = true;
      schedule();
    }
    if (image.decode) prepare().catch(() => { ctx = null; });

    function move(event) {
      if (event.pointerType === "touch" && !el.contains(event.target)) return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }
    function reset() {
      pointer = null;
      schedule();
    }
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("resize", schedule);
    el.addEventListener("transitionend", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      renderer?.dispose();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("resize", schedule);
      el.removeEventListener("transitionend", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return portrait;
}
