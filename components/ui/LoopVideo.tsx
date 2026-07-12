"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

// Ambient studio footage: silent, looping, decorative. A poszter azonnal
// megjelenik; a videó csak akkor töltődik le, ha priority (hero), vagy
// amikor a szekció a nézetbe görget. Ha van mobileSrc, kis képernyőn a
// könnyebb (720p) fájl tölt. Reduced motion esetén csak a poszter.
export function LoopVideo({
  src,
  mobileSrc,
  poster,
  className = "",
  priority = false,
}: {
  src: string;
  mobileSrc?: string;
  poster: string;
  className?: string;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(priority);
  // A választott forrás csak a kliensen dől el (matchMedia), a poszter addig fed.
  const [chosen, setChosen] = useState(src);

  useEffect(() => {
    if (mobileSrc && window.matchMedia("(max-width: 768px)").matches) {
      setChosen(mobileSrc);
    }
  }, [mobileSrc]);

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
          key={chosen}
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={poster}
          aria-hidden="true"
        >
          <source src={chosen} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
