"use client";

import React from "react";
import { motion } from "framer-motion";

interface ScrollSectionBandProps {
  children: React.ReactNode;
  direction?: "left" | "right";
  className?: string;
}

/**
 * Slides an entire page section smoothly from the left or right
 * every time it enters the viewport. Uses mobile-safe horizontal offset.
 */
export const ScrollSectionBand: React.FC<ScrollSectionBandProps> = ({
  children,
  direction = "left",
  className = "",
}) => {
  const startX = direction === "left" ? -48 : 48;

  return (
    <motion.div
      initial={{ opacity: 0, x: startX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.05 }}
      transition={{
        type: "spring",
        stiffness: 85,
        damping: 19,
        mass: 0.85,
      }}
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface ScrollWordsProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}

/**
 * Animates each word on every scroll into view, sequenced after
 * the parent section lands on screen.
 */
export const ScrollWords: React.FC<ScrollWordsProps> = ({
  text,
  className = "",
  wordClassName = "",
  delay = 0.22,
}) => {
  const words = text.split(" ");

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
            delayChildren: delay,
          },
        },
      }}
      className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          variants={{
            hidden: { opacity: 0, y: 16, filter: "blur(2px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                type: "spring",
                stiffness: 130,
                damping: 16,
              },
            },
          }}
          className={`inline-block ${wordClassName}`}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

interface ScrollSlideProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}

/**
 * Smooth directional slide-in that replays on every scroll into view.
 */
export const ScrollSlide: React.FC<ScrollSlideProps> = ({
  children,
  direction = "up",
  delay = 0.18,
  className = "",
}) => {
  const initialOffset =
    direction === "left"
      ? { x: -28, y: 0 }
      : direction === "right"
      ? { x: 28, y: 0 }
      : { x: 0, y: 20 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 18,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
