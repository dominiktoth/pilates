import Image from "next/image";
import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { LoopVideo } from "@/components/ui/LoopVideo";

// Overlapping collage: the main still, a living ambience loop in a small
// arch, and the copy on the right over a faint glow field.
export function About({ about }: { about: Cms["about"] }) {
  return (
    <section id="rolunk" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/textures/curtain-light.webp"
          alt=""
          fill
          className="object-cover opacity-45"
          sizes="100vw"
        />
      </div>

      <div className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="relative md:col-span-6">
            <Reveal>
              <ParallaxImage
                src={about.image}
                alt={about.imageAlt}
                sizes="(max-width: 768px) 100vw, 46vw"
                className="aspect-[3/4] w-[86%] rounded-2xl"
              />
            </Reveal>
            {/* Small arch loop of the room in motion, overlapping the still */}
            <Reveal delay={0.15} className="absolute -bottom-14 right-0 w-[42%] md:-bottom-20">
              <div className="arch-media aspect-[3/4] w-full shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
                <LoopVideo
                  src="/videos/studio-ambience.mp4"
                  poster="/stills/poster-studio-ambience.jpg"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-24 md:col-span-5 md:col-start-8 md:mt-0 md:pt-20">
            <Reveal>
              <h2 className="font-serif text-5xl font-light leading-[1.05] text-charcoal md:text-6xl">
                {about.headline}
              </h2>
            </Reveal>
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 * (i + 1)}>
                <p className="mt-8 max-w-[56ch] leading-relaxed text-charcoal/70">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
