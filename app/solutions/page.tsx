"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { GradientText } from "@/components/ui/GradientText";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import {
  Mail,
  Instagram,
  FileText,
  Magnet,
  PhoneCall,
  Bot,
  GitBranch,
  FileSignature,
  UserPlus,
  Cog,
  DollarSign,
  Star,
  RefreshCw,
  BarChart3,
  AlertTriangle,
  Package,
  X,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Solution {
  id: number;
  category: string;
  icon: LucideIcon;
  title: string;
  tagline: string;
  outcome: string;
  steps: string[];
  kpiTypes: string[];
  stack: string[];
  gradient: string;
  iconColor: string;
}

const solutions: Solution[] = [
  {
    id: 1,
    category: "Marketing & Outbound",
    icon: Mail,
    title: "AI Cold-Email Engine",
    tagline: "Value-Led Outbound",
    outcome: "Book qualified meetings predictably from curated lists; keep domains healthy.",
    steps: [
      "Build ICP → curated list (LinkedIn/SERP) → enrich (role, email)",
      "Warm sending domains; rotate inboxes; configure SPF/DKIM/DMARC",
      "Draft 8–12 step sequence (value-first, 2–3 assets)",
      "Set reply detection → CRM + calendar routing",
      "Dashboard for opens/replies/bookings + domain health"
    ],
    kpiTypes: ["Open Rate", "Reply Rate", "Bookings per 1k Sends", "Bounce Rate"],
    stack: ["Clay/Apollo/Snov", "Smartlead/Instantly", "n8n/Make", "HubSpot/Close", "Cal.com"],
    gradient: "from-periwinkle via-periwinkle/80 to-sage",
    iconColor: "#B8A4E8"
  },
  {
    id: 2,
    category: "Marketing & Outbound",
    icon: Instagram,
    title: "IG/TikTok Growth Loop",
    tagline: "DM → Booking",
    outcome: "Turn short-form content into booked appointments.",
    steps: [
      "Scrape top accounts/hashtags → topic & format matrix",
      "Repurpose long→short; schedule reels/stories",
      "Auto-DM on comment/keyword; deliver lead magnet → booking",
      "UTM tracking; weekly iteration on hooks"
    ],
    kpiTypes: ["Follower Velocity", "DM CTR", "Opt-ins per Day", "Bookings per Week"],
    stack: ["Apify/Playwright", "Airtable/Notion", "Buffer/Later", "Manychat/HighLevel", "Cal.com"],
    gradient: "from-sage via-sage/80 to-teal",
    iconColor: "#6B9080"
  },
  {
    id: 3,
    category: "Marketing & Outbound",
    icon: FileText,
    title: "PR Outreach Engine",
    tagline: "Journalist-First",
    outcome: "Secure press mentions and links at scale with personalized pitches.",
    steps: [
      "Collect fresh articles by topic; extract journalists; enrich contacts",
      "Generate 1:1 pitch drafts from client brief + article context",
      "Rotate sender identities; stagger follow-ups; route replies to reps",
      "Track placements & links; archive pitches"
    ],
    kpiTypes: ["Open/Reply by Beat", "Placements per Month", "Links Earned", "Domain Health"],
    stack: ["News/RSS + Apify", "Hunter/Press DBs", "OpenAI Drafting", "Smartlead/Instantly"],
    gradient: "from-teal via-teal/80 to-periwinkle",
    iconColor: "#7FA99B"
  },
  {
    id: 4,
    category: "Lead Generation",
    icon: Magnet,
    title: "Lead-Magnet Flywheel",
    tagline: "Opt-in → Nurture → Booking",
    outcome: "Grow list and convert to calls automatically.",
    steps: [
      "Squeeze page w/ strong hook; deliver asset instantly",
      "Nurture: 5 short emails (value, case snippet, CTA to book)",
      "Tagging & scoring; hand-raise path; re-offer case-study"
    ],
    kpiTypes: ["Opt-in Rate", "CTR to Call", "Bookings per 100 Opt-ins", "Unsubscribe Rate"],
    stack: ["Webflow/Framer", "ConvertKit/HubSpot", "Make/n8n", "Cal.com"],
    gradient: "from-periwinkle via-sage to-teal",
    iconColor: "#B8A4E8"
  },
  {
    id: 5,
    category: "Lead Generation",
    icon: PhoneCall,
    title: "Missed-Call Text-Back",
    tagline: "Instant Reply",
    outcome: "Every missed call or form gets a friendly text in <60s; salvage lost leads.",
    steps: [
      "Trigger on missed call or form submit",
      "Auto text-back; branch on keywords; offer call-back or calendar",
      "Log to CRM; alert team in Slack"
    ],
    kpiTypes: ["First-Response Time", "Recovery Rate", "Bookings from Missed Calls"],
    stack: ["Twilio/Telnyx", "n8n/Make", "HubSpot/Close", "Slack"],
    gradient: "from-sage via-teal to-periwinkle",
    iconColor: "#6B9080"
  },
  {
    id: 6,
    category: "Lead Generation",
    icon: Bot,
    title: "Appointment-Setter (AI)",
    tagline: "Chat/Voice",
    outcome: "Qualify and book calls 24/7.",
    steps: [
      "Design flow: greet → qualify → book → remind",
      "Integrate calendars and CRM",
      "Add reminder and reschedule logic; transcript to CRM"
    ],
    kpiTypes: ["Show Rate", "Booked Calls per Week", "First-Response Time"],
    stack: ["VAPI/Synthflow/JustCall", "Twilio", "Cal.com", "HubSpot"],
    gradient: "from-teal via-periwinkle to-sage",
    iconColor: "#7FA99B"
  },
  {
    id: 7,
    category: "Sales & CRM",
    icon: GitBranch,
    title: "Lead Routing + SLA Alerts",
    tagline: "No Lead Left Behind",
    outcome: "No lead left behind; reps accountable to time-to-first-touch.",
    steps: [
      "Route by round-robin/territory; notify rep",
      "SLA timers; escalate if breached",
      "Dead-lead recycle sequence"
    ],
    kpiTypes: ["Time to First Touch", "SLA Hit Rate", "Recycle Conversions"],
    stack: ["HubSpot/Close", "n8n/Make", "Slack/Email"],
    gradient: "from-periwinkle via-sage to-teal",
    iconColor: "#B8A4E8"
  },
  {
    id: 8,
    category: "Sales & CRM",
    icon: FileSignature,
    title: "Quote/Proposal Auto-Builder",
    tagline: "E-Sign Ready",
    outcome: "Faster, consistent proposals with e-sign.",
    steps: [
      "Intake → auto-fill doc",
      "E-sign + payment link",
      "Store PDF; push to CRM/accounting"
    ],
    kpiTypes: ["Time to Send", "Close Rate", "Error Rate"],
    stack: ["PandaDoc/DocuSign", "Stripe/Intuit", "Make/n8n", "Google Drive"],
    gradient: "from-sage via-teal to-periwinkle",
    iconColor: "#6B9080"
  },
  {
    id: 9,
    category: "Operations",
    icon: UserPlus,
    title: "Onboarding Automations",
    tagline: "Frictionless Day-1",
    outcome: "Frictionless day-1 experience and faster time-to-value.",
    steps: [
      "Trigger on won deal/payment",
      "Create project + tasks; share docs; schedule kickoff",
      "Send welcome emails/SMS; assign internal owner"
    ],
    kpiTypes: ["Time to Value", "Week-1 Task Completion", "NPS Score"],
    stack: ["ClickUp/Asana", "HubSpot", "DocuSign", "Stripe", "n8n/Make"],
    gradient: "from-teal via-periwinkle to-sage",
    iconColor: "#7FA99B"
  },
  {
    id: 10,
    category: "Operations",
    icon: Cog,
    title: "Fulfillment Workcells",
    tagline: "Remove Admin",
    outcome: "Remove admin; hit SLAs with alerts and templates.",
    steps: [
      "Intake → templated tasks; assign by capacity",
      "SLA timers and exception alerts",
      "Weekly ops report"
    ],
    kpiTypes: ["On-Time Percentage", "Cycle Time", "Exception Count"],
    stack: ["ClickUp/Asana", "Airtable", "Slack", "n8n/Make"],
    gradient: "from-periwinkle via-sage to-teal",
    iconColor: "#B8A4E8"
  },
  {
    id: 11,
    category: "Operations",
    icon: DollarSign,
    title: "Accounts Receivable Nudges",
    tagline: "Lower DSO",
    outcome: "Lower DSO; polite reminders and payment links.",
    steps: [
      "Due/overdue triggers",
      "SMS/email reminders with links",
      "Escalation rules; pause services if needed"
    ],
    kpiTypes: ["Days Sales Outstanding", "Recovery Rate", "Aged AR"],
    stack: ["QuickBooks/Xero", "Stripe", "n8n/Make", "Twilio"],
    gradient: "from-sage via-teal to-periwinkle",
    iconColor: "#6B9080"
  },
  {
    id: 12,
    category: "Growth & Retention",
    icon: Star,
    title: "Review & Referral Engine",
    tagline: "Turn Fans into Pipeline",
    outcome: "More Google reviews and referrals after positive moments.",
    steps: [
      "Ask for review at peak satisfaction",
      "If 9–10, trigger referral ask with simple reward",
      "Track links and outcomes"
    ],
    kpiTypes: ["Review Velocity", "Average Rating", "Referral Leads"],
    stack: ["Delighted/NPS Tool", "Make/n8n", "GMB Link", "Stripe (Rewards)"],
    gradient: "from-teal via-periwinkle to-sage",
    iconColor: "#7FA99B"
  },
  {
    id: 13,
    category: "Growth & Retention",
    icon: RefreshCw,
    title: "Reactivation Campaigns",
    tagline: "Dormant Leads",
    outcome: "Win back stale leads/customers with one-tap replies.",
    steps: [
      "Segment by last touch; personalize by context",
      "Send short SMS/email with reply buttons",
      "Book or tag status; recycle after 90 days"
    ],
    kpiTypes: ["Reply Percentage", "Bookings", "Closed-Won from Dormant"],
    stack: ["HubSpot/Close", "Twilio", "Make/n8n"],
    gradient: "from-periwinkle via-sage to-teal",
    iconColor: "#B8A4E8"
  },
  {
    id: 14,
    category: "Analytics & Dashboards",
    icon: BarChart3,
    title: "Growth Dashboard",
    tagline: "Funnel Visibility",
    outcome: "Visibility from lead → meeting → revenue by channel.",
    steps: [
      "Define events & UTMs; stream to warehouse/sheet",
      "Build dashboard tiles (by channel, by offer)",
      "Weekly email snapshot"
    ],
    kpiTypes: ["Stage Conversion", "CAC Proxy", "Bookings per Day"],
    stack: ["GA4", "Looker Studio/Metabase", "HubSpot Exports", "n8n/Make"],
    gradient: "from-sage via-teal to-periwinkle",
    iconColor: "#6B9080"
  },
  {
    id: 15,
    category: "Analytics & Dashboards",
    icon: AlertTriangle,
    title: "Ops Dashboard",
    tagline: "SLA & Exceptions",
    outcome: "See promises kept, bottlenecks, and risks early.",
    steps: [
      "Capture task lifecycle events",
      "Compute SLA adherence, backlog, exceptions",
      "Send alerts; review weekly"
    ],
    kpiTypes: ["SLA Percentage", "Backlog Age", "Exceptions per Time Period"],
    stack: ["ClickUp/Asana", "Airtable", "Looker Studio", "Slack"],
    gradient: "from-teal via-periwinkle to-sage",
    iconColor: "#7FA99B"
  },
  {
    id: 16,
    category: "E-commerce",
    icon: Package,
    title: "E-com Mockup & Listing",
    tagline: "Scale Products",
    outcome: "Generate product mockups and publish listings at scale.",
    steps: [
      "Templated PSD → batch render variants",
      "Auto-create listings via API",
      "Sync orders to fulfillment; track reviews"
    ],
    kpiTypes: ["Listings per Day", "Click-Through Rate", "Conversion Rate", "Review Rate"],
    stack: ["Photoshop Scripting", "Etsy/Amazon API", "Airtable", "Printful/Gelato"],
    gradient: "from-periwinkle via-sage to-teal",
    iconColor: "#B8A4E8"
  }
];

