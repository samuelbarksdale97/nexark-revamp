"use client";

import React from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { GradientText } from "@/components/ui/GradientText";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Magnet, ClockIcon, LayoutDashboard, CheckCircle2 } from "lucide-react";

const outcomes = [
  {
    icon: Magnet,
    title: "More Leads, Less Chasing",
    description:
      "Capture every lead instantly. Route automatically. Follow up in seconds with SMS & email.",
    gradient: "from-periwinkle via-periwinkle/80 to-sage",
    accentColor: "periwinkle",
    benefits: [
      "Web form → CRM in real-time",
      "Missed-call text back within 60 seconds",
      "Lead scoring + intelligent routing",
    ],
  },
  {
    icon: ClockIcon,
    title: "Hours Back Weekly",
    description:
      "Automate the repetitive tasks that drain your team. Spend time on what matters.",
    gradient: "from-sage via-sage/80 to-teal",
    accentColor: "sage",
    benefits: [
      "20+ hours reclaimed per month",
      "Client intake → automatic task creation",
      "Eliminate copy-paste busywork",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Transparency at Your Fingertips",
    description:
      "Simple dashboards show what's working, what's stuck, and where to focus.",
    gradient: "from-teal via-teal/80 to-periwinkle",
    accentColor: "teal",
    benefits: [
      "Real-time pipeline visibility",
      "Automated exception alerts",
      "Weekly performance snapshots",
    ],
  },
];

export const Promise: React.FC = () => {
  return (
    <Section background="default" className="relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-gradient-to-br from-periwinkle/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-teal/5 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10">
        {/* Premium Header */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-20"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp}>
            <div className="inline-flex items-center gap-2 bg-sage/10 px-5 py-2 rounded-full mb-6 border border-sage/20">
              <span className="text-sm font-semibold text-sage uppercase tracking-wide">
                What You Get
              </span>
            </div>
          </motion.div>

          <motion.h2 className="text-espresso mb-6" variants={fadeInUp}>
            We build automations that{" "}
            <GradientText gradient="sage-teal">actually work</GradientText>—
            <br />
            for your business, with your tools
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl text-espresso/70 leading-relaxed font-light"
            variants={fadeInUp}
          >
            No rip-and-replace. No six-month implementations. Just simple, reliable systems
            that deliver results in days, not months.
          </motion.p>
        </motion.div>

        {/* Premium Outcome Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <motion.div key={index} variants={fadeInUp}>
                <PremiumCard hoverEffect="glow" gradient={false} className="h-full">
                  {/* Gradient Icon Container */}
                  <motion.div
                    className={`w-20 h-20 bg-gradient-to-br ${outcome.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-soft-lg`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-espresso mb-4">
                    {outcome.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-espresso/70 mb-6 leading-relaxed">
                    {outcome.description}
                  </p>

                  {/* Benefits List with Premium Styling */}
                  <div className="pt-6 border-t border-sand/30">
                    <ul className="space-y-3">
                      {outcome.benefits.map((benefit, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start gap-3"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: i * 0.1 }}
                        >
                          <CheckCircle2
                            className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                              outcome.accentColor === "periwinkle"
                                ? "text-periwinkle"
                                : outcome.accentColor === "sage"
                                ? "text-sage"
                                : "text-teal"
                            }`}
                          />
                          <span className="text-sm text-espresso/80 leading-relaxed">
                            {benefit}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Decorative Bottom Gradient */}
                  <div className="mt-6">
                    <div
                      className={`h-1 bg-gradient-to-r ${outcome.gradient} rounded-full opacity-30`}
                    />
                  </div>
                </PremiumCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-gradient-to-br from-white via-white to-periwinkle/5 backdrop-blur-sm rounded-3xl p-8 border border-periwinkle/20 shadow-soft-lg">
            <p className="text-lg text-espresso/80">
              <span className="font-semibold text-periwinkle">Built for your reality:</span>{" "}
              We work with the tools you already use—no forced migrations, no vendor lock-in.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};
