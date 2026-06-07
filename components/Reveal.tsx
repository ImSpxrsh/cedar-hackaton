"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SOFT_EASE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** vertical travel in px; defaults to a small 16px lift */
  y?: number;
  as?: "div" | "section" | "li";
}

/**
 * Reveals its children once, the first time they scroll into view. One curve,
 * one duration — kept deliberately quiet so the content arrives, it doesn't perform.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  as = "div",
}: RevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, ease: SOFT_EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}
