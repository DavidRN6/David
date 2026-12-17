import { useId, useRef, useState } from "react";
import { SiGmail, SiWhatsapp } from "react-icons/si";
import { contact } from "../data/contact.js";
import useReveal from "../hooks/useReveal.js";

const ext = { target: "_blank", rel: "noopener noreferrer" };

/* حركة الكارت: الدايرة بتتوسع من مكان الماوس، والكارت بيتشد ناحيته شوية */
const onPointer = (e) => {
  if (e.pointerType && e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  el.style.setProperty("--x", `${x}px`);
  el.style.setProperty("--y", `${y}px`);
  if (e.type === "pointerleave") {
    el.style.transform = "";
  } else if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.style.transform = `translate(${(x / r.width - 0.5) * 12}px, ${
      (y / r.height - 0.5) * 12
    }px)`;
  }
};

const Contact = () => {
  const ref = useRef(null);
  const circleId = "c" + useId().replace(/:/g, "");
  const [copied, setCopied] = useState(false);
  useReveal(ref);

  const { email, whatsapp } = contact;
  const mailto = `mailto:${email.address}?subject=${encodeURIComponent(
    email.subject,
  )}&body=${encodeURIComponent(email.body)}`;
  const waDigits = whatsapp.number.replace(/\D/g, "");
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(whatsapp.message)}`
    : null;
  const showWaHint = !waHref && import.meta.env.DEV;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* مفيش صلاحية للـ clipboard: مش مشكلة */
    }
  };

  const cards = [
    {
      id: "email",
      label: "Email",
      value: email.address,
      href: mailto,
      icon: SiGmail,
      copy: true,
    },
    waHref && {
      id: "whatsapp",
      label: "WhatsApp",
      value: whatsapp.display || "Message me on WhatsApp",
      href: waHref,
      icon: SiWhatsapp,
      external: true,
    },
  ].filter(Boolean);

  const socials = contact.socials.filter((s) => s.href);
  const twoCols = cards.length + (showWaHint ? 1 : 0) > 1;

  return (
    <section
      id="contact"
      ref={ref}
      className="contact-section relative z-[25] overflow-hidden rounded-b-[clamp(24px,3.4vw,56px)]"
    >
      {/* خلفية متحركة خفيفة */}
      <div aria-hidden="true" className="contact-blob contact-blob-a" />
      <div aria-hidden="true" className="contact-blob contact-blob-b" />

      <div className="relative mx-auto max-w-[1240px] px-[4.5vw] pb-[clamp(72px,9vw,150px)] pt-[clamp(88px,11vw,180px)] md:px-10 lg:px-14">
        {/* العنوان + الدايرة اللى بتلف */}
        <header className="flex items-start justify-between gap-6">
          <div>
            <p className="rise flex items-center gap-3 text-[13px] text-works-muted">
              <span className="h-[2px] w-10 bg-works-fg" />
              {contact.label}
            </p>
            <h2 className="mt-6 text-[clamp(52px,9.4vw,150px)] font-medium leading-[0.92] tracking-[-0.045em]">
              {contact.title.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.12em]">
                  <span
                    className="reveal-line block"
                    style={{ transitionDelay: `${i * 110}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h2>
          </div>

          <div
            aria-hidden="true"
            className="rise relative hidden h-[clamp(120px,13vw,190px)] w-[clamp(120px,13vw,190px)] shrink-0 md:block"
          >
            <svg viewBox="0 0 200 200" className="spin-slow h-full w-full">
              <defs>
                <path
                  id={circleId}
                  d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                />
              </defs>
              <text
                fontSize="16"
                fontWeight="500"
                fill="currentColor"
                textLength="486"
                lengthAdjust="spacing"
              >
                <textPath href={`#${circleId}`}>{contact.badge}</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[clamp(28px,3vw,44px)]">
              ↗
            </span>
          </div>
        </header>

        <p className="rise mt-6 max-w-[460px] text-[17px] leading-snug text-works-muted">
          {contact.intro}
        </p>

        {/* اختار طريقة التواصل */}
        <div
          className={`mt-[clamp(40px,5vw,72px)] grid gap-4 ${
            twoCols ? "md:grid-cols-2" : ""
          }`}
        >
          {cards.map((c, i) => (
            <div
              key={c.id}
              className="rise group/card relative"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <a
                href={c.href}
                {...(c.external ? ext : {})}
                onPointerEnter={onPointer}
                onPointerMove={onPointer}
                onPointerLeave={onPointer}
                aria-label={`${c.label}: ${c.value}`}
                className="contact-card p-6 md:p-8"
              >
                <span className="flex items-start justify-between">
                  <c.icon aria-hidden="true" className="h-9 w-9 md:h-11 md:w-11" />
                  <span
                    aria-hidden="true"
                    className="contact-arrow text-[clamp(28px,3vw,44px)] leading-none"
                  >
                    ↗
                  </span>
                </span>
                <span className="mt-10 block">
                  <span className="block text-[13px] tracking-wide opacity-60">
                    {c.label}
                  </span>
                  <span
                    className={`mt-2 block break-all text-[clamp(20px,2.4vw,34px)] font-medium leading-[1.1] tracking-[-0.02em] ${
                      c.copy ? "pr-[84px]" : ""
                    }`}
                  >
                    {c.value}
                  </span>
                </span>
              </a>

              {c.copy && (
                <button
                  type="button"
                  onClick={copy}
                  className="absolute bottom-6 right-6 z-10 rounded-full border border-current px-3.5 py-1.5 text-[13px] font-medium text-[color:var(--color-contact-card-ink)] transition-colors group-hover/card:text-[color:var(--color-contact-card-hover-ink)] md:bottom-8 md:right-8"
                  aria-live="polite"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              )}
            </div>
          ))}

          {/* تلميح بيظهر فى الـ dev بس لو ما حطيتش رقم الواتساب */}
          {showWaHint && (
            <div className="flex min-h-[clamp(190px,20vw,260px)] items-center justify-center rounded-[28px] border-2 border-dashed border-[color:var(--color-contact-line)] p-6 text-center text-[15px] text-works-muted">
              WhatsApp: add your number in src/data/contact.js
              <br />
              (this hint is hidden in production)
            </div>
          )}
        </div>

        {/* السوشيال (اختيارى: اللى مالوش لينك مش بيظهر) */}
        {socials.length > 0 && (
          <div className="rise mt-[clamp(40px,5vw,72px)] flex flex-wrap items-center gap-4">
            <p className="mr-2 text-[14px] text-works-muted">Find me online</p>
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                {...ext}
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--color-contact-line)] text-[18px] transition-[transform,background-color,color] duration-300 hover:-translate-y-1 hover:bg-works-fg hover:text-works-bg"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;