"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { A } from "@/data/assets";

const DRAG_DEG_PER_PX = 0.32;

/**
 * 3D ring of stay categories. Works the same on desktop and phones:
 * - `scrollRotation` (optional MotionValue, degrees) lets a parent drive it from scroll;
 * - drag / swipe spins it with inertia, then it settles on the nearest card;
 * - with no scroll driver it drifts slowly on its own.
 */
export default function StayRing({ items, scrollRotation, autoSpin = !scrollRotation, className = "" }) {
  const reduced = useReducedMotion();
  const n = items.length;
  const step = 360 / n;

  const drag = useMotionValue(0);
  const zero = useMotionValue(0);
  const scrollRot = scrollRotation || zero;
  const total = useTransform([scrollRot, drag], ([s, d]) => s + d);

  const [active, setActive] = useState(0);
  const dragging = useRef(false);
  const idleUntil = useRef(0);
  const start = useRef({ x: 0, value: 0, t: 0, lastX: 0, lastT: 0 });

  useMotionValueEvent(total, "change", (deg) => {
    const i = (((Math.round(-deg / step) % n) + n) % n);
    setActive((prev) => (prev === i ? prev : i));
  });

  useAnimationFrame((_, delta) => {
    if (!autoSpin || reduced || dragging.current || performance.now() < idleUntil.current) return;
    drag.set(drag.get() - delta * 0.006);
  });

  const snap = (velocityDegPerSec = 0) => {
    const projected = drag.get() + velocityDegPerSec * 0.35;
    const s = scrollRot.get();
    const target = Math.round((projected + s) / step) * step - s;
    animate(drag, target, { type: "spring", stiffness: 60, damping: 16, velocity: velocityDegPerSec });
  };

  const onPointerDown = (e) => {
    dragging.current = true;
    drag.stop();
    const now = performance.now();
    start.current = { x: e.clientX, value: drag.get(), t: now, lastX: e.clientX, lastT: now, v: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    const now = performance.now();
    const st = start.current;
    const dt = Math.max(1, now - st.lastT);
    st.v = ((e.clientX - st.lastX) * DRAG_DEG_PER_PX * 1000) / dt;
    st.lastX = e.clientX;
    st.lastT = now;
    drag.set(st.value + (e.clientX - st.x) * DRAG_DEG_PER_PX);
  };
  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    idleUntil.current = performance.now() + 2500;
    snap(Math.max(-600, Math.min(600, start.current.v || 0)));
  };

  const goTo = (i) => {
    idleUntil.current = performance.now() + 4000;
    const current = -total.get() / step;
    let diff = i - (((Math.round(current) % n) + n) % n);
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    animate(drag, drag.get() - diff * step, { type: "spring", stiffness: 70, damping: 18 });
  };

  useEffect(() => () => drag.stop(), [drag]);

  const current = items[active];

  return (
    <div className={`relative flex w-full flex-col items-center ${className}`}>
      <div
        className="relative w-full touch-pan-y select-none overflow-visible"
        style={{ perspective: "1700px", perspectiveOrigin: "50% 45%" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        data-testid="stay-ring"
      >
        <div className="ring-stage relative mx-auto" style={{ transformStyle: "preserve-3d", transform: "rotateX(-7deg)" }}>
          <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d", rotateY: total }}>
            {items.map((c, i) => (
              <RingCard key={c.label} item={c} angle={step * i} total={total} />
            ))}
          </motion.div>
        </div>
        {/* floor reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto -mt-2 h-10 w-[70%] rounded-[50%] bg-fg/[0.08] blur-2xl"
        />
      </div>

      <div className="relative z-10 mt-8 flex h-[68px] flex-col items-center text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.03em] text-fg">{current.label}</p>
            <p className="mt-1 text-[13px] text-mut">Booked by {current.unit.toLowerCase()}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 mt-2 flex items-center gap-2" role="tablist" aria-label="Stay categories">
        {items.map((c, i) => (
          <button
            key={c.label}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-label={c.label}
            onClick={() => goTo(i)}
            className="flex h-6 items-center justify-center px-0.5"
          >
            <span className={`block h-1 rounded-full transition-all duration-300 ${active === i ? "w-6 bg-fg" : "w-1.5 bg-fg/20"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

function RingCard({ item, angle, total }) {
  // Cards facing the viewer are bright; cards turning away fade into the dark.
  const facing = useTransform(total, (t) => {
    const rel = ((((angle + t) % 360) + 540) % 360) - 180; // -180..180, 0 = front
    return Math.cos((rel * Math.PI) / 180);
  });
  const opacity = useTransform(facing, [-1, 0, 1], [0.18, 0.5, 1]);

  return (
    <motion.figure
      className="ring-card absolute inset-0 overflow-hidden rounded-[20px] border border-fg/10 bg-raised shadow-[0_30px_60px_-30px_rgba(20,24,32,0.45)]"
      style={{ transform: `rotateY(${angle}deg) translateZ(var(--ring-r))`, opacity }}
    >
      <Image src={A(item.img)} alt={item.label} fill sizes="(max-width: 900px) 42vw, 240px" className="pointer-events-none object-cover" draggable={false} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-3 bottom-3 text-[15px] font-medium tracking-[-0.02em] text-white">{item.label}</figcaption>
    </motion.figure>
  );
}
