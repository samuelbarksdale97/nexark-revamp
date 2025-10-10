// Premium animation variants for Framer Motion
import { Variants } from "framer-motion";

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const scaleOnHover: Variants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

export const glowEffect: Variants = {
  rest: {
    boxShadow: "0 10px 40px -10px rgba(184, 164, 232, 0.2)",
  },
  hover: {
    boxShadow: "0 20px 60px -10px rgba(184, 164, 232, 0.4), 0 0 0 1px rgba(184, 164, 232, 0.2)",
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

// 3D Tilt effect
export const tilt3D = (x: number, y: number, intensity: number = 20) => ({
  rotateY: x / intensity,
  rotateX: -y / intensity,
  transition: {
    type: "spring" as const,
    stiffness: 300,
    damping: 20,
  },
});

// Number counter animation
export const counterAnimation: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

// Pulse animation for badges
export const pulseAnimation = {
  scale: [1, 1.05, 1],
  opacity: [1, 0.9, 1],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut",
  },
};

// Slide and fade for sections
export const slideInSection: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.65, 0.05, 0.36, 1] as const,
    },
  },
};
