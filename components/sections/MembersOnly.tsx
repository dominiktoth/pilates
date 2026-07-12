import Image from "next/image";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

// The single deliberate theme shift on the page: the private member library
// is presented as a cinematic dark room within the light editorial site.
export function MembersOnly({ membersOnly, videos }: { membersOnly: Cms["membersOnly"]; videos: Cms["memberVideos"] }) {
  const [featured, ...others] = videos;

  return (
    <section id="members" className="bg-night text-ivory">
      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <div className="md:flex md:items-end md:justify-between md:gap-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-taupe">
              {membersOnly.eyebrow}
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-5xl font-light leading-[1.02] md:text-7xl">
              {membersOnly.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[44ch] leading-relaxed text-ivory/65 md:mt-0 md:pb-2">
              {membersOnly.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <article className="group cursor-pointer">
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover opacity-90 transition-all duration-[1200ms] ease-out group-hover:scale-105 group-hover:opacity-100"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-6">
                <h3 className="font-serif text-2xl font-light md:text-3xl">
                  {featured.title}
                </h3>
                <p className="shrink-0 text-sm text-ivory/50">{featured.duration}</p>
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-10 md:col-span-5">
            {others.map((video, i) => (
              <Reveal key={video.title} delay={0.08 * (i + 1)}>
                <article className="group cursor-pointer">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={video.image}
                      alt={video.title}
                      fill
                      className="object-cover opacity-90 transition-all duration-[1200ms] ease-out group-hover:scale-105 group-hover:opacity-100"
                      sizes="(max-width: 768px) 100vw, 38vw"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-6">
                    <h3 className="font-serif text-xl font-light">{video.title}</h3>
                    <p className="shrink-0 text-sm text-ivory/50">{video.duration}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16 md:mt-20">
          <Button href={membersOnly.cta.href} variant="outlineOnDark">
            {membersOnly.cta.label}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
