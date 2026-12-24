
import "../components/black-moth/black-moth-preloader.css";
import BlackMothPreloader from "../components/black-moth/BlackMothPreloader";
import CookieConsent from "../components/CookieConsent";

import type { Metadata } from "next";

import {
  Space_Grotesk,
  Pinyon_Script,
  IBM_Plex_Mono,
  Inter,
} from "next/font/google";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-pinyon",
  weight: ["400"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  weight: ["400", "500"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-local",
  display: "swap",
});

export const metadata: Metadata = {
  title: "black moth. | Independent Creative House",
  description:
    "Different by instinct. Audiovisual production, creative direction & FPV cinema.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`
          ${spaceGrotesk.variable}
          ${pinyonScript.variable}
          ${ibmPlexMono.variable}
          ${inter.variable}
          bg-[#10110F]
          text-[#DDD8CA]
          font-sans
          antialiased
          selection:bg-[#873C22]
          selection:text-[#DDD8CA]
        `}
      >
        <BlackMothPreloader oncePerSession />

        {children}

        <CookieConsent />
      </body>
    </html>
  );
}
