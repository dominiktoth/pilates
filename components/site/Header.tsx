"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { nav } from "@/lib/content";

// Mindig tömör ivory fejléc, STICKY pozícióval: a fixed elemek iOS Safarin
// az eszközsáv össze-/kicsukódásakor egy pillanatra leszakadnak (rés látszik
// fölöttük), a sticky a folyamban marad, ezért nem. A státuszsávot a
// theme-color (#FAF7F2) színezi.
export function Header({ bookingUrl }: { bookingUrl?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory">
      <div className="mx-auto flex h-[60px] max-w-page items-center justify-between px-6 md:h-[68px] md:px-10">
        <Link href="/" aria-label="The Pilates Hub" className="shrink-0">
          <Image
            src="/logo.webp"
            alt="The Pilates Hub"
            width={500}
            height={400}
            priority
            className="h-9 w-auto md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Fő menü">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.18em] text-charcoal/70 transition-colors hover:text-clay"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/tagsag"
            className="text-xs uppercase tracking-[0.18em] text-charcoal/70 transition-colors hover:text-clay"
          >
            Belépés
          </Link>
          <a
            href={bookingUrl || "/#kapcsolat"}
            target={bookingUrl ? "_blank" : undefined}
            rel={bookingUrl ? "noopener noreferrer" : undefined}
            className="rounded-full border border-charcoal/40 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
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

      {/* Mobil menü: a fejléc alatt kezdődő, teljes képernyős tömör panel */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[60px] bg-ivory transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          aria-hidden="true"
          className="glow-plaster pointer-events-none absolute inset-x-0 top-0 h-[50vh]"
        />
        <nav className="relative flex flex-col gap-8 px-6 py-12" aria-label="Mobil menü">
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
    </header>
  );
}
