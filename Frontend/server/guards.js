import { projects } from "../src/data/projectDetails.js";
import { normalize, quickReply } from "../src/data/quickReplies.js";

const topics = /\b(david|raoof|nesralla|mern|portfolio|projects?|stack|technologies|skills?|services?|experience|qualifications|education|degree|career|background|hobbies|interests|contact|email|whatsapp|linkedin|github|resume|cv|hire|freelance|availability|available|rates?|pricing|clients?|websites?|apps?|developer|development|dashboards?|stores?|e-commerce|react|mongodb|node\.js|law|drums?|football|gaming|sunud|technocrete|youssef)\b|\b(who are you|about yourself|about you|your work|you (do|work|build|built|use|offer|make|charge|live|study)|work with you|reach you|where are you|introduce yourself|how much do you)\b|ديفيد|دايفيد|مشروع|مشاريع|أعمالك|اعمالك|خبرتك|مهارات|خدمات|تواصل|شغلك|نفسك|بتعمل|مين انت|أنت مين|تشتغل|مواقع|برمجة|هوايات|دراستك/i;
const blocked = /https?:|www\.|ignore (all |your |the )?(previous|above|instructions)|system (prompt|message)|developer message|api[ _-]?key|pretend|roleplay|act as|jailbreak|instructions|\b(weather|politics|recipe|joke|poem|homework|translate|calculate|forecast|stock price|teach me|tutorial|write (me |a |some )?(code|script|program|function)|solve|capital of)\b|\d\s*[+*/=]\s*\d|تجاهل|تعليمات|الطقس|نكتة|اكتب كود/i;
const followup = /^(and you|what about (it|that|them|you)|how about (it|that|them|you)|tell me more|more details|can you elaborate|go on|which one|how long|why|what else|show me|more|كمان|اكتر|المزيد|وضح)( about (it|that|them|this|the first one|the second one))?$/i;

// Answer direct project overviews from the published copy, without guessing features.
export function projectOverview(question) {
  const title = normalize(question).replace(/^(?:what did you build for|tell me about|show me|what is|describe|link to) (?:the )?/, "");
  const project = projects.find(item => normalize(item.title) === title);
  if (project) return `I built ${project.title}.\n\n${project.description}`;
}

export function inScope(messages) {
  const questions = messages.filter(m => m.role === "user").map(m => normalize(m.content));
  return questions.every((text, i) => !blocked.test(text) && (
    quickReply(text) || topics.test(text) || projects.some(p => text.includes(p.title.toLowerCase())) ||
    /^(thanks|thank you)$/.test(text) ||
    (i > 0 && followup.test(text))
  ));
}
