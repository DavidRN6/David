import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects.js";
import { contact } from "../data/contact.js";

// Prefer the longest match (Recovery Knights System vs Recovery Knights).
const names = [...projects].sort((a, b) => b.title.length - a.title.length);
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const mentions = new RegExp("\\b(" + names.map(p => escape(p.title)).join("|") +
  "|sunud|technocrete|" + escape(contact.email.address) + ")\\b", "gi");

function formatText(text, key) {
  return text.split(/(\*\*[^*\n]+\*\*)/g).map((part, i) =>
    i % 2 ? <strong key={key + "-" + i}>{part.slice(2, -2)}</strong> : part);
}

export function Reply({ answer }) {
  const cards = new Set();
  const clean = answer.replace(/^\s*[-*] +/gm, "• ")
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, (match, label) => label.match(mentions) ? label : match);
  const parts = clean.split(mentions).map((part, i) => {
    if (!(i % 2)) return formatText(part, i);
    if (part.toLowerCase() === contact.email.address) {
      return <a key={i} href={`mailto:${contact.email.address}`}>{part}</a>;
    }
    const project = names.find(p => p.title.toLowerCase() === part.toLowerCase()) ||
      names.find(p => p.title.toLowerCase().startsWith(part.toLowerCase()));
    if (!project?.link) return part;
    cards.add(project);
    return <a key={i} href={project.link} target="_blank" rel="noopener noreferrer">{part}</a>;
  });
  return (
    <div className="david-reply">
      <p dir="auto">{parts}</p>
      {!!cards.size && <div className="reply-projects">
        {[...cards].map(project => (
          <a className="reply-project" key={project.id} href={project.link}
            target="_blank" rel="noopener noreferrer">
            <img alt="" src={project.image.src} />
            <span><strong>{project.title}</strong><small>{project.meta}</small></span>
            <FiArrowUpRight aria-hidden="true" size={20} />
          </a>
        ))}
      </div>}
    </div>
  );
}
