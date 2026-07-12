import Image from "next/image";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function Faq({ faqs }: { faqs: Cms["faqs"] }) {
  return (
    <section className="relative isolate overflow-hidden py-28 md:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/textures/curtain-light.webp"
          alt=""
          fill
          className="object-cover opacity-35"
          sizes="100vw"
        />
      </div>

      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Reveal>
          <h2 className="font-serif text-4xl font-light text-charcoal md:text-5xl">
            Az első órád előtt.
          </h2>
        </Reveal>

        <div className="mt-14">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={0.04 * i}>
              <details className="group border-t border-charcoal/10 py-7 last:border-b">
                <summary className="flex cursor-pointer items-baseline justify-between gap-6">
                  <span className="font-serif text-xl font-light text-charcoal md:text-2xl">
                    {faq.question}
                  </span>
                  <span
                    className="text-2xl font-light text-clay transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-5 max-w-[58ch] text-sm leading-relaxed text-charcoal/70">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
