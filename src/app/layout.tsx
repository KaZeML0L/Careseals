import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Care Seal | Leak Repair & Waterproofing Sydney",
  description:
    "Professional shower and balcony leak repair, regrouting, and waterproofing in Sydney without removing tiles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50`}
      >
        <div className="min-h-screen bg-slate-950">
          <div className="mx-auto max-w-6xl px-4">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
