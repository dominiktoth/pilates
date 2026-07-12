import type { Cms } from "@/lib/cms";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { HeroIntro } from "@/components/sections/HeroIntro";

export function Hero({ hero }: { hero: Cms["hero"] }) {
  return (
    <section className="relative flex min-h-[100dvh] items-end">
      <div className="absolute inset-0 overflow-hidden">
        <div className="kenburns absolute inset-0">
          <HeroVideo src={hero.videoSrc} poster={hero.posterImage} />
        </div>
      </div>
      {/* Scrim for text legibility over footage */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/15 to-charcoal/25" />

      <div className="relative mx-auto w-full max-w-page px-6 pb-16 pt-24 md:px-10 md:pb-20">
        <HeroIntro hero={hero} />
      </div>
    </section>
  );
}
