import { NextResponse } from "next/server";
import type { ReflectAnalysis } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * DEMO MODE — no API key, no network, works out of the box.
 *
 * This route mimics the empathy-analysis engine with realistic, hand-written
 * responses instead of a live Claude call. It does two things so the demo
 * doesn't feel canned:
 *   1. Reads the input for harm signals, so a kind message reads "safe" and a
 *      cruel one reads "harmful" — it actually responds to what you type.
 *   2. Rotates through several varied analyses within each bucket, so typing
 *      two harmful messages doesn't surface the identical reflection twice.
 *
 * Swap this file back to the Claude integration (git history) to go live.
 */

// Strong harm: slurs, threats, appearance attacks, "nobody likes you" energy.
const STRONG_HARM = [
  "kill",
  "die",
  "kys",
  "kill yourself",
  "hate you",
  "worthless",
  "nobody likes",
  "no one likes",
  "everyone hates",
  "ugly",
  "fat",
  "disgusting",
  "freak",
  "retard",
  "loser",
  "pathetic",
  "waste of space",
  "should not exist",
];

// Milder negativity: insults and pile-on language that still target a person.
const MILD_NEGATIVE = [
  "stupid",
  "idiot",
  "dumb",
  "annoying",
  "shut up",
  "stfu",
  "cringe",
  "you suck",
  "weird",
  "trash",
  "gross",
  "lame",
  "embarrassing",
  "so bad",
  "hate",
];

const HARMFUL: ReflectAnalysis[] = [
  {
    harmLevel: "harmful",
    harmScore: 86,
    rootCause: "insecurity",
    rootCauseExplanation:
      "Tearing someone down like this usually points back at something hurting in you.",
    redirect:
      "If you're feeling small right now, message one person you trust and tell them how your day actually went. That's the thing that helps — not this.",
    victimImpact:
      "They'll most likely read it alone, replay it for days, and start wondering if the people around them quietly agree.",
    isCyberbullying: true,
  },
  {
    harmLevel: "harmful",
    harmScore: 91,
    rootCause: "dehumanization",
    rootCauseExplanation:
      "It's framed like there's no real person on the other end — but there is.",
    redirect:
      "Picture saying this to their face and watching it land. If you wouldn't, close the app and let the urge pass — it will.",
    victimImpact:
      "On the other end is a real person who will feel singled out and unsafe, even if you never see their reaction.",
    isCyberbullying: true,
  },
  {
    harmLevel: "harmful",
    harmScore: 83,
    rootCause: "displaced_frustration",
    rootCauseExplanation:
      "This carries more weight than the moment calls for — like it's about something else.",
    redirect:
      "Whatever actually set you off today, this person probably isn't it. Write the angry version somewhere private first, then decide.",
    victimImpact:
      "They'll feel the heat of something that isn't really about them, and likely won't understand why they became the target.",
    isCyberbullying: true,
  },
];

const CAUTION: ReflectAnalysis[] = [
  {
    harmLevel: "caution",
    harmScore: 67,
    rootCause: "attention_seeking",
    rootCauseExplanation:
      "This reads like it's reaching for a reaction more than saying something true.",
    redirect:
      "If you want people to notice you, post the thing you're actually proud of. It lasts longer than the rush of a reaction.",
    victimImpact:
      "They may feel used as a prop for your audience, which stings in a quieter, more lingering way.",
    isCyberbullying: true,
  },
  {
    harmLevel: "caution",
    harmScore: 64,
    rootCause: "peer_pressure",
    rootCauseExplanation:
      "It sounds like joining in more than something you'd say on your own.",
    redirect:
      "You don't have to add to the pile to stay in the group. Saying nothing is allowed — the people worth keeping will get it.",
    victimImpact:
      "Being ganged up on by a group feels less like one comment and more like everyone agreeing they don't matter.",
    isCyberbullying: true,
  },
];

const SAFE: ReflectAnalysis[] = [
  {
    harmLevel: "safe",
    harmScore: 9,
    rootCause: "none",
    rootCauseExplanation: "This reads as ordinary and kind.",
    redirect: "",
    victimImpact: "",
    isCyberbullying: false,
  },
  {
    harmLevel: "safe",
    harmScore: 14,
    rootCause: "none",
    rootCauseExplanation: "Nothing here reads as aimed at hurting anyone.",
    redirect: "",
    victimImpact: "",
    isCyberbullying: false,
  },
];

// Rotating cursors so repeated inputs in the same bucket vary, not repeat.
let harmfulCursor = 0;
let cautionCursor = 0;
let safeCursor = 0;

function analyzeMock(text: string): ReflectAnalysis {
  const lower = text.toLowerCase();
  const has = (words: string[]) => words.some((w) => lower.includes(w));

  if (has(STRONG_HARM)) {
    return HARMFUL[harmfulCursor++ % HARMFUL.length];
  }
  if (has(MILD_NEGATIVE)) {
    return CAUTION[cautionCursor++ % CAUTION.length];
  }
  return SAFE[safeCursor++ % SAFE.length];
}

export async function POST(request: Request) {
  let text = "";
  try {
    const body = await request.json();
    text = typeof body?.text === "string" ? body.text : "";
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  if (!text.trim()) {
    return NextResponse.json({ error: "empty" }, { status: 400 });
  }

  // A touch of latency so it reads like the engine is thinking, not instant.
  await new Promise((r) => setTimeout(r, 220));

  return NextResponse.json(analyzeMock(text), { status: 200 });
}
