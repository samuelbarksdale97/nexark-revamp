import React from "react";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-cream">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-periwinkle font-display mb-4">
              Nexark
            </h3>
            <p className="text-sand mb-4 max-w-md">
              Simple, reliable AI automations and growth systems for women-owned SMBs.
              Clarity, growth, and peace of mind—delivered.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:hello@nexark.com"
                className="flex items-center gap-2 text-sand hover:text-periwinkle transition-colors"
              >
                <Mail size={18} />
                <span>hello@nexark.com</span>
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-2 text-sand hover:text-periwinkle transition-colors"
              >
                <Phone size={18} />
                <span>(123) 456-7890</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/solutions"
                  className="text-sand hover:text-periwinkle transition-colors"
                >
                  Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/results"
                  className="text-sand hover:text-periwinkle transition-colors"
                >
                  Results
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sand hover:text-periwinkle transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/book-a-call"
                  className="text-sand hover:text-periwinkle transition-colors"
                >
                  Book a Call
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sand hover:text-periwinkle transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sand hover:text-periwinkle transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sand/20 mt-8 pt-8 text-center text-sand text-sm">
          <p>&copy; {currentYear} Nexark. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
