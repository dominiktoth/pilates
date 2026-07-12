import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Membership({ membership, includes }: { membership: Cms["membership"]; includes: Cms["membershipIncludes"] }) {
  return (
    <section id="membership" className="bg-stone/50">
      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <Reveal>
          <h2 className="font-serif text-4xl font-light md:text-5xl">
            What you get for
          </h2>
          {/* Price display is CMS-editable */}
          <p className="mt-2 font-serif text-[clamp(4.5rem,14vw,13rem)] font-light leading-[0.95] tracking-tight">
            {membership.price}
          </p>
          <p className="mt-5 font-serif text-2xl font-light italic leading-[1.1] text-umber md:text-3xl">
            {membership.priceNote}
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-14 md:mt-28 md:grid-cols-12">
          <div className="md:col-span-7 md:col-start-1">
            <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
              {includes.map((item, i) => (
                <Reveal key={item.title} delay={0.05 * i}>
                  <h3 className="font-serif text-2xl font-light">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="md:col-span-3 md:col-start-10 md:justify-self-end md:self-end">
            <Button href={membership.cta.href}>{membership.cta.label}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