const categories = [
  "All Solutions",
  "Marketing & Outbound",
  "Lead Generation",
  "Sales & CRM",
  "Operations",
  "Growth & Retention",
  "Analytics & Dashboards",
  "E-commerce"
];

export default function SolutionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Solutions");
  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null);

  const filteredSolutions = selectedCategory === "All Solutions"
    ? solutions
    : solutions.filter(s => s.category === selectedCategory);

  return (
    <>
      {/* Hero Section */}
      <Section background="default" className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-periwinkle/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-sage/10 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto mb-16"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-periwinkle/10 px-5 py-2 rounded-full mb-6 border border-periwinkle/20">
                <span className="text-sm font-semibold text-periwinkle uppercase tracking-wide">
                  Solution Library
                </span>
              </div>
            </motion.div>

            <motion.h1 className="text-espresso mb-6" variants={fadeInUp}>
              <GradientText gradient="periwinkle-sage">Growth automations</GradientText>
              <br />
              built for your reality
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-espresso/70 leading-relaxed font-light mb-10"
              variants={fadeInUp}
            >
              16 battle-tested modules to automate your marketing, sales, and ops—
              <br />
              each designed for women-owned SMBs ready to scale.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <GlowButton href="/book-a-call" variant="primary" size="large" showArrow>
                Book Your Blueprint Call
              </GlowButton>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* Category Filter */}
      <Section background="muted" className="py-12">
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-periwinkle to-sage text-white shadow-soft-lg"
                  : "bg-white text-espresso hover:shadow-soft border border-sand/30"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>
      </Section>

      {/* Solutions Grid */}
      <Section background="default" className="py-20">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {filteredSolutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.id}
                variants={fadeInUp}
                onClick={() => setSelectedSolution(solution)}
                className="cursor-pointer"
              >
                <PremiumCard
                  hoverEffect="lift"
                  gradient={false}
                  className="h-full group"
                >
                  {/* Category Badge */}
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-espresso/60 uppercase tracking-wider">
                      {solution.category}
                    </span>
                  </div>

                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${solution.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-soft group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-espresso mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-sage font-semibold mb-4">
                    {solution.tagline}
                  </p>

                  {/* Outcome */}
                  <p className="text-sm text-espresso/70 leading-relaxed mb-6">
                    {solution.outcome}
                  </p>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-periwinkle font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                    <span>View Implementation</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </PremiumCard>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>

      {/* CTA Section */}
      <Section background="muted" className="py-20">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-br from-white via-white to-periwinkle/5 rounded-3xl p-12 border border-periwinkle/20 shadow-soft-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-espresso mb-6">
              Ready to automate your growth?
            </h2>
            <p className="text-xl text-espresso/70 mb-8 leading-relaxed">
              Book a Blueprint call to pick 1–3 modules and see your roadmap in 2 weeks.
            </p>
            <GlowButton href="/book-a-call" variant="primary" size="large" showArrow>
              Book Your Blueprint Call
            </GlowButton>
            <p className="text-sm text-espresso/60 mt-6">
              30 minutes • No pressure • Just clarity
            </p>
          </div>
        </motion.div>
      </Section>

      {/* Modal */}
      <AnimatePresence>
        {selectedSolution && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSolution(null)}
          >
            <motion.div
              className="bg-white rounded-3xl shadow-soft-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className={`bg-gradient-to-br ${selectedSolution.gradient} p-8 relative`}>
                <button
                  onClick={() => setSelectedSolution(null)}
                  className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300"
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center flex-shrink-0">
                    <selectedSolution.icon className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
                      {selectedSolution.category}
                    </span>
                    <h2 className="text-3xl font-bold text-white mb-2 mt-1">
                      {selectedSolution.title}
                    </h2>
                    <p className="text-lg text-white/90 font-medium">
                      {selectedSolution.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8 space-y-8">
                {/* Outcome */}
                <div>
                  <h3 className="text-lg font-bold text-espresso mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-periwinkle/10 rounded-lg flex items-center justify-center">
                      🎯
                    </span>
                    Outcome
                  </h3>
                  <p className="text-espresso/80 leading-relaxed">
                    {selectedSolution.outcome}
                  </p>
                </div>

                {/* Implementation Steps */}
                <div>
                  <h3 className="text-lg font-bold text-espresso mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-sage/10 rounded-lg flex items-center justify-center">
                      ⚙️
                    </span>
                    Implementation Steps
                  </h3>
                  <div className="space-y-3">
                    {selectedSolution.steps.map((step, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-periwinkle/20 to-sage/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-sm font-bold text-periwinkle">
                            {index + 1}
                          </span>
                        </div>
                        <p className="text-espresso/80 leading-relaxed flex-1">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* KPI Types */}
                <div>
                  <h3 className="text-lg font-bold text-espresso mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-teal/10 rounded-lg flex items-center justify-center">
                      📊
                    </span>
                    Key Performance Indicators
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedSolution.kpiTypes.map((kpi, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-blush/50 rounded-xl p-3 border border-sand/30"
                      >
                        <CheckCircle2 className="w-5 h-5 text-teal flex-shrink-0" />
                        <span className="text-sm font-medium text-espresso">
                          {kpi}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div>
                  <h3 className="text-lg font-bold text-espresso mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-periwinkle/10 rounded-lg flex items-center justify-center">
                      🔧
                    </span>
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedSolution.stack.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-white border border-sand/30 rounded-lg text-sm font-medium text-espresso shadow-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-6 border-t border-sand/30">
                  <div className="bg-gradient-to-br from-blush/30 to-periwinkle/10 rounded-2xl p-6 text-center">
                    <p className="text-espresso/80 mb-4">
                      Ready to implement this solution?
                    </p>
                    <GlowButton href="/book-a-call" variant="primary" showArrow>
                      Book Your Blueprint Call
                    </GlowButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
