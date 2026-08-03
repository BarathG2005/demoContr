"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BackgroundCanvas() {
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Only run scrolltrigger opacity adjustments on desktop (> 1024px)
    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          // Increase opacity of dark overlay as scroll increases (0.80 -> 0.95)
          const baseOpacity = 0.80 + self.progress * 0.15;
          if (overlayRef.current) {
            gsap.to(overlayRef.current, {
              opacity: baseOpacity,
              duration: 0.5,
              overwrite: "auto",
            });
          }
        },
      });

      return () => {
        trigger.kill();
      };
    });

    // On mobile (< 1024px), use static safe contrast without scroll listeners
    mm.add("(max-width: 1023px)", () => {
      if (overlayRef.current) {
        overlayRef.current.style.opacity = "0.85";
      }
    });

    // Attempt video play on mount
    if (videoRef.current) {
      videoRef.current.play().catch((err) => {
        console.log("Autoplay prevented or video load failure:", err);
      });
    }

    return () => {
      mm.revert();
    };
  }, []);

  const handleVideoCanPlay = () => {
    setIsLoading(false);
  };

  return (
    <>
      {/* Cinematic Loader Screen */}
      {isLoading && (
        <div className="fixed inset-0 bg-[#080c14] flex flex-col justify-center items-center z-50 transition-opacity duration-500">
          <div className="flex flex-col items-center gap-4">
            <div className="font-heading text-xl font-bold tracking-widest text-[#D4AF37]">
              BUILDCRAFT
            </div>
            <div className="h-[2px] w-48 bg-white/10 rounded-full overflow-hidden relative">
              <div className="absolute inset-y-0 left-0 bg-[#D4AF37] w-2/3 animate-pulse"></div>
            </div>
            <div className="text-xs text-gray-400 mt-1 font-mono">
              Loading cinematic background...
            </div>
          </div>
        </div>
      )}

      {/* FIXED VIDEO BACKGROUND */}
      <video
        ref={videoRef}
        src="/background_video.mp4"
        autoPlay
        loop
        muted
        playsInline
        onCanPlay={handleVideoCanPlay}
        className="fixed inset-0 w-screen h-screen object-cover pointer-events-none z-0"
      />

      {/* DARK OVERLAY GRADIENT */}
      <div
        ref={overlayRef}
        className="fixed inset-0 pointer-events-none z-1"
        style={{
          background:
            "linear-gradient(135deg, rgba(8,12,20,0.86) 0%, rgba(8,12,20,0.82) 50%, rgba(8,12,20,0.88) 100%)",
          opacity: 0.80,
        }}
      />
    </>
  );
}
