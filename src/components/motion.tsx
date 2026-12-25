"use client";

import { useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export const EASE_APPLE = [0.16, 1, 0.3, 1] as const;

export const SCROLL_SPRING = {
  stiffness: 260,
  damping: 30,
  mass: 0.35,
} as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  blur?: boolean;
  immediate?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  duration = 0.72,
  blur = false,
  immediate = false,
}: RevealProps) {
  const initial = {
    opacity: 0,
    y,
    ...(blur ? { filter: "blur(6px)" } : {}),
  };

  const target = {
    opacity: 1,
    y: 0,
    ...(blur ? { filter: "blur(0px)" } : {}),
  };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={{ duration, delay, ease: EASE_APPLE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE_APPLE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealLine({
  className = "",
  delay = 0,
  immediate = false,
}: {
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  if (immediate) {
    return (
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay, ease: EASE_APPLE }}
        className={`h-px origin-left bg-border ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, delay, ease: EASE_APPLE }}
      className={`h-px origin-left bg-border ${className}`}
    />
  );
}

interface ScrollRiseProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  scaleFrom?: number;
}

export function ScrollRise({
  children,
  className,
  distance = 36,
  scaleFrom = 0.975,
}: ScrollRiseProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 62%"],
  });

  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smooth, [0, 1], [distance, 0]);
  const scale = useTransform(smooth, [0, 1], [scaleFrom, 1]);
  const opacity = useTransform(smooth, [0, 0.85, 1], [0, 1, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReduced ? undefined : { y, scale, opacity }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
