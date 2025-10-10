import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  background?: "default" | "muted" | "accent" | "gradient";
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  containerClassName,
  id,
  background = "default",
}) => {
  const backgrounds = {
    default: "bg-cream",
    muted: "bg-blush",
    accent: "bg-white",
    gradient: "bg-gradient-to-br from-periwinkle via-sage to-teal",
  };

  return (
    <section id={id} className={cn("section", backgrounds[background], className)}>
      <div className={cn("container", containerClassName)}>{children}</div>
    </section>
  );
};
