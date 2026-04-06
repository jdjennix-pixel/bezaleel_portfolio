import type { Metadata } from "next";
import { Space_Grotesk, Bebas_Neue } from "next/font/google";
import "./globals.css";
import LoadingScreenWrapper from "../components/LoadingScreenWrapper";
import { cn } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bezaleelaicreation.com"),
  title: "Bezaleel Creation | Autonomous AI Systems for Enterprise Scale",
  description:
    "We build autonomous AI agents and intelligent platforms that replace manual workflows, scale enterprise operations, and generate measurable ROI.",
  icons: {
    icon: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    url: "https://www.bezaleelaicreation.com",
    title: "Bezaleel Creation | Autonomous AI Systems for Enterprise Scale",
    description:
      "We build autonomous AI agents and intelligent platforms that replace manual workflows, scale enterprise operations, and generate measurable ROI.",
    images: [{ url: "/images/og-index.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bezaleel Creation | Autonomous AI Systems for Enterprise Scale",
    description:
      "We build autonomous AI agents and intelligent platforms that replace manual workflows, scale enterprise operations, and generate measurable ROI.",
    images: ["/images/og-index.jpg"],
  },
};

import Noise from "@/components/Noise";
import SmoothScroll from "@/components/SmoothScroll";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import StructuredData from "@/components/StructuredData";
import { Toaster } from 'react-hot-toast';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", spaceGrotesk.variable)} suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://www.bezaleelaicreation.com" />
        {/* Performance Hints */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <link rel="preconnect" href="https://my.spline.design" />
        <link rel="dns-prefetch" href="https://my.spline.design" />
      </head>
      <body
        suppressHydrationWarning
        className={`${spaceGrotesk.variable} ${bebasNeue.variable} bg-[#030303] text-white selection:bg-gold-primary/30 selection:text-gold-primary antialiased`}
      >
        <StructuredData />
        <Toaster position="top-center" reverseOrder={false} />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute('data-loading', 'true')`,
          }}
        />
        <SmoothScroll>
          <LoadingScreenWrapper />

          <SmoothCursor />

          <div id="main-content" className="relative z-10 w-full flex flex-col min-h-screen">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
