"use client";

import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      icon: "corporate_fare",
      title: "Commercial",
      desc: "High-rise offices and shopping complexes built for the future.",
    },
    {
      icon: "home_work",
      title: "Residential",
      desc: "Luxury living spaces that redefine comfort and elegance.",
    },
    {
      icon: "factory",
      title: "Industrial",
      desc: "Robust industrial facilities designed for peak operational flow.",
    },
    {
      icon: "architecture",
      title: "Structural Engineering",
      desc: "Advanced structural analysis ensuring lifelong stability.",
    },
    {
      icon: "chair",
      title: "Interior Fit-Out",
      desc: "Bespoke interior solutions that match brand identities.",
    },
    {
      icon: "vpn_key",
      title: "Turnkey",
      desc: "End-to-end management from concept to completion.",
    },
    {
      icon: "assignment",
      title: "Project Management",
      desc: "On-time, on-budget delivery through expert oversight.",
    },
    {
      icon: "rebase_edit",
      title: "Renovation",
      desc: "Breathing new life into historic and outdated structures.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-transparent relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none z-0"></div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] font-semibold text-xs uppercase tracking-widest">
            Expertise
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-white mt-2">
            Comprehensive Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
              className="glass p-8 rounded-xl soft-shadow border border-white/5 hover:border-[#D4AF37]/30 hover:-translate-y-2 transition-all duration-500 ease-in-out group"
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/10 transition-colors duration-500">
                <span className="material-symbols-outlined text-[#D4AF37] text-3xl group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </span>
              </div>
              <h3 className="font-heading text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-500">
                {service.title}
              </h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
