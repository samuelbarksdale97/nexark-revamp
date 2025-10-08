"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GradientText } from "@/components/ui/GradientText";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Quote, TrendingUp, Clock, Zap, Star } from "lucide-react";

const metrics = [
  {
    icon: TrendingUp,
    value: 38,
    suffix: "%",
    prefix: "+",
    label: "Booking rate increase",
    color: "sage",
    gradient: "from-sage/20 to-sage/5",
  },
  {
    icon: Clock,
    value: 20,
    suffix: " hrs/mo",
    prefix: "",
    label: "Time saved per team",
    color: "teal",
    gradient: "from-teal/20 to-teal/5",
  },
  {
    icon: Zap,
    value: 2,
    suffix: " min",
    prefix: "<",
    label: "Avg lead response time",
    color: "periwinkle",
    gradient: "from-periwinkle/20 to-periwinkle/5",
  },
];

const tools = [
  "n8n",
  "Make",
  "HubSpot",
  "ClickUp",
  "Airtable",
  "Gmail",
  "Google Sheets",
  "ChatGPT",
];

export const Proof: React.FC = () => {
  return (
    <Section background="muted" className="relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-periwinkle/8 to-transparent rounded-full blur-3xl" />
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
            <div className="inline-flex items-center gap-2 bg-sage/10 px-5 py-2 rounded-full mb-6 border border-sage/20">
              <Star className="w-4 h-4 text-sage fill-sage" />
              <span className="text-sm font-semibold text-sage uppercase tracking-wide">
                Proven Results
              </span>
            </div>
          </motion.div>

          <motion.h2 className="text-espresso mb-6" variants={fadeInUp}>
            Real results for{" "}
            <GradientText gradient="sage-teal">real businesses</GradientText>
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-espresso/70 leading-relaxed font-light"
            variants={fadeInUp}
          >
            These aren&apos;t vanity metrics. They&apos;re outcomes that change how businesses grow.
          </motion.p>
        </motion.div>

        {/* Premium Featured Testimonial */}
        <motion.div
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <PremiumCard hoverEffect="tilt" gradient={true} className="relative">
            {/* Floating Quote Icon */}
            <motion.div
              className="absolute -top-6 left-10 w-16 h-16 bg-gradient-to-br from-periwinkle to-sage rounded-full flex items-center justify-center shadow-soft-xl"
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ duration: 0.3 }}
            >
              <Quote className="w-8 h-8 text-white" />
            </motion.div>

            {/* 5-Star Rating */}
            <div className="flex gap-1 mb-6 mt-4">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  <Star className="w-6 h-6 text-periwinkle fill-periwinkle" />
                </motion.div>
              ))}
            </div>

            {/* Testimonial Text */}
            <blockquote className="text-xl md:text-2xl text-espresso font-medium leading-relaxed mb-8">
              &ldquo;Nexark cut our lead response time from 54 minutes to under 2 minutes. Our
              booking rate jumped 38% in the first month. The ROI was immediate—and it keeps
              compounding.&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4 pt-6 border-t border-sand/30">
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-periwinkle to-sage rounded-full flex items-center justify-center shadow-soft"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-white font-bold text-xl">SM</span>
              </motion.div>

              <div>
                <p className="font-bold text-espresso text-lg">Sarah Mitchell</p>
                <p className="text-sm text-espresso/60">Team Lead, Horizon Real Estate</p>
              </div>
            </div>
          </PremiumCard>
        </motion.div>

        {/* Premium Metrics Grid with Animated Counters */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            const colorMap = {
              sage: "#6B9080",
              teal: "#7FA99B",
              periwinkle: "#B8A4E8",
            };

            return (
              <motion.div key={index} variants={fadeInUp}>
                <PremiumCard hoverEffect="lift" gradient={false} className="text-center">
                  {/* Icon */}
                  <div className="flex justify-center mb-6">
                    <div
                      className={`w-20 h-20 bg-gradient-to-br ${metric.gradient} rounded-2xl flex items-center justify-center shadow-soft`}
                    >
                      <Icon
                        className="w-10 h-10"
                        style={{ color: colorMap[metric.color as keyof typeof colorMap] }}
                      />
                    </div>
                  </div>

                  {/* Animated Counter */}
                  <div className="text-5xl font-bold text-espresso mb-4">
                    <AnimatedCounter
                      value={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                      duration={2.5}
                    />
                  </div>

                  {/* Label */}
                  <p className="text-sm text-espresso/70 uppercase tracking-wider font-medium">
                    {metric.label}
                  </p>

                  {/* Decorative Bar */}
                  <div className="mt-6">
                    <div
                      className={`h-1 bg-gradient-to-r ${metric.gradient} rounded-full mx-auto`}
                      style={{ width: "60%" }}
                    />
                  </div>
                </PremiumCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Premium Tool Badges */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="text-sm text-espresso/60 uppercase tracking-wider font-semibold mb-8">
            Trusted Integrations
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-8">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-xl border border-sand/30 text-sm font-semibold text-espresso shadow-soft hover:shadow-soft-lg hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -2 }}
              >
                {tool}
              </motion.div>
            ))}
          </div>

          <motion.div
            className="max-w-2xl mx-auto bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-sand/30"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-base text-espresso/80">
              <span className="font-semibold text-sage">We work with your existing tools</span>—no forced migrations, no vendor lock-in, no disruption to your workflow.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
};
