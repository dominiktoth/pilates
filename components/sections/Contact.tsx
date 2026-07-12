import Image from "next/image";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function Contact({ contact }: { contact: Cms["contact"] }) {
  return (
    <section id="kapcsolat" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="glow-plaster absolute bottom-[-20%] right-[-10%] h-[80%] w-[55%] opacity-50" />
      </div>

      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-8">
          {/* The entrance mirror, framed like the room itself */}
          <Reveal className="md:col-span-4">
            <div className="arch-media relative aspect-[3/4] w-[70%] md:w-full md:max-w-[320px]">
              <Image
                src={contact.image}
                alt={contact.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 70vw, 26vw"
              />
            </div>
          </Reveal>

          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <h2 className="font-serif text-4xl font-light text-charcoal md:text-5xl">
                {contact.headline}
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-2">
              <Reveal delay={0.06}>
                <h3 className="font-serif text-xl font-light text-clay">Cím</h3>
                <address className="mt-5 not-italic leading-relaxed text-charcoal/75">
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <h3 className="mt-10 font-serif text-xl font-light text-clay">Nyitvatartás</h3>
                <div className="mt-5 flex flex-col gap-2">
                  {contact.hours.map((h) => (
                    <p key={h.days} className="text-sm leading-relaxed text-charcoal/75">
                      <span className="inline-block w-40">{h.days}</span>
                      {h.time}
                    </p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <h3 className="font-serif text-xl font-light text-clay">Írj nekünk</h3>
                <p className="mt-5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-serif text-2xl font-light italic text-charcoal underline decoration-clay/60 decoration-1 underline-offset-8 transition-colors hover:decoration-clay md:text-3xl"
                  >
                    {contact.email}
                  </a>
                  <span className="mt-4 block text-charcoal/75">{contact.phone}</span>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
