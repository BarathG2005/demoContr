"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-transparent text-gray-300 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Columns - Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="text-[#D4AF37] font-semibold text-xs uppercase tracking-widest">
            Our Legacy
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-white leading-tight">
            Engineering Excellence <br />
            Since 1999
          </h2>
          <p className="font-sans text-gray-400 text-base md:text-lg leading-relaxed">
            BuildCraft has stood as a paragon of structural integrity and architectural
            innovation for over two decades. We don't just build structures; we sculpt the
            skyline with a commitment to sustainability and precision engineering.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div>
              <h4 className="font-heading text-lg font-bold text-[#D4AF37] mb-2">
                Sustainable Approach
              </h4>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                Implementing green building standards in every vertical and horizontal project.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-[#D4AF37] mb-2">
                Safety First
              </h4>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                A zero-incident culture driven by rigorous safety protocols and continuous training.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Columns - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative group lg:pl-10"
        >
          <div className="absolute -inset-4 bg-[#D4AF37]/5 rounded-2xl blur-3xl group-hover:bg-[#D4AF37]/10 transition-all duration-500"></div>
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgc5rPSvjpunsqsnhfzklpiG0vZ6OS-S8aPmUiTps28RpzUBqsiggppVHoaS3b_1zeY21vXM-lzk9l8J7bQzeIi4xGp2EjxosJbXBFZgwl8mTg9no0FE_cHUQW0DqziSLaY0rsVBQxtCsvDQNYwX0p_KJs4_kZECgudemf-EmGgzrF2CmT3ke3yhXLzbPjvZRIfxp681tlMBEWhFDc-6Touiy44HNBVQyMm1I1rUrarZFS2wRWDQWX"
              alt="BuildCraft modern architecture"
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
