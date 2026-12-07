"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { A } from "@/data/assets";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Large-screen hero photo: the desk shot at its exact 4:3 ratio.
 * Load: it opens from a narrow vertical slit into the full frame while the photo settles from a slow zoom.
 * Hover: a gentle 3D tilt with a moving sheen. Scroll: the frame eases back and the photo drifts.
 */
export default function HeroDesk({ className = "" }) {
  const reduced = useReducedMotion();

  const { scrollY } = useScroll();
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const frameScale = useTransform(scrollY, [0, vh], [1, 0.9]);
  const frameY = useTransform(scrollY, [0, vh], [0, 70]);
  const photoY = useTransform(scrollY, [0, vh], ["0%", "6%"]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18 });
  const sy = useSpring(py, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(sx, (v) => v * 7);
  const rotateX = useTransform(sy, (v) => v * -5);
  const sheenX = useTransform(sx, (v) => `${50 + v * 60}%`);
  const sheen = useTransform(sheenX, (x) => `radial-gradient(60% 80% at ${x} 0%, rgba(255,255,255,0.16), transparent 60%)`);

  const onMove = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      className={className}
      style={reduced ? undefined : { scale: frameScale, y: frameY, transformOrigin: "50% 0%" }}
      data-testid="hero-desk"
    >
      <div
        style={{ perspective: 1600 }}
        onPointerMove={onMove}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
        }}
      >
        <motion.div
          className="relative aspect-[1448/1086] w-full overflow-hidden rounded-[28px] bg-raised shadow-[0_60px_120px_-50px_rgba(15,18,24,0.55)] ring-1 ring-fg/10"
          style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={reduced ? false : { clipPath: "inset(0% 46% 0% 46% round 28px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
          transition={{ duration: 1.5, delay: 0.25, ease: EASE }}
        >
          <motion.div
            className="absolute inset-[-4%]"
            style={reduced ? undefined : { y: photoY }}
            initial={reduced ? false : { scale: 1.22 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, delay: 0.25, ease: EASE }}
          >
            <Image
              src={A("profile_desk")}
              alt="Bhanuprasad L working at his desk"
              fill
              priority
              quality={90}
              sizes="(min-width: 1024px) 60vw, 1px"
              className="object-cover"
            />
          </motion.div>
          {!reduced && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: sheen }} />}
        </motion.div>
      </div>

      {/* caption row sits below the photo, never on it */}
      <motion.div
        className="mt-5 flex items-center justify-between gap-6 text-[13px]"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
      >
        <span className="flex items-center gap-2.5 text-ink">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16a34a] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16a34a]" />
          </span>
          At the desk, building StayEase
        </span>
        <span className="text-mut">Websites · Apps · Product design</span>
      </motion.div>
    </motion.div>
  );
}
