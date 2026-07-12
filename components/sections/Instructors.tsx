"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

// Oktatói névsor akkordeonként: a kiválasztott név alatt nyílik ki a
// bemutatkozás, a portré pedig a glóriás boltívben vált át.
export function Instructors({ instructors }: { instructors: Cms["instructors"] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const person = instructors[active];

  if (!person) return null;

  return (
    <section id="oktatok" className="relative isolate overflow-hidden py-28 md:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="glow-plaster absolute bottom-0 left-[-10%] h-[70%] w-[55%] opacity-60" />
      </div>

      <div className="mx-auto max-w-page px-6 md:px-10">
      <Reveal>
        <h2 className="font-serif text-2xl font-light italic text-clay">
          Ismerd meg az oktatóinkat.
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-12 md:gap-8">
        {/* Nagy, tapadó portré — csak desktopon; mobilon a harmonikában van */}
        <div className="hidden md:order-1 md:col-span-5 md:block">
          <div className="arch-halo mx-auto w-[min(80vw,340px)] md:sticky md:top-28 md:w-[88%]">
            <div className="arch-media relative aspect-[4/5.6]">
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
                    alt={`${person.name} portréja`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 80vw, 36vw"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="md:order-2 md:col-span-6 md:col-start-7">
          <ul className="flex flex-col">
            {instructors.map((p, i) => {
              const isActive = i === active;
              return (
                <li key={p.slug} className="border-t border-charcoal/10 last:border-b">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="flex w-full items-baseline justify-between gap-6 py-5 text-left md:py-6"
                    aria-expanded={isActive}
                  >
                    <span
                      className={`font-serif text-3xl font-light transition-colors duration-500 md:text-5xl ${
                        isActive ? "italic text-clay" : "text-charcoal/40 hover:text-charcoal/70"
                      }`}
                    >
                      {p.name}
                    </span>
                    <span
                      className={`shrink-0 text-2xl font-light transition-all duration-300 ${
                        isActive ? "rotate-45 text-clay" : "text-charcoal/30"
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="bio"
                        className="overflow-hidden"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="pb-7 md:pr-10">
                          {/* Mobilon a portré itt, a bemutatkozás fölött */}
                          <div className="arch-media relative mb-6 aspect-[4/5] w-full max-w-[300px] md:hidden">
                            <Image
                              src={p.image}
                              alt={`${p.name} portréja`}
                              fill
                              className="object-cover"
                              sizes="80vw"
                            />
                          </div>
                          <p className="text-sm text-clay">{p.focus}</p>
                          <p className="mt-3 max-w-[56ch] leading-relaxed text-charcoal/75">
                            {p.bio}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      </div>
    </section>
  );
}
