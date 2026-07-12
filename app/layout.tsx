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

export const metadata: Metadata = {
  title: "The Pilates Hub | Boutique Reformer Pilates Studio",
  description:
    "A boutique reformer Pilates studio built around precise movement, personal attention and a calm, beautiful space. Classes, membership and a private member library.",
  openGraph: {
    title: "The Pilates Hub",
    description:
      "Boutique reformer Pilates. Precise movement, personal attention, a calm and beautiful space.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="grain bg-ivory font-sans font-light text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
