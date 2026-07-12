"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

// Óratípus-választó. Desktopon bal oldalt a névsor, jobbra a tapadó
// részletek-panel. Mobilon függőleges harmonika: minden óra egy sor,
// tapintásra ott helyben nyílik a leírás és a kép.
export function ClassTypes({ classTypes }: { classTypes: Cms["classTypes"] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const c = classTypes[Math.min(active, Math.max(classTypes.length - 1, 0))];

  if (!c) return null;

  return (
    <section id="orak" className="relative isolate overflow-x-clip bg-sand">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/textures/plaster.webp"
          alt=""
          fill
          className="object-cover opacity-30"
          sizes="100vw"
        />
        <div className="glow-plaster absolute right-[-10%] top-0 h-[60%] w-[50%] opacity-50" />
      </div>

      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <Reveal className="md:flex md:items-end md:justify-between md:gap-12">
          <h2 className="font-serif text-5xl font-light leading-[1.05] text-charcoal md:text-7xl">
            Óráink.
          </h2>
          <p className="mt-6 max-w-[38ch] leading-relaxed text-charcoal/70 md:mt-0 md:pb-3">
            A kezdő alapoktól a haladó reformerig és a talajórákig: mindenki
            megtalálja a magáét.
          </p>
        </Reveal>

        {/* Mobil: függőleges harmonika */}
        <ul className="mt-12 md:hidden">
          {classTypes.map((item, i) => {
            const isActive = i === active;
            return (
              <li key={item.slug} className="border-t border-charcoal/10 last:border-b">
                <button
                  type="button"
                  onClick={() => setActive(isActive ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isActive}
                >
                  <span
                    className={`font-serif text-2xl font-light transition-colors ${
                      isActive ? "italic text-clay" : "text-charcoal"
                    }`}
                  >
                    {item.name}
                  </span>
                  <span
                    className={`shrink-0 text-2xl font-light transition-transform duration-300 ${
                      isActive ? "rotate-45 text-clay" : "text-charcoal/40"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      className="overflow-hidden"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="pb-8">
                        <div className="arch-media relative mb-6 aspect-[3/4] w-full max-w-[300px]">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-night/30 via-transparent to-transparent" />
                        </div>
                        <p className="text-sm text-clay">
                          {item.duration} · {item.level}
                        </p>
                        <p className="mt-4 leading-relaxed text-charcoal/75">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* Desktop: névsor + tapadó részletek-panel */}
        <div className="mt-20 hidden grid-cols-12 gap-8 md:grid">
          <nav className="col-span-4" aria-label="Óratípusok">
            <ul className="flex flex-col">
              {classTypes.map((item, i) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`w-full border-l-2 px-5 py-3 text-left font-serif text-xl transition-colors duration-300 ${
                      i === active
                        ? "border-clay italic text-clay"
                        : "border-transparent text-charcoal/50 hover:text-charcoal"
                    }`}
                    aria-pressed={i === active}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-7 col-start-6 self-start md:sticky md:top-28">
            <div className="flex items-start gap-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={c.slug}
                  className="flex-1 pt-2"
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-sm text-clay">
                    {c.duration} · {c.level}
                  </p>
                  <h3 className="mt-4 font-serif text-4xl font-light leading-[1.1] text-charcoal">
                    {c.name}
                  </h3>
                  <p className="mt-6 leading-relaxed text-charcoal/75">
                    {c.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="arch-media relative aspect-[3/4] w-[44%] shrink-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={c.slug}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={c.image}
                      alt={c.name}
                      fill
                      className="object-cover"
                      sizes="30vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night/30 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
