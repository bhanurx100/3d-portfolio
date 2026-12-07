"use client";

import { useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Contact from "@/components/contact/Contact";
import { scrollToY } from "@/components/shell/Chrome";
import { Magnetic, MaskLines } from "@/components/shell/Primitives";
import StayEaseSequence from "@/components/stayease/StayEaseSequence";
import HeroPortrait from "@/components/hero/HeroPortrait";
import HeroDesk from "@/components/hero/HeroDesk";
import PassageWorld from "@/components/three/PassageWorld";
import { A } from "@/data/assets";

gsap.registerPlugin(ScrollTrigger);

const PassageScene = dynamic(() => import("@/components/three/PassageScene"), { ssr: false });

const WAYPOINTS = [
  { id: "hero", label: "Entrance" },
  { id: "about", label: "Builder" },
  { id: "projects", label: "StayEase" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Let's build" },
];

const EASE = [0.16, 1, 0.3, 1];

const goTo = (id) => {
  const el = document.getElementById(id);
  if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY);
};

/* ------------------------------------------------------------------ */
/*  01 · The entrance                                                  */
/* ------------------------------------------------------------------ */

function HeroCopy({ rise }) {
  return (
    <>
      <motion.p {...rise(0.45)} className="mx-auto max-w-xl text-[clamp(1.05rem,2vw,1.6rem)] font-medium leading-snug tracking-[-0.025em] text-ink lg:mx-0 lg:mt-5">
        I turn complex ideas into <span className="text-em">digital products</span> people love to use.
      </motion.p>
      <motion.p {...rise(0.55)} className="mx-auto mt-3 hidden max-w-lg text-[15px] leading-relaxed text-ink/65 lg:mx-0 lg:block">
        Websites, web and mobile apps, and the product design behind them. Designed and engineered end to end, from the first sketch to production.
      </motion.p>
      <motion.div {...rise(0.65)} className="mt-5 flex items-center justify-center gap-2.5 lg:mt-7 lg:justify-start lg:gap-3">
        <Magnetic>
          <button
            type="button"
            onClick={() => goTo("contact")}
            data-testid="hero-start-project-btn"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-fg px-4 py-3 text-[13.5px] font-medium text-page transition-transform duration-300 hover:-translate-y-0.5 lg:px-5 lg:text-sm"
          >
            Start a project
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </Magnetic>
        <Link
          href="/products/stayease"
          data-testid="hero-explore-stayease"
          className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-fg/15 bg-surface/70 px-4 py-3 text-[13.5px] font-medium text-fg backdrop-blur transition-colors hover:border-fg/40 lg:px-5 lg:text-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
          Explore StayEase
        </Link>
      </motion.div>
    </>
  );
}

function Entrance() {
  const reduced = useReducedMotion();
  const rise = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      id="hero"
      data-testid="hero-stage"
      className="relative flex h-[100svh] min-h-[620px] flex-col overflow-x-clip px-5 pb-[max(4.25rem,7svh)] pt-[calc(3.5rem+2.5svh)] lg:h-auto lg:min-h-[100dvh] lg:flex-row lg:items-center lg:px-16 lg:pb-6 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 45%, rgb(var(--c-page) / 0.25), rgb(var(--c-page) / 0.9) 75%)" }}
      />

      {/* Phones: name → portrait (fills the space left) → tagline and actions. Nothing overlaps.
          Laptops: text left, portrait right. */}
      <div className="relative mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 flex-col lg:grid lg:flex-none lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="order-1 text-center lg:col-span-5 lg:text-left">
          <motion.p {...rise(0.1)} className="f-mono flex items-center justify-center gap-3 text-mut lg:justify-start">
            <span className="hidden h-px w-8 bg-fg/40 lg:block" />
            Product engineer · Designer · Builder
          </motion.p>
          <MaskLines
            as="h1"
            inView={false}
            delay={0.2}
            lines={["Bhanuprasad L"]}
            className="f-display mt-3 whitespace-nowrap text-[clamp(2.4rem,12vw,4.6rem)] leading-[0.9] text-fg lg:text-[clamp(3.2rem,4.7vw,5.6rem)]"
            data-testid="hero-headline"
          />

          <div className="hidden lg:block">
            <HeroCopy rise={rise} />
          </div>
        </div>

        <div className="order-2 flex min-h-0 flex-1 items-end justify-center pt-4 lg:hidden">
          <HeroPortrait className="relative h-full max-w-full" />
        </div>

        {/* large screens: the desk photo beside the text */}
        <HeroDesk className="hidden lg:order-2 lg:col-span-7 lg:col-start-6 lg:block" />

        <div className="order-3 pt-5 text-center lg:hidden">
          <HeroCopy rise={rise} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  02 · The builder                                                   */
