"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { nav } from "@/lib/content";

// Átlátszó a hero fölött, majd meleg üveg-sáv, amint elkezded görgetni.
export function Header({ bookingUrl }: { bookingUrl?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Sentinel: egy 1px-es próba a dokumentum tetején. Amint pár pixelt
    // görgetsz, a header tömör hátteret kap, így a notch/sziget sávját is
    // letakarja (nem villan be mögötte a tartalom).
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;top:16px;height:1px;width:1px;";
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

  // A menü megnyitásakor a header mindig tömör legyen
  const solid = scrolled || open;
  const onDark = !solid;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-500 ${
          open
            ? "bg-ivory"
            : solid
              ? "border-b border-charcoal/10 bg-ivory/85 backdrop-blur-md"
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

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Fő menü">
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
            className={`p-2 lg:hidden ${open || !onDark ? "text-charcoal" : "text-ivory"}`}
            aria-expanded={open}
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} weight="light" /> : <List size={26} weight="light" />}
          </button>
        </div>
      </header>

      {/* A lenyíló menü a headeren KÍVÜL van: a header backdrop-blur-je
          különben a képernyőhöz kötött fixed pozíciót a headerhez kötné,
          és a menü elveszítené a teljes képernyős hátterét. */}
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col bg-ivory px-6 pb-6 pt-[calc(env(safe-area-inset-top)+68px)] lg:hidden">
          <div
            aria-hidden="true"
            className="glow-plaster pointer-events-none absolute inset-x-0 top-0 h-[50vh]"
          />
          <nav className="relative mt-12 flex flex-col gap-8" aria-label="Mobil menü">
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
    </>
  );
}
