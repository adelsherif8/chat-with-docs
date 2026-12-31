import OpenAI from "openai";

// Lazy singleton — constructing OpenAI() eagerly throws when the key is absent,
// which breaks `next build` (route modules are evaluated without env vars).
let _client: OpenAI | null = null;
export function openai(): OpenAI {
  if (!_client) {
    if (!process.env.OPENAI_API_KEY) {
      console.warn("[chat-with-docs] OPENAI_API_KEY is not set — see .env.local.example");
    }
    _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return _client;
}

export const EMBEDDING_MODEL = process.env.EMBEDDING_MODEL || "text-embedding-3-small";
// OpenAI shuts the GPT-4o and GPT-4.1 families down on 14 January 2027; never call one, even if an old env var names it.
const current = (name: string | undefined, fallback: string) => (!name || /^gpt-4(o|\.1|-)/.test(name) ? fallback : name);
// This model reasons by default. Off keeps the demo fast and is what allows a temperature and tools.
// Typed as {} because the installed SDK's types predate "none".
export const NO_REASONING = { reasoning_effort: "none" } as {};
export const CHAT_MODEL = current(process.env.OPENAI_CHAT_MODEL, "gpt-6-luna");
