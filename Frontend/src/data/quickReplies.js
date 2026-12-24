export const refusal = "I only talk about my work, background, and how to reach me.";

export const quickReplies = {
  "What I build": "I build full-stack web apps, online stores, and interactive websites. I also work on dashboards, 3D experiences, and AI features.\n\nFor example, I built Dr Youssef System to help a clinic manage bookings, patient records, and follow-ups.",
  "My best work": "I’d start with these two projects.\n\n• Recovery Knights System brings patient records, examinations, and financial operations together.\n• Wanda is a clothing store where shoppers can choose sizes and colors and place orders.",
  "My tech stack": "I use the MERN stack — MongoDB, Express, React, and Node.js.\n\nFor the interface, I use Tailwind CSS and Framer Motion. For 3D experiences, I work with Three.js and React Three Fiber.",
  "My process": "I start with what people need to do on the site. I build the interface around those tasks, connect the API and database when needed, and take the site through deployment.\n\nFor a store like Wanda, that means connecting the product catalog, size and color choices, and ordering flow.",
};

export const normalize = text => text.normalize("NFKC").toLowerCase().trim()
  .replace(/[.?!؟]+$/u, "").trim().replace(/\s+/g, " ");
const cache = new Map(Object.entries(quickReplies).map(([key, value]) => [normalize(key), value]));

// Match the entire message so a greeting never swallows a real question.
const greeting = /^(?:hi+|hello+|hey+|hiya|good (?:morning|afternoon|evening))(?:[ ,]+(?:there|david))?$/u;
const arabicGreeting = /^(?:مرحبا|أهلا|أهلاً|اهلا|السلام عليكم|صباح الخير|مساء الخير)(?: يا (?:ديفيد|دايفيد))?$/u;

export function quickReply(text) {
  const key = normalize(text);
  const opener = key.replace(/👋\p{Emoji_Modifier}?$/u, "").trim().replace(/[،,.!?؟]+$/u, "").trim();
  if (greeting.test(opener)) return "Hey! I’m David’s AI replica. Want to see my projects, hear about my tech stack, or get in touch?";
  if (arabicGreeting.test(opener)) return "أهلاً! أنا النسخة الذكية من ديفيد. تحب تشوف مشاريعي، تعرف بشتغل بإيه، ولا تتواصل معايا؟";
  return cache.get(key);
}
