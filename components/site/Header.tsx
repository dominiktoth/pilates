"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { nav } from "@/lib/content";

// Mobilon mindig tömör ivory fejléc (a sziget/státusz sáv fölötte szintén
// ivory, a böngésző tölti ki), így ott sosem villan be tartalom. Nagy
// képernyőn, ahol nincs notch, a hero fölött átlátszó, görgetéskor tömör.
export function Header({ bookingUrl }: { bookingUrl?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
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

  // Desktopon a hero fölött világos szöveg; mobilon és görgetve sötét.
  const desktopTransparent = !scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-ivory shadow-[0_1px_20px_rgba(110,96,82,0.06)] transition-colors duration-500 ${
          desktopTransparent
            ? "border-charcoal/10 lg:border-transparent lg:bg-transparent lg:shadow-none"
            : "border-charcoal/10"
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-page items-center justify-between px-6 md:h-[68px] md:px-10">
          <Link href="/" aria-label="The Pilates Hub" className="shrink-0">
            <Image
              src="/logo.webp"
              alt="The Pilates Hub"
              width={500}
              height={400}
              priority
              className="h-10 w-auto md:h-12"
            />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Fő menü">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs uppercase tracking-[0.18em] transition-colors hover:text-clay ${
                  desktopTransparent ? "lg:text-ivory/85 lg:hover:text-ivory" : "text-charcoal/70"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/tagsag"
              className={`text-xs uppercase tracking-[0.18em] transition-colors hover:text-clay ${
                desktopTransparent ? "lg:text-ivory/85 lg:hover:text-ivory" : "text-charcoal/70"
              }`}
            >
              Belépés
            </Link>
            <a
              href={bookingUrl || "/#kapcsolat"}
              target={bookingUrl ? "_blank" : undefined}
              rel={bookingUrl ? "noopener noreferrer" : undefined}
              className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors ${
                desktopTransparent
                  ? "border-charcoal/40 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory lg:border-ivory/50 lg:text-ivory lg:hover:border-ivory lg:hover:bg-ivory lg:hover:text-charcoal"
                  : "border-charcoal/40 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory"
              }`}
            >
              Foglalás
            </a>
          </nav>

          <button
            type="button"
            className="p-2 text-charcoal lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} weight="light" /> : <List size={26} weight="light" />}
          </button>
        </div>
      </header>

      {/* A lenyíló menü a headeren KÍVÜL, teljes képernyős háttérrel. */}
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col bg-ivory px-6 pb-6 pt-[84px] lg:hidden">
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
