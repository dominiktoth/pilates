import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function Faq({ faqs }: { faqs: Cms["faqs"] }) {
  return (
    <section className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="font-serif text-4xl font-light md:text-5xl">
            Before your first class.
          </h2>
        </Reveal>

        <div className="mt-14">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={0.04 * i}>
              <details className="group border-t border-charcoal/15 py-7 last:border-b">
                <summary className="flex cursor-pointer items-baseline justify-between gap-6">
                  <span className="font-serif text-xl font-light md:text-2xl">
                    {faq.question}
                  </span>
                  <span
                    className="text-2xl font-light text-taupe transition-transform duration-300 group-open:rotate-45"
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
