"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function Schedule({ schedule }: { schedule: Cms["schedule"] }) {
  const [active, setActive] = useState(0);
  const day = schedule[active];

  return (
    <section id="schedule" className="bg-sand">
      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-umber">The week</p>
          <h2 className="mt-4 font-serif text-5xl font-light leading-[1.05] md:text-7xl">
            A rhythm worth keeping.
          </h2>
        </Reveal>

        <div
          className="no-scrollbar mt-14 flex gap-10 overflow-x-auto md:mt-20"
          role="tablist"
          aria-label="Day of the week"
        >
          {schedule.map((d, i) => (
            <button
              key={d.day}
              role="tab"
              id={`day-tab-${i}`}
              aria-selected={i === active}
              aria-controls="day-panel"
              onClick={() => setActive(i)}
              className={`relative shrink-0 pb-4 font-serif text-2xl transition-colors duration-500 md:text-3xl ${
                i === active ? "text-charcoal" : "text-charcoal/35 hover:text-charcoal/70"
              }`}
            >
              {d.day}
              {i === active && (
                <motion.span
                  layoutId="day-underline"
                  className="absolute inset-x-0 bottom-0 h-px bg-charcoal"
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          ))}
        </div>

        <div
          id="day-panel"
          role="tabpanel"
          aria-labelledby={`day-tab-${active}`}
          className="mt-14 flex flex-col gap-12 md:mt-16 md:gap-16"
        >
          {day.sessions.map((s) => (
            <div
              key={`${day.day}-${s.time}`}
              className="group grid grid-cols-1 items-baseline gap-2 transition-transform duration-500 md:grid-cols-12 md:gap-8 md:hover:translate-x-3"
            >
              <p className="font-serif text-5xl font-light md:col-span-3 md:text-7xl">
                {s.time}
              </p>
              <div className="md:col-span-6">
                <p className="font-serif text-2xl font-light md:text-3xl">{s.className}</p>
                <p className="mt-1 text-sm text-charcoal/60">with {s.instructor}</p>
              </div>
              <p className="text-sm text-umber md:col-span-3 md:text-right">
                {s.spots} {s.spots === 1 ? "place" : "places"} left
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
