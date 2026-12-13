import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { isPreviewBuild } from "@/lib/seo/meta";
import { SITE_URL } from "@/lib/seo/url";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT", "WONK"], variable: "--font-fraunces", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Women Care Clinic",
  title: {
    template: "%s | Dr. Dharna Gupta",
    default: "Dr. Dharna Gupta | Gynaecologist in Dwarka, Delhi",
  },
  description: "Women Care Clinic, Sector 22, Dwarka. Fertility, pregnancy, high-risk pregnancy, laparoscopic and robotic gynaecological surgery, PCOS and menopause care.",
  alternates: {
    canonical: "/",
    languages: { "en-IN": "/", "x-default": "/" },
  },
  openGraph: {
    title: "Dr. Dharna Gupta | Gynaecologist in Dwarka, Delhi",
    description: "Women Care Clinic, Sector 22, Dwarka. Fertility, pregnancy, high-risk pregnancy, laparoscopic and robotic gynaecological surgery, PCOS and menopause care.",
    url: "/",
    type: "website",
    siteName: "Women Care Clinic",
    locale: "en_IN",
    images: [
      {
        url: "/opengraph-image/",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Dr. Dharna Gupta, Women Care Clinic, Dwarka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Dharna Gupta | Gynaecologist in Dwarka, Delhi",
    description: "Women Care Clinic, Sector 22, Dwarka. Fertility, pregnancy, high-risk pregnancy, laparoscopic and robotic gynaecological surgery, PCOS and menopause care.",
    images: ["/twitter-image/"],
  },
  robots: isPreviewBuild()
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-snippet": -1,
          "max-image-preview": "large",
          "max-video-preview": -1,
        },
      },
};

export const viewport: Viewport = { themeColor: "#FBF9F7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} ${plex.variable}`}>
      <head>
        <link rel="describedby" href="/llms.txt" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
