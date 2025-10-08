"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { GlowButton } from "@/components/ui/GlowButton";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { GradientText } from "@/components/ui/GradientText";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ClipboardList, Hammer, Handshake, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Blueprint",
    description:
      "30-min discovery call where we listen to your goals, map your processes, and identify quick wins you can implement this week.",
    timeline: "Week 1",
    color: "periwinkle",
    gradient: "from-periwinkle/20 to-periwinkle/5",
  },
  {
    number: "02",
    icon: Hammer,
    title: "Build",
    description:
      "We build your priority automations and dashboards. You approve the plan; we handle implementation end-to-end.",
    timeline: "Weeks 2-4",
    color: "sage",
    gradient: "from-sage/20 to-sage/5",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Partner",
    description:
      "Ongoing optimization, training, and growth support. We stay with you as your business scales.",
    timeline: "Ongoing",
    color: "teal",
    gradient: "from-teal/20 to-teal/5",
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <Section id="how-it-works" background="accent" className="relative overflow-hidden">
      {/* Enhanced Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-sage/8 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-periwinkle/8 rounded-full blur-3xl" />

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
            <div className="inline-flex items-center gap-2 bg-periwinkle/10 px-5 py-2 rounded-full mb-6 border border-periwinkle/20">
              <span className="text-sm font-semibold text-periwinkle uppercase tracking-wide">
                The Process
              </span>
            </div>
          </motion.div>

          <motion.h2 className="text-espresso mb-6" variants={fadeInUp}>
            From chaos to clarity in{" "}
            <GradientText gradient="periwinkle-sage">three steps</GradientText>
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-espresso/70 leading-relaxed font-light"
            variants={fadeInUp}
          >
            No month-long discovery phases. No confusing jargon. Just a clear path from
            where you are to where you want to be.
          </motion.p>
        </motion.div>

        {/* Premium Timeline Cards */}
        <motion.div
          className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            const colorMap = {
              periwinkle: "#B8A4E8",
              sage: "#6B9080",
              teal: "#7FA99B",
            };

            return (
              <React.Fragment key={index}>
                <motion.div className="relative" variants={fadeInUp}>
                  {/* Animated Connector Line (Desktop) */}
                  {index < steps.length - 1 && (
                    <motion.div
                      className="hidden md:block absolute top-24 left-full w-full h-0.5 bg-gradient-to-r from-sand via-sand/50 to-transparent -translate-y-1/2 z-0"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                      style={{ transformOrigin: "left" }}
                    >
                      <motion.div
                        className="absolute right-0 top-1/2 -translate-y-1/2"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <ArrowRight className="w-4 h-4 text-sand" />
                      </motion.div>
                    </motion.div>
                  )}

                  <PremiumCard hoverEffect="lift" gradient={false} className="h-full">
                    {/* Floating Step Number Badge */}
                    <motion.div
                      className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-periwinkle via-sage to-teal rounded-full flex items-center justify-center shadow-soft-xl border-4 border-white"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-white font-bold text-lg">
                        {step.number}
                      </span>
                    </motion.div>

                    {/* Icon with Gradient Background */}
                    <div className={`w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-soft`}>
                      <Icon
                        className="w-10 h-10"
                        style={{ color: colorMap[step.color as keyof typeof colorMap] }}
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-espresso mb-4">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-base text-espresso/70 mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Timeline Badge */}
                    <div className="inline-flex items-center gap-2 bg-blush px-4 py-2.5 rounded-full border border-sand/30">
                      <span className="text-xs font-medium text-mauve uppercase tracking-wider">
                        Timeline
                      </span>
                      <span className="text-sm font-bold text-espresso">
                        {step.timeline}
                      </span>
                    </div>

                    {/* Decorative Element */}
                    <div className="mt-6 pt-6 border-t border-sand/30">
                      <div
                        className={`h-1 bg-gradient-to-r ${step.gradient} rounded-full`}
                        style={{ width: `${(index + 1) * 30}%` }}
                      />
                    </div>
                  </PremiumCard>
                </motion.div>
              </React.Fragment>
            );
          })}
        </motion.div>

        {/* Premium CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="inline-flex flex-col items-center gap-4 bg-gradient-to-br from-white via-white to-sage/5 p-8 rounded-3xl border border-sage/20 shadow-soft-lg">
            <GlowButton href="/book-a-call" variant="primary" size="large" showArrow>
              Book your blueprint call
            </GlowButton>
            <p className="text-sm text-espresso/60">
              <span className="font-semibold text-sage">30 minutes.</span> Zero obligation. One clear next step.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
