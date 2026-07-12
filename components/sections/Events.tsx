import Image from "next/image";
import Link from "next/link";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

// Kiemelt esemény: kép és szöveg egymás mellett, függőlegesen középre
// igazítva. A többi esemény feszes szerkesztőségi sorokban követi.
export function Events({ events }: { events: Cms["events"] }) {
  const featured = events.find((e) => e.featured && e.image);
  const rest = events.filter((e) => e !== featured);

  return (
    <section id="esemenyek" className="relative isolate overflow-hidden py-28 md:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="glow-candle absolute right-[-15%] top-1/4 h-[80%] w-[60%]" />
      </div>

      <div className="mx-auto max-w-page px-6 md:px-10">
        <Reveal>
          <h2 className="font-serif text-5xl font-light leading-[1.05] text-charcoal md:text-7xl">
            Események és hírek.
          </h2>
        </Reveal>

        {featured && featured.image && (
          <Reveal className="mt-16 md:mt-20">
            <Link href={`/esemenyek/${featured.slug}`} className="group block">
            <article className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-5">
                <div className="arch-media relative mx-auto aspect-[4/5] w-full max-w-[420px]">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 36vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent" />
                </div>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <p className="text-sm text-clay">
                  {featured.kind} · {featured.date}
                </p>
                <h3 className="mt-4 font-serif text-4xl font-light leading-[1.05] text-charcoal md:text-6xl">
                  {featured.title}
                </h3>
                <p className="mt-6 max-w-[48ch] leading-relaxed text-charcoal/70">
                  {featured.description}
                </p>
                <p className="mt-8 text-xs uppercase tracking-[0.18em] text-clay transition-colors group-hover:text-charcoal">
                  Részletek
                </p>
              </div>
            </article>
            </Link>
          </Reveal>
        )}

        {rest.length > 0 && (
          <div className="mt-16 border-t border-charcoal/10 md:mt-20">
            {rest.map((event, i) => (
              <Reveal key={event.slug} delay={0.05 * i}>
                <Link href={`/esemenyek/${event.slug}`} className="group block">
                  <article className="grid grid-cols-1 gap-3 border-b border-charcoal/10 py-8 transition-transform duration-500 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10 md:group-hover:translate-x-3">
                    <p className="text-sm text-clay md:col-span-3">
                      {event.kind} · {event.date}
                    </p>
                    <h3 className="font-serif text-2xl font-light text-charcoal md:col-span-4 md:text-3xl">
                      {event.title}
                    </h3>
                    <p className="max-w-[52ch] text-sm leading-relaxed text-charcoal/70 md:col-span-5">
                      {event.description}
                    </p>
                  </article>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
