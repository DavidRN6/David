import { useEffect, useRef } from "react";
import Matter from "matter-js";
import { beyond, tags } from "../data/interests.js";

const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;

/* ================== إعدادات (غيّر هنا) ==================
   DROP_GAP  : الفرق بين نزول كل تاج والتانى (مللى ثانية)
   GRAVITY   : قوة الجاذبية (أكبر = بيقع أسرع)
   BOUNCE    : الارتداد (0 = من غير، 0.6 = بيرتد كتير)
   FRICTION  : الاحتكاك (أكبر = الكومة أثبت)
   MAX_SPEED : أقصى سرعة (عشان القذف مايبقاش عنيف)
   SEEN      : نسبة ظهور السيكشن اللى بتبدأ عندها الحركة
   ======================================================== */
const DROP_GAP = 140;
const GRAVITY = 1.15;
const BOUNCE = 0.32;
const FRICTION = 0.45;
const MAX_SPEED = 38;
const SEEN = 0.3;

const STEP = 1000 / 60;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

const Beyond = () => {
  const sectionRef = useRef(null);
  const areaRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const area = areaRef.current;
    if (!section || !area) return;

    const els = Array.from(area.querySelectorAll("[data-tag]"));
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let engine = null;
    let world = null;
    let bodies = [];
    let sizes = [];
    let timers = [];
    let drag = null;
    let raf = 0;
    let last = 0;
    let acc = 0;
    let W = 0;
    let H = 0;
    let started = false;
    let visible = false;

    const render = () => {
      bodies.forEach((b, i) => {
        const { w, h } = sizes[i];
        els[i].style.transform = `translate3d(${(b.position.x - w / 2).toFixed(
          1,
        )}px,${(b.position.y - h / 2).toFixed(1)}px,0) rotate(${b.angle.toFixed(
          4,
        )}rad)`;
      });
    };

    const tick = (now) => {
      acc += last ? Math.min(now - last, 100) : STEP;
      last = now;
      let n = 0;
      while (acc >= STEP && n < 3) {
        Engine.update(engine, STEP);
        acc -= STEP;
        n++;
      }
      if (n === 3) acc = 0;

      bodies.forEach((b) => {
        if (b.speed > MAX_SPEED) {
          const k = MAX_SPEED / b.speed;
          Body.setVelocity(b, { x: b.velocity.x * k, y: b.velocity.y * k });
        }
      });
      render();

      // لما كل التاجات تنام ومفيش سحب، بنوقف الـ loop (توفير للبطارية)
      const idle = bodies.every((b) => b.isSleeping) && !drag;
      raf = idle ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || !visible || !engine) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    const teardown = () => {
      timers.forEach(clearTimeout);
      timers = [];
      if (drag) drag = null;
      if (engine) {
        Composite.clear(world, false);
        Engine.clear(engine);
      }
      engine = world = null;
      bodies = [];
      els.forEach((el) => {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
      });
    };

    const setup = (instant) => {
      teardown();
      W = area.clientWidth;
      H = area.clientHeight;
      sizes = els.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));

      engine = Engine.create({ enableSleeping: true });
      engine.gravity.y = GRAVITY;
      world = engine.world;

      const t = 400;
      Composite.add(world, [
        Bodies.rectangle(W / 2, H + t / 2, W * 3, t, { isStatic: true }),
        Bodies.rectangle(-t / 2, H / 2 - H * 1.5, t, H * 5, { isStatic: true }),
        Bodies.rectangle(W + t / 2, H / 2 - H * 1.5, t, H * 5, {
          isStatic: true,
        }),
      ]);

      bodies = els.map((el, i) => {
        const { w, h } = sizes[i];
        const shape = el.dataset.shape;
        const x = rand(w / 2 + 8, Math.max(w / 2 + 9, W - w / 2 - 8));
        const y = -h - rand(20, 140);
        const opts = {
          restitution: BOUNCE,
          friction: FRICTION,
          frictionAir: 0.01,
          density: 0.002,
          sleepThreshold: 45,
          angle: rand(-0.8, 0.8),
        };
        const b =
          shape === "circle"
            ? Bodies.circle(x, y, w / 2, opts)
            : Bodies.rectangle(x, y, w, h, {
                ...opts,
                chamfer: {
                  radius: shape === "pill" ? h / 2 - 1 : Math.min(w, h) * 0.22,
                },
              });
        Body.setAngularVelocity(b, rand(-0.08, 0.08));
        return b;
      });

      const add = (i) => {
        Composite.add(world, bodies[i]);
        els[i].style.opacity = "1";
        els[i].style.pointerEvents = "auto";
      };

      if (instant) {
        // من غير أنيميشن نزول: بنحسب الكومة جاهزة
        bodies.forEach((_, i) => add(i));
        for (let s = 0; s < 480; s++) Engine.update(engine, STEP);
        render();
      } else {
        bodies.forEach((_, i) => {
          timers.push(setTimeout(() => engine && add(i), i * DROP_GAP));
        });
        start();
      }
    };

    /* ---------- السحب والقذف ---------- */
    const pointer = (e) => {
      const r = area.getBoundingClientRect();
      return {
        x: clamp(e.clientX - r.left, 0, W),
        y: clamp(e.clientY - r.top, 0, H),
      };
    };

    const listeners = els.map((el, i) => {
      const down = (e) => {
        if (drag || !engine) return;
        e.preventDefault();
        el.setPointerCapture?.(e.pointerId);
        const p = pointer(e);
        const b = bodies[i];
        Sleeping.set(b, false);
        const c = Constraint.create({
          pointA: p,
          bodyB: b,
          pointB: { x: p.x - b.position.x, y: p.y - b.position.y },
          angleB: b.angle,
          stiffness: 0.14,
          damping: 0.12,
          length: 0,
        });
        Composite.add(world, c);
        drag = { i, c };
        el.style.cursor = "grabbing";
        el.style.zIndex = "5";
        start();
      };
      const move = (e) => {
        if (drag && drag.i === i) drag.c.pointA = pointer(e);
      };
      const up = () => {
        if (!drag || drag.i !== i) return;
        Composite.remove(world, drag.c);
        drag = null;
        el.style.cursor = "";
        el.style.zIndex = "";
        start();
      };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      return { el, down, move, up };
    });

    /* ---------- بيبدأ لما السيكشن يظهر، ويقف لما يخرج ---------- */
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !started && entry.intersectionRatio >= SEEN) {
          started = true;
          setup(reduced);
        }
        if (visible) start();
        else {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: [0, SEEN] },
    );
    io.observe(section);

    /* ---------- لو عرض الشاشة اتغير بنعيد الحساب ---------- */
    let lastW = area.clientWidth;
    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const w = area.clientWidth;
        if (!started || Math.abs(w - lastW) < 4) return;
        lastW = w;
        cancelAnimationFrame(raf);
        raf = 0;
        setup(true);
        start();
      }, 250);
    };
    window.addEventListener("resize", onResize);

    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      listeners.forEach(({ el, down, move, up }) => {
        el.removeEventListener("pointerdown", down);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerup", up);
        el.removeEventListener("pointercancel", up);
      });
      teardown();
    };
  }, []);

  return (
    <section
      id="beyond"
      ref={sectionRef}
      className="light-section relative z-[25] overflow-x-clip"
    >
      <div
        ref={areaRef}
        className="relative h-[clamp(620px,90svh,900px)] w-full overflow-hidden"
      >
        {/* العنوان والجملة (ورا التاجات) */}
        <div className="absolute inset-x-0 top-0">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-4 px-[4.5vw] pt-[clamp(48px,7vw,120px)] md:px-10 lg:flex-row lg:items-start lg:justify-between lg:px-14">
            <h2 className="text-[clamp(44px,6.6vw,96px)] font-medium leading-[0.96] tracking-[-0.035em]">
              {beyond.title[0]}
              <br />
              {beyond.title[1]}
            </h2>
            <p className="text-[14px] text-works-muted lg:pt-3">
              {beyond.hint}
            </p>
          </div>
        </div>

        {/* التاجات: مكانها بيتحدد بالفيزيا */}
        {tags.map((t) => (
          <div
            key={t.label}
            data-tag
            data-shape={t.shape}
            className={`tag tag-${t.shape} tag-${t.tone} absolute left-0 top-0 z-[1] cursor-grab touch-none select-none will-change-transform`}
            style={{ opacity: 0, pointerEvents: "none" }}
          >
            {t.icon && (
              <span aria-hidden="true" className="mr-[0.45em]">
                {t.icon}
              </span>
            )}
            {t.label}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Beyond;
