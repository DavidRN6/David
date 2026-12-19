import { useEffect, useRef } from "react";

// Separate entry and exit distances keep a steady pose near the boundaries.
function direction(offset, previous, threshold) {
  if (Math.abs(offset) >= threshold) return Math.sign(offset);
  return offset * previous > threshold * .48 ? previous : 0;
}

export function useGaze() {
  const portrait = useRef(null);
  useEffect(() => {
    const el = portrait.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame, pointer;
    let column = 0, row = 0;

    function paint(x, y) {
      column = x;
      row = y;
      el.dataset.pose = String((y + 1) * 3 + x + 1);
      el.style.setProperty("--look-x", String(x));
      el.style.setProperty("--look-y", String(y));
    }

    function reset() {
      cancelAnimationFrame(frame);
      pointer = null;
      paint(0, 0);
    }

    function measure() {
      if (!pointer) return;
      const rect = el.getBoundingClientRect();
      const dx = pointer.x - rect.left - rect.width / 2;
      const dy = pointer.y - rect.top - rect.height * .31;
      const x = direction(dx, column, Math.max(30, rect.width * .32));
      const y = direction(dy, row, Math.max(26, rect.width * .27));
      if (x !== column || y !== row) paint(x, y);
    }

    function schedule() {
      if (!pointer) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }

    function move(event) {
      if (motion.matches || event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    reset();
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("resize", schedule);
    el.addEventListener("transitionend", schedule);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("resize", schedule);
      el.removeEventListener("transitionend", schedule);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return portrait;
}
