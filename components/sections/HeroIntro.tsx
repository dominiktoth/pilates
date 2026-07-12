"use client";

import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import type { Cms } from "@/lib/cms";

const ease = [0.16, 1, 0.3, 1] as const;

// Masked line-by-line title reveal on load, then subtext and CTAs rise in.
export function HeroIntro({ hero }: { hero: Cms["hero"] }) {
  const reduce = useReducedMotion();

  const line = (text: React.ReactNode, delay: number) => (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "112%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay, ease }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <div className="w-full">
      <h1 className="font-serif text-[clamp(4rem,13vw,12.5rem)] font-light leading-[0.95] text-ivory">
        {line(hero.headline, 0.2)}
        {line(
          <em className="italic leading-[1.1]">{hero.headlineItalic}</em>,
          0.38
        )}
      </h1>
      <div className="mt-10 flex flex-col gap-10 md:mt-12 md:flex-row md:items-end md:justify-between">
        <motion.p
          className="max-w-md text-base leading-relaxed text-ivory/90 md:text-lg"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
        >
          {hero.subtext}
        </motion.p>
        <motion.div
          className="flex flex-wrap gap-4"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease }}
        >
          <Button href={hero.primaryCta.href} variant="primaryOnDark">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="outlineOnDark">
            {hero.secondaryCta.label}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
