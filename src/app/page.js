"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SmoothScroll from "../components/SmoothScroll";
import BackgroundCanvas from "../components/BackgroundCanvas";
import Navbar from "../components/Navbar";
import HeroCanvas from "../components/HeroCanvas";
import About from "../components/About";
import Services from "../components/Services";
import Projects from "../components/Projects";
import Statistics from "../components/Statistics";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Only apply tilting/skewing content transforms on desktop (screen width >= 1024px)
    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const velocity = self.getVelocity(); // positive = down, negative = up
          
          // Calculate elastic tilts and skews
          // SkewY: -2.0deg to 2.0deg
          const skewY = Math.max(-2.0, Math.min(2.0, velocity / 600));
          // Rotate: -1.0deg to 1.0deg
          const rotate = Math.max(-1.0, Math.min(1.0, velocity / 1200));
          // Subtle vertical bounce offset
          const yOffset = Math.max(-15, Math.min(15, velocity / 150));
          // Scale boost to cover edge spacing gaps when skewing (max 4% zoom)
          const scaleVal = 1.0 + Math.min(0.04, Math.abs(velocity) / 10000);

          gsap.to(mainRef.current, {
            skewY: skewY,
            rotation: rotate,
            y: yOffset,
            scale: scaleVal,
            duration: 0.6,
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      });

      return () => {
        trigger.kill();
      };
    });

    // Mobile layout resets state and does not listen to scrolls
    mm.add("(max-width: 1023px)", () => {
      gsap.to(mainRef.current, {
        skewY: 0,
        rotation: 0,
        y: 0,
        scale: 1.0,
        duration: 0.1,
        overwrite: "auto",
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <SmoothScroll>
      <BackgroundCanvas />
      <Navbar />
      <main
        ref={mainRef}
        className="w-full flex flex-col relative z-10 origin-center transition-transform duration-300"
      >
        {/* Full-screen Scroll-triggered Video Scrub Fixed Page Background */}
        <HeroCanvas />

        {/* Subsequent transparent overlay sections */}
        <About />
        <Services />
        <Statistics />
        <Projects />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
