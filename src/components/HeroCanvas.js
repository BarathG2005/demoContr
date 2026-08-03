"use client";

import { motion } from "framer-motion";

export default function HeroCanvas() {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-transparent z-10 pt-[72px]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full select-none">
        <div className="max-w-3xl">
          {/* Title with Slide-up Animation */}
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-[40px] md:text-[54px] lg:text-[72px] leading-tight font-extrabold text-white mb-6"
          >
            BUILDING{" "}
            <span className="text-[#D4AF37] font-extrabold">THE FUTURE</span>
            ,<br />
            <span className="text-[#D4AF37] font-extrabold">ONE PROJECT</span>{" "}
            AT A TIME
          </motion.h1>

          {/* Subheading with Fading Slide-up */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="font-sans text-base md:text-lg text-gray-300 max-w-xl mb-10 leading-relaxed"
          >
            Delivering innovative construction, engineering, and infrastructure
            solutions with precision, quality, and trust.
          </motion.p>

          {/* Action Buttons with Staggered Entrance */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="bg-[#D4AF37] hover:bg-[#F4C542] text-gray-900 border border-[#D4AF37] hover:border-[#F4C542] px-8 py-4 rounded-lg font-sans text-sm font-bold uppercase tracking-wider hover:scale-[1.05] transition-all duration-300 shadow-xl"
            >
              Get Free Consultation
            </a>
            <a
              href="#projects"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-sans text-sm font-bold uppercase tracking-wider transition-all duration-300 backdrop-blur-sm"
            >
              View Projects
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
