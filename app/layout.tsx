import type { Metadata } from "next";
import { Archivo_Black, Caveat, Konkhmer_Sleokchher, Libre_Franklin } from "next/font/google";
import { Frame } from "@/components/frame";
import { asset } from "@/lib/asset";
import "./globals.css";
import "lenis/dist/lenis.css";

const sans = Libre_Franklin({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const menu = Konkhmer_Sleokchher({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-menu",
});

const hand = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-hand",
});

export const metadata: Metadata = {
  title: "The Bear",
  description: "A cinematic design study of The Bear. Five seasons, told as a five-course meal.",
  icons: {
    icon: [{ url: asset("/media/landing/bear-mark.png"), type: "image/png" }],
    apple: asset("/media/landing/bear-mark.png"),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${menu.variable} ${hand.variable}`}>
      <body>
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
