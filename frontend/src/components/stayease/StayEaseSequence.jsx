"use client";

import { useRef } from "react";
import Link from "next/link";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import StayRing from "@/components/stayease/StayRing";
import { CATEGORIES, STATUS, STAYEASE } from "@/data/stayease";

export const StatusChip = ({ className = "" }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full border border-fg/10 bg-surface/80 px-3 py-1.5 text-[12px] font-medium text-ink backdrop-blur ${className}`}
  >
    <span className="relative flex h-1.5 w-1.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16a34a] opacity-60" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
    </span>
    Building privately · Launching soon
  </span>
);

export const StatusColumns = () => (
  <div className="grid gap-4 md:grid-cols-3">
    {STATUS.map((col) => (
      <div key={col.key} className="rounded-3xl border border-fg/[0.07] bg-surface p-6 shadow-[0_20px_50px_-30px_rgba(20,24,32,0.25)]" data-status={col.key}>
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2 w-2 rounded-full ${
              col.key === "built" ? "bg-[#16a34a]" : col.key === "progress" ? "bg-[#f59e0b]" : "border border-fg/30"
            }`}
          />
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-fg">{col.label}</span>
        </div>
        <p className="mt-1 text-[13px] text-mut">{col.note}</p>
        <ul className="mt-5 space-y-3">
          {col.items.map((it) => (
            <li key={it} className="flex gap-3 text-[14.5px] leading-snug text-ink/85">
              <span className="mt-[9px] h-px w-3 shrink-0 bg-fg/25" />
              {it}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

function Heading() {
  return (
    <div className="flex flex-col items-center px-5 text-center">
      <StatusChip />
      <h2 className="f-display mt-5 text-[clamp(3.4rem,10vw,8rem)] leading-[0.88] text-fg">StayEase</h2>
      <p className="mt-3 max-w-md text-[clamp(1rem,1.6vw,1.2rem)] leading-snug tracking-[-0.01em] text-ink/70">
        {STAYEASE.headline[0]} {STAYEASE.headline[1]} Hotels, PGs, hostels, apartments and villas on one platform.
      </p>
    </div>
  );
}

function EnterLink() {
  return (
    <Link
      href={STAYEASE.route}
      className="group inline-flex items-center gap-2.5 rounded-full bg-fg px-5 py-3 text-sm font-medium text-page transition-transform duration-300 hover:-translate-y-0.5"
      data-testid="stayease-enter-link"
    >
      Try the live prototype
      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Home flagship: one pinned scene. Scroll (or drag/swipe) spins every kind of stay past you. */
export default function StayEaseSequence() {
  const reduced = useReducedMotion();
  const root = useRef(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const rotation = useTransform(scrollYProgress, [0, 1], [10, -330]);

  if (reduced) {
    return (
      <section id="projects" data-testid="stayease-static" className="relative overflow-hidden border-t border-fg/10 py-28">
        <Heading />
        <StayRing items={CATEGORIES} autoSpin={false} className="mt-14" />
        <div className="mt-10 flex justify-center">
          <EnterLink />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={root}
      id="projects"
      data-testid="stayease-sequence"
      className="relative h-[260vh] border-t border-fg/10"
      aria-label="StayEase, flagship product"
    >
      {/* top padding clears the fixed header so nothing sits underneath it */}
      <div className="sticky top-0 flex h-[100dvh] flex-col items-center justify-between overflow-hidden pb-[4vh] pt-[max(5.5rem,10vh)]">
        <Heading />
        <StayRing items={CATEGORIES} scrollRotation={rotation} className="my-auto" />
        <EnterLink />
      </div>
    </section>
  );
}
