import Image from "next/image";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { LoopVideo } from "@/components/ui/LoopVideo";

// The darkest room on the page: the candlelit studio plays full-bleed behind
// the member library, filmed at the studio's evening sessions.
export function MembersOnly({ membersOnly, videos }: { membersOnly: Cms["membersOnly"]; videos: Cms["memberVideos"] }) {
  return (
    <section id="tagoknak" className="relative isolate overflow-hidden text-ivory">
      {/* Candlelit footage as the section's atmosphere */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <LoopVideo
          src="/videos/candlelight.mp4"
          poster="/stills/poster-candlelight.jpg"
        />
        <div className="absolute inset-0 bg-night/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-night via-transparent to-night" />
        <Image
          src="/textures/candle-bokeh.webp"
          alt=""
          fill
          className="object-cover object-bottom opacity-30 mix-blend-screen [mask-image:linear-gradient(to_top,black_20%,transparent_60%)]"
          sizes="100vw"
        />
      </div>

      <div className="mx-auto max-w-page px-6 py-32 md:px-10 md:py-48">
        <div className="md:flex md:items-end md:justify-between md:gap-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-plaster">
              {membersOnly.eyebrow}
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl font-light leading-[1.02] md:text-7xl">
              {membersOnly.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[44ch] leading-relaxed text-ivory/70 md:mt-0 md:pb-2">
              {membersOnly.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3 md:mt-24 md:gap-8">
          {videos.map((video, i) => (
            <Reveal key={video.title} delay={0.08 * i} className={i === 1 ? "sm:mt-12" : ""}>
              <article className="group cursor-pointer">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={video.image}
                    alt={video.title}
                    fill
                    className="object-cover opacity-90 transition-all duration-[1200ms] ease-out group-hover:scale-105 group-hover:opacity-100"
                    sizes="(max-width: 640px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl font-light md:text-2xl">
                    {video.title}
                  </h3>
                  <p className="shrink-0 text-sm text-ivory/50">{video.duration}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <Button href={membersOnly.cta.href} variant="outline">
            {membersOnly.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
