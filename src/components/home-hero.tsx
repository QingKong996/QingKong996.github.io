"use client";

import { useRef } from "react";
import { useLocale } from "next-intl";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { LOCALE_META, type Locale } from "@/i18n/config";
import { EASE_APPLE, SCROLL_SPRING } from "./motion";

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const locale = useLocale() as Locale;
  const meta = LOCALE_META[locale];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const contentY = useTransform(smoothProgress, [0, 1], [0, -64]);
  const contentScale = useTransform(smoothProgress, [0, 1], [1, 0.96]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.78], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-5xl flex-col items-center justify-center px-6 text-center sm:px-8"
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { y: contentY, scale: contentScale, opacity: contentOpacity }
        }
        className="-mt-8 will-change-transform"
      >
        <motion.h1
          initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE_APPLE }}
          className="font-serif text-5xl font-semibold tracking-[-0.02em] text-foreground sm:text-6xl md:text-[72px] md:leading-[1.08]"
        >
          {meta.brandName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.12, ease: EASE_APPLE }}
          className="mx-auto mt-5 max-w-xl text-lg font-normal leading-relaxed tracking-[-0.01em] text-muted sm:text-xl md:text-[22px]"
        >
          {meta.role}
        </motion.p>
      </motion.div>
    </section>
  );
}
