"use client";

import { motion } from "framer-motion";

export default function Testimonials() {
  const testimonials = [
    {
      stars: 5,
      quote:
        "The attention to detail in the Apex Plaza project was unprecedented. BuildCraft is truly in a league of their own when it comes to precision engineering.",
      name: "Marcus Sterling",
      role: "CEO, Sterling Developments",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBVPW4-5kX0nOwaBG1KNurSq-_u7f3pxTkUwq2pTfON4EJgrJqcBftJwO2v0mjXNmKsTHEU4vF9nOWwVm1XNyfcZjktaUvhnTnzG1tUsKOFL5l-9vwA62pC4LmApAAgDEIQDJ2uAUPY_JMse5pV-nXh00MDbxeBD67bQgbO5y5v4R6KUpCd4TT0xXEKzSfTGFVBduEogJjp-bEV3Iv_uTMVVzJT-6tB242K1yF-4BwbUFsaDALcyi4U",
    },
    {
      stars: 5,
      quote:
        "Delivering our industrial hub three weeks ahead of schedule without a single safety incident was remarkable. Their project management is flawless.",
      name: "Elena Rodriguez",
      role: "COO, Global Logistics Inc.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAKz-45GEhmU8llayuXIxoBxd8WiCMVvzOCy6k81aG5P-ldoTNUB3tg2NgZ0xakvP-sSeXxM4Gku77HGU7HRbHXRVmNBhiEzjld3m_Eu6MVbhvra1yn1V_w-m7eVBHKE1S3fqNRslN4ASSafBG0To88UcZbsC-Q1T7joPt3b2wlScP3h_z3IUyVDAKlYj-wydu-RewqNkuBP8PjlC192zh1JZ11TvQ9rpBoHSwOn4F6Q13S-D6WXB8j",
    },
    {
      stars: 5,
      quote:
        "From the initial sketches to the final fit-out, the process was transparent and professional. BuildCraft is our go-to for all luxury residential builds.",
      name: "Sir Jonathan Vance",
      role: "Founder, Vance Estates",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCp0CiIRPrUl4GiAOyDgI7FYMjAasnkCetB1voTZe1pgsF_2xxZxPdMOZQeZ4ugmAzZqiWBmsNS39KY6ljGSbtqujZw2Y0L5ydrdDwQoERbxM0c0Txc63agLZ2kJ8oaQH3sBuPaAnCMHV70BOctAk3HYdqqtQYN82Y21EIapiZXj5-K2FhVJPbHmkmfxsSxBi9nOjkYchafzj-8QyOthfHrpAr6OgzIpvZtQu9aNKGcM-oC_zEEodyU",
    },
  ];

  return (
    <section className="py-24 bg-transparent text-gray-300 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] font-semibold text-xs uppercase tracking-widest">
            Voices
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-white mt-2">
            Trusted by Partners
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#080c14] p-10 rounded-2xl soft-shadow border border-white/5 flex flex-col justify-between"
            >
              <div>
                {/* Stars */}
                <div className="flex text-[#D4AF37] mb-6">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                {/* Quote */}
                <p className="font-sans italic text-gray-300 mb-8 leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              {/* User details */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-sm">
                    {t.name}
                  </div>
                  <div className="font-sans text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
