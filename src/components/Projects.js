"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Commercial", "Residential", "Industrial"];

  const projects = [
    {
      title: "Apex Plaza",
      category: "Commercial",
      year: "2023",
      location: "London, UK",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA8Xz4EXgY598xSJTPIH5DuqMJPrt4vf6lghig-WT_5StQjuGOOgfqkPqviPRNMDeSEx5CXDyyYE6Qo946LLjUw_78ZXA5bivP7GCA6eF09GK1ryEmRqItj4_g2pDkM4EjGvG7O56mhKV1ExHDKOv9nw49gbhJlxDdbc0nutVujXS8fSn9hXMmn8QuuYjZksPlbUzeERBEGMOX4LSJecvWUP-tHuaGV90t3_GPh4PI1BYOtEJdGq7nU",
    },
    {
      title: "The Horizon Villas",
      category: "Residential",
      year: "2022",
      location: "Dubai, UAE",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB9q_C2B3NiGZYqDVxUD4cbSqm3kLVduQZPWZ_IqrFnz9Z_vvPHQ-lOJHoTUjnVtXIlC_XPejrB2MYmpgehllXXZyAJ0QSWFkZ7c7yGphhuFoYg6vz4DN8tOcJfMFwwXnsMjX36N5rGp-oFvIm3Le5UHlVPe0eUfS0i6tw4WgWMK6MRr5jFg8weR-SVCLRToAxqA2V8USG_r5hjsj_OhqJmUEjducpyJ1zHAW_yEL-dln7AqrKFlxRW",
    },
    {
      title: "Eco Logistics Hub",
      category: "Industrial",
      year: "2024",
      location: "Berlin, DE",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBMkH52Wms0ZYhGtO9Pr3iVBwcDO82ajlbwKBQl3k6gmFhOe_a4V90FUUExm_bVloOUrjZvM3FBSOUR7wxbENtwiP-LASzblCTZNuDs0Av4H_K-ZaqashocQ3vG75Fy5Z5aqA9hqn69tAmnY8WHfbu1qG_e1pj6JLtTcUDVumoHfZ_fUGxVzdhqc-nZJU5LT2LF6Ta4Xig6_7dkySPgJDhYF8B_SfnHTuu5OJeQb7AH4AOknI4qL8Uc",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="py-24 bg-transparent text-gray-300 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-[#D4AF37] font-semibold text-xs uppercase tracking-widest">
              Portfolio
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-white mt-2">
              Iconic Developments
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2 rounded-full font-sans text-xs uppercase tracking-wider font-semibold border transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-[#D4AF37] text-gray-900 border-[#D4AF37]"
                    : "border-white/10 text-gray-400 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Gallery */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                key={project.title}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl shadow-2xl border border-white/5"
              >
                {/* Background Image with Zoom */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${project.image}')` }}
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:from-gray-950" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-8 transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                  <div className="text-[#D4AF37] font-sans text-xs uppercase tracking-widest font-semibold mb-2">
                    {project.category} • {project.year}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-500">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-gray-400 text-sm gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="material-symbols-outlined text-base text-[#D4AF37]">
                      location_on
                    </span>
                    {project.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
