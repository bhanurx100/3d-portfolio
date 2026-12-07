import { Geist, Geist_Mono } from "next/font/google";
import SiteShell from "@/components/shell/SiteShell";
import { THEME_BOOTSTRAP } from "@/lib/themeScript";
import "./globals.css";

const ui = Geist({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const technical = Geist_Mono({ subsets: ["latin"], variable: "--font-technical", display: "swap" });

const SITE_URL = "https://bhanurx100.vercel.app";
const DESCRIPTION =
  "Bhanuprasad L — product engineer. I design and engineer digital products, websites and platforms from the first sketch to production. Currently building StayEase.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Bhanuprasad L — The Passage", template: "%s — Bhanuprasad L" },
  description: DESCRIPTION,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Bhanuprasad L",
    title: "Bhanuprasad L — Product Engineer",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: "Bhanuprasad L — Product Engineer", description: DESCRIPTION },
};

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f3f4f6" }, { media: "(prefers-color-scheme: dark)", color: "#111215" }], width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ui.variable} ${technical.variable}`} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
