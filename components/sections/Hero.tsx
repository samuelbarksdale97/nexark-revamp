"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlowButton } from "@/components/ui/GlowButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GradientText } from "@/components/ui/GradientText";
import { Sparkles, TrendingUp, Clock, Zap } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream">
      {/* Subtle Vertical Lines Decoration (inspired by reference) */}
      <div className="absolute top-0 left-0 right-0 h-48 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 flex gap-4">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="w-px bg-gradient-to-b from-periwinkle/30 via-periwinkle/10 to-transparent"
              style={{ height: `${120 + i * 10}px` }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.05 }}
            />
          ))}
        </div>
      </div>

      {/* Subtle gradient orbs - much more minimal */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-periwinkle/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container relative z-10 px-6 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-6xl mx-auto">
          {/* Centered Content - Typography Focus */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="text-center"
          >
            {/* Large Headline - Minimalist Typography */}
            <motion.h1
              className="text-espresso mb-12 leading-[1.08] tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              style={{
                fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                fontWeight: 500,
              }}
            >
              The AI growth partner for
              <br />
              <span className="font-normal">fast-moving</span>{" "}
              <GradientText gradient="periwinkle-sage" animate={false}>
                SMBs
              </GradientText>
              .
            </motion.h1>

            {/* CTAs - Clean & Simple */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.a
                href="/book-a-call"
                className="inline-flex items-center justify-center px-8 py-4 bg-espresso text-cream rounded-full font-semibold text-lg hover:bg-espresso/90 transition-all duration-300 shadow-soft hover:shadow-soft-lg"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Let&apos;s talk
              </motion.a>
            </motion.div>

            {/* Trust Indicators - Simplified */}
            <motion.div
              className="pt-12 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <p className="text-sm text-espresso/50 mb-8 font-medium uppercase tracking-wider">
                Trusted by growing businesses
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <div className="text-4xl font-bold text-espresso mb-2">
                    <AnimatedCounter value={38} prefix="+" suffix="%" />
                  </div>
                  <div className="text-sm text-espresso/60">avg booking rate lift</div>
                </motion.div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                >
                  <div className="text-4xl font-bold text-espresso mb-2">
                    <AnimatedCounter value={20} />
                    <span className="text-2xl font-normal text-espresso/70"> hrs</span>
                  </div>
                  <div className="text-sm text-espresso/60">saved per month</div>
                </motion.div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                >
                  <div className="text-4xl font-bold text-espresso mb-2">
                    &lt;<AnimatedCounter value={2} />
                    <span className="text-2xl font-normal text-espresso/70"> min</span>
                  </div>
                  <div className="text-sm text-espresso/60">avg lead response</div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator with Bounce */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.6 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.2 }}
      >
        <div className="w-7 h-11 border-2 border-periwinkle/50 rounded-full flex justify-center p-2">
          <motion.div
            className="w-2 h-3 bg-periwinkle/70 rounded-full"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};
