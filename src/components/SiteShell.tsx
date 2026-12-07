"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <div className="relative z-10 flex flex-1 flex-col items-center px-5 pb-16 md:pb-28">
      {/*
        The nav is the same element on every page; only its flex order changes.
        On Home it sits below the headline, elsewhere it moves to the top.
        `layout` makes motion animate that position change.
      */}
      <motion.nav
        layout
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        aria-label="Main navigation"
        className={`flex flex-wrap items-center justify-center gap-2 sm:gap-3 ${
          isHome ? "order-2 mt-2" : "order-1 mt-2"
        }`}
      >
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`nav-link rounded-full px-5 py-3 text-sm font-bold sm:px-7 sm:py-3.5 sm:text-base ${
                isActive
                  ? "bg-primary text-white hover:bg-primary-dark hover:text-white"
                  : "border border-line text-ink-soft"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </motion.nav>

      <div className={`w-full pt-14 ${isHome ? "order-1" : "order-2"}`}>
        {/*
          Content panel: sits above the fixed background illustrations so text
          stays readable even when the keyboard/mouse peek out behind it.
        */}
        <div
          className={`glass mx-auto w-full max-w-6xl rounded-3xl px-6 pt-10 md:px-12 md:pt-14 ${
            isHome ? "pb-4 md:pb-6" : "pb-10 md:pb-14"
          }`}
        >
          {/*
            Keyed by pathname so the content re-mounts on every navigation
            and plays a soft fade + rise. Users who prefer reduced motion
            get the fade only (MotionConfig reducedMotion="user").
          */}
          <MotionConfig reducedMotion="user">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                opacity: { duration: 0.6, ease: "easeOut" },
              }}
            >
              {children}
            </motion.div>
          </MotionConfig>
        </div>
      </div>
    </div>
  );
}
