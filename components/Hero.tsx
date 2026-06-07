"use client";

import { motion } from "framer-motion";
import { SOFT_EASE } from "@/lib/motion";
import ParticleField from "./ParticleField";

export default function Hero() {
  const scrollToMirror = () => {
    document
      .getElementById("mirror")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-5">
      <ParticleField />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: SOFT_EASE }}
          className="font-sora font-semibold leading-[1.04] tracking-[-0.02em]"
          style={{ fontSize: "clamp(48px, 8vw, 72px)" }}
        >
          <span className="block text-text-primary">Before you post,</span>
          <span className="block text-text-secondary">look inside.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: SOFT_EASE, delay: 0.12 }}
          className="mt-7 max-w-copy text-[17px] leading-relaxed text-text-secondary"
        >
          Most tools remove harmful content after it&apos;s posted. Reflect
          interrupts the moment before — by helping you understand why
          you&apos;re about to post it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: SOFT_EASE, delay: 0.22 }}
          className="mt-9"
        >
          <button
            onClick={scrollToMirror}
            className="group rounded-full bg-teal px-7 py-3 font-sora text-[15px] font-semibold text-base transition-[transform,box-shadow] duration-200 ease-soft hover:scale-[1.02] hover:shadow-[0_0_28px_-4px_rgba(78,205,196,0.55)]"
          >
            Try It
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: SOFT_EASE, delay: 0.4 }}
          className="mt-10 text-[13px] text-text-muted"
        >
          1 in 5 teens are cyberbullied. The ones doing it are hurting too.
        </motion.p>
      </div>
    </section>
  );
}
