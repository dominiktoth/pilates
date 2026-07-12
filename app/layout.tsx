import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

// viewport-fit=cover: a layout a fizikai képernyő tetejéig ér; a mindig
// tömör ivory fejléc (a felső safe-area paddinggal) így a státusz/sziget
// sávot is ivory-val fedi — nem dereng át mögötte a videó.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export const metadata: Metadata = {
  title: "The Pilates Hub | Butik reformer pilates stúdió Budapesten",
  description:
    "Butik reformer pilates stúdió Budapesten: precíz mozgás, személyes figyelem és egy nyugodt, gyönyörű tér. Órák, események és zárt tagsági videótár.",
  openGraph: {
    title: "The Pilates Hub",
    description:
      "Butik reformer pilates Budapesten. Precíz mozgás, személyes figyelem, nyugodt és gyönyörű tér.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className={`${serif.variable} ${sans.variable} bg-ivory`}>
      <body className="grain min-h-screen bg-ivory font-sans font-light text-charcoal antialiased">
        {/* Dedikált tömör ivory sáv a képernyő fizikai tetején (notch/sziget/
            státusz terület). Inline env() a biztos működésért; a legmagasabb
            réteg, hogy mögötte SOSE látszódjon a videó vagy más tartalom. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-[100] bg-ivory"
          style={{ height: "env(safe-area-inset-top, 0px)" }}
        />
        {children}
      </body>
    </html>
  );
}
