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
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://vandita-gokul-puberty-ceremony.vercel.app"
  ),
  title: "Vandita Gokul's Puberty Ceremony | 22 December 2026",
  description:
    "With immense joy and blessings, N. Sudharma Devi warmly invites you and your family to celebrate Vandita Gokul's Puberty Ceremony on 22 December 2026 (10:30 AM – 12:30 PM) at The Story's, Pollachi, followed by lunch.",
  keywords: [
    "Vandita Gokul",
    "Puberty Ceremony",
    "Puberty Function",
    "Tamil Puberty Function",
    "N. Sudharma Devi",
    "A.N. Gokul",
    "Sruthilaya Gokul",
    "The Story's Pollachi",
    "22 December 2026",
  ],
  openGraph: {
    title: "Vandita Gokul's Puberty Ceremony — 22 December 2026",
    description:
      "Warmly invited by N. Sudharma Devi (Grandmother of Vandita). Join us at The Story's, Pollachi from 10:30 AM – 12:30 PM, followed by lunch.",
    url: "https://vandita-gokul-puberty-ceremony.vercel.app/",
    type: "website",
    locale: "en_IN",
    siteName: "Vandita Gokul's Puberty Ceremony",
    images: [
      {
        url: "https://vandita-gokul-puberty-ceremony.vercel.app/images/og-share.jpg",
        secureUrl:
          "https://vandita-gokul-puberty-ceremony.vercel.app/images/og-share.jpg",
        type: "image/jpeg",
        width: 800,
        height: 600,
        alt: "Vandita Gokul's Puberty Ceremony — 22 December 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vandita Gokul's Puberty Ceremony",
    description:
      "Invited by N. Sudharma Devi • 22 December 2026 • 10:30 AM – 12:30 PM • The Story's, Pollachi",
    images: [
      "https://vandita-gokul-puberty-ceremony.vercel.app/images/og-share.jpg",
    ],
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
