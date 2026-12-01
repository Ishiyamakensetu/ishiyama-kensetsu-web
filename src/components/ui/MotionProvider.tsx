"use client";

import { MotionConfig } from "framer-motion";

// 端末で「視差効果を減らす」が設定されていれば、framer-motion の動きを止める
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
