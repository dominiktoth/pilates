import type { Cms } from "@/lib/cms";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { HeroIntro } from "@/components/sections/HeroIntro";

// Full-bleed cinematic hero: the studio's own footage edge to edge,
// with the copy rising from the scrim at the foot of the frame.
export function Hero({ hero, bookingUrl }: { hero: Cms["hero"]; bookingUrl?: string }) {
  return (
    <section className="relative flex min-h-[calc(100vh-60px)] items-end overflow-hidden md:min-h-[calc(100vh-68px)]">
      <div className="absolute inset-0">
        <LoopVideo
          src={hero.videoSrc}
          mobileSrc="/videos/hero-wide-mobile.mp4"
          poster={hero.posterImage}
          priority
        />
      </div>
      {/* Scrim for text legibility over footage */}
      <div className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/15 to-night/25" />

      <div className="relative mx-auto w-full max-w-page px-6 pb-16 pt-24 md:px-10 md:pb-20">
        <HeroIntro hero={hero} bookingUrl={bookingUrl} />
      </div>
    </section>
  );
}
