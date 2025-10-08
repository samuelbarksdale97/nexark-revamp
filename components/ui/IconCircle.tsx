"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface IconCircleProps {
  icon: LucideIcon;
  gradient?: "periwinkle" | "sage" | "teal" | "blush";
  size?: "default" | "large";
  className?: string;
}

export const IconCircle: React.FC<IconCircleProps> = ({
  icon: Icon,
  gradient = "periwinkle",
  size = "default",
  className,
}) => {
  const sizeStyles = {
    default: "w-16 h-16",
    large: "w-20 h-20",
  };

  const iconSizeStyles = {
    default: "w-8 h-8",
    large: "w-10 h-10",
  };

  const gradientStyles = {
    periwinkle: "bg-gradient-to-br from-periwinkle/20 to-periwinkle/5",
    sage: "bg-gradient-to-br from-sage/20 to-sage/5",
    teal: "bg-gradient-to-br from-teal/20 to-teal/5",
    blush: "bg-gradient-to-br from-blush to-blush/30",
  };

  const iconColorStyles = {
    periwinkle: "text-periwinkle",
    sage: "text-sage",
    teal: "text-teal",
    blush: "text-terracotta",
  };

  return (
    <motion.div
      className={cn(
        "rounded-full flex items-center justify-center",
        "border border-sand/30",
        sizeStyles[size],
        gradientStyles[gradient],
        className
      )}
      initial={{ scale: 0, rotate: -180 }}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15,
        delay: 0.2,
      }}
      whileHover={{
        scale: 1.1,
        rotate: 5,
        transition: { duration: 0.3 },
      }}
    >
      <Icon className={cn(iconSizeStyles[size], iconColorStyles[gradient])} />
    </motion.div>
  );
};
