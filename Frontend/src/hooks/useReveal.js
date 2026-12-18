import { useEffect } from "react";

/* أى عنصر عليه class "rise" جوه الـ ref بيطلع بنعومة لما يظهر فى الشاشة (شوف .rise فى index.css) */
export default function useReveal(ref) {
  useEffect(() => {
    const els = Array.from(
      ref.current?.querySelectorAll(".rise, .reveal-line, .reveal-draw") ?? [],
    );
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.in = "1";
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}
