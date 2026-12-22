
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import PublicLayout from "@/components/PublicLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BarudakGaul | Marketplace UMKM",
    template: "%s | BarudakGaul",
  },
  description:
    "BarudakGaul adalah marketplace untuk menemukan berbagai produk UMKM lokal Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#fffaf1]" />
          }
        >
          <PublicLayout>{children}</PublicLayout>
        </Suspense>
      </body>
    </html>
  );
}
