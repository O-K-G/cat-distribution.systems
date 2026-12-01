import type { Metadata } from "next";
import { Big_Shoulders_Stencil, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const stencil = Big_Shoulders_Stencil({
  variable: "--font-stencil",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "cat-distribution.systems",
  description: "Coming soon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${stencil.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
