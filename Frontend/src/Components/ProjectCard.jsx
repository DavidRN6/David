import { useRef, useState } from "react";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const ProjectCard = ({ project, index, total }) => {
  const dot = useRef(null);
  const [hover, setHover] = useState(false);

  const src = project.image?.src;
  const fit =
    project.image?.fit === "contain"
      ? "object-contain"
      : "object-cover object-top";

  const place = (e) => {
    if (!dot.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    dot.current.style.transform = `translate(${e.clientX - r.left}px, ${
      e.clientY - r.top
    }px)`;
  };

  const num = String(index + 1).padStart(2, "0");
  const all = String(total).padStart(2, "0");

  return (
    <article className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] md:gap-x-12 lg:gap-x-20">
      {/* النص */}
      <div className="order-2 lg:order-1 lg:max-w-[420px]">
        <p className="text-[13px] tracking-wide text-works-muted">
          {num} / {all}
        </p>
        <h3 className="mt-4 text-[clamp(32px,3.8vw,56px)] font-medium leading-[1] tracking-[-0.03em]">
          {project.title}
        </h3>
        <p className="mt-4 text-[13px] leading-snug text-works-muted lg:text-[14px]">
          {project.meta}
        </p>
        <p className="mt-6 text-[15px] leading-[1.65] text-works-muted lg:text-[16px]">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a
            href={project.link}
            {...ext}
            className="inline-block border-b border-works-fg pb-0.5 text-[15px] font-medium transition-opacity hover:opacity-60"
          >
            {project.linkLabel ?? "View live site"} →
          </a>
          {project.code && (
            <a
              href={project.code}
              {...ext}
              className="text-[15px] font-medium text-works-muted transition-colors hover:text-works-fg"
            >
              Code ↗
            </a>
          )}
        </div>
      </div>

      {/* الصورة + دايرة View اللى بتتحرك مع الماوس */}
      <a
        href={project.link}
        {...ext}
        aria-label={`${project.title} — open live site`}
        onMouseEnter={(e) => {
          place(e);
          setHover(true);
        }}
        onMouseMove={place}
        onMouseLeave={() => setHover(false)}
        className="group relative order-1 block aspect-[16/10] w-full overflow-hidden rounded-[20px] lg:order-2 [@media(hover:hover)]:cursor-none"
        style={{ background: project.bg }}
      >
        {src ? (
          <img
            src={src}
            alt={project.image?.alt ?? project.title}
            loading="lazy"
            className={`h-full w-full ${fit} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
            draggable="false"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-6 text-center text-[clamp(28px,4vw,56px)] font-semibold tracking-tight text-black/15">
            {project.title}
          </div>
        )}

        <span
          ref={dot}
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 hidden [@media(hover:hover)]:block ${
            hover ? "transition-transform duration-150 ease-out" : ""
          }`}
        >
          <span
            className={`-ml-10 -mt-10 flex h-20 w-20 items-center justify-center rounded-full bg-bg text-[14px] font-medium text-ink transition-transform duration-300 ease-out ${
              hover ? "scale-100" : "scale-0"
            }`}
          >
            View
          </span>
        </span>
      </a>
    </article>
  );
};

export default ProjectCard;
