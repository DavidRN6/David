import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects.js";
import { contact } from "../data/contact.js";

/* ستايل نص الرد (مشترك مع Chat.jsx) */
export const bodyText =
  "whitespace-pre-wrap text-[length:clamp(16px,1.35vw,19px)] leading-[1.58] text-cream";

const link =
  "text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent";

// Prefer the longest match (Recovery Knights System vs Recovery Knights).
const names = [...projects].sort((a, b) => b.title.length - a.title.length);
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const mentions = new RegExp(
  "\\b(" +
    names.map((p) => escape(p.title)).join("|") +
    "|sunud|technocrete|" +
    escape(contact.email.address) +
    ")\\b",
  "gi",
);

function formatText(text, key) {
  return text
    .split(/(\*\*[^*\n]+\*\*)/g)
    .map((part, i) =>
      i % 2 ? <strong key={key + "-" + i}>{part.slice(2, -2)}</strong> : part,
    );
}

export function Reply({ answer }) {
  const cards = new Set();
  const clean = answer
    .replace(/^\s*[-*] +/gm, "• ")
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, (match, label) =>
      label.match(mentions) ? label : match,
    );
  const parts = clean.split(mentions).map((part, i) => {
    if (!(i % 2)) return formatText(part, i);
    if (part.toLowerCase() === contact.email.address) {
      return (
        <a key={i} className={link} href={`mailto:${contact.email.address}`}>
          {part}
        </a>
      );
    }
    const project =
      names.find((p) => p.title.toLowerCase() === part.toLowerCase()) ||
      names.find((p) => p.title.toLowerCase().startsWith(part.toLowerCase()));
    if (!project?.link) return part;
    cards.add(project);
    return (
      <a
        key={i}
        className={link}
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        {part}
      </a>
    );
  });
  return (
    <div className="david-reply">
      <p dir="auto" className={bodyText}>
        {parts}
      </p>
      {!!cards.size && (
        <div className="reply-projects mt-4 grid gap-2.5">
          {[...cards].map((project) => (
            <a
              className="reply-project flex items-center gap-3.5 rounded-2xl border border-line bg-surface py-[9px] pl-[9px] pr-[15px] text-ink no-underline transition-colors duration-200 hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt=""
                src={project.image.src}
                className="aspect-[1.6] w-[22%] max-w-[105px] rounded-[9px] object-cover"
              />
              <span className="flex-1 leading-[1.3]">
                <strong>{project.title}</strong>
                <small className="mt-1 block text-muted">{project.meta}</small>
              </span>
              <FiArrowUpRight
                aria-hidden="true"
                size={20}
                className="text-accent"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