/* ------------------------------------------------------------------ */

const PRINCIPLES = [
  { title: "Product thinking", body: "I start with the problem, the people and the outcome — then decide what is worth building." },
  { title: "Design sensibility", body: "Interfaces should feel calm and obvious. I design the flows and the details, not just the screens." },
  { title: "Engineering depth", body: "Data models, APIs, auth and performance are designed to hold up when real users arrive." },
  { title: "End-to-end ownership", body: "From the first sketch to deployment and iteration — one person accountable for the whole product." },
];

const WORK_ON = [
  "Digital experiences & custom websites",
  "Web and mobile applications",
  "SaaS and business platforms",
  "Product design & UX architecture",
  "Backend systems & integrations",
];

function Builder() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced || !root.current) return undefined;
    const ctx = gsap.context(() => {
      // Same shape language as the hero: the photo opens from a disc into its full 4:3 frame.
      const st = { trigger: "[data-portrait]", start: "top 88%", end: "top 35%", scrub: 0.8 };
      gsap.fromTo(
        "[data-portrait-img]",
        { clipPath: "inset(18% 30% 18% 30% round 50%)" },
        { clipPath: "inset(0% 0% 0% 0% round 4%)", ease: "power2.out", scrollTrigger: st },
      );
      gsap.fromTo("[data-portrait-img] img", { scale: 1.25 }, { scale: 1, ease: "power2.out", scrollTrigger: st });
      const st2 = { trigger: "[data-about-portrait]", start: "top 90%", end: "top 30%", scrub: 0.8 };
      gsap.fromTo("[data-about-disc]", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, ease: "power2.out", scrollTrigger: st2 });
      gsap.fromTo("[data-about-cutout]", { yPercent: 14, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: st2 });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="about"
      ref={root}
      data-testid="builder-section"
      className="relative border-t border-fg/10 px-5 py-28 md:px-12 md:py-36 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-page/70" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          {/* Desk photo at its native 4:3 ratio: never cropped once open. */}
          <figure data-portrait className="relative mx-auto w-full lg:hidden">
            <div data-portrait-img className="relative aspect-[1448/1086] w-full overflow-hidden rounded-[24px] bg-raised shadow-[0_40px_90px_-40px_rgba(20,24,32,0.45)]">
              <Image
                src={A("profile_desk")}
                alt="Bhanuprasad L at work"
                fill
                quality={90}
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover will-change-transform"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-[13px] text-mut">
              <span className="font-medium text-fg">At the desk</span>
              <span>Designing and building StayEase</span>
            </figcaption>
          </figure>

          {/* Large screens: the cut-out portrait rises out of its disc (the hero shows the desk photo there). */}
          <figure data-about-portrait className="relative mx-auto hidden w-full max-w-[500px] lg:sticky lg:top-24 lg:block">
            <div className="relative aspect-[4/5] w-full">
              <div data-about-disc className="absolute inset-[8%_6%_24%_6%] rounded-full bg-gradient-to-b from-fg/[0.10] via-fg/[0.05] to-fg/[0.01]" />
              <div data-about-cutout className="absolute inset-x-[3%] bottom-0 aspect-[1088/1446] [mask-image:linear-gradient(to_top,transparent_0%,black_10%)]">
                <Image
                  src={A("profile_cutout")}
                  alt="Bhanuprasad L"
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 500px, 1px"
                  className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.18)]"
                />
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between border-t border-fg/10 pt-4 text-[13px] text-mut">
              <span className="font-medium text-fg">Bhanuprasad L</span>
              <span>Product engineer</span>
            </figcaption>
          </figure>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <span className="f-mono c-acc">The builder</span>
          <MaskLines
            as="h2"
            lines={["I understand why a product should exist, how it should work, and how to build it."]}
            className="f-display mt-4 text-[clamp(1.9rem,3.3vw,3.3rem)] leading-[1.02] text-fg"
          />

          <div className="mt-12 grid gap-x-10 gap-y-9 border-t border-fg/10 pt-10 sm:grid-cols-2">
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} data-passage-reveal="clip">
                <span className="f-mono c-mut">0{i + 1}</span>
                <h3 className="f-display mt-2 text-3xl text-fg">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-fg/10 bg-surface/80 p-6" data-passage-reveal>
            <span className="f-mono c-acc">What I work on</span>
            <ul className="mt-4 flex flex-wrap gap-2">
              {WORK_ON.map((w) => (
                <li key={w} className="rounded-full border border-fg/12 px-3.5 py-1.5 text-[13px] text-ink/85">
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · What I build                                                  */
/* ------------------------------------------------------------------ */

const SERVICES = [
  {
    title: "Websites",
    line: "Sites that load fast, read clearly and turn visitors into customers.",
    body: "Business websites, product launches, portfolios and landing pages. Custom-designed, hand-built, responsive to the pixel, and fast on real phones.",
    deliverables: ["Custom design", "Responsive build", "CMS", "SEO & analytics", "Hosting & launch"],
  },
  {
    title: "Product design",
    line: "From a rough idea to screens a developer can ship.",
    body: "Discovery, user flows, wireframes, interactive prototypes and a design system, so the product is decided before a line of code is written.",
    deliverables: ["Discovery", "User flows", "Prototypes", "Design systems", "Handoff"],
  },
  {
    title: "Full products",
    line: "Web and mobile apps, SaaS and internal tools, built end to end.",
    body: "Frontend, backend, auth, database, payments and integrations. One person accountable from the first sketch to production and the updates after it.",
    deliverables: ["Web & mobile apps", "APIs & databases", "Auth & payments", "Dashboards", "Deployment"],
  },
];

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" data-testid="services-section" className="relative border-t border-fg/10 px-5 py-28 md:px-12 md:py-36 lg:px-16">
      <div className="pointer-events-none absolute inset-0 bg-page/80" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <MaskLines
            as="h2"
            lines={["What I can", "build for you."]}
            className="f-display text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.92] text-fg lg:col-span-8"
          />
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/65 lg:col-span-4">
            Designed and engineered by me, held to the same standard as StayEase.
          </p>
        </div>

        <ul className="mt-16 border-t border-fg/12">
          {SERVICES.map((s, i) => {
            const active = open === i;
            return (
              <li
                key={s.title}
                className="border-b border-fg/12"
                data-testid={`service-${i + 1}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={active}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-5 py-7 text-left md:gap-10 md:py-9"
                >
                  <span className="f-mono text-ink/40">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`f-display text-[clamp(2.2rem,6.4vw,5.6rem)] leading-[0.95] transition-colors duration-500 ${
                      active ? "text-fg" : "text-fg/35 group-hover:text-fg/70"
                    }`}
                  >
                    {s.title}
                  </span>
                  <motion.span
                    animate={{ rotate: active ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-fg/15 text-xl text-fg md:h-12 md:w-12"
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 md:grid-cols-12 md:pl-[calc(2.5rem+10.5px*2)]">
                        <div className="md:col-span-6">
                          <p className="text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-snug tracking-[-0.02em] text-fg">{s.line}</p>
                          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/65">{s.body}</p>
                        </div>
                        <ul className="flex flex-wrap content-start gap-2 md:col-span-5 md:col-start-8">
                          {s.deliverables.map((d, k) => (
                            <motion.li
                              key={d}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.12 + k * 0.05, duration: 0.4, ease: EASE }}
                              className="rounded-full border border-fg/15 bg-fg/[0.03] px-3.5 py-1.5 text-[13px] text-ink/85"
                            >
                              {d}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <main className="passage-atmosphere text-ink" data-testid="home-page">
      <PassageWorld
        waypoints={WAYPOINTS}
        accent="rgb(var(--c-fg))"
        bg="rgb(var(--c-page))"
        testid="passage-section"
        renderScene={({ progressRef, running, isMobile, onContextLost }) => (
          <PassageScene progressRef={progressRef} running={running} isMobile={isMobile} onContextLost={onContextLost} />
        )}
      >
        <Entrance />
        <Builder />
        <StayEaseSequence />
        <Services />
        <Contact />
      </PassageWorld>
    </main>
  );
}
