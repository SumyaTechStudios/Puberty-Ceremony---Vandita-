import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Allura } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFDF8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://vandita-gokul-invitation.vercel.app"
  ),
  title: "Vandita Gokul | Puberty Function Invitation — 22 December 2026",
  description:
    "With immense joy and blessings, N. Sudharma Devi warmly invites you and your family to celebrate the Puberty Function of her beloved granddaughter Vandita Gokul on 22 December 2026 at The Story's, Pollachi.",
  keywords: [
    "Vandita Gokul",
    "Puberty Function",
    "Tamil Puberty Function",
    "Manjal Neerattu Vizha",
    "N. Sudharma Devi",
    "A.N. Gokul",
    "Sruthilaya Gokul",
    "The Story's Pollachi",
    "22 December 2026",
  ],
  openGraph: {
    title: "Puberty Function of Vandita Gokul — 22 December 2026",
    description:
      "Warmly invited by N. Sudharma Devi (Grandmother of Vandita). Join us at The Story's, Pollachi from 10:30 AM – 12:30 PM, followed by lunch.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/venue-pollachi.jpg",
        width: 1200,
        height: 675,
        alt: "Puberty Function of Vandita Gokul — The Story's, Pollachi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Puberty Function of Vandita Gokul",
    description:
      "N. Sudharma Devi • 22 December 2026 • The Story's, Pollachi",
    images: ["/images/venue-pollachi.jpg"],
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
      className={`${cormorant.variable} ${manrope.variable} ${allura.variable}`}
    >
      <body className="antialiased selection:bg-[#C9B8E8]/40 selection:text-[#49305F]">
        {children}
      </body>
    </html>
  );
}
