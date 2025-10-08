"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: "lift" | "tilt" | "glow" | "none";
  gradient?: boolean;
}

export const PremiumCard: React.FC<PremiumCardProps> = ({
  children,
  className,
  hoverEffect = "lift",
  gradient = false,
}) => {
  const [tiltPosition, setTiltPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoverEffect !== "tilt") return;

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    setTiltPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setTiltPosition({ x: 0, y: 0 });
  };

  const getHoverAnimation = () => {
    switch (hoverEffect) {
      case "lift":
        return {
          y: -8,
          boxShadow: "0 20px 50px -12px rgba(0, 0, 0, 0.15), 0 30px 60px -10px rgba(184, 164, 232, 0.2)",
        };
      case "tilt":
        return {
          rotateY: tiltPosition.x / 20,
          rotateX: -tiltPosition.y / 20,
          scale: 1.02,
        };
      case "glow":
        return {
          boxShadow: "0 10px 40px -10px rgba(184, 164, 232, 0.4), 0 0 0 1px rgba(184, 164, 232, 0.3)",
        };
      default:
        return {};
    }
  };

  return (
    <motion.div
      className={cn(
        "relative rounded-3xl p-8 md:p-10 transition-all duration-300",
        gradient
          ? "bg-gradient-to-br from-white via-white to-blush/30"
          : "bg-white",
        "shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]",
        "border border-sand/20",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      whileHover={getHoverAnimation()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: hoverEffect === "tilt" ? "preserve-3d" : undefined,
        perspective: hoverEffect === "tilt" ? 1000 : undefined,
      }}
    >
      {children}
    </motion.div>
  );
};
