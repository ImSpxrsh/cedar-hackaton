import type { Metadata, Viewport } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reflect — Before you post, look inside.",
  description:
    "Most tools remove harmful content after it's posted. Reflect interrupts the moment before — by helping you understand why you're about to post it.",
  metadataBase: new URL("https://reflect-cedarhill.vercel.app"),
  openGraph: {
    title: "Reflect — Before you post, look inside.",
    description:
      "A pre-post empathy intervention that helps you understand why you're about to post something — before it hurts someone.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} font-inter`}
      >
        {children}
      </body>
    </html>
  );
}
