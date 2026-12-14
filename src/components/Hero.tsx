"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [hasScrolled, setHasScrolled] = useState(false);
  const [ripple, setRipple] = useState<{ key: number; x: number; y: number } | null>(
    null
  );

  const { scrollY } = useScroll();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest > 24;
    if (nextScrolled !== hasScrolled) {
      setHasScrolled(nextScrolled);
    }
  });

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleScrollButtonClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (!prefersReducedMotion) {
      const rect = e.currentTarget.getBoundingClientRect();
      setRipple({
        key: Date.now(),
        x: e.clientX ? e.clientX - rect.left : rect.width / 2,
        y: e.clientY ? e.clientY - rect.top : rect.height / 2,
      });
    }

    const scrollToStory = () => {
      const target = document.getElementById("story");
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }
    };

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
    }

    if (prefersReducedMotion) {
      scrollToStory();
    } else {
      scrollTimerRef.current = window.setTimeout(scrollToStory, 180);
    }
  };

  // Distinct scroll parallax speeds per depth layer
  const objectScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 72]
  );
  const nameScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -96]
  );
  const portraitScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -32]
  );

  // Normalized mouse coordinates (-0.5 to 0.5)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 24, mass: 0.6 };
  const smoothMouseX = useSpring(rawMouseX, springConfig);
  const smoothMouseY = useSpring(rawMouseY, springConfig);

  // Distinct mouse parallax offsets per layer
  const objectMouseX = useTransform(
    smoothMouseX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-22, 22]
  );
  const objectMouseY = useTransform(
    smoothMouseY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-16, 16]
  );

  const nameMouseX = useTransform(
    smoothMouseX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [10, -10]
  );
  const nameMouseY = useTransform(
    smoothMouseY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [8, -8]
  );

  const portraitMouseX = useTransform(
    smoothMouseX,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-14, 14]
  );
  const portraitMouseY = useTransform(
    smoothMouseY,
    [-0.5, 0.5],
    prefersReducedMotion ? [0, 0] : [-10, 10]
  );

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Hero introduction"
      className="relative h-[100svh] w-full overflow-hidden bg-[#121212]"
    >
      {/* Layer 1 (Back): Floating radial-masked metallic object */}
      <motion.div
        aria-hidden="true"
        style={{ y: objectScrollY }}
        className="pointer-events-none absolute left-[-14%] top-[24%] z-[5] w-[78vw] max-w-[540px] sm:left-[2%] sm:top-[20%] md:left-[6%] md:top-[18%] md:w-[38vw]"
      >
        <motion.div style={{ x: objectMouseX, y: objectMouseY }}>
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: [0, 360],
                    y: [-10, 10, -10],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    rotate: { duration: 54, repeat: Infinity, ease: "linear" },
                    y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            className="relative aspect-square w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero/object.png"
              alt=""
              className="h-full w-full select-none object-contain opacity-90 mix-blend-lighten"
              style={{
                maskImage:
                  "radial-gradient(circle at 50% 50%, black 42%, transparent 72%)",
                WebkitMaskImage:
                  "radial-gradient(circle at 50% 50%, black 42%, transparent 72%)",
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Layer 2 (Middle): Giant two-line display h1 */}
      <div className="pointer-events-none absolute left-[5.5%] top-[13svh] z-10 md:left-[8%] md:top-1/2 md:-translate-y-1/2">
        <motion.div style={{ y: nameScrollY }}>
          <motion.div style={{ x: nameMouseX, y: nameMouseY }}>
            <motion.div
              initial={prefersReducedMotion ? false : { y: 56, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h1 className="font-display text-[17.5vw] font-semibold uppercase leading-[0.85] tracking-[-0.04em] text-[#EDEBE6] sm:text-[16.5vw] md:text-[16vw]">
                <span className="block whitespace-nowrap">AASHUTOSH</span>
                <span className="ml-[8vw] block whitespace-nowrap">GOUTAM</span>
              </h1>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Layer 3 (Front Image): Grayscale transparent portrait in front of the name */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 -translate-x-1/2 md:left-[68%]">
        <motion.div style={{ y: portraitScrollY }}>
          <motion.div style={{ x: portraitMouseX, y: portraitMouseY }}>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.85,
                delay: prefersReducedMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/portrait.png"
                alt="Portrait of Aashutosh Goutam"
                className="h-[56svh] w-auto max-w-none select-none object-contain object-bottom grayscale contrast-[1.06] sm:h-[62svh] md:h-[68svh]"
                style={{
                  maskImage:
                    "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.75) 14%, black 30%, black 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.75) 14%, black 30%, black 100%)",
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade for seamless blend into #121212 and tagline contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-44 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent md:h-36 md:via-[#121212]/50"
      />

      {/* Bottom-left two-line tagline */}
      <div className="pointer-events-none absolute bottom-6 left-[5.5%] z-30 sm:bottom-10 md:bottom-12 md:left-[8%]">
        <p className="text-[4.6vw] font-medium leading-[1.15] tracking-tight text-[#EDEBE6] [text-shadow:0_4px_20px_rgba(18,18,18,0.95),0_1px_6px_rgba(0,0,0,0.9)] sm:text-[3vw] md:text-[2.2vw]">
          <span className="block">I build AI that answers</span>
          <span className="block">from real data.</span>
        </p>
      </div>

      {/* Bottom-right Scroll button */}
      <motion.div
        initial={false}
        animate={{ opacity: hasScrolled ? 0 : 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.3,
          ease: "easeOut",
        }}
        className={`absolute bottom-6 right-[5.5%] z-30 sm:bottom-10 md:bottom-12 md:right-[8%] ${
          hasScrolled ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        <button
          type="button"
          onClick={handleScrollButtonClick}
          tabIndex={hasScrolled ? -1 : 0}
          aria-hidden={hasScrolled}
          aria-label="Scroll to story section"
          className="group relative inline-flex rounded-full p-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          {/* Outer soft blue-to-orange hover glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500 to-orange-500 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-65 group-focus-visible:opacity-65"
          />

          {/* 1px border: subtle at rest, blue-to-orange gradient on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-white/15 transition-opacity duration-300 group-hover:opacity-0"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-orange-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          />

          {/* Inner surface */}
          <span className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#141416]/90 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDEBE6] backdrop-blur-md">
            {/* Click ripple */}
            {ripple && !prefersReducedMotion && (
              <motion.span
                key={ripple.key}
                aria-hidden="true"
                initial={{ scale: 0, opacity: 0.55 }}
                animate={{ scale: 3.2, opacity: 0 }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                onAnimationComplete={() => setRipple(null)}
                style={{
                  left: ripple.x,
                  top: ripple.y,
                }}
                className="pointer-events-none absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-400 to-orange-400"
              />
            )}

            <span className="relative z-10">Scroll</span>
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 3.5, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative z-10 inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#EDEBE6]" />
            </motion.span>
          </span>
        </button>
      </motion.div>
    </section>
  );
}
