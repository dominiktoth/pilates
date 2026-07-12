"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

// Óratípus-választó: bal oldalt a névsor, középen a kiválasztott óra
// teljes leírása, jobbra a képe. Mobilon a névsor görgethető sorrá válik.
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

        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          {/* Névsor */}
          <nav className="md:col-span-4" aria-label="Óratípusok">
            <ul className="no-scrollbar -mx-6 flex gap-1 overflow-x-auto px-6 md:mx-0 md:flex-col md:px-0">
              {classTypes.map((item, i) => (
                <li key={item.slug} className="shrink-0 md:shrink">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`w-full whitespace-nowrap rounded-full px-5 py-2.5 text-left font-serif text-lg transition-colors duration-300 md:whitespace-normal md:rounded-none md:border-l-2 md:px-5 md:py-3 md:text-xl ${
                      i === active
                        ? "bg-charcoal text-ivory md:border-clay md:bg-transparent md:italic md:text-clay"
                        : "text-charcoal/50 hover:text-charcoal md:border-transparent"
                    }`}
                    aria-pressed={i === active}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* A kiválasztott óra: szöveg + nagy kép, görgetéskor is szem előtt */}
          <div className="md:col-span-7 md:col-start-6 md:sticky md:top-28 md:self-start">
            <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={c.slug}
                  className="md:flex-1 md:pt-2"
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-sm text-clay">
                    {c.duration} · {c.level}
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-light leading-[1.1] text-charcoal md:text-4xl">
                    {c.name}
                  </h3>
                  <p className="mt-6 leading-relaxed text-charcoal/75">
                    {c.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="arch-media relative mx-auto aspect-[3/4] w-[min(75vw,320px)] shrink-0 md:mx-0 md:w-[44%]">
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
                      sizes="(max-width: 768px) 75vw, 30vw"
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
