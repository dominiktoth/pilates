import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";
import { ParallaxImage } from "@/components/ui/ParallaxImage";

export function About({ about }: { about: Cms["about"] }) {
  return (
    <section id="about" className="mx-auto max-w-page px-6 py-28 md:px-10 md:py-40">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
        {/* Overlapping editorial collage */}
        <div className="relative md:col-span-6">
          <Reveal>
            <ParallaxImage
              src={about.image}
              alt={about.imageAlt}
              sizes="(max-width: 768px) 100vw, 46vw"
              className="aspect-[3/4] w-[86%]"
            />
          </Reveal>
          <Reveal delay={0.15} className="absolute -bottom-14 right-0 w-[44%] md:-bottom-20">
            <ParallaxImage
              src={about.detailImage}
              alt={about.detailImageAlt}
              sizes="(max-width: 768px) 44vw, 20vw"
              className="aspect-square w-full"
            />
          </Reveal>
        </div>

        <div className="mt-20 md:col-span-5 md:col-start-8 md:mt-0 md:pt-20">
          <Reveal>
            <h2 className="font-serif text-5xl font-light leading-[1.05] md:text-6xl">
              {about.headline}
            </h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 * (i + 1)}>
              <p className="mt-8 max-w-[56ch] leading-relaxed text-charcoal/75">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
