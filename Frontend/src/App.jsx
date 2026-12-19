import { useEffect, useState } from "react";
import Navbar from "./Components/Navbar.jsx";
import Loader from "./Components/Loader.jsx";
import Hero from "./Components/Hero.jsx";
import Works from "./Components/Works.jsx";
import Showcase from "./Components/Showcase.jsx";
import About from "./Components/About.jsx";
import Services from "./Components/Services.jsx";
import Skills from "./Components/Skills.jsx";
import Beyond from "./Components/Beyond.jsx";
import Contact from "./Components/Contact.jsx";
import Footer from "./Components/Footer.jsx";

/*
  مراحل اللودينج (phase):
  0 = شاشة بيج + الخطوط السودا بتبدأ
  1 = ظهور الـ caption
  2 = الخطوط خلصت (شاشة سودا والاسم والـ caption)
  3 = الـ Loader بيعمل fade out، والهيرو والـ navbar بيطلعوا
  4 = الـ Loader اتشال والموقع اتفتح (سكرول وضغط)
*/
const TIMINGS = [1700, 2300, 3400, 4300];

const KEYS = new Set([
  " ",
  "PageDown",
  "PageUp",
  "ArrowDown",
  "ArrowUp",
  "Home",
  "End",
]);

function App() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [phase, setPhase] = useState(reduced ? 4 : 0);
  const [chatting, setChatting] = useState(false);
  const loading = phase < 4;

  useEffect(() => {
    if (reduced) return;
    const timers = TIMINGS.map((ms, i) =>
      setTimeout(() => setPhase(i + 1), ms),
    );
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  // أثناء اللودينج: مفيش سكرول ولا ضغط ولا كيبورد، والصفحة تبدأ من فوق
  useEffect(() => {
    if (!loading) return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const stop = (e) => e.preventDefault();
    const onKey = (e) => KEYS.has(e.key) && e.preventDefault();
    const reset = () => window.scrollTo(0, 0);

    window.addEventListener("wheel", stop, { passive: false });
    window.addEventListener("touchmove", stop, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", reset);
    return () => {
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", reset);
    };
  }, [loading]);

  return (
    <>
      {loading && <Loader phase={phase} />}
      <div className="contents" {...(chatting ? { inert: "" } : {})}>
        <Navbar visible={phase >= 3 && !chatting} />
      </div>
      {/* الهيرو sticky (بيفضل ثابت) والـ Works بيطلع فوقه */}
      <main className="relative" {...(loading ? { inert: "" } : {})}>
        <Hero revealed={phase >= 3} active={chatting} setActive={setChatting} />
        <div className="contents" {...(chatting ? { inert: "" } : {})}>
          <Works />
          <Showcase />
          <About />
          <Beyond />
          <Skills />
          <Services />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}

export default App;
