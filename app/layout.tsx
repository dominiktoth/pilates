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

// Safari 26 (Liquid Glass): a toolbar színét CSS-ből származtatja (a
// theme-color-t ignorálja; régebbi iOS-nek meghagyjuk). A viewport-fit=cover
// és az explicit html/body háttér kell a helyes mintavételhez.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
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
      <body className="grain min-h-screen bg-ivory font-sans font-light text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
