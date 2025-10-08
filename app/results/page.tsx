"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { GradientText } from "@/components/ui/GradientText";
import { Button } from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import {
  TrendingUp,
  Clock,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  Quote,
  Zap,
  Target,
  DollarSign,
  BarChart3,
} from "lucide-react";

interface CaseStudy {
  id: number;
  client: string;
  industry: string;
  tagline: string;
  problem: string;
  solution: string;
  processSteps: {
    number: number;
    title: string;
    description: string;
  }[];
  keyInsight: string;
  results: {
    metric: string;
    value: string;
    icon: React.ElementType;
  }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  gradient: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    client: "Horizon Real Estate",
    industry: "Real Estate",
    tagline: "From 54-minute response times to under 2 minutes",
    problem:
      "Horizon Real Estate was losing high-intent leads to competitors. Their average lead response time was 54 minutes—an eternity in a market where speed wins deals. Manual follow-ups were inconsistent, and their CRM was cluttered with stale data.",
    solution:
      "We built an AI-powered lead response system that captures, enriches, and responds to leads within 2 minutes—24/7. The system automatically syncs with their CRM, scores leads, and routes hot prospects to the right agent instantly.",
    processSteps: [
      {
        number: 1,
        title: "Instant Lead Capture & Enrichment",
        description:
          "Connected all lead sources (website forms, Zillow, Realtor.com) to a central automation hub. Each lead is instantly enriched with property preferences, budget signals, and engagement history.",
      },
      {
        number: 2,
        title: "AI-Powered Qualification & Routing",
        description:
          "Built a lead scoring model that analyzes 12+ data points to identify hot prospects. High-scoring leads trigger immediate SMS and email with personalized property recommendations, while simultaneously notifying the best-matched agent.",
      },
    ],
    keyInsight:
      "The magic wasn't just speed—it was intelligent speed. By enriching leads with behavioral data and routing them to agents who'd closed similar profiles before, we doubled the connection rate AND the booking rate.",
    results: [
      {
        metric: "Response Time",
        value: "< 2 min",
        icon: Clock,
      },
      {
        metric: "Booking Rate",
        value: "+38%",
        icon: TrendingUp,
      },
      {
        metric: "Time Saved",
        value: "20 hrs/mo",
        icon: Zap,
      },
    ],
    testimonial: {
      quote:
        "Nexark cut our lead response time from 54 minutes to under 2 minutes. Our booking rate jumped 38% in the first month. The ROI was immediate—and it keeps compounding.",
      author: "Sarah Mitchell",
      role: "Team Lead, Horizon Real Estate",
    },
    gradient: "from-periwinkle via-sage to-teal",
  },
  {
    id: 2,
    client: "Wellness Studio Collective",
    industry: "Health & Wellness",
    tagline: "Turning trial bookings into recurring revenue on autopilot",
    problem:
      "Wellness Studio Collective had a steady stream of trial class bookings, but only 22% converted to memberships. Follow-ups were manual, inconsistent, and often too late. Their retention data was scattered across spreadsheets, making it impossible to identify at-risk members.",
    solution:
      "We engineered a retention automation system that nurtures trial members through personalized journeys, automatically flags at-risk accounts, and re-engages churned members with win-back sequences—all while centralizing data in a live dashboard.",
    processSteps: [
      {
        number: 1,
        title: "Automated Trial-to-Member Journey",
        description:
          "Created multi-touch nurture sequences triggered by trial bookings. Each sequence includes personalized class recommendations, social proof, limited-time offers, and SMS reminders—timed based on engagement signals.",
      },
      {
        number: 2,
        title: "Predictive Churn Detection & Win-Back",
        description:
          "Built a system that monitors attendance patterns, class preferences, and engagement metrics. When a member shows churn signals (missed classes, declining attendance), automated win-back campaigns deploy with personalized incentives.",
      },
    ],
    keyInsight:
      "The breakthrough was behavioral triggers. Instead of time-based campaigns, we shifted to engagement-based flows. When someone misses two classes in a row, they get a check-in SMS. When they attend three times in a week, they get a membership upsell. Context beats calendar.",
    results: [
      {
        metric: "Trial Conversion",
        value: "+52%",
        icon: Target,
      },
      {
        metric: "Member Retention",
        value: "+31%",
        icon: Users,
      },
      {
        metric: "Monthly Revenue",
        value: "+$18K",
        icon: DollarSign,
      },
    ],
    testimonial: {
      quote:
        "Before Nexark, we were losing members we didn't even know were at risk. Now we catch them before they churn, and our trial conversion rate has never been higher. It's like having a retention team working 24/7.",
      author: "Maya Chen",
      role: "Founder, Wellness Studio Collective",
    },
    gradient: "from-sage via-teal to-periwinkle",
  },
  {
    id: 3,
    client: "Summit Consulting Group",
    industry: "B2B Consulting",
    tagline: "From scattered outreach to predictable pipeline",
    problem:
      "Summit Consulting Group was running cold email campaigns, but results were inconsistent. Domains kept landing in spam, data was manually sourced, and there was no systematic way to track what worked. Their sales pipeline was unpredictable, and their team spent 15+ hours per week on manual outreach tasks.",
    solution:
      "We deployed an AI-driven cold email engine that handles list building, email enrichment, domain health monitoring, and multi-step nurture sequences. The system runs on autopilot, booking qualified meetings while keeping sender reputation pristine.",
    processSteps: [
      {
        number: 1,
        title: "ICP-Driven List Building & Enrichment",
        description:
          "Automated prospect discovery using LinkedIn Sales Navigator and SERP scraping, filtered by ICP criteria (industry, company size, role). Each lead is enriched with verified email, role, tech stack, and recent company news.",
      },
      {
        number: 2,
        title: "Health-First Email Delivery",
        description:
          "Implemented domain rotation, warm-up protocols, and SPF/DKIM/DMARC configuration across multiple sending domains. Real-time monitoring prevents spam flags, and A/B testing optimizes subject lines and CTAs.",
      },
    ],
    keyInsight:
      "Most cold email systems focus on volume. We focused on deliverability first, personalization second, and volume third. By warming domains properly and using AI to craft contextual openers (based on LinkedIn activity and company news), we tripled reply rates.",
    results: [
      {
        metric: "Reply Rate",
        value: "+210%",
        icon: BarChart3,
      },
      {
        metric: "Meetings Booked",
        value: "12-15/mo",
        icon: Target,
      },
      {
        metric: "Time Saved",
        value: "15 hrs/wk",
        icon: Clock,
      },
    ],
    testimonial: {
      quote:
        "We went from sporadic outreach to predictable pipeline. Nexark's system books us 12-15 qualified meetings every month, and we're spending zero time on manual prospecting. It's transformed how we grow.",
      author: "David Park",
      role: "Managing Partner, Summit Consulting Group",
    },
    gradient: "from-teal via-periwinkle to-sage",
  },
];

