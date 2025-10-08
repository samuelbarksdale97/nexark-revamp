"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { IconCircle } from "@/components/ui/IconCircle";
import { GradientText } from "@/components/ui/GradientText";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { AlertCircle, Clock, BarChart } from "lucide-react";

const problems = [
  {
    icon: AlertCircle,
    gradient: "periwinkle" as const,
    title: "Fragmented Tools",
    description:
      "Switching between 7 different apps just to follow up on one lead. Every tool promised to integrate—but nothing talks to each other.",
  },
  {
    icon: Clock,
    gradient: "teal" as const,
    title: "Manual Busywork",
    description:
      "Copying data from forms into spreadsheets. Sending the same follow-up emails. Chasing down tasks that should have been automatic.",
  },
  {
    icon: BarChart,
    gradient: "sage" as const,
    title: "Flying Blind",
    description:
      "You know revenue is up—but why? Which marketing channel is working? How many leads fell through the cracks last week?",
  },
];

export const Problem: React.FC = () => {
  return (
    <Section background="muted" className="relative overflow-hidden">
      {/* Enhanced Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-periwinkle/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-sage/8 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10">
        {/* Premium Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 bg-terracotta/10 px-5 py-2 rounded-full mb-6 border border-terracotta/20">
              <span className="text-sm font-semibold text-terracotta uppercase tracking-wide">
                The Reality
              </span>
            </div>
          </motion.div>

          <motion.h2
            className="text-espresso mb-6"
            variants={fadeInUp}
          >
            You&apos;re juggling <GradientText gradient="periwinkle-sage">too much</GradientText>
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-espresso/70 leading-relaxed font-light"
            variants={fadeInUp}
          >
            Too many tools. Slow follow-up. Tasks that slip through the cracks.
            <br />
            <span className="text-sage font-medium">
              You know there&apos;s a better way—but who has time to figure it out?
            </span>
          </motion.p>
        </motion.div>

        {/* Premium Problem Cards with Stagger Animation */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div key={index} variants={fadeInUp}>
                <PremiumCard
                  hoverEffect="lift"
                  gradient={false}
                  className="h-full"
                >
                  {/* Icon with Animation */}
                  <div className="mb-6">
                    <IconCircle
                      icon={Icon}
                      gradient={problem.gradient}
                      size="large"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-espresso mb-4">
                    {problem.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-espresso/70 leading-relaxed">
                    {problem.description}
                  </p>

                  {/* Decorative Element */}
                  <div className="mt-6 pt-6 border-t border-sand/30">
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-12 bg-gradient-to-r from-periwinkle/40 to-transparent rounded-full" />
                      <div className="h-1 w-8 bg-gradient-to-r from-sage/40 to-transparent rounded-full" />
                      <div className="h-1 w-4 bg-gradient-to-r from-teal/40 to-transparent rounded-full" />
                    </div>
                  </div>
                </PremiumCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Emphasis */}
        <motion.div
          className="text-center mt-16 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-sand/30 shadow-soft">
            <p className="text-lg text-espresso/80 italic">
              Sound familiar? <span className="font-semibold text-sage not-italic">You&apos;re not alone.</span> Most growing businesses face these exact challenges.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
