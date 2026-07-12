"use client";

import { useState } from "react";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { nav } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-[72px] max-w-page items-center justify-between px-6 md:px-10">
        <Link href="/" className="font-serif text-xl tracking-wide text-ivory">
          The Pilates Hub
        </Link>

        <nav className="hidden items-center gap-10 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.18em] text-ivory/85 transition-colors hover:text-ivory"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#booking"
            className="border border-ivory/50 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
          >
            Book a Class
          </Link>
        </nav>

        <button
          type="button"
          className="p-2 text-ivory lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} weight="light" /> : <List size={26} weight="light" />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ivory px-6 py-6 lg:hidden">
          <div className="flex h-[48px] items-center justify-between">
            <span className="font-serif text-xl tracking-wide text-charcoal">
              The Pilates Hub
            </span>
            <button
              type="button"
              className="p-2 text-charcoal"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X size={26} weight="light" />
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-8" aria-label="Mobile">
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
              href="#booking"
              className="mt-4 inline-block w-fit bg-charcoal px-8 py-4 text-xs uppercase tracking-[0.2em] text-ivory"
              onClick={() => setOpen(false)}
            >
              Book a Class
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
