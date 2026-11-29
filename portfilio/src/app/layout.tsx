import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display, IBM_Plex_Mono } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "Sanesh Kumar — Full Stack Developer, AI-Enabled Applications & Business Web Systems",
    template: "%s | Sanesh Kumar",
  },
  description:
    "I build websites, management systems, and AI-enabled web applications that help schools, businesses, and founders work more efficiently.",
  keywords: [
    "Sanesh Kumar",
    "Full Stack Developer",
    "Business Web Systems",
    "School Website and CMS",
    "Custom Admin Dashboard",
    "AI Integration",
    "Next.js",
    "MERN Stack",
  ],
  authors: [{ name: "Sanesh Kumar", url: "https://github.com/Sanesh764" }],
  creator: "Sanesh Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Sanesh Kumar",
    title:
      "Sanesh Kumar — Full Stack Developer, AI-Enabled Applications & Business Web Systems",
    description:
      "Engineering ideas into meaningful digital experiences. Explore client services, featured projects, and start a project.",
    images: [
      {
        url: "/sanesh-editorial.png",
        alt: "Sanesh Kumar — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Sanesh847",
    title: "Sanesh Kumar — Full Stack Developer & Business Web Systems",
    description:
      "I build websites, management systems, and AI-enabled web applications for businesses and founders.",
    images: ["/sanesh-editorial.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7E6CA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${dmSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-espresso font-sans flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-espresso focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-ivory"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
