import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const chalisa = localFont({
  src: "./fonts/ChalisaBold-x3Vmm.otf",
  variable: "--font-chalisa",
  display: "swap",
});

const ttTravels = localFont({
  src: [
    { path: "./fonts/TT-Travels-Next-Trial-Thin.ttf", weight: "100", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-Thin-Italic.ttf", weight: "100", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-ExtraLight-Italic.ttf", weight: "200", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-Light-Italic.ttf", weight: "300", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-Medium-Italic.ttf", weight: "500", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-DemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-DemiBold-Italic.ttf", weight: "600", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-Bold-Italic.ttf", weight: "700", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-ExtraBold-Italic.ttf", weight: "800", style: "italic" },
    { path: "./fonts/TT-Travels-Next-Trial-Black.ttf", weight: "900", style: "normal" },
    { path: "./fonts/TT-Travels-Next-Trial-Black-Italic.ttf", weight: "900", style: "italic" },
  ],
  variable: "--font-tt-travels",
  display: "swap",
});

const formaDjr = localFont({
  src: [
    { path: "./fonts/FormaDJRDisplay-Hairline-Testing.otf", weight: "100", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-HairlineItalic-Testing.otf", weight: "100", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-Thin-Testing.otf", weight: "200", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-ThinItalic-Testing.otf", weight: "200", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-ExtraLight-Testing.otf", weight: "300", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-ExtraLightItalic-Testing.otf", weight: "300", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-Light-Testing.otf", weight: "350", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-LightItalic-Testing.otf", weight: "350", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-Regular-Testing.otf", weight: "400", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-Italic-Testing.otf", weight: "400", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-Medium-Testing.otf", weight: "500", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-MediumItalic-Testing.otf", weight: "500", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-Bold-Testing.otf", weight: "700", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-BoldItalic-Testing.otf", weight: "700", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-ExtraBold-Testing.otf", weight: "800", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-ExtraBoldItalic-Testing.otf", weight: "800", style: "italic" },
    { path: "./fonts/FormaDJRDisplay-Black-Testing.otf", weight: "900", style: "normal" },
    { path: "./fonts/FormaDJRDisplay-BlackItalic-Testing.otf", weight: "900", style: "italic" },
  ],
  variable: "--font-forma-djr",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hangover Destinations — Discover Incredible Journeys",
    template: "%s | Hangover Destinations",
  },
  description:
    "Handcrafted travel packages with train tickets, hotels, guides, and vehicles — all sorted. Explore Gokarna, Dandeli, Murudeshwar and more.",
  keywords: [
    "travel packages India",
    "Gokarna trip",
    "Dandeli adventure",
    "Murudeshwar temple",
    "Karnataka tourism",
    "group travel India",
    "family trip packages",
  ],
  openGraph: {
    title: "Hangover Destinations — Discover Incredible Journeys",
    description:
      "Handcrafted travel packages with everything handled — trains, hotels, guides, and vehicles.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${chalisa.variable} ${ttTravels.variable} ${formaDjr.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFAB />
        </ThemeProvider>
      </body>
    </html>
  );
}
