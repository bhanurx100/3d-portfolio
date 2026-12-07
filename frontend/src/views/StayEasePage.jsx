"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { scrollToY } from "@/components/shell/Chrome";
import Contact from "@/components/contact/Contact";
import IPhone from "@/components/stayease-app/IPhone";
import StayEaseApp from "@/components/stayease-app/StayEaseApp";
import { StatusChip, StatusColumns } from "@/components/stayease/StayEaseSequence";
import StayRing from "@/components/stayease/StayRing";
import PassageWorld from "@/components/three/PassageWorld";
import { CATEGORIES, DECISIONS, STAYEASE } from "@/data/stayease";

const PassageScene = dynamic(() => import("@/components/three/PassageScene"), { ssr: false });

const EASE = [0.16, 1, 0.3, 1];

const WAYPOINTS = [
  { id: "se-hero", label: "StayEase" },
  { id: "se-walkthrough", label: "Walkthrough" },
  { id: "se-stays", label: "Every stay" },
  { id: "se-status", label: "Status" },
  { id: "contact", label: "Let's build" },
];

const STEPS = [
  {
    scene: "explore",
    label: "Discover",
    title: "One search for every kind of stay.",
    body: "Filter by category, swipe the featured carousel, and open anything near you. Hotels, PG beds, hostel pods, apartments and villas live in one list.",
    try: "Tap a category pill, then a stay.",
  },
  {
    scene: "detail",
    label: "Explore",
    title: "Every listing reads like a product page.",
    body: "Swipe the gallery, compare room or bed options, scan amenities, and read a real review before you commit.",
    try: "Pick a different room option and watch the price update.",
  },
  {
    scene: "booking",
    label: "Book",
    title: "Dates, guests and the full price up front.",
    body: "Choose check-in and check-out on the date strip, set guests, and see the service fee and GST before you pay.",
    try: "Pick two dates and confirm. The trip appears in Trips.",
  },
  {
    scene: "trips",
    label: "Trips",
    title: "Your stay, ready at the door.",
    body: "Upcoming and past trips with a scannable check-in pass, so arrival doesn't depend on a phone call.",
    try: "Expand a trip to reveal its check-in code.",
  },
  {
    scene: "hosting",
    label: "Host",
    title: "Owners run the property from the same app.",
    body: "Live occupancy for every bed, room or unit, nightly pricing, smart pricing, and today's check-ins and check-outs.",
    try: "Switch property, tap a cell, adjust the nightly rate.",
  },
];

const goTo = (id) => {
  const el = document.getElementById(id);
  if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 40);
};

/* ------------------------------------------------------------------ */
/*  Hero: a live device you can use immediately                        */
/* ------------------------------------------------------------------ */

function TiltPhone({ children, className = "" }) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 120, damping: 18 });
  const sy = useSpring(ry, { stiffness: 120, damping: 18 });

  const onMove = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className={className} style={{ perspective: 1400 }} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ rotateX: sx, rotateY: sy, transformStyle: "preserve-3d" }}>{children}</motion.div>
    </div>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const rise = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section id="se-hero" className="relative min-h-[100dvh] px-5 pb-16 pt-28 md:px-12 lg:px-16" data-testid="stayease-hero">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 55% at 70% 50%, rgba(255, 255, 255,0.12), transparent 70%)" }}
      />
      <div className="relative mx-auto grid w-full max-w-[1300px] items-center gap-14 lg:min-h-[calc(100dvh-11rem)] lg:grid-cols-12">
        <div className="lg:col-span-6">
          <motion.div {...rise(0.05)}>
            <Link href="/#projects" className="f-mono inline-flex items-center gap-2 text-ink/60 transition-colors hover:text-ink">
              <ArrowLeft size={14} /> Back to the portfolio
            </Link>
          </motion.div>
          <motion.h1 {...rise(0.15)} className="f-display mt-8 text-[clamp(4rem,12vw,10rem)] leading-[0.84] text-fg">
            Stay<em className="text-em">Ease</em>
          </motion.h1>
          <motion.div {...rise(0.3)}>
            <StatusChip className="mt-7" />
          </motion.div>
          <motion.p {...rise(0.4)} className="f-serif mt-7 text-[clamp(1.6rem,3vw,2.6rem)] leading-tight text-ink">
            {STAYEASE.headline[0]} <em className="text-em">{STAYEASE.headline[1]}</em>
          </motion.p>
          <motion.p {...rise(0.5)} className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-ink/70">
            {STAYEASE.summary} The phone is a working prototype of the app. Tap anything.
          </motion.p>
          <motion.div {...rise(0.6)} className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => goTo("se-walkthrough")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-fg px-5 py-3 text-sm font-medium text-page transition-transform duration-300 hover:-translate-y-0.5"
            >
              Guided walkthrough
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => goTo("contact")}
              className="inline-flex items-center rounded-full border border-fg/15 px-5 py-3 text-sm text-ink transition-colors hover:border-fg/35"
            >
              Build something like this
            </button>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5 lg:col-start-8"
          initial={reduced ? false : { opacity: 0, y: 80, rotateX: 25 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.3, delay: 0.25, ease: EASE }}
          style={{ transformPerspective: 1400 }}
        >
          <TiltPhone className="mx-auto w-[min(78vw,340px,calc((100dvh-10rem)*0.44))] lg:mt-10">
            <IPhone>
              <StayEaseApp scene="explore" />
            </IPhone>
          </TiltPhone>
          <p className="f-mono mt-6 text-center text-ink/45">Live prototype · sample listings</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Walkthrough: steps drive one sticky, fully interactive phone       */
/* ------------------------------------------------------------------ */

