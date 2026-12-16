import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const tomatoGrotesk = localFont({
  variable: "--font-tomato-grotesk",
  display: "swap",
  src: [
    { path: "./fonts/TomatoGrotesk-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/TomatoGrotesk-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/TomatoGrotesk-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/TomatoGrotesk-SemiBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/TomatoGrotesk-ExtraBold.otf", weight: "800", style: "normal" },
  ],
});

const gilmer = localFont({
  variable: "--font-gilmer",
  display: "swap",
  src: [
    { path: "./fonts/GilmerLight.woff2", weight: "300", style: "normal" },
    { path: "./fonts/GilmerRegular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GilmerMedium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GilmerBold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/GilmerHeavy.woff2", weight: "800", style: "normal" },
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: {
    icon: [
      {
        url: "/logo/dark-filled-favicon.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/logo/light-filled-favicon.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
  title: "SaaS.Api",
  description:
    "Sarcasm as a Service. Enterprise-grade sarcasm, delivered on demand.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${tomatoGrotesk.variable} ${gilmer.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
