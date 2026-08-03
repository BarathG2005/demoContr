"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-transparent text-gray-400 py-16 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Col 1 */}
          <div className="space-y-6">
            <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
              BuildCraft
            </h3>
            <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-xs">
              Sculpting tomorrow's horizons with integrity, innovation, and unwavering quality.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-gray-900 transition-all duration-300"
              >
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-gray-900 transition-all duration-300"
              >
                <span className="material-symbols-outlined text-sm">podcasts</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-gray-900 transition-all duration-300"
              >
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-6">
              Navigation
            </h4>
            <ul className="space-y-4 text-sm font-sans">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-6">
              Expertise
            </h4>
            <ul className="space-y-4 text-sm font-sans">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Commercial
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Infrastructure
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Engineering
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Interior Design
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-6">
              Legal
            </h4>
            <ul className="space-y-4 text-sm font-sans">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Safety Protocols
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Accreditations
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans">
          <p>© 2026 BuildCraft Construction. All rights reserved.</p>
          <div className="flex gap-8 text-gray-500">
            <span>Designed with Precision.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
