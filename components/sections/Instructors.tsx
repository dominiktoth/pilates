"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

// Editorial name index: hovering or focusing a name crossfades the portrait.
export function Instructors({ instructors }: { instructors: Cms["instructors"] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const person = instructors[active];

  return (
    <section id="instructors" className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
      <Reveal>
        <h2 className="font-serif text-2xl font-light italic text-umber">
          The people who will know your name.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-12 md:gap-8">
        <div className="relative order-2 aspect-[4/5] md:order-1 md:col-span-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={person.slug}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={person.image}
                alt={`Portrait of ${person.name}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="order-1 md:order-2 md:col-span-6 md:col-start-7">
          <ul className="flex flex-col">
            {instructors.map((p, i) => (
              <li key={p.slug} className="border-t border-charcoal/10 last:border-b">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`w-full py-6 text-left font-serif text-4xl font-light transition-colors duration-500 md:py-8 md:text-6xl ${
                    i === active ? "italic text-charcoal" : "text-charcoal/30"
                  }`}
                  aria-pressed={i === active}
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-10 min-h-28">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={person.slug}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-sm text-umber">{person.focus}</p>
                <p className="mt-3 max-w-[52ch] leading-relaxed text-charcoal/75">
                  {person.bio}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
