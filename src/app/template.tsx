"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

// Templates remount on every navigation, so this fade runs each time
// the page content changes.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
