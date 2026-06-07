# Reflect

**Before you post, look inside.**

A pre-post empathy intervention for cyberbullying prevention. Every other tool
acts _after_ the damage is done — content removal, account bans, hate-speech
detection. None of them ask the only question that matters: _why did the person
post that?_ Reflect intercepts someone at the moment before they post, shows
them what's actually driving the impulse, and offers a path forward that helps
them without hurting someone else.

Built for the Cedar Hill Hackathon 2026.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS v3** — custom dark design system, no component library
- **Framer Motion** — entrance + micro-interactions
- **lucide-react** — icons
- **Mock analysis engine** at `/api/reflect` — no API key, no network, no env vars

## Local setup

```bash
npm install
npm run dev   # http://localhost:3000 — that's it, no config
```

There are **zero environment variables**. It runs out of the box.

## Demo mode

To guarantee a working live demo, the Mirror does **not** call an external model.
`app/api/reflect/route.ts` is a self-contained mock that:

1. **Reads the input for harm signals** — a kind message reads "safe," a cruel
   one reads "harmful." It genuinely responds to what you type.
2. **Rotates through several varied analyses** within each bucket, so typing two
   harmful messages doesn't surface the identical reflection twice.

The real Claude integration (`claude-sonnet-4-6`, server-side, key-gated) is
preserved in git history — restore that file and add `ANTHROPIC_API_KEY` to go
live.

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. Import it at [vercel.com/new](https://vercel.com/new) (framework auto-detects
   as Next.js).
3. Deploy. No environment variables, no `vercel.json` — the defaults are correct.

## How the Mirror works

1. You type what you're about to post.
2. `/api/reflect` classifies it (`harmLevel`, `harmScore`, `rootCause`,
   `isCyberbullying`, plus a redirect and impact line).
3. The engine only **classifies** — the human-facing copy for each root cause is
   pre-written in `lib/rootCauseMap.tsx`, so the tone stays steady and kind.
4. The result panel reveals the harm signal, the root cause, and — only when the
   text would land as cyberbullying — a redirect and an impact preview.
