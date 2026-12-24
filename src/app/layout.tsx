
import "../components/black-moth/black-moth-preloader.css";
import BlackMothPreloader from "../components/black-moth/BlackMothPreloader";

import { GoogleTagManager } from "@next/third-parties/google";

import type { Metadata } from "next";

import {
  Space_Grotesk,
  Pinyon_Script,
  IBM_Plex_Mono,
} from "next/font/google";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["400", "500", "600", "700"],
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  variable: "--font-pinyon",
  weight: ["400"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  weight: ["400", "500"],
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
        className={`${spaceGrotesk.variable} ${pinyonScript.variable} ${ibmPlexMono.variable} bg-[#10110F] text-[#DDD8CA] font-sans antialiased selection:bg-[#873C22] selection:text-[#DDD8CA]`}
      >

        <BlackMothPreloader oncePerSession />

        {children}

      </body>

      <GoogleTagManager gtmId="GTM-5834NF5W" />

    </html>
  );
}
