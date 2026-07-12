"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";

// Ambient studio footage: silent, looping, decorative. Falls back to the
// poster frame when the visitor prefers reduced motion.
export function LoopVideo({
  src,
  poster,
  className = "",
  priority = false,
}: {
  src: string;
  poster: string;
  className?: string;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <Image
        src={poster}
        alt=""
        fill
        priority={priority}
        className={`object-cover ${className}`}
        sizes="100vw"
      />
    );
  }

  return (
    <video
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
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
