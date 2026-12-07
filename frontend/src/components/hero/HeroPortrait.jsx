"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { A } from "@/data/assets";

const EASE = [0.16, 1, 0.3, 1];

// Stage is 4:5. The disc sits behind head and shoulders.
const DOT = "inset(42% 46% 54% 46% round 50%)";
const DISC = "inset(10% 8% 26% 8% round 50%)";

/**
 * One portrait, one transformation:
 * on load a point of light opens into the disc and the cut-out rises out of it;
 * on scroll the disc swells and fades while the portrait lifts away, handing over to the page.
 */
export default function HeroPortrait({ className = "" }) {
  const reduced = useReducedMotion();

  // Scroll transformation across the first viewport.
  const { scrollY } = useScroll();
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const discScale = useTransform(scrollY, [0, vh], [1, 1.35]);
  const discOpacity = useTransform(scrollY, [0, vh * 0.8], [1, 0]);
  const personY = useTransform(scrollY, [0, vh], [0, -60]);
  const personScale = useTransform(scrollY, [0, vh], [1, 0.92]);

  // Pointer parallax (mouse only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 80, damping: 18 });
  const sy = useSpring(py, { stiffness: 80, damping: 18 });
  const personX = useTransform(sx, (v) => v * 14);
  const personPY = useTransform(sy, (v) => v * 8);
  const liftY = useTransform([personY, personPY], ([a, b]) => a + b);
  const discX = useTransform(sx, (v) => v * -12);
  const discY = useTransform(sy, (v) => v * -7);

  const onMove = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      className={`aspect-[4/5] ${className}`}
      onPointerMove={onMove}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      data-testid="hero-portrait"
    >
      {/* disc + orbit: transform on load, swell away on scroll */}
      <motion.div className="absolute inset-0" style={reduced ? undefined : { x: discX, y: discY, scale: discScale, opacity: discOpacity }}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-fg/[0.10] via-fg/[0.05] to-fg/[0.01]"
          initial={reduced ? false : { clipPath: DOT }}
          animate={{ clipPath: DISC }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          style={{ clipPath: DISC }}
        />
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="pointer-events-none absolute left-[2%] top-[4%] w-[96%] text-fg/20"
          initial={reduced ? false : { opacity: 0, scale: 0.6 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 360 }}
          transition={{ opacity: { delay: 0.6, duration: 1 }, scale: { delay: 0.6, duration: 1.4, ease: EASE }, rotate: { duration: 90, ease: "linear", repeat: Infinity } }}
        >
          <circle cx="50" cy="50" r="49.5" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="0.6 1.6" />
          <circle cx="50" cy="0.5" r="0.9" className="fill-fg/60" />
        </motion.svg>
      </motion.div>

      {/* the portrait rises out of the disc */}
      <motion.div
        className="absolute inset-x-[3%] bottom-0 aspect-[1088/1446] [mask-image:linear-gradient(to_top,transparent_0%,black_10%)]"
        style={reduced ? undefined : { x: personX, y: liftY, scale: personScale, transformOrigin: "50% 100%" }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { opacity: 0, y: "14%", filter: "blur(10px)" }}
          animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
          transition={{ duration: 1.3, delay: 0.55, ease: EASE }}
        >
          <Image
            src={A("profile_cutout")}
            alt="Bhanuprasad L"
            fill
            priority
            quality={90}
            sizes="(max-width: 1024px) 100vw, 540px"
            className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.18)]"
          />
        </motion.div>
      </motion.div>

    </div>
  );
}
