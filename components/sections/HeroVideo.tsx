"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";

// Renders the cinematic background footage, or a still frame when the
// visitor prefers reduced motion.
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <Image
        src={poster}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
    );
  }

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      poster={poster}
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
