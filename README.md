# David Raoof Nesralla’s portfolio

The React/Vite homepage sends questions to POST /api/chat. The same Node handler runs in Vite development, Vite preview and a Vercel function. The streaming design follows [toukoum/portfolio](https://github.com/toukoum/portfolio/tree/5d7bbc05fbb69c8ea53816bd9d51e765e1d712ac/src/app/api/chat) with an independent implementation using the AI SDK and provider-specific adapters. The public profile fits in one prompt, so no database, search index, extra model calls or Next.js app is needed.

## Run locally

Use Node.js 22 and npm. From the repository root in PowerShell run

```powershell
cd Frontend
npm ci
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Set one private API key in Frontend/.env.local. Leave AI_PROVIDER blank for automatic selection when exactly one key is present. With multiple keys, specify AI_PROVIDER explicitly. A missing or ambiguous selection disables chat. Requests never switch providers on failure.

| AI_PROVIDER | Private key | Optional model override | Default |
| --- | --- | --- | --- |
| openai | OPENAI_API_KEY | OPENAI_MODEL | gpt-4o-mini |
| groq | GROQ_API_KEY | GROQ_MODEL | openai/gpt-oss-20b |
| grok | XAI_API_KEY | XAI_MODEL | grok-4.7 |
| gemini | GEMINI_API_KEY | GEMINI_MODEL | gemini-flash-latest |
| anthropic | ANTHROPIC_API_KEY | ANTHROPIC_MODEL | claude-haiku-4-5 |

Use a key with API quota and access to the selected model. Never use a VITE_ prefix for secrets. Restart after changing environment variables.

```powershell
npm run dev
```

Open the URL printed by Vite. Try “My best work” and then “What technologies did he use?” Without a key the site still runs and chat offers an email link. Closing chat ends the conversation. Each chat accepts up to four questions of 1,000 characters each and each reply is capped at 500 output tokens.

## Owner checklist

- Review public information in Frontend/src/data, especially about.js, projectDetails.js, contact.js, tools.js, services.js and interests.js. These supply both the UI and assistant. Include only information approved for public use. Add any approved process details, availability, rates or public résumé URL to the profile in Frontend/server/profile.js if desired.
- The four suggestions in src/data/quickReplies.js resolve locally, including typed equivalents. Review the first-person copy with David before launch. Custom questions send recent conversation history (including any earlier suggestions) and public profile data to the selected provider. The app keeps the active chat in memory and does not save transcripts to a database.
- For Vercel set the project root to Frontend, select Vite and set the same provider variables in the desired deployment environments. Redeploy after changes. Serving dist alone omits the API.
- Before public launch configure a firewall rate limit for POST /api/chat (for example 20 requests per IP per hour) and monitor provider spending. The server filters unrelated questions before generation. Per warm instance, each IP gets 12 model requests per hour with one in flight, 3 seconds between requests and a 60-second duplicate cooldown. The instance also limits all visitors together to 200 model requests per hour. Counters reset on restart and are not shared between instances. Configure a shared edge limit and provider budget for production.

## Checks

Run npm test, npm run lint and npm run build in Frontend. Tests simulate the provider without spending API credits. After deployment verify a real reply, a follow-up and the contact details.
