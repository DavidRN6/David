import { useRef, useState } from "react";
import { contact } from "../data/contact.js";
import useReveal from "../hooks/useReveal.js";

const ext = { target: "_blank", rel: "noopener noreferrer" };

/* الكلمة بتلف لفوق وتتبدل بنسخة تانية وقت الـ hover (شوف .roll فى index.css) */
const Roll = ({ children }) => (
  <span className="roll relative block overflow-hidden">
    <span className="roll-a block">{children}</span>
    <span aria-hidden="true" className="roll-b absolute left-0 top-0 block">
      {children}
    </span>
  </span>
);

const Contact = () => {
  const ref = useRef(null);
  const listRef = useRef(null);
  const pillRef = useRef(null);
  const [pill, setPill] = useState({ text: "", on: false });
  useReveal(ref);

  const { email, whatsapp } = contact;
  const mailto = `mailto:${email.address}?subject=${encodeURIComponent(
    email.subject,
  )}&body=${encodeURIComponent(email.body)}`;
  const waDigits = whatsapp.number.replace(/\D/g, "");
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(whatsapp.message)}`
    : null;

  const rows = [
    {
      id: "email",
      label: "Email",
      value: email.address,
      href: mailto,
      hint: "Send an email",
    },
    waHref && {
      id: "whatsapp",
      label: "WhatsApp",
      value: whatsapp.display || "Message me on WhatsApp",
      href: waHref,
      hint: "Open WhatsApp",
      external: true,
    },
  ].filter(Boolean);

  const socials = contact.socials.filter((s) => s.href);

  // الكبسولة اللى بتمشى ورا الماوس فوق الصفوف
  const move = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const r = listRef.current?.getBoundingClientRect();
    if (!r || !pillRef.current) return;
    pillRef.current.style.transform = `translate3d(${e.clientX - r.left + 18}px, ${
      e.clientY - r.top + 18
    }px, 0)`;
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="contact-section relative z-[25] overflow-hidden rounded-[clamp(24px,3.4vw,56px)]"
    >
      <div className="mx-auto max-w-[1240px] px-[4.5vw] py-[clamp(72px,8vw,150px)] md:px-10 lg:px-14">
        {/* العنوان */}
        <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="rise flex items-center gap-3 text-[13px] text-works-muted">
              <span
                className="h-[2px] w-10"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-wave-1), var(--color-wave-3), var(--color-wave-4))",
                }}
              />
              {contact.label}
            </p>
          </div>

          <p className="rise max-w-[340px] text-[17px] leading-snug text-works-muted lg:pb-4">
            {contact.intro}
          </p>
        </header>

        {/* وسائل التواصل: كل صف لينك */}
        <div
          ref={listRef}
          onPointerMove={move}
          className="relative mt-[clamp(48px,6vw,96px)]"
        >
          <ul className="border-b border-[color:var(--color-contact-line)]">
            {rows.map((r, i) => (
              <li
                key={r.id}
                className="rise border-t border-[color:var(--color-contact-line)]"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <a
                  href={r.href}
                  {...(r.external ? ext : {})}
                  aria-label={`${r.label}: ${r.value}`}
                  onPointerEnter={() => setPill({ text: r.hint, on: true })}
                  onPointerLeave={() => setPill((p) => ({ ...p, on: false }))}
                  className="contact-row"
                >
                  <span className="flex min-w-0 flex-col gap-2">
                    <span className="flex items-baseline gap-[clamp(14px,2.4vw,40px)]">
                      <span className="text-[13px] tabular-nums text-works-muted">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[clamp(44px,8.4vw,132px)] font-medium leading-[1.02] tracking-[-0.045em]">
                        <Roll>{r.label}</Roll>
                      </span>
                    </span>
                    {/* على الموبايل الإيميل/الرقم بيظهر تحت الكلمة */}
                    <span className="break-all pl-[calc(13px+clamp(14px,2.4vw,40px))] text-[14px] text-works-muted md:hidden">
                      {r.value}
                    </span>
                  </span>

                  <span className="flex shrink-0 items-center gap-[clamp(14px,2vw,32px)]">
                    <span className="hidden max-w-[300px] break-all text-right text-[clamp(14px,1.3vw,19px)] text-works-muted md:block">
                      {r.value}
                    </span>
                    <span aria-hidden="true" className="contact-go">
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          {/* كبسولة بتمشى ورا الماوس */}
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-20 hidden [@media(hover:hover)]:block"
          >
            <span
              className={`contact-pill block whitespace-nowrap rounded-full bg-[color:var(--color-contact-pill)] px-4 py-2 text-[13px] font-medium text-[color:var(--color-contact-pill-ink)] ${
                pill.on ? "scale-100 opacity-100" : "scale-75 opacity-0"
              }`}
            >
              {pill.text}
            </span>
          </span>
        </div>

        {/* السوشيال (اختيارى: اللى مالوش لينك مش بيظهر) */}
        {socials.length > 0 && (
          <div className="rise mt-[clamp(32px,4vw,56px)] flex flex-wrap items-center gap-x-8 gap-y-4">
            <p className="text-[14px] text-works-muted hidden md:flex">Find me online</p>
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                {...ext}
                className="u-link inline-flex items-center gap-2 pb-0.5 text-[16px] font-medium"
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;