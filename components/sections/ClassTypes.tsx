import Image from "next/image";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function ClassTypes({ classTypes }: { classTypes: Cms["classTypes"] }) {
  return (
    <section id="classes" className="py-28 md:py-40">
      <div className="mx-auto max-w-page px-6 md:px-10">
        <Reveal className="md:flex md:items-end md:justify-between md:gap-12">
          <h2 className="max-w-xl font-serif text-5xl font-light leading-[1.05] md:text-7xl">
            The classes.
          </h2>
          <p className="mt-6 max-w-[38ch] leading-relaxed text-charcoal/70 md:mt-0 md:pb-3">
            Four ways to train, from your first session on a reformer to a
            program written only for you.
          </p>
        </Reveal>
      </div>

      {/* Horizontal scroll gallery; new class types added in the CMS extend it naturally */}
      <div className="no-scrollbar mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 md:mt-20 md:px-10">
        <div className="hidden shrink-0 md:block md:w-[calc((100vw-1400px)/2)]" aria-hidden="true" />
        {classTypes.map((c, i) => (
          <Reveal
            key={c.slug}
            delay={0.05 * i}
            className="w-[82vw] shrink-0 snap-start sm:w-[52vw] lg:w-[30rem]"
          >
            <article className="group">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 52vw, 30rem"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-3xl font-light">{c.name}</h3>
                <p className="shrink-0 text-xs text-taupe">
                  {c.duration} · {c.level}
                </p>
              </div>
              <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-charcoal/70">
                {c.description}
              </p>
            </article>
          </Reveal>
        ))}
        <div className="w-1 shrink-0" aria-hidden="true" />
      </div>
    </section>
  );
}
