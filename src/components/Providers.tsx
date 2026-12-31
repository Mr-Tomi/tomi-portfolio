"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Anyone with Reduce Motion on gets fades instead of moves, across the whole site.
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
