"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Logo } from "./Primitives";
import ThemeToggle from "./ThemeToggle";
import { CONTACT_CONFIG } from "@/data/siteConfig";
import { useHash } from "@/lib/navigation";

gsap.registerPlugin(ScrollTrigger);

export const scrollToY = (y) =>
  window.__lenis
    ? window.__lenis.scrollTo(y, { duration: 1.3 })
    : window.scrollTo({ top: y, behavior: "smooth" });

export const SmoothScroll = () => {
  const pathname = usePathname();
  const hash = useHash();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const l = new Lenis({ lerp: 0.095 });
    window.__lenis = l;
    l.on("scroll", ScrollTrigger.update);
    let id;
    const raf = (t) => {
      l.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      l.destroy();
      window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    const go = () => {
      const el = hash ? document.querySelector(hash) : null;
      const y = el ? el.getBoundingClientRect().top + window.scrollY : 0;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
      ScrollTrigger.refresh();
    };
    const t = setTimeout(go, hash ? 260 : 30);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return null;
};

const accentFor = () => "rgb(var(--c-fg))";

export const DoorTransition = () => {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const firstRender = useRef(true);
  const [animKey, setAnimKey] = useState(null);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setAnimKey(pathname);
  }, [pathname]);

  if (reduced || !animKey) return null;
  const c = accentFor(pathname);
  return (
    <div key={animKey} className="pointer-events-none fixed inset-0 z-[90] flex overflow-hidden" aria-hidden="true">
      {[-1, 1].map((d) => (
        <motion.div
          key={d}
          className="h-full w-1/2"
          style={{
            background: "rgb(var(--c-page))",
            [d < 0 ? "borderRight" : "borderLeft"]: `1px solid ${c}`,
            boxShadow: `0 0 90px ${c}44`,
          }}
          initial={{ x: 0 }}
          animate={{ x: `${d * 102}%` }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1], delay: 0.06 }}
        />
      ))}
    </div>
  );
};

const LINKS = [
  { to: "/", label: "Home", tag: "Entrance" },
  { to: "/#about", label: "About", tag: "The builder" },
  { to: "/#projects", label: "StayEase", tag: "Flagship" },
  { to: "/#services", label: "Services", tag: "What I build" },
  { to: "/#contact", label: "Contact", tag: "Let's build" },
];

export const FOOTER_LINKS = [...LINKS, { to: "/products/stayease", label: "StayEase walkthrough" }];

const HEADER_LINKS = [
  { to: "/#about", label: "About", id: "about" },
  { to: "/#projects", label: "StayEase", id: "projects" },
  { to: "/#services", label: "Services", id: "services" },
  { to: "/#contact", label: "Contact", id: "contact" },
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const hash = useHash();
  const router = useRouter();
  const reduced = useReducedMotion();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      window.__lenis?.stop?.();
    } else {
      document.body.style.overflow = "";
      window.__lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start?.();
    };
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return undefined;
    }
    const ids = HEADER_LINKS.map((l) => l.id);
    const observers = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 },
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((io) => io.disconnect());
  }, [pathname]);

  const handleLinkClick = (e, to) => {
    setOpen(false);
    document.body.style.overflow = "";
    window.__lenis?.start?.();
    if (to.startsWith("/#")) {
      const targetId = to.slice(2);
      e.preventDefault();
      if (pathname === "/") {
        const el = document.getElementById(targetId);
        if (el) {
          requestAnimationFrame(() => {
            scrollToY(el.getBoundingClientRect().top + window.scrollY);
          });
        }
      } else {
        router.push(to);
      }
    } else if (to === "/" && pathname === "/") {
      e.preventDefault();
      requestAnimationFrame(() => scrollToY(0));
    }
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[60] flex h-14 items-center justify-between px-5 backdrop-blur-md md:px-10"
        style={{
          background: "rgb(var(--c-page) / .62)",
          borderBottom: "1px solid rgb(var(--c-fg) / .08)",
          color: "rgb(var(--c-fg))",
        }}
        data-testid="site-header"
      >
        <Link
          href="/"
          onClick={(e) => handleLinkClick(e, "/")}
          className="flex items-center gap-3"
          data-testid="nav-logo-link"
          style={{ "--ink": "rgb(var(--c-fg))", "--acc": accentFor(pathname) }}
        >
          <Logo />
          <span className="f-mono hidden text-[10px] tracking-[0.2em] sm:block">Bhanuprasad L</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {HEADER_LINKS.map((l) => {
            const active = pathname === "/" && (activeSection === l.id || hash === `#${l.id}`);
            return (
              <Link
                key={l.to}
                href={l.to}
                onClick={(e) => handleLinkClick(e, l.to)}
                data-testid={`nav-${l.label.toLowerCase()}-link`}
                className={`f-mono link-line pb-0.5 !text-[10px] tracking-[0.2em] transition-opacity duration-300 hover:opacity-100 ${
                  active ? "opacity-100 text-[var(--acc)]" : "opacity-65"
                }`}
                style={{ "--acc": accentFor(pathname) }}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-fg/10 text-fg transition-colors hover:border-fg/30 active:scale-95"
          data-testid="nav-menu-toggle"
          aria-expanded={open}
          aria-controls="site-index-overlay"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-300 ${
                open ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[6.5px] h-px w-5 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-300 ${
                open ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-index-overlay"
            data-testid="nav-menu-overlay"
            data-lenis-prevent
            className="fixed inset-0 z-[55] flex flex-col justify-between overflow-y-auto px-5 pb-10 pt-24 md:px-10"
            style={{ background: "rgb(var(--c-page))", color: "rgb(var(--c-fg))" }}
            initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduced ? 0.12 : 0.36, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {LINKS.map((l, i) => (
                <li key={l.to} className="border-b border-fg/10">
                  <Link
                    href={l.to}
                    onClick={(e) => handleLinkClick(e, l.to)}
                    data-testid={`menu-${l.label.toLowerCase()}-link`}
                    className="group flex items-baseline justify-between gap-6 py-3 md:py-3.5"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="f-mono opacity-50">0{i + 1}</span>
                      <motion.span
                        className="f-display block text-4xl transition-transform duration-500 group-hover:translate-x-4 sm:text-6xl md:text-7xl"
                        initial={reduced ? false : { y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: reduced ? 0 : 0.15 + i * 0.04, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {l.label}
                      </motion.span>
                    </span>
                    <span className="f-mono opacity-60 text-right">{l.tag}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-fg/10 pt-6">
              <span className="f-mono c-mut">Bhanuprasad L · Product engineer</span>
              <a
                href="/#contact"
                onClick={(e) => handleLinkClick(e, "/#contact")}
                className="inline-flex items-center gap-2 rounded-full border border-fg/50 bg-fg/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-fg transition-colors hover:bg-fg hover:text-page"
                data-testid="menu-email-link"
              >
                <span>Start a project</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
