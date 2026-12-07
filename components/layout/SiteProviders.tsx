"use client";

import { MotionConfig, useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export function SiteProviders({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
  }

  return (
    <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 0.85 }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
}
