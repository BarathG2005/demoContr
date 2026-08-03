"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-transparent text-gray-300 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
        {/* Left Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div>
            <span className="text-[#D4AF37] font-semibold text-xs uppercase tracking-widest">
              Connect
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-white mt-2">
              Get In Touch
            </h2>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-[#0d1321] border-b-2 border-white/10 focus:border-[#D4AF37] text-white py-3 px-4 outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  className="w-full bg-[#0d1321] border-b-2 border-white/10 focus:border-[#D4AF37] text-white py-3 px-4 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Service Interest
              </label>
              <select className="w-full bg-[#0d1321] border-b-2 border-white/10 focus:border-[#D4AF37] text-white py-3 px-4 outline-none transition-colors appearance-none">
                <option className="bg-[#080c14]">Commercial Construction</option>
                <option className="bg-[#080c14]">Residential Build</option>
                <option className="bg-[#080c14]">Industrial Solutions</option>
                <option className="bg-[#080c14]">Interior Fit-Out</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Project Details
              </label>
              <textarea
                rows="4"
                placeholder="Tell us about your project requirements..."
                className="w-full bg-[#0d1321] border-b-2 border-white/10 focus:border-[#D4AF37] text-white py-3 px-4 outline-none transition-colors resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-[#D4AF37] text-gray-900 border border-[#D4AF37] py-4 rounded-lg font-sans text-sm font-bold uppercase tracking-widest hover:bg-[#F4C542] hover:border-[#F4C542] transition-colors duration-300">
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Right Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-12 flex flex-col justify-between"
        >
          {/* Quick Info Grid */}
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <h4 className="font-heading text-sm font-bold text-[#D4AF37] mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">call</span> Call Us
              </h4>
              <p className="font-sans text-gray-400 text-sm leading-relaxed">
                +1 (800) 555-BUILD <br />
                +1 (555) 123-4567
              </p>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#D4AF37] mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">mail</span> Email Us
              </h4>
              <p className="font-sans text-gray-400 text-sm leading-relaxed">
                info@buildcraft.com <br />
                quotes@buildcraft.com
              </p>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#D4AF37] mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">location_on</span> Visit Us
              </h4>
              <p className="font-sans text-gray-400 text-sm leading-relaxed">
                123 Architectural Way, <br />
                Skyline District, NY 10001
              </p>
            </div>
            <div>
              <h4 className="font-heading text-sm font-bold text-[#D4AF37] mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">schedule</span> Working Hours
              </h4>
              <p className="font-sans text-gray-400 text-sm leading-relaxed">
                Mon - Fri: 8:00 - 18:00 <br />
                Sat: 10:00 - 14:00
              </p>
            </div>
          </div>

          {/* Grayscale Map / Graphic Placeholder */}
          <div className="h-64 bg-[#0d1321] rounded-xl overflow-hidden shadow-inner border border-white/5 relative group grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <div className="absolute inset-0 bg-[#D4AF37]/5 mix-blend-overlay"></div>
            <div className="w-full h-full flex flex-col items-center justify-center gap-3">
              <span className="material-symbols-outlined text-5xl text-[#D4AF37]">
                map
              </span>
              <span className="font-heading text-sm font-semibold tracking-wider text-white">
                New York City, NY
              </span>
              <span className="font-sans text-xs text-gray-500">
                123 Architectural Way
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
