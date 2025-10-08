"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary";
  size?: "default" | "large";
  showArrow?: boolean;
  className?: string;
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  children,
  onClick,
  href,
  variant = "primary",
  size = "default",
  showArrow = false,
  className,
}) => {
  const baseStyles = cn(
    "relative inline-flex items-center gap-2 font-medium rounded-full transition-all duration-300",
    "focus:outline-none focus:ring-2 focus:ring-offset-2",
    size === "large" ? "px-8 py-4 text-lg" : "px-6 py-3 text-base",
    className
  );

  const variantStyles = {
    primary: "bg-gradient-to-r from-periwinkle to-sage text-white focus:ring-periwinkle",
    secondary: "bg-gradient-to-r from-sage to-teal text-white focus:ring-sage",
  };

  const glowStyles = {
    primary: "0 10px 40px -10px rgba(184, 164, 232, 0.4), 0 0 0 1px rgba(184, 164, 232, 0.2)",
    secondary: "0 10px 40px -10px rgba(107, 144, 128, 0.4), 0 0 0 1px rgba(107, 144, 128, 0.2)",
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      onClick={onClick}
      className={cn(baseStyles, variantStyles[variant])}
      initial={{ scale: 1 }}
      whileHover={{
        scale: 1.02,
        boxShadow: glowStyles[variant],
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <motion.span
          initial={{ x: 0 }}
          whileHover={{ x: 4 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="relative z-10"
        >
          <ArrowRight className="w-5 h-5" />
        </motion.span>
      )}
    </Component>
  );
};
