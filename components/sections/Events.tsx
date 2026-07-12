import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxImage } from "@/components/ui/ParallaxImage";

export function Events({ events }: { events: Cms["events"] }) {
  const featured = events.find((e) => e.featured);
  const rest = events.filter((e) => !e.featured);

  return (
    <section id="events" className="py-28 md:py-40">
      <div className="mx-auto max-w-page px-6 md:px-10">
        <Reveal>
          <h2 className="font-serif text-5xl font-light leading-[1.05] md:text-7xl">
            Upcoming at the studio.
          </h2>
        </Reveal>
      </div>

      {featured && featured.image && (
        <Reveal className="mt-16 md:mt-20">
          <article>
            <ParallaxImage
              src={featured.image}
              alt={featured.title}
              sizes="100vw"
              className="aspect-[3/2] w-full md:aspect-[21/9]"
            />
            <div className="mx-auto max-w-page px-6 md:px-10">
              <div className="mt-10 md:ml-[38%]">
                <p className="text-sm text-umber">
                  {featured.kind} · {featured.date}
                </p>
                <h3 className="mt-3 font-serif text-4xl font-light md:text-5xl">
                  {featured.title}
                </h3>
                <p className="mt-5 max-w-[48ch] leading-relaxed text-charcoal/70">
                  {featured.description}
                </p>
              </div>
            </div>
          </article>
        </Reveal>
      )}

      <div className="mx-auto mt-24 max-w-page px-6 md:px-10">
        <div className="flex flex-col gap-12 border-t border-charcoal/15 pt-12">
          {rest.map((event, i) => (
            <Reveal key={event.slug} delay={0.05 * i}>
              <article className="grid grid-cols-1 gap-2 md:grid-cols-12 md:items-baseline md:gap-8">
                <p className="text-sm text-umber md:col-span-3">
                  {event.kind} · {event.date}
                </p>
                <h3 className="font-serif text-3xl font-light md:col-span-4">
                  {event.title}
                </h3>
                <p className="max-w-[48ch] text-sm leading-relaxed text-charcoal/70 md:col-span-5">
                  {event.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
