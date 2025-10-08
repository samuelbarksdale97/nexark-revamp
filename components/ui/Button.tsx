"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface BaseButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  className?: string;
}

interface ButtonAsButton extends BaseButtonProps {
  href?: never;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

interface ButtonAsLink extends BaseButtonProps {
  href: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = ({
  variant = "primary",
  size = "md",
  showArrow = false,
  href,
  className,
  children,
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-periwinkle text-white hover:opacity-90 shadow-lg hover:shadow-xl focus-visible:ring-periwinkle",
    secondary:
      "bg-sage text-white hover:opacity-90 shadow-lg hover:shadow-xl focus-visible:ring-sage",
    outline:
      "border-2 border-periwinkle text-periwinkle hover:bg-periwinkle hover:text-white focus-visible:ring-periwinkle",
    ghost: "text-espresso hover:bg-blush focus-visible:ring-periwinkle",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    const linkProps = props as Omit<ButtonAsLink, keyof BaseButtonProps | 'children' | 'href'>;
    return (
      <a
        href={href}
        className={classes}
        {...linkProps}
      >
        {children}
        {showArrow && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
      </a>
    );
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...(props as Omit<ButtonAsButton, keyof BaseButtonProps | 'children'>)}
    >
      {children}
      {showArrow && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
    </motion.button>
  );
};
