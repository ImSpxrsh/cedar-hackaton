import { Shield, RadioTower, Zap, Users, EyeOff, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { RootCause } from "./types";

export interface RootCauseCopy {
  icon: LucideIcon;
  headline: string;
  copy: string;
}

/**
 * Pre-written, human copy for each root cause. We use the model only to
 * classify the impulse — the words a user reads here are deliberately ours,
 * so the tone stays steady and kind no matter what the API returns.
 */
export const rootCauseMap: Record<RootCause, RootCauseCopy> = {
  insecurity: {
    icon: Shield,
    headline: "Insecurity",
    copy: "This reads like an attempt to feel bigger by making someone else feel smaller. That impulse usually means something is hurting in your own life.",
  },
  attention_seeking: {
    icon: RadioTower,
    headline: "Attention-Seeking",
    copy: "This looks like a bid for reactions. Anger and shock get engagement — but not the kind that actually fills you up.",
  },
  displaced_frustration: {
    icon: Zap,
    headline: "Displaced Frustration",
    copy: "This looks like pain that has nowhere to go, so it went here. But this person isn't the source of what's bothering you.",
  },
  peer_pressure: {
    icon: Users,
    headline: "Fitting In",
    copy: "This reads like you might be going along with something that isn't really you. Belonging shouldn't cost someone else their peace.",
  },
  dehumanization: {
    icon: EyeOff,
    headline: "Losing the Human",
    copy: "On a screen, it's easy to forget the person reading this is a real human who will carry it. They will.",
  },
  none: {
    icon: Check,
    headline: "Looks Good",
    copy: "This doesn't read as harmful. Say what you need to say.",
  },
};
