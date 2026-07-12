import Image from "next/image";
import type { Cms } from "@/lib/cms";

// The one kinetic marquee on the page: the studio mantra drifting slowly.
export function Mantra({ mantra }: { mantra: Cms["mantra"] }) {
  const words = [...mantra, ...mantra];
  return (
    <section
      aria-label="Studio mantra"
      className="relative isolate overflow-hidden border-y border-charcoal/10 bg-sand/60 py-8 md:py-10"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/textures/linen.webp"
          alt=""
          fill
          className="object-cover opacity-50"
          sizes="100vw"
        />
      </div>
      <div className="marquee-track flex w-max items-baseline">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-baseline" aria-hidden={copy === 1}>
            {words.map((word, i) => (
              <span
                key={`${copy}-${i}`}
                className={`whitespace-nowrap pr-24 font-serif text-5xl font-light md:pr-40 md:text-7xl ${
                  i % 2 === 1 ? "italic text-clay/90" : "text-charcoal"
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
