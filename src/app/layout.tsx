import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/motion/SmoothScroll";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Virtus Gallarate | Ginnastica a Gallarate dal 1902",
  description:
    "Società Ginnastica Virtus Gallarate: artistica femminile e maschile, ritmica, pesistica e corsi per adulti in Via Magenta 19, Gallarate.",
  openGraph: {
    title: "Virtus Gallarate",
    description: "Ginnastica a Gallarate dal 1902, per chi ama muoversi a ogni età.",
    images: ["/img/hero.jpg"],
    locale: "it_IT",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={interTight.variable}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
