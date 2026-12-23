import type { Metadata, Viewport } from "next";
import {
  Atkinson_Hyperlegible_Mono,
  Atkinson_Hyperlegible_Next,
  Hepta_Slab,
} from "next/font/google";
import { APP_PUBLISHED, APP_STORE_ID } from "@/lib/links";
import "./globals.css";

const display = Hepta_Slab({ subsets: ["latin"], variable: "--font-display" });
const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-body",
  adjustFontFallback: false,
});
const mono = Atkinson_Hyperlegible_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  adjustFontFallback: false,
});

const title = "Voice Adventures: adventure games you play out loud";
const description =
  "A library of adventure games you play by listening and talking. Explore the Spork trilogy and RYFT. " +
  (APP_PUBLISHED
    ? "Try it for free on iPhone and Android."
    : "Coming soon to iPhone and Android.");

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3030",
  ),
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Voice Adventures" },
  twitter: { card: "summary_large_image", title, description },
  // Safari's "open in the App Store" banner
  itunes: APP_PUBLISHED ? { appId: APP_STORE_ID } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0d0e26",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
