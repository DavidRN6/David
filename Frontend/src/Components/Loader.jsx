import { NameLines, TITLE_POS, TITLE_TEXT } from "./BigName.jsx";

const BARS = 44;

/*
  phase (بييجى من App.jsx):
  0-2 = الخطوط بتتفتح والاسم بيظهر  |  1+ = الـ caption بيظهر
  3   = الـ Loader بيعمل fade out (والهيرو بيطلع تحته)
*/
const Loader = ({ phase }) => (
  <div
    aria-hidden="true"
    className={`fixed inset-0 z-[100] flex cursor-wait bg-cream transition-opacity duration-[900ms] ease-out ${
      phase >= 3 ? "opacity-0" : "opacity-100"
    }`}
  >
    {Array.from({ length: BARS }, (_, i) => (
      <span
        key={i}
        className="loader-bar h-full flex-1 bg-bg"
        style={{ animationDelay: `${500 + i * 22}ms` }}
      />
    ))}

    {/* الاسم: غامق على البيج وفاتح على الأسود */}
    <div className={`absolute z-10 mix-blend-difference ${TITLE_POS}`}>
      <div className={`title-in text-cream ${TITLE_TEXT}`}>
        <NameLines />
      </div>
      <p
        className={`mt-5 text-center text-[13px] tracking-tight text-muted transition-opacity duration-700 md:mt-6 md:text-[14px] ${
          phase >= 1 && phase < 3 ? "opacity-100" : "opacity-0"
        }`}
      >
        Web Developer · MERN Stack
      </p>
    </div>
  </div>
);

export default Loader;
