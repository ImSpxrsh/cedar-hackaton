import type { Variants } from "framer-motion";

// The one easing curve the whole site moves on — a soft, decisive settle.
export const SOFT_EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: SOFT_EASE },
  },
};

// Parent that staggers its children by 80ms, as the result cards do.
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};
