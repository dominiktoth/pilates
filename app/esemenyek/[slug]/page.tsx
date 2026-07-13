import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCms } from "@/lib/cms";
import { getMemberUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { signupForEvent, cancelEventSignup } from "@/app/tagok/actions";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getCms();
  const event = cms.events.find((e) => e.slug === slug);
  return { title: `${event?.title ?? "Esemény"} | The Pilates Hub` };
}

// Esemény-aloldal. A csak tagoknak szóló eseményeket kizárólag
// bejelentkezett tagok érik el; a tagok jelentkezni is tudnak.
export default async function EventPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ jelentkezes?: string }>;
}) {
  const { slug } = await params;
  const { jelentkezes } = await searchParams;
  const cms = await getCms();
  const event = cms.events.find((e) => e.slug === slug);
  if (!event) notFound();

  const userId = await getMemberUserId();
  const user = userId
    ? await prisma.user.findUnique({ where: { id: userId } })
    : null;

  if (event.membersOnly && !user?.isMember) redirect("/belepes");

  // Jelentkezéshez az adatbázisbeli esemény kell (seed után mindig van).
  const dbEvent = await prisma.studioEvent.findUnique({ where: { slug } });
  const signup =
    dbEvent && user?.isMember
      ? await prisma.eventSignup.findUnique({
          where: { eventId_userId: { eventId: dbEvent.id, userId: user.id } },
        })
      : null;

  return (
    <>
      <Header bookingUrl={cms.motibro?.url} />
      <main className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="glow-candle absolute right-[-15%] top-1/4 h-[70%] w-[55%]" />
        </div>

        <div className="mx-auto max-w-page px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">
          <Link
            href="/#esemenyek"
            className="text-xs uppercase tracking-[0.18em] text-charcoal/60 transition-colors hover:text-clay"
          >
            Vissza az eseményekhez
          </Link>

          <article className="mt-12 grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-8">
            {event.image && (
              <div className="md:col-span-5">
                <div className="arch-media relative mx-auto aspect-[4/5] w-full max-w-[440px]">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 36vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-transparent" />
                </div>
              </div>
            )}
            <div className={event.image ? "md:col-span-6 md:col-start-7" : "md:col-span-8 md:col-start-3"}>
              <p className="text-sm text-clay">
                {event.kind} · {event.date}
              </p>
              <h1 className="mt-4 font-serif text-5xl font-light leading-[1.02] text-charcoal md:text-7xl">
                {event.title}
              </h1>
              <p className="mt-8 max-w-[52ch] leading-relaxed text-charcoal/75">
                {event.description}
              </p>

              {/* Jelentkezés: tagoknak gombbal, mindenki másnak útmutatással */}
              <div className="mt-10">
                {user?.isMember && dbEvent ? (
                  signup ? (
                    <div className="flex flex-wrap items-center gap-5">
                      <p className="rounded-full bg-charcoal px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-ivory">
                        {jelentkezes === "ok" ? "Jelentkezésed rögzítettük" : "Jelentkeztél erre az eseményre"}
                      </p>
                      <form action={cancelEventSignup}>
                        <input type="hidden" name="eventId" value={dbEvent.id} />
                        <button
                          type="submit"
                          className="text-xs uppercase tracking-[0.18em] text-charcoal/60 underline underline-offset-4 transition-colors hover:text-clay"
                        >
                          Jelentkezés visszavonása
                        </button>
                      </form>
                    </div>
                  ) : (
                    <form action={signupForEvent}>
                      <input type="hidden" name="eventId" value={dbEvent.id} />
                      <button
                        type="submit"
                        className="inline-block whitespace-nowrap rounded-full bg-charcoal px-8 py-4 text-xs font-normal uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-clay active:translate-y-px"
                      >
                        Jelentkezem
                      </button>
                    </form>
                  )
                ) : (
                  <div className="flex flex-wrap items-center gap-5">
                    <Button href="/belepes">Belépés a jelentkezéshez</Button>
                    <p className="text-sm text-charcoal/60">
                      Az eseményekre tagjaink tudnak jelentkezni.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer footer={cms.footer} contact={cms.contact} />
    </>
  );
}
