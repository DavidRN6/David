import { createAnthropic } from "@ai-sdk/anthropic";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createGroq } from "@ai-sdk/groq";
import { createOpenAI } from "@ai-sdk/openai";
import { createXai } from "@ai-sdk/xai";

const providers = [
  {
    name: "groq", prefix: "GROQ", model: "openai/gpt-oss-20b",
    create: (options, model) => createGroq(options)(model),
  },
  {
    name: "openai", prefix: "OPENAI", model: "gpt-4o-mini",
    create: (options, model) => createOpenAI(options).chat(model),
  },
  {
    name: "grok", prefix: "XAI", model: "grok-4.7",
    create: (options, model) => createXai(options).chat(model),
  },
  {
    name: "gemini", prefix: "GEMINI", model: "gemini-flash-latest",
    create: (options, model) => createGoogleGenerativeAI(options)(model),
  },
  {
    name: "anthropic", prefix: "ANTHROPIC", model: "claude-haiku-4-5",
    create: (options, model) => createAnthropic(options)(model),
  },
];

export function selectModel(env, providerFetch) {
  const name = env.AI_PROVIDER?.trim().toLowerCase();
  const configured = providers.filter(p => env[p.prefix + "_API_KEY"]?.trim());
  // Never silently send a visitor's messages to a different provider.
  const provider = name
    ? configured.find(p => p.name === name || p.prefix.toLowerCase() === name)
    : configured.length === 1 && configured[0];
  if (!provider) return null;
  const apiKey = env[provider.prefix + "_API_KEY"].trim();
  const model = env[provider.prefix + "_MODEL"]?.trim() || provider.model;
  return provider.create({ apiKey, fetch: providerFetch }, model);
}