function Walkthrough() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.step));
        });
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    stepRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = STEPS[active];

  return (
    <section id="se-walkthrough" className="relative border-t border-fg/10 px-5 py-24 md:px-12 lg:px-16" data-testid="stayease-walkthrough">
      <div className="mx-auto max-w-[1300px]">
        <div className="max-w-2xl">
          <span className="f-mono text-mut">Walkthrough</span>
          <h2 className="f-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] text-fg">
            From search to check-in, <em className="text-em">and back to the owner.</em>
          </h2>
        </div>

        {/* Mobile & tablet: segmented control + one phone. No long scroll. */}
        <div className="mt-10 lg:hidden">
          <div className="ios-scroll-x -mx-5 overflow-x-auto px-5">
            <div className="inline-flex gap-1 rounded-full border border-fg/10 bg-fg/[0.04] p-1">
              {STEPS.map((s, i) => (
                <button
                  key={s.scene}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-[13px] transition-colors ${active === i ? "text-page" : "text-ink/70"}`}
                  aria-pressed={active === i}
                >
                  {active === i && (
                    <motion.span layoutId="se-step-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 420, damping: 38 }} />
                  )}
                  <span className="relative">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
          <motion.div key={step.scene} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }} className="mt-7">
            <h3 className="f-display text-[clamp(1.8rem,6vw,2.6rem)] leading-tight text-fg">{step.title}</h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink/70">{step.body}</p>
            <p className="f-mono mt-4 text-mut">Try it · {step.try}</p>
          </motion.div>
          <div className="mx-auto mt-9 w-[min(80vw,340px)]">
            <IPhone>
              <StayEaseApp scene={step.scene} />
            </IPhone>
          </div>
        </div>

        {/* Desktop: scroll steps on the left, sticky live phone on the right */}
        <div className="mt-6 hidden grid-cols-12 gap-10 lg:grid">
          <ol className="col-span-6">
            {STEPS.map((s, i) => (
              <li
                key={s.scene}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-step={i}
                className="flex min-h-[72vh] flex-col justify-center"
              >
                <div className={`transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-30"}`}>
                  <span className="f-mono text-fg">
                    {String(i + 1).padStart(2, "0")} · {s.label}
                  </span>
                  <h3 className="f-display mt-3 text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1] text-fg">{s.title}</h3>
                  <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-ink/70">{s.body}</p>
                  <p className="f-mono mt-5 inline-flex items-center gap-2 rounded-full border border-fg/30 px-3 py-1.5 text-mut">
                    Try it · {s.try}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="col-span-5 col-start-8">
            <div className="sticky top-0 flex h-[100dvh] items-center justify-center pt-16">
              <div className="relative w-[min(clamp(280px,24vw,340px),calc((100dvh-9rem)*0.44))]">
                <div className="absolute -left-16 top-1/2 flex -translate-y-1/2 flex-col gap-3">
                  {STEPS.map((s, i) => (
                    <button
                      key={s.scene}
                      type="button"
                      aria-label={`Show ${s.label}`}
                      onClick={() => stepRefs.current[i] && scrollToY(stepRefs.current[i].getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.14)}
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${active === i ? "scale-125 bg-fg" : "bg-fg/25 hover:bg-fg/50"}`}
                    />
                  ))}
                </div>
                <IPhone>
                  <StayEaseApp scene={step.scene} />
                </IPhone>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Every stay on one inventory model                                  */
/* ------------------------------------------------------------------ */

function Stays() {
  return (
    <section id="se-stays" className="relative overflow-hidden border-t border-fg/10 py-24" data-testid="stayease-stays">
      <div className="mx-auto max-w-[1300px] px-5 md:px-12 lg:px-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="f-mono text-mut">One inventory model</span>
            <h2 className="f-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] text-fg">
              Every way people <em className="text-em">stay.</em>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-ink/70 lg:col-span-5">
            A bed in a PG, a hotel room and a whole villa are the same bookable unit with different rules for pricing, stay length and availability.
          </p>
        </div>
      </div>
      <StayRing items={CATEGORIES} className="mt-14" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Honest status + engineering decisions                              */
/* ------------------------------------------------------------------ */

function Status() {
  return (
    <section id="se-status" className="relative border-t border-fg/10 px-5 py-24 md:px-12 lg:px-16" data-testid="stayease-status">
      <div className="mx-auto max-w-[1300px]">
        <StatusChip />
        <h2 className="f-display mt-5 text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] text-fg">
          Built in private. <em className="text-em">Launching soon.</em>
        </h2>
        <div className="mt-12">
          <StatusColumns />
        </div>
        <div className="mt-20 grid gap-10 border-t border-fg/10 pt-12 lg:grid-cols-3">
          {DECISIONS.map((d, i) => (
            <div key={d.title}>
              <span className="f-mono text-fg">Decision {String(i + 1).padStart(2, "0")}</span>
              <h3 className="f-display mt-3 text-[1.7rem] leading-tight text-fg">{d.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-ink/68">{d.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function StayEasePage() {
  return (
    <main className="passage-atmosphere text-ink" data-testid="stayease-page">
      <PassageWorld
        waypoints={WAYPOINTS}
        accent="rgb(var(--c-fg))"
        bg="rgb(var(--c-page))"
        testid="stayease-world"
        renderScene={({ progressRef, running, isMobile, onContextLost }) => (
          <PassageScene progressRef={progressRef} running={running} isMobile={isMobile} onContextLost={onContextLost} />
        )}
      >
        <Hero />
        <Walkthrough />
        <Stays />
        <Status />
        <Contact />
      </PassageWorld>
    </main>
  );
}
