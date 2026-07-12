import Link from "next/link";
import { nav } from "@/lib/content";
import type { Cms } from "@/lib/cms";

export function Footer({ footer, contact }: { footer: Cms["footer"]; contact: Cms["contact"] }) {
  return (
    <footer className="relative isolate overflow-hidden border-t border-charcoal/10 bg-sand/60">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="glow-plaster absolute left-1/2 top-full h-[80%] w-[90%] -translate-x-1/2 -translate-y-1/3" />
      </div>

      <div className="mx-auto max-w-page px-6 py-20 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-serif text-2xl text-charcoal">The Pilates Hub</p>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-charcoal/70">
              {footer.tagline}
            </p>
          </div>

          <nav className="flex flex-col gap-3 md:col-span-2 md:col-start-6" aria-label="Footer">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-charcoal/70 transition-colors hover:text-clay"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="md:col-span-4 md:col-start-9">
            <form action="#" className="flex flex-col gap-2">
              <label
                htmlFor="newsletter-email"
                className="text-xs uppercase tracking-[0.18em] text-clay"
              >
                Hírlevél
              </label>
              <p className="text-sm leading-relaxed text-charcoal/70">
                {footer.newsletterNote}
              </p>
              <div className="mt-3 flex">
                <input
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full rounded-l-full border border-charcoal/40 bg-ivory px-5 py-3 text-sm text-charcoal outline-none transition-colors focus:border-clay"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-r-full bg-charcoal px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-clay"
                >
                  Feliratkozás
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-charcoal/10 pt-8 text-xs text-charcoal/50 md:flex-row md:justify-between">
          <p>{footer.legal}</p>
          <p>
            {contact.address.join(", ")} ·{" "}
            <a href={`mailto:${contact.email}`} className="hover:text-clay">
              {contact.email}
            </a>
          </p>
        </div>
      </div>

    </footer>
  );
}
