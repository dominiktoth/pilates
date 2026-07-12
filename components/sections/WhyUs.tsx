import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs({ whyUs }: { whyUs: Cms["whyUs"] }) {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <h2 className="font-serif text-2xl font-light italic text-umber">
            {whyUs.headline}
          </h2>
        </Reveal>
        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28">
          {whyUs.reasons.map((reason, i) => (
            <Reveal
              key={reason.title}
              delay={0.05 * i}
              className={
                i % 2 === 1 ? "md:pl-[34%] lg:pl-[40%]" : "md:pr-[34%] lg:pr-[40%]"
              }
            >
              <h3 className="font-serif text-4xl font-light leading-[1.08] md:text-6xl">
                {reason.title}
              </h3>
              <p className="mt-6 max-w-[48ch] leading-relaxed text-charcoal/70">
                {reason.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
