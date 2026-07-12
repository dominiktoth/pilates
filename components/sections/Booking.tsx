import type { Cms } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

// Placeholder surface for the future booking integration: the CTA will open
// the booking flow in place of the schedule anchor.
export function Booking({ booking }: { booking: Cms["booking"] }) {
  return (
    <section id="booking" className="mx-auto max-w-page px-6 py-32 md:px-10 md:py-48">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="font-serif text-6xl font-light leading-[1.02] md:text-8xl">
          Your place is <em className="italic leading-[1.1]">waiting.</em>
        </h2>
        <p className="mx-auto mt-8 max-w-[46ch] leading-relaxed text-charcoal/70">
          {booking.body}
        </p>
        <div className="mt-12">
          <Button href={booking.cta.href}>{booking.cta.label}</Button>
        </div>
      </Reveal>
    </section>
  );
}
