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

// Nincs viewport-fit=cover: a tartalom a biztonságos területen belül marad,
// a notch/sziget/státusz sávot a böngésző az ivory háttérrel tölti ki, így
// ott sosem villan be mozgó tartalom.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F2",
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
      <body className="grain bg-ivory font-sans font-light text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
