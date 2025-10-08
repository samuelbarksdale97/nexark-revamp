"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlowButton } from "@/components/ui/GlowButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GradientText } from "@/components/ui/GradientText";
import { Sparkles, TrendingUp, Clock, Zap } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-blush/30 to-periwinkle/5">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-periwinkle/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/4 -right-40 w-[700px] h-[700px] bg-sage/15 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -30, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-40 left-1/3 w-[500px] h-[500px] bg-blush/40 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container relative z-10 px-6 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="text-center lg:text-left"
          >
            {/* Premium Badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-soft mb-8 border border-periwinkle/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="w-5 h-5 text-periwinkle" />
              <span className="text-sm font-semibold text-espresso">
                AI + Automation + Growth
              </span>
            </motion.div>

            {/* Large Headline with Text Reveal */}
            <motion.h1
              className="text-espresso mb-8 text-balance leading-[1.1]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            >
              Growth, Results,
              <br />
              and peace of mind
              <br />
              <GradientText gradient="periwinkle-sage" animate={false}>
                —delivered.
              </GradientText>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-xl md:text-2xl text-espresso/70 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Simple, reliable AI automations and growth systems for SMBs that drive real results—without the complexity.
            </motion.p>

            {/* CTAs with Glow */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <GlowButton
                href="/book-a-call"
                variant="primary"
                size="large"
                showArrow
              >
                Let&apos;s talk
              </GlowButton>
              <GlowButton
                href="#how-it-works"
                variant="secondary"
                size="large"
              >
                See how it works
              </GlowButton>
            </motion.div>

            {/* Trust Indicators with Animated Counters */}
            <motion.div
              className="pt-8 border-t border-espresso/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-sm text-espresso/60 mb-6 font-medium uppercase tracking-wider">
                Trusted by growing businesses
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <motion.div
                  className="flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-sand/20"
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sage/20 to-sage/5 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-sage" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-espresso">
                      <AnimatedCounter value={38} prefix="+" suffix="%" />
                    </div>
                    <div className="text-xs text-espresso/60">booking rate</div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-sand/20"
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal/20 to-teal/5 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-teal" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-espresso">
                      <AnimatedCounter value={20} />
                      <span className="text-base font-normal text-espresso/70"> hrs/mo</span>
                    </div>
                    <div className="text-xs text-espresso/60">time saved</div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-sand/20"
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-periwinkle/20 to-periwinkle/5 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-periwinkle" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl font-bold text-espresso">
                      &lt;<AnimatedCounter value={2} /> min
                    </div>
                    <div className="text-xs text-espresso/60">avg response</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: 3D Dashboard Visual with Glassmorphism */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: 30, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ perspective: 1000 }}
          >
            <div className="relative max-w-xl mx-auto">
              {/* Main Dashboard Mock with 3D Transform */}
              <motion.div
                className="relative bg-gradient-to-br from-white/95 via-white/90 to-blush/20 rounded-3xl shadow-soft-xl p-10 backdrop-blur-md border border-white/60"
                whileHover={{
                  rotateY: 5,
                  rotateX: 2,
                  scale: 1.02,
                }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="space-y-5">
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between mb-8">
                    <motion.div
                      className="h-4 w-32 bg-gradient-to-r from-periwinkle/30 to-sage/30 rounded-full"
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <div className="flex gap-2">
                      <div className="h-3 w-3 rounded-full bg-periwinkle/50" />
                      <div className="h-3 w-3 rounded-full bg-sage/50" />
                      <div className="h-3 w-3 rounded-full bg-teal/50" />
                    </div>
                  </div>

                  {/* Metric Cards with Stagger */}
                  {[
                    { color: "#B8A4E8", name: "periwinkle", delay: 0.6 },
                    { color: "#6B9080", name: "sage", delay: 0.7 },
                    { color: "#7FA99B", name: "teal", delay: 0.8 },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-soft-lg transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{ duration: 0.5, delay: item.delay }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${item.color}30, ${item.color}10)`,
                          }}
                        >
                          <div
                            className="w-7 h-7 rounded-lg opacity-70"
                            style={{
                              background: `linear-gradient(135deg, ${item.color}, ${item.color}80)`,
                            }}
                          />
                        </div>
                        <div className="flex-1 space-y-2">
                          <motion.div
                            className="h-3 bg-espresso/10 rounded-full"
                            style={{ width: `${70 + i * 10}%` }}
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2 + i, repeat: Infinity }}
                          />
                          <motion.div
                            className="h-2.5 bg-espresso/5 rounded-full"
                            style={{ width: `${50 + i * 5}%` }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Floating Badges with Improved Animation */}
              <motion.div
                className="absolute -top-8 -right-8 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-soft-xl border border-periwinkle/20"
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-periwinkle" />
                  <span className="text-base font-bold text-periwinkle">Automated</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-8 -left-8 bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-soft-xl border border-sage/20"
                animate={{
                  y: [0, 12, 0],
                  rotate: [0, -2, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.1, rotate: -5 }}
              >
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-sage" />
                  <span className="text-base font-bold text-sage">Growing</span>
                </div>
              </motion.div>
            </div>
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
