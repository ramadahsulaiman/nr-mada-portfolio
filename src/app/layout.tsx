
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import SiteShell from "@/components/SiteShell";
import {
  KeyboardIllustration,
  MouseIllustration,
} from "@/components/Illustrations";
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
  title: {
    default: "NR.MADA | Developer Portfolio",
    template: "%s | NR.MADA",
  },
  description:
    "Personal portfolio showcasing system analysis, software development and digital solutions.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen">
        <div className="relative flex min-h-screen flex-col overflow-hidden">
          <Header />

          <SiteShell>{children}</SiteShell>

          {/* Cartoon keyboard - bottom left */}
          <div className="device-illustration absolute -bottom-5 -left-12 z-0 hidden w-[280px] md:block lg:w-[380px]">
            <KeyboardIllustration />
          </div>

          {/* Cartoon mouse - bottom right */}
          <div className="device-illustration absolute -bottom-5 -right-8 z-0 hidden w-[150px] md:block lg:w-[210px]">
            <MouseIllustration />
          </div>
        </div>
      </body>
    </html>
  );
}
