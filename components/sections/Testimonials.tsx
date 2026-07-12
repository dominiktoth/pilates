import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials({ testimonials }: { testimonials: Cms["testimonials"] }) {
  const [lead, ...others] = testimonials;

  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <Reveal className="mx-auto max-w-4xl text-center">
          <blockquote>
            <p className="font-serif text-4xl font-light leading-[1.15] md:text-5xl">
              &ldquo;{lead.quote}&rdquo;
            </p>
            <footer className="mt-10 text-sm text-charcoal/60">
              {lead.name}, {lead.detail}
            </footer>
          </blockquote>
        </Reveal>

        <div className="mt-24 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-8">
          {others.map((t, i) => (
            <Reveal
              key={t.name}
              delay={0.08 * i}
              className={i % 2 === 0 ? "md:pr-20" : "md:pl-20 md:pt-14"}
            >
              <blockquote>
                <p className="font-serif text-2xl font-light italic leading-[1.25]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6 text-sm text-charcoal/60">
                  {t.name}, {t.detail}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