export default function ResultsPage() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  return (
    <main className="min-h-screen bg-cream">
      {/* Hero Section */}
      <Section background="gradient" className="pt-32 pb-20 relative overflow-hidden">
        {/* Dark Overlay for Better Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-transparent" />

        {/* Floating Orbs */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="container relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-white/30 shadow-soft-lg">
                <Star className="w-5 h-5 text-white fill-white" />
                <span className="text-sm font-bold text-white uppercase tracking-wide">
                  Real Results
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-white mb-8 text-5xl md:text-7xl font-bold leading-tight drop-shadow-lg"
              variants={fadeInUp}
              style={{ textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)" }}
            >
              Growth that{" "}
              <span className="italic font-serif">compounds</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-xl md:text-2xl text-white mb-12 leading-relaxed font-light max-w-3xl mx-auto drop-shadow-md"
              variants={fadeInUp}
              style={{ textShadow: "0 2px 10px rgba(0, 0, 0, 0.2)" }}
            >
              These aren't hypothetical outcomes. They're real businesses that
              automated their way to predictable, compounding growth.
            </motion.p>
          </motion.div>
        </div>

        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
              fill="#F8F7F4"
            />
          </svg>
        </div>
      </Section>

      {/* Case Studies Section */}
      <Section background="muted" className="py-20">
        <div className="container">
          <motion.div
            className="grid grid-cols-1 gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {caseStudies.map((study, index) => (
              <motion.div key={study.id} variants={fadeInUp}>
                <PremiumCard
                  hoverEffect="lift"
                  gradient={false}
                  className="overflow-hidden"
                >
                  {/* Header with Gradient */}
                  <div
                    className={`bg-gradient-to-br ${study.gradient} p-8 md:p-12 -m-6 mb-8`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <p className="text-sm text-white/80 uppercase tracking-wider font-semibold mb-2">
                          {study.industry}
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                          {study.client}
                        </h2>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-white fill-white"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xl md:text-2xl text-white/95 font-medium italic">
                      {study.tagline}
                    </p>
                  </div>

                  {/* Overview */}
                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div>
                      <h3 className="text-xl font-bold text-espresso mb-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-periwinkle/10 rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-periwinkle" />
                        </div>
                        The Problem
                      </h3>
                      <p className="text-espresso/70 leading-relaxed">
                        {study.problem}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-espresso mb-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-sage/10 rounded-lg flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5 text-sage" />
                        </div>
                        The Solution
                      </h3>
                      <p className="text-espresso/70 leading-relaxed">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  {/* Process Steps */}
                  <div className="mb-12">
                    <h3 className="text-2xl font-bold text-espresso mb-8 text-center">
                      How We Did It
                    </h3>
                    <div className="grid md:grid-cols-2 gap-8">
                      {study.processSteps.map((step) => (
                        <motion.div
                          key={step.number}
                          className="relative"
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="absolute -left-4 -top-4 w-16 h-16 bg-gradient-to-br from-periwinkle to-sage rounded-2xl flex items-center justify-center shadow-soft-lg">
                            <span className="text-3xl font-bold text-white">
                              {step.number}
                            </span>
                          </div>
                          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 pt-10 border border-sand/30 h-full">
                            <h4 className="text-lg font-bold text-espresso mb-3">
                              {step.title}
                            </h4>
                            <p className="text-espresso/70 leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Key Insight */}
                  <motion.div
                    className="bg-gradient-to-br from-sage/10 to-teal/10 rounded-2xl p-8 md:p-10 border border-sage/20 mb-12 relative overflow-hidden"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-sage/10 to-transparent rounded-full blur-3xl" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                        <Zap className="w-8 h-8 text-sage" />
                        <h3 className="text-2xl font-bold text-espresso">
                          The Key
                        </h3>
                      </div>
                      <p className="text-lg text-espresso/80 leading-relaxed italic">
                        {study.keyInsight}
                      </p>
                    </div>
                  </motion.div>

                  {/* Results */}
                  <div className="mb-12">
                    <h3 className="text-2xl font-bold text-espresso mb-8 text-center">
                      The Results
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {study.results.map((result, idx) => {
                        const Icon = result.icon;
                        return (
                          <motion.div
                            key={idx}
                            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center border border-sand/20"
                            whileHover={{ y: -4, scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="flex justify-center mb-4">
                              <div className="w-16 h-16 bg-gradient-to-br from-periwinkle/20 to-sage/20 rounded-xl flex items-center justify-center">
                                <Icon className="w-8 h-8 text-sage" />
                              </div>
                            </div>
                            <div className="text-4xl md:text-5xl font-bold text-espresso mb-2">
                              {result.value}
                            </div>
                            <p className="text-sm text-espresso/60 uppercase tracking-wider font-semibold">
                              {result.metric}
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div className="relative">
                    <motion.div
                      className="absolute -top-6 left-8 w-14 h-14 bg-gradient-to-br from-periwinkle to-sage rounded-full flex items-center justify-center shadow-soft-lg"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      <Quote className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="bg-gradient-to-br from-white/80 to-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-10 pt-12 border border-sand/20">
                      <blockquote className="text-lg md:text-xl text-espresso/90 font-medium leading-relaxed mb-6 italic">
                        &ldquo;{study.testimonial.quote}&rdquo;
                      </blockquote>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-periwinkle to-sage rounded-full flex items-center justify-center shadow-soft">
                          <span className="text-white font-bold text-lg">
                            {study.testimonial.author
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-espresso">
                            {study.testimonial.author}
                          </p>
                          <p className="text-sm text-espresso/60">
                            {study.testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </PremiumCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="gradient" className="py-24 relative overflow-hidden">
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <div className="container relative z-10">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-white mb-6 text-4xl md:text-5xl font-bold">
              Ready to write your own success story?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed font-light">
              Let's talk about where your business is now—and where it could be
              in 30 days.
            </p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button href="/book-a-call" size="lg" className="shadow-soft-xl">
                Book your discovery call
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>

            <p className="text-sm text-white/70 mt-6">
              30 minutes • No pressure • Just clarity
            </p>
          </motion.div>
        </div>
      </Section>
    </main>
  );
}
