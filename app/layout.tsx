import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/data/site";
import "./globals.css";

const newsreader = localFont({
  variable: "--font-newsreader",
  src: [
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2", weight: "200 800" },
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
});

const dmSans = localFont({
  variable: "--font-dm-sans",
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Crafteako | Photography & Film",
  description:
    "Independent photography and film studio by Rijul Poudel. Weddings, proposals, graduations, and music videos.",
  openGraph: {
    title: "Crafteako | Photography & Film",
    description:
      "Photography and film by Rijul Poudel. Weddings, proposals, graduations, and music videos.",
    siteName: "Crafteako",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${dmSans.variable}`}
    >
      <body className="bg-gallery-white text-pure-ink font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
