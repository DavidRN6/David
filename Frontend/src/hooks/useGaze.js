import { useEffect, useRef } from "react";

export function useGaze() {
  const portrait = useRef(null);
  useEffect(() => {
    const el = portrait.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame;
    function paint(x, y) {
      el.style.setProperty("--look-x", String(x));
      el.style.setProperty("--look-y", String(y));
    }
    function reset() {
      cancelAnimationFrame(frame);
      paint(0, 0);
    }
    function move(event) {
      if (motion.matches || event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height * .285;
        const distance = Math.hypot(x, y);
        // Ignore jitter within 18px and clamp diagonal movement too.
        const strength = Math.min(1, Math.max(0, (distance - 18) / 240));
        paint(x * strength / (distance || 1), y * strength / (distance || 1));
      });
    }
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return portrait;
}
