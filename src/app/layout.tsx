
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
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          <Header />

          <SiteShell>{children}</SiteShell>

          {/*
            Background layer: pinned to the viewport so it looks the same on
            every page, whatever the content height. Content scrolls over it.
          */}
          <div
            aria-hidden="true"
            className="device-illustration fixed inset-0 z-0 hidden md:block"
          >
            {/* Desk line running from the keyboard to the mouse */}
            <div className="absolute bottom-10 left-0 right-20 h-[2px] bg-[#17211C] lg:right-24" />

            {/* Cartoon keyboard - bottom left */}
            <div className="absolute bottom-0 left-0 w-[260px] lg:w-[380px]">
              <KeyboardIllustration />
            </div>

            {/* Cartoon mouse - bottom right */}
            <div className="absolute bottom-2 right-0 w-[180px] lg:w-[250px]">
              <MouseIllustration />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
