import type { Cms } from "@/lib/cms";

// The one kinetic marquee on the page: the studio mantra drifting slowly.
export function Mantra({ mantra }: { mantra: Cms["mantra"] }) {
  const words = [...mantra, ...mantra];
  return (
    <section aria-label="Studio mantra" className="overflow-hidden border-y border-charcoal/10 py-8 md:py-10">
      <div className="marquee-track flex w-max items-baseline">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-baseline" aria-hidden={copy === 1}>
            {words.map((word, i) => (
              <span
                key={`${copy}-${i}`}
                className={`whitespace-nowrap pr-24 font-serif text-5xl font-light md:pr-40 md:text-7xl ${
                  i % 2 === 1 ? "italic text-taupe" : "text-charcoal"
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
