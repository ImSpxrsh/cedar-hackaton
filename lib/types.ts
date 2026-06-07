export type HarmLevel = "safe" | "caution" | "harmful";

export type RootCause =
  | "insecurity"
  | "attention_seeking"
  | "displaced_frustration"
  | "peer_pressure"
  | "dehumanization"
  | "none";

export interface ReflectAnalysis {
  harmLevel: HarmLevel;
  harmScore: number;
  rootCause: RootCause;
  rootCauseExplanation: string;
  redirect: string;
  victimImpact: string;
  isCyberbullying: boolean;
}
