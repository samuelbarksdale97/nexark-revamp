"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { GradientText } from "@/components/ui/GradientText";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import {
  Calendar,
  Clock,
  CheckCircle2,
  Sparkles,
  Mail,
  Phone,
  User,
  Building2,
  MessageSquare,
  Send
} from "lucide-react";

const benefits = [
  {
    icon: Calendar,
    title: "30-Minute Discovery",
    description: "Map your goals, identify quick wins, and see your roadmap"
  },
  {
    icon: CheckCircle2,
    title: "Zero Pressure",
    description: "No sales pitch—just clarity on what's possible"
  },
  {
    icon: Sparkles,
    title: "Quick Wins First",
    description: "Walk away with 1–3 actionable improvements"
  }
];

export default function BookACallPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    teamSize: "",
    message: "",
    challenge: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Send to n8n webhook with mode: 'no-cors' to avoid CORS issues
      const response = await fetch('https://nexark.app.n8n.cloud/webhook/8de74e38-7aeb-4b15-a058-d82989bb90b4', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // With no-cors mode, we can't check response status, so assume success
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          teamSize: "",
          message: "",
          challenge: ""
        });
      }, 3000);
    } catch (err) {
      console.error('Form submission error:', err);
      setIsSubmitting(false);
      setError('Something went wrong. Please try again or email us directly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <>
      {/* Hero Section */}
      <Section background="default" className="relative overflow-hidden pt-32 pb-12">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-periwinkle/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-sage/10 to-transparent rounded-full blur-3xl" />

        <div className="relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp}>
              <div className="inline-flex items-center gap-2 bg-sage/10 px-5 py-2 rounded-full mb-6 border border-sage/20">
                <Calendar className="w-4 h-4 text-sage" />
                <span className="text-sm font-semibold text-sage uppercase tracking-wide">
                  Book Your Discovery Call
                </span>
              </div>
            </motion.div>

            <motion.h1 className="text-espresso mb-6" variants={fadeInUp}>
              Let&apos;s talk about{" "}
              <GradientText gradient="periwinkle-sage">your growth</GradientText>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-espresso/70 leading-relaxed font-light"
              variants={fadeInUp}
            >
              30 minutes to map your goals, identify quick wins, and see exactly
              <br className="hidden md:block" />
              how automation can help your business grow.
            </motion.p>
          </motion.div>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section background="muted" className="py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div key={index} variants={fadeInUp}>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-periwinkle/20 to-sage/20 rounded-2xl mb-4">
                    <Icon className="w-8 h-8 text-periwinkle" />
                  </div>
                  <h3 className="text-xl font-bold text-espresso mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-espresso/70">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>

      {/* Form Section */}
      <Section background="default" className="py-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <PremiumCard hoverEffect="none" gradient={true} className="relative overflow-hidden">
                {isSubmitted && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-sage/95 to-teal/95 backdrop-blur-sm z-10 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", duration: 0.6 }}
                      >
                        <CheckCircle2 className="w-16 h-16 text-white mx-auto mb-4" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Thank you!
                      </h3>
                      <p className="text-white/90">
                        We&apos;ll be in touch within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                )}

                <h2 className="text-2xl font-bold text-espresso mb-6">
                  Tell us about your business
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-espresso mb-2">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-espresso/40" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 bg-white border border-sand/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-periwinkle/50 transition-all duration-300"
                        placeholder="Jane Smith"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-espresso mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-espresso/40" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 bg-white border border-sand/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-periwinkle/50 transition-all duration-300"
                        placeholder="jane@company.com"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-espresso mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-espresso/40" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-sand/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-periwinkle/50 transition-all duration-300"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-espresso mb-2">
                      Company Name *
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-espresso/40" />
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full pl-12 pr-4 py-3 bg-white border border-sand/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-periwinkle/50 transition-all duration-300"
                        placeholder="Acme Inc."
                      />
                    </div>
                  </div>

                  {/* Team Size */}
                  <div>
                    <label htmlFor="teamSize" className="block text-sm font-semibold text-espresso mb-2">
                      Team Size
                    </label>
                    <select
                      id="teamSize"
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-sand/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-periwinkle/50 transition-all duration-300"
                    >
                      <option value="">Select team size</option>
                      <option value="1-5">1-5 employees</option>
                      <option value="6-20">6-20 employees</option>
                      <option value="21-50">21-50 employees</option>
                      <option value="51-100">51-100 employees</option>
                      <option value="100+">100+ employees</option>
                    </select>
                  </div>

                  {/* Challenge */}
                  <div>
                    <label htmlFor="challenge" className="block text-sm font-semibold text-espresso mb-2">
                      Biggest Growth Challenge *
                    </label>
                    <select
                      id="challenge"
                      name="challenge"
                      value={formData.challenge}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white border border-sand/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-periwinkle/50 transition-all duration-300"
                    >
                      <option value="">Select a challenge</option>
                      <option value="lead-gen">Not enough qualified leads</option>
                      <option value="follow-up">Slow lead follow-up</option>
                      <option value="manual-work">Too much manual work</option>
                      <option value="visibility">No visibility into pipeline</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-espresso mb-2">
                      Anything else we should know?
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-espresso/40" />
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full pl-12 pr-4 py-3 bg-white border border-sand/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-periwinkle/50 transition-all duration-300 resize-none"
                        placeholder="Tell us more about what you're hoping to achieve..."
                      />
                    </div>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm"
                    >
                      {error}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-periwinkle to-sage text-white py-4 rounded-xl font-bold text-lg shadow-soft-lg hover:shadow-soft-xl transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Book Your Discovery Call</span>
                      </>
                    )}
                  </motion.button>

                  <p className="text-xs text-espresso/60 text-center">
                    By submitting, you agree to receive communications from Nexark.
                    <br />
                    We respect your privacy and will never share your information.
                  </p>
                </form>
              </PremiumCard>
            </motion.div>

            {/* Right: Info */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* What to Expect */}
              <div>
                <h3 className="text-2xl font-bold text-espresso mb-6">
                  What to expect on the call
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Share Your Goals",
                      description: "Tell us where you are and where you want to be"
                    },
                    {
                      step: "2",
                      title: "Identify Quick Wins",
                      description: "We'll spot 1–3 improvements you can implement this week"
                    },
                    {
                      step: "3",
                      title: "See Your Roadmap",
                      description: "Walk away with clarity on your next steps"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-periwinkle to-sage rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-espresso mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-espresso/70">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Indicators */}
              <PremiumCard hoverEffect="none" gradient={false} className="bg-blush/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-sage" />
                  </div>
                  <div>
                    <h4 className="font-bold text-espresso mb-2">
                      We&apos;ll respond within 24 hours
                    </h4>
                    <p className="text-sm text-espresso/70">
                      Usually much faster. We know you&apos;re busy.
                    </p>
                  </div>
                </div>
              </PremiumCard>

              <PremiumCard hoverEffect="none" gradient={false} className="bg-periwinkle/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-periwinkle/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-periwinkle" />
                  </div>
                  <div>
                    <h4 className="font-bold text-espresso mb-2">
                      No pressure, just clarity
                    </h4>
                    <p className="text-sm text-espresso/70">
                      This is a conversation, not a sales pitch. If we&apos;re not a good fit, we&apos;ll tell you.
                    </p>
                  </div>
                </div>
              </PremiumCard>

              {/* Social Proof */}
              <div className="pt-6 border-t border-sand/30">
                <p className="text-sm text-espresso/60 mb-4">
                  Join 50+ businesses that have automated their growth with Nexark
                </p>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 bg-gradient-to-br from-periwinkle/20 to-sage/20 rounded-full flex items-center justify-center text-periwinkle font-bold text-sm"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                  <span className="text-sm text-espresso/60 ml-2">+45 more</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>
    </>
  );
}
