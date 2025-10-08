"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  gradient?: "periwinkle-sage" | "sage-teal" | "teal-periwinkle";
  className?: string;
  animate?: boolean;
}

export const GradientText: React.FC<GradientTextProps> = ({
  children,
  gradient = "periwinkle-sage",
  className,
  animate = true,
}) => {
  const gradientStyles = {
    "periwinkle-sage": "from-periwinkle via-sage to-teal",
    "sage-teal": "from-sage via-teal to-periwinkle",
    "teal-periwinkle": "from-teal via-periwinkle to-sage",
  };

  if (animate) {
    return (
      <motion.span
        className={cn(
          "bg-gradient-to-r bg-clip-text text-transparent",
          gradientStyles[gradient],
          className
        )}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        {children}
      </motion.span>
    );
  }

  return (
    <span
      className={cn(
        "bg-gradient-to-r bg-clip-text text-transparent",
        gradientStyles[gradient],
        className
      )}
    >
      {children}
    </span>
  );
};
