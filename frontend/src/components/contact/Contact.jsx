"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Send } from "lucide-react";
import { MaskLines } from "@/components/shell/Primitives";
import { FOOTER_LINKS } from "@/components/shell/Chrome";
import { CONTACT_CONFIG } from "@/data/siteConfig";
import { trackEvent } from "@/lib/analytics";

const PROJECT_TYPES = ["New digital product", "Business website", "Product design", "Web / mobile app", "Something else"];
const SCOPES = ["Landing page", "Multi-page website", "MVP", "Full platform", "Not sure yet"];
const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "Flexible"];

const Chips = ({ label, options, value, onChange, name }) => (
  <fieldset className="mt-6">
    <legend className="f-mono c-mut mb-2.5">{label}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          data-testid={`contact-${name}-${o.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
          className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-colors active:scale-[0.97] ${
            value === o ? "border-[var(--acc)] bg-[var(--acc)] text-page" : "border-fg/15 text-ink/80 hover:border-fg/40"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  </fieldset>
);

const inputCls =
  "w-full rounded-xl border bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-fg/30 transition-colors focus-visible:border-[var(--acc)] focus-visible:outline-none";

export default function Contact() {
  const [type, setType] = useState(PROJECT_TYPES[0]);
  const [scope, setScope] = useState("");
  const [timeline, setTimeline] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goals, setGoals] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const endpoint = (CONTACT_CONFIG.formEndpoint || "").trim();
  const web3Key = (CONTACT_CONFIG.web3formsAccessKey || "").trim();
  const direct = Boolean(endpoint || web3Key);

  const brief = [
    `Project: ${type}`,
    `Scope: ${scope || "—"}`,
    `Timeline: ${timeline || "—"}`,
    "",
    goals.trim(),
    "",
    `${name.trim()} · ${email.trim()}`,
  ].join("\n");

  const submit = async (e) => {
    e.preventDefault();
    const fail = (field, msg) => {
      setError(field);
      setStatus(msg);
    };
    setError("");
    if (goals.trim().length < 12) return fail("goals", "A sentence or two about the idea and its goals helps a lot.");
    if (!name.trim()) return fail("name", "Please add your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return fail("email", "Please add an email I can reply to.");

    const subject = `[Project enquiry · ${type}] ${name.trim()}`;

    if (direct) {
      setSending(true);
      setStatus("Sending…");
      try {
        const res = await fetch(endpoint || "https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(
            endpoint
              ? { name: name.trim(), email: email.trim(), subject, type, scope, timeline, message: goals.trim() }
              : { access_key: web3Key, subject, from_name: name.trim(), replyto: email.trim(), message: brief },
          ),
        });
        if (!res.ok) throw new Error(String(res.status));
        trackEvent("contact_submit", { method: "api", type });
        setGoals("");
        setStatus("Thank you — your brief is in. I'll reply within two working days.");
      } catch {
        setStatus("That didn't go through. Email me directly using the link on the left.");
      } finally {
        setSending(false);
      }
      return;
    }

    trackEvent("contact_submit", { method: "mailto", type });
    window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
    setStatus("Opening your email app with the brief filled in.");
  };

  const channels = [
    { label: "Email", href: `mailto:${CONTACT_CONFIG.email}`, text: CONTACT_CONFIG.email },
    { label: "LinkedIn", href: CONTACT_CONFIG.linkedinUrl, text: "Profile", external: true },
    { label: "GitHub", href: CONTACT_CONFIG.githubUrl, text: "Repositories", external: true },
  ];

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative border-t border-fg/10 px-5 pb-16 pt-28 md:px-12 md:pt-36 lg:px-16"
    >
      {/* the doorway glow at the end of the passage spills onto the final scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,241,214,0.10), transparent 70%), linear-gradient(180deg, transparent, rgb(var(--c-page) / 0.85) 40%)" }}
      />
      <div className="relative mx-auto max-w-[1400px]">
        <span className="f-mono c-acc">Let&apos;s build</span>
        <MaskLines
          as="h2"
          lines={["Have an idea", "worth building?"]}
          className="f-display mt-4 text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] text-fg"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="f-serif text-2xl leading-snug text-ink/90 md:text-[28px]">
              Whether it&apos;s a new digital product, a business website or a complex application — let&apos;s turn your idea into something real.
            </p>
            <ul className="mt-10 border-t border-fg/10">
              {channels.map((c) => (
                <li key={c.label} className="flex items-center justify-between border-b border-fg/10 py-4">
                  <span className="f-serif text-xl">{c.label}</span>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="f-mono c-acc inline-flex items-center gap-1.5 hover:underline"
                  >
                    {c.text} <ArrowUpRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={submit}
            noValidate
            className="rounded-3xl border border-fg/12 bg-surface/85 p-6 backdrop-blur-xl md:p-9 lg:col-span-7 lg:col-start-6"
            data-testid="contact-form"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-fg/10 pb-4">
              <span className="f-mono c-acc">Start a project</span>
              <span className="f-mono c-mut">Replies within 2 working days</span>
            </div>

            <Chips label="What are we building?" name="type" options={PROJECT_TYPES} value={type} onChange={setType} />

            <label className="mt-6 block">
              <span className="f-mono c-mut mb-2.5 block">The idea &amp; its goals</span>
              <textarea
                rows={4}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                aria-invalid={error === "goals"}
                placeholder="What should it do, who is it for, and what does success look like?"
                className={`${inputCls} resize-y ${error === "goals" ? "border-amber-400" : "border-fg/15"}`}
                data-testid="contact-goals-input"
              />
            </label>

            <Chips label="Expected scope" name="scope" options={SCOPES} value={scope} onChange={setScope} />
            <Chips label="Timeline" name="timeline" options={TIMELINES} value={timeline} onChange={setTimeline} />

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="f-mono c-mut mb-2.5 block">Your name</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={error === "name"}
                  className={`${inputCls} ${error === "name" ? "border-amber-400" : "border-fg/15"}`}
                  data-testid="contact-name-input"
                />
              </label>
              <label className="block">
                <span className="f-mono c-mut mb-2.5 block">Email</span>
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={error === "email"}
                  className={`${inputCls} ${error === "email" ? "border-amber-400" : "border-fg/15"}`}
                  data-testid="contact-email-input"
                />
              </label>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--acc)] px-6 py-3 text-sm font-medium text-page transition-transform hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60"
                data-testid="contact-submit-btn"
              >
                <Send size={15} />
                {sending ? "Sending…" : direct ? "Send brief" : "Send brief by email"}
              </button>
              {status && (
                <p className="f-mono c-acc" role={error ? "alert" : "status"} data-testid="contact-status-msg">
                  {status}
                </p>
              )}
            </div>
          </form>
        </div>

        <footer className="mt-24 flex flex-col gap-6 border-t border-fg/10 pt-6 md:flex-row md:items-end md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
            {FOOTER_LINKS.map((l) => (
              <Link key={l.to} href={l.to} className="f-mono link-line pb-1">
                {l.label}
              </Link>
            ))}
          </nav>
          <p className="f-mono c-mut">© 2026 Bhanuprasad L · Product engineer</p>
        </footer>
      </div>
    </section>
  );
}
