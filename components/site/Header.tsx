"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { nav } from "@/lib/content";

// Transparent over the hero footage, then a warm glass bar once the page
// scrolls past the first viewport.
export function Header({ bookingUrl }: { bookingUrl?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Sentinel-based: observe a 1px probe at the top of the document instead
    // of listening to scroll events.
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;top:60vh;height:1px;width:1px;";
    document.body.prepend(probe);
    const io = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting)
    );
    io.observe(probe);
    return () => {
      io.disconnect();
      probe.remove();
    };
  }, []);

  const onDark = !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-500 ${
        scrolled
          ? "border-b border-charcoal/10 bg-ivory/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-page items-center justify-between px-6 md:px-10">
        <Link href="/" aria-label="The Pilates Hub" className="shrink-0">
          <Image
            src="/logo.webp"
            alt="The Pilates Hub"
            width={500}
            height={400}
            priority
            className="h-11 w-auto md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.18em] transition-colors ${
                onDark ? "text-ivory/85 hover:text-ivory" : "text-charcoal/70 hover:text-clay"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/tagsag"
            className={`text-xs uppercase tracking-[0.18em] transition-colors ${
              onDark ? "text-ivory/85 hover:text-ivory" : "text-charcoal/70 hover:text-clay"
            }`}
          >
            Belépés
          </Link>
          <a
            href={bookingUrl || "/#kapcsolat"}
            target={bookingUrl ? "_blank" : undefined}
            rel={bookingUrl ? "noopener noreferrer" : undefined}
            className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors ${
              onDark
                ? "border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal"
                : "border-charcoal/40 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory"
            }`}
          >
            Foglalás
          </a>
        </nav>

        <button
          type="button"
          className={`p-2 lg:hidden ${onDark ? "text-ivory" : "text-charcoal"}`}
          aria-expanded={open}
          aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} weight="light" /> : <List size={26} weight="light" />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ivory px-6 py-6 lg:hidden">
          <div
            aria-hidden="true"
            className="glow-plaster pointer-events-none absolute inset-x-0 top-0 h-[50vh]"
          />
          <div className="relative flex h-[48px] items-center justify-between">
            <Image
              src="/logo.webp"
              alt="The Pilates Hub"
              width={500}
              height={400}
              className="h-11 w-auto"
            />
            <button
              type="button"
              className="p-2 text-charcoal"
              aria-label="Menü bezárása"
              onClick={() => setOpen(false)}
            >
              <X size={26} weight="light" />
            </button>
          </div>
          <nav className="relative mt-16 flex flex-col gap-8" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-serif text-3xl text-charcoal"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/tagsag"
              className="font-serif text-3xl text-charcoal"
              onClick={() => setOpen(false)}
            >
              Belépés
            </Link>
            <a
              href={bookingUrl || "/#kapcsolat"}
              target={bookingUrl ? "_blank" : undefined}
              rel={bookingUrl ? "noopener noreferrer" : undefined}
              className="mt-4 inline-block w-fit rounded-full bg-charcoal px-8 py-4 text-xs uppercase tracking-[0.2em] text-ivory"
              onClick={() => setOpen(false)}
            >
              Foglalás
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
