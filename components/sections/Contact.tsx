import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function Contact({ contact }: { contact: Cms["contact"] }) {
  return (
    <section id="contact" className="bg-sand">
      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-36">
        <Reveal>
          <h2 className="font-serif text-4xl font-light md:text-5xl">{contact.headline}</h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-3">
            <h3 className="font-serif text-xl font-light">Address</h3>
            <address className="mt-5 not-italic leading-relaxed text-charcoal/80">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-4 md:col-start-5">
            <h3 className="font-serif text-xl font-light">Hours</h3>
            <div className="mt-5 flex flex-col gap-2">
              {contact.hours.map((h) => (
                <p key={h.days} className="text-sm leading-relaxed text-charcoal/80">
                  <span className="inline-block w-40">{h.days}</span>
                  {h.time}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-4 md:col-start-9">
            <h3 className="font-serif text-xl font-light">Write to us</h3>
            <p className="mt-5">
              <a
                href={`mailto:${contact.email}`}
                className="font-serif text-2xl font-light italic underline decoration-taupe decoration-1 underline-offset-8 transition-colors hover:decoration-charcoal md:text-3xl"
              >
                {contact.email}
              </a>
              <span className="mt-4 block text-charcoal/80">{contact.phone}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
