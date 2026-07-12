"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

// Ambient studio footage: silent, looping, decorative. A poszter azonnal
// megjelenik; a videó csak akkor töltődik le, ha priority (hero), vagy
// amikor a szekció a nézetbe görget. Reduced motion esetén csak a poszter.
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
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(priority);

  useEffect(() => {
    if (load || reduce) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load, reduce]);

  return (
    <div ref={ref} className="absolute inset-0">
      <Image
        src={poster}
        alt=""
        fill
        priority={priority}
        className={`object-cover ${className}`}
        sizes="100vw"
      />
      {!reduce && load && (
        <video
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-hidden="true"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
