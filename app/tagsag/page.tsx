import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getMemberUserId } from "@/lib/auth";
import { getCms } from "@/lib/cms";
import { logoutMember } from "@/app/tagok/actions";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tagság | The Pilates Hub" };

export default async function MembersPage() {
  const userId = await getMemberUserId();
  if (!userId) redirect("/belepes");

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) redirect("/belepes");

  const cms = await getCms();
  const memberEvents = cms.events.filter((e) => e.membersOnly);

  return (
    <>
      <Header bookingUrl={cms.motibro?.url} />
      <main>
        {/* Gyertyafényes fejléc, a stúdió esti felvételével */}
        <section className="relative isolate overflow-hidden text-ivory">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <LoopVideo
              src="/videos/candlelight.mp4"
              poster="/stills/poster-candlelight.jpg"
            />
            <div className="absolute inset-0 bg-night/80" />
            <div className="absolute inset-0 bg-gradient-to-b from-night/60 via-transparent to-night" />
          </div>
          <div className="mx-auto flex min-h-[46dvh] max-w-page flex-col justify-end px-6 pb-14 pt-16 md:px-10 md:pb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-plaster">Tagság</p>
            <h1 className="mt-4 max-w-2xl font-serif text-5xl font-light leading-[1.02] md:text-7xl">
              {/* Magyar névsorrend: a keresztnév az utolsó szó */}
              Szia, {user.name?.trim().split(/\s+/).at(-1) ?? "kedves vendégünk"}.
            </h1>
            <form action={logoutMember} className="mt-6">
              <button
                type="submit"
                className="text-xs uppercase tracking-[0.18em] text-ivory/60 transition-colors hover:text-ivory"
              >
                Kijelentkezés
              </button>
            </form>
          </div>
        </section>

        {user.isMember ? (
          <>
            {/* Zárt videótár */}
            <section className="mx-auto max-w-page px-6 py-20 md:px-10 md:py-28">
              <h2 className="font-serif text-4xl font-light text-charcoal md:text-5xl">
                A videótárad.
              </h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-charcoal/70">
                A stúdióban forgatott edzésfilmek és oktatóanyagok, kizárólag
                tagjainknak.
              </p>
              <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 md:gap-8">
                {cms.memberVideos.map((video) => {
                  const card = (
                    <>
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                        <Image
                          src={video.image}
                          alt={video.title}
                          fill
                          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 30vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-night/50 via-transparent to-transparent" />
                        {video.videoUrl && (
                          <span className="absolute bottom-4 left-4 rounded-full bg-ivory/90 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-charcoal">
                            Lejátszás
                          </span>
                        )}
                      </div>
                      <div className="mt-5 flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-xl font-light text-charcoal">
                          {video.title}
                        </h3>
                        <p className="shrink-0 text-sm text-charcoal/60">
                          {video.duration}
                        </p>
                      </div>
                    </>
                  );
                  return video.videoUrl ? (
                    <a
                      key={video.title}
                      href={video.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      {card}
                    </a>
                  ) : (
                    <article key={video.title} className="group">
                      {card}
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Tagoknak szóló események */}
            {memberEvents.length > 0 && (
              <section className="relative isolate overflow-hidden bg-sand">
                <div aria-hidden="true" className="absolute inset-0 -z-10">
                  <Image
                    src="/textures/plaster.webp"
                    alt=""
                    fill
                    className="object-cover opacity-30"
                    sizes="100vw"
                  />
                </div>
                <div className="mx-auto max-w-page px-6 py-20 md:px-10 md:py-28">
                  <h2 className="font-serif text-4xl font-light text-charcoal md:text-5xl">
                    Zárt események.
                  </h2>
                  <div className="mt-12 flex flex-col gap-12">
                    {memberEvents.map((event) => (
                      <Link
                        key={event.slug}
                        href={`/esemenyek/${event.slug}`}
                        className="group block border-t border-charcoal/10 pt-10"
                      >
                        <p className="text-sm text-clay">
                          {event.kind} · {event.date}
                        </p>
                        <h3 className="mt-3 font-serif text-3xl font-light text-charcoal transition-colors group-hover:text-clay">
                          {event.title}
                        </h3>
                        <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-charcoal/70">
                          {event.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </>
        ) : (
          /* Regisztrált, de még nem tag */
          <section className="mx-auto max-w-page px-6 py-24 md:px-10 md:py-32">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-4xl font-light text-charcoal md:text-5xl">
                A fiókod elkészült.
              </h2>
              <p className="mx-auto mt-6 max-w-[52ch] leading-relaxed text-charcoal/70">
                A tagságot a stúdió adja kiemelt vendégeinek. Amint megkapod, itt
                nyílik meg számodra a zárt videótár és a csak tagoknak szóló
                események. Addig is várunk az órákon!
              </p>
              <div className="mt-10">
                <Button href={cms.motibro?.url || "/#kapcsolat"} external={!!cms.motibro?.url}>
                  Órafoglalás
                </Button>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer footer={cms.footer} contact={cms.contact} />
    </>
  );
}
