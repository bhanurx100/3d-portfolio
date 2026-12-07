"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  Bike,
  BookOpen,
  Building2,
  Car,
  ChefHat,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleUser,
  Coffee,
  Compass,
  CookingPot,
  CreditCard,
  Flame,
  Heart,
  HelpCircle,
  Home,
  KeyRound,
  Laptop,
  Lock,
  Luggage,
  MapPin,
  Minus,
  Mountain,
  Plus,
  Search,
  Share,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  Sofa,
  Sparkles,
  Star,
  Trees,
  User,
  UtensilsCrossed,
  WashingMachine,
  Waves,
  Wifi,
  Zap,
  Bell,
} from "lucide-react";
import { A } from "@/data/assets";
import { CATEGORIES, HOST_PROPERTIES, INITIAL_TRIPS, STAYS, TODAY, findStay, formatINR } from "./data";

const SPRING = { type: "spring", stiffness: 420, damping: 40, mass: 0.9 };

const AMENITY_ICON = {
  "Wi-Fi": Wifi,
  Breakfast: Coffee,
  Meals: UtensilsCrossed,
  Pool: Waves,
  "Private pool": Waves,
  "Air conditioning": Snowflake,
  Workspace: Laptop,
  Parking: Car,
  Laundry: WashingMachine,
  Washer: WashingMachine,
  Housekeeping: Sparkles,
  Lockers: Lock,
  "Power backup": Zap,
  "Full kitchen": CookingPot,
  "Self check-in": KeyRound,
  Terrace: Trees,
  Garden: Trees,
  Courtyard: Trees,
  "Chef on call": ChefHat,
  "Mountain view": Mountain,
  Heater: Flame,
  Bonfire: Flame,
  Café: Coffee,
  "Bike rental": Bike,
  Bicycles: Bike,
  "Common lounge": Sofa,
  Library: BookOpen,
};

/* ------------------------------------------------------------------ */
/*  iOS chrome                                                         */
/* ------------------------------------------------------------------ */

function StatusBar({ light = false }) {
  const c = light ? "#fff" : "#111113";
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex h-[54px] items-center justify-between px-[34px] pt-[6px]">
      <span className="text-[17px] font-semibold tracking-[-0.02em]" style={{ color: c }}>
        9:41
      </span>
      <span className="flex items-center gap-[6px]" style={{ color: c }}>
        <svg width="18" height="12" viewBox="0 0 18 12" fill={c} aria-hidden="true">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={c} aria-hidden="true">
          <path d="M8 2.4c2.3 0 4.4.9 6 2.4l1.2-1.2A10.2 10.2 0 0 0 8 .6 10.2 10.2 0 0 0 .8 3.6L2 4.8a8.4 8.4 0 0 1 6-2.4Zm0 3.4c1.4 0 2.6.5 3.6 1.4l1.2-1.2A7 7 0 0 0 8 4a7 7 0 0 0-4.8 2l1.2 1.2c1-.9 2.2-1.4 3.6-1.4Zm0 3.4c-.6 0-1.1.2-1.5.6L8 11.3l1.5-1.5c-.4-.4-.9-.6-1.5-.6Z" />
        </svg>
        <span className="relative flex h-[13px] w-[27px] items-center rounded-[4px] border p-[1.5px]" style={{ borderColor: light ? "rgba(255,255,255,.5)" : "rgba(17,17,19,.4)" }}>
          <span className="h-full w-[80%] rounded-[2px]" style={{ background: c }} />
          <span className="absolute -right-[3px] h-[4px] w-[1.5px] rounded-r" style={{ background: light ? "rgba(255,255,255,.5)" : "rgba(17,17,19,.4)" }} />
        </span>
      </span>
    </div>
  );
}

const HomeIndicator = ({ light = false }) => (
  <div className="pointer-events-none absolute inset-x-0 bottom-[8px] z-50 flex justify-center">
    <span className="h-[5px] w-[134px] rounded-full" style={{ background: light ? "#fff" : "#111113" }} />
  </div>
);

const TABS = [
  { id: "explore", label: "Explore", icon: Compass },
  { id: "saved", label: "Saved", icon: Heart },
  { id: "trips", label: "Trips", icon: Luggage },
  { id: "hosting", label: "Hosting", icon: Building2 },
  { id: "profile", label: "Profile", icon: CircleUser },
];

function TabBar({ tab, onChange, badge }) {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-30 h-[84px] border-t border-[rgba(17,17,19,0.08)] bg-[rgba(250,248,244,0.86)] backdrop-blur-xl">
      <ul className="flex h-[50px] items-stretch">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <li key={t.id} className="flex-1">
              <button
                type="button"
                onClick={() => onChange(t.id)}
                className="flex h-full w-full flex-col items-center justify-center gap-[3px] pt-[6px]"
                style={{ color: active ? "#111113" : "#a1a1a6" }}
                aria-current={active ? "page" : undefined}
              >
                <span className="relative">
                  <t.icon size={23} strokeWidth={active ? 2.2 : 1.8} fill={active && t.id === "saved" ? "#111113" : "none"} />
                  {t.id === "trips" && badge > 0 && (
                    <span className="absolute -right-2 -top-1 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-[#c8452f] px-1 text-[10px] font-semibold text-white">
                      {badge}
                    </span>
                  )}
                </span>
                <span className="text-[10px] font-medium tracking-[0.01em]">{t.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Segmented({ items, value, onChange }) {
  return (
    <div className="relative flex rounded-[9px] bg-[rgba(118,108,96,0.12)] p-[2px]">
      {items.map((it) => {
        const active = value === it.id;
        return (
          <button key={it.id} type="button" onClick={() => onChange(it.id)} className="relative z-10 flex-1 py-[6px] text-[13px] font-medium text-[#111113]">
            {active && <motion.span layoutId={`seg-${items.map((i) => i.id).join("")}`} className="absolute inset-0 -z-10 rounded-[7px] bg-white shadow-[0_3px_8px_rgba(0,0,0,0.12),0_1px_1px_rgba(0,0,0,0.04)]" transition={SPRING} />}
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

function Switch({ on, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className="relative h-[31px] w-[51px] shrink-0 rounded-full transition-colors duration-200"
      style={{ background: on ? "#34c759" : "rgba(120,120,128,0.16)" }}
    >
      <motion.span className="absolute top-[2px] h-[27px] w-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.15),0_3px_1px_rgba(0,0,0,0.06)]" animate={{ left: on ? 22 : 2 }} transition={SPRING} />
    </button>
  );
}

function Stepper({ value, onChange, min = 1, max = 10, step = 1, format = (v) => v }) {
  return (
    <div className="flex items-center gap-3">
      <button type="button" aria-label="Decrease" disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))} className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(17,17,19,0.18)] text-[#111113] disabled:opacity-30">
        <Minus size={14} />
      </button>
      <span className="min-w-[28px] text-center text-[16px] font-medium tabular-nums">{format(value)}</span>
      <button type="button" aria-label="Increase" disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))} className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(17,17,19,0.18)] text-[#111113] disabled:opacity-30">
        <Plus size={14} />
      </button>
    </div>
  );
}

const Photo = ({ id, alt = "", sizes = "393px", className = "" }) => (
  <Image src={A(id)} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} draggable={false} />
);

const Rating = ({ value, reviews, light = false }) => (
  <span className={`flex items-center gap-1 text-[13px] ${light ? "text-white" : "text-[#111113]"}`}>
    <Star size={12} className="fill-current" />
    <span className="font-semibold">{value.toFixed(2)}</span>
    {reviews != null && <span className={light ? "text-white/70" : "text-[#6e6e73]"}>({reviews})</span>}
  </span>
);

const HeartButton = ({ saved, onToggle, className = "" }) => (
  <motion.button
    type="button"
    whileTap={{ scale: 0.82 }}
    onClick={(e) => {
      e.stopPropagation();
      onToggle();
    }}
    aria-label={saved ? "Remove from saved" : "Save"}
    className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-md ${className}`}
  >
    <Heart size={17} className={saved ? "fill-[#e0453a] text-[#e0453a]" : "text-[#111113]"} />
  </motion.button>
);

const LargeTitle = ({ title, eyebrow, right }) => (
  <div className="flex items-end justify-between px-5 pb-3 pt-[58px]">
    <div>
      {eyebrow && <p className="text-[13px] font-medium text-[#6e6e73]">{eyebrow}</p>}
      <h1 className="text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-[#111113]">{title}</h1>
    </div>
    {right}
  </div>
);

/* ------------------------------------------------------------------ */
/*  Screens                                                            */
/* ------------------------------------------------------------------ */

function ExploreScreen({ app }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STAYS.filter((s) => (category === "all" || s.category === category) && (!q || `${s.name} ${s.city} ${s.area} ${s.kind}`.toLowerCase().includes(q)));
  }, [category, query]);
  const featured = list.slice(0, 4);
  const nearby = list.length > 4 ? list.slice(4) : list;

  return (
    <div className="ios-scroll h-full overflow-y-auto pb-[110px]">
      <LargeTitle
        eyebrow="Good evening, Riya"
        title="Find your stay"
        right={
          <button type="button" onClick={() => app.setTab("profile")} aria-label="Profile" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#111113] text-[14px] font-semibold text-[#f5f5f7]">
            R
          </button>
        }
      />
      <div className="px-5">
        <label className="flex h-[50px] items-center gap-3 rounded-[16px] bg-white px-4 shadow-[0_6px_24px_-10px_rgba(17,17,19,0.25)]">
          <Search size={18} className="text-[#111113]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search city, area or stay" className="h-full flex-1 bg-transparent text-[15px] text-[#111113] outline-none placeholder:text-[#a1a1a6]" />
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(17,17,19,0.12)]">
            <SlidersHorizontal size={14} />
          </span>
        </label>
      </div>
      <div className="ios-scroll-x mt-4 flex gap-2 overflow-x-auto px-5 pb-1">
        {CATEGORIES.map((c) => {
          const active = category === c.id;
          return (
            <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={`shrink-0 rounded-full px-4 py-[9px] text-[14px] font-medium transition-colors ${active ? "bg-[#111113] text-[#f5f5f7]" : "bg-white text-[#111113] shadow-[0_1px_0_rgba(17,17,19,0.06)]"}`}>
              {c.label}
            </button>
          );
        })}
      </div>

      {list.length === 0 ? (
        <p className="px-5 pt-16 text-center text-[15px] text-[#6e6e73]">No stays match “{query}”.</p>
      ) : (
        <>
          <div className="mt-6 flex items-baseline justify-between px-5">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">Featured</h2>
            <span className="text-[14px] text-[#6e6e73]">{list.length} stays</span>
          </div>
          <div className="ios-scroll-x mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2">
            {featured.map((s) => (
              <motion.div key={s.id} role="button" tabIndex={0} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), app.openStay(s.id))} whileTap={{ scale: 0.98 }} onClick={() => app.openStay(s.id)} className="relative h-[340px] cursor-pointer w-[272px] shrink-0 snap-start overflow-hidden rounded-[24px] text-left">
                <Photo id={s.photos[0]} alt={s.name} sizes="300px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/0" />
                <span className="absolute left-3 top-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-[#111113] backdrop-blur-md">{s.kind}</span>
                <HeartButton saved={app.saved.includes(s.id)} onToggle={() => app.toggleSave(s.id)} className="absolute right-3 top-3" />
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <p className="text-[21px] font-semibold leading-tight tracking-[-0.02em]">{s.name}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[13px] text-white/80">
                      <MapPin size={12} /> {s.area}, {s.city}
                    </span>
                    <Rating value={s.rating} light />
                  </div>
                  <p className="mt-2 text-[15px]">
                    <b className="font-semibold">{formatINR(s.price)}</b> <span className="text-white/70">/ {s.unit === "bed" ? "bed" : "night"}</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <h2 className="mt-6 px-5 text-[20px] font-semibold tracking-[-0.02em] text-[#111113]">Popular near you</h2>
          <ul className="mt-2 px-5">
            {nearby.map((s) => (
              <li key={s.id}>
                <button type="button" onClick={() => app.openStay(s.id)} className="flex w-full items-center gap-3 border-b border-[rgba(17,17,19,0.07)] py-3 text-left">
                  <span className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[14px]">
                    <Photo id={s.photos[0]} alt={s.name} sizes="80px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[16px] font-semibold tracking-[-0.01em] text-[#111113]">{s.name}</span>
                    <span className="block text-[13px] text-[#6e6e73]">
                      {s.kind} · {s.city}
                    </span>
                    <span className="mt-1 flex items-center justify-between">
                      <Rating value={s.rating} reviews={s.reviews} />
                      <span className="text-[14px] text-[#111113]">
                        <b className="font-semibold">{formatINR(s.price)}</b>
                        <span className="text-[#6e6e73]"> / {s.unit === "bed" ? "bed" : "night"}</span>
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function DetailScreen({ app, stayId }) {
  const s = findStay(stayId);
  const [photo, setPhoto] = useState(0);
  const galleryRef = useRef(null);
  const option = s.options.find((o) => o.id === app.booking.optionId) || s.options[0];

  const onGalleryScroll = () => {
    const el = galleryRef.current;
    if (el) setPhoto(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="relative h-full bg-[#f5f5f7]">
      <StatusBar light />
      <div className="ios-scroll h-full overflow-y-auto pb-[120px]">
        <div className="relative h-[372px]">
          <div ref={galleryRef} onScroll={onGalleryScroll} className="ios-scroll-x flex h-full snap-x snap-mandatory overflow-x-auto">
            {s.photos.map((p, i) => (
              <div key={`${p}-${i}`} className="relative h-full w-full shrink-0 snap-center">
                <Photo id={p} alt={`${s.name} photo ${i + 1}`} sizes="393px" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/45 to-transparent" />
          <div className="absolute inset-x-4 top-[56px] flex justify-between">
            <motion.button type="button" whileTap={{ scale: 0.9 }} onClick={app.back} aria-label="Back" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-md">
              <ChevronLeft size={20} className="text-[#111113]" />
            </motion.button>
            <span className="flex gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/85 backdrop-blur-md">
                <Share size={16} className="text-[#111113]" />
              </span>
              <HeartButton saved={app.saved.includes(s.id)} onToggle={() => app.toggleSave(s.id)} />
            </span>
          </div>
          <span className="absolute bottom-9 right-4 rounded-full bg-black/55 px-2.5 py-1 text-[12px] font-medium text-white backdrop-blur">
            {photo + 1} / {s.photos.length}
          </span>
        </div>

        <div className="relative -mt-6 rounded-t-[28px] bg-[#f5f5f7] px-5 pt-6">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#111113]">{s.kind}</p>
          <h1 className="mt-1 text-[27px] font-bold leading-[1.12] tracking-[-0.025em] text-[#111113]">{s.name}</h1>
          <p className="mt-1 text-[15px] text-[#6e6e73]">
            {s.area}, {s.city}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <Rating value={s.rating} reviews={`${s.reviews} reviews`} />
            <span className="flex items-center gap-1 rounded-full bg-[#e5e5ea] px-2 py-0.5 text-[12px] font-medium text-[#3a3a3c]">
              <ShieldCheck size={12} /> Verified stay
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3 border-y border-[rgba(17,17,19,0.08)] py-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#111113] text-[16px] font-semibold text-[#f5f5f7]">{s.host[0]}</span>
            <span>
              <span className="block text-[15px] font-semibold text-[#111113]">Hosted by {s.host}</span>
              <span className="block text-[13px] text-[#6e6e73]">Usually responds within an hour</span>
            </span>
          </div>

          <h2 className="mt-5 text-[18px] font-semibold tracking-[-0.015em] text-[#111113]">Choose your {s.unit === "property" ? "stay" : s.unit}</h2>
          <div className="mt-3 space-y-2">
            {s.options.map((o) => {
              const active = option.id === o.id;
              return (
                <button key={o.id} type="button" onClick={() => app.setBooking((b) => ({ ...b, optionId: o.id }))} className={`flex w-full items-center justify-between rounded-[16px] border bg-white px-4 py-3 text-left transition-colors ${active ? "border-[#111113]" : "border-transparent"}`}>
                  <span>
                    <span className="block text-[15px] font-semibold text-[#111113]">{o.name}</span>
                    <span className="block text-[13px] text-[#6e6e73]">{o.spec}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="text-[14px] font-medium text-[#111113]">{formatINR(s.price + o.delta)}</span>
                    <span className={`flex h-[22px] w-[22px] items-center justify-center rounded-full border ${active ? "border-[#111113] bg-[#111113]" : "border-[rgba(17,17,19,0.25)]"}`}>{active && <Check size={13} className="text-white" />}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <h2 className="mt-6 text-[18px] font-semibold tracking-[-0.015em] text-[#111113]">What this place offers</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
            {s.amenities.map((a) => {
              const Icon = AMENITY_ICON[a] || Check;
              return (
                <li key={a} className="flex items-center gap-2.5 text-[14px] text-[#111113]">
                  <Icon size={18} strokeWidth={1.7} className="text-[#6e6e73]" />
                  {a}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-[18px] bg-white p-4">
            <div className="flex items-center gap-1 text-[#111113]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={13} className="fill-current" />
              ))}
            </div>
            <p className="mt-2 text-[15px] leading-snug text-[#111113]">“{s.review.text}”</p>
            <p className="mt-2 text-[13px] text-[#6e6e73]">{s.review.name} · stayed last month</p>
          </div>

          <p className="mt-5 flex items-start gap-2 text-[13px] leading-snug text-[#6e6e73]">
            <KeyRound size={15} className="mt-0.5 shrink-0" />
            Free cancellation until 48 hours before check-in. Pay securely in the app.
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between border-t border-[rgba(17,17,19,0.08)] bg-[rgba(250,248,244,0.92)] px-5 pb-[30px] pt-3 backdrop-blur-xl">
        <span>
          <span className="block text-[17px] font-semibold text-[#111113]">
            {formatINR(s.price + option.delta)} <span className="text-[14px] font-normal text-[#6e6e73]">/ night</span>
          </span>
          <span className="block text-[13px] text-[#6e6e73] underline decoration-[rgba(17,17,19,0.3)] underline-offset-2">
            {app.booking.nights} nights · {app.booking.guests} guests
          </span>
        </span>
        <motion.button type="button" whileTap={{ scale: 0.96 }} onClick={() => app.openSheet(s.id)} className="rounded-[14px] bg-[#111113] px-7 py-[14px] text-[16px] font-semibold text-[#f5f5f7]">
          Reserve
        </motion.button>
      </div>
    </div>
  );
}

const DAYS = Array.from({ length: 14 }, (_, i) => ({ d: 10 + i, w: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"][i % 7] }));

function BookingSheet({ app, stayId }) {
  const s = findStay(stayId);
  const option = s.options.find((o) => o.id === app.booking.optionId) || s.options[0];
  const [range, setRange] = useState([2, 2 + app.booking.nights]);
  const [stage, setStage] = useState("review"); // review | paying | done
  const nights = Math.max(1, range[1] - range[0]);
  const nightly = s.price + option.delta;
  const subtotal = nightly * nights;
  const fee = Math.round(subtotal * 0.06);
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + fee + taxes;

  const [pickingEnd, setPickingEnd] = useState(false);
  // First tap sets check-in, second tap (later day) sets check-out.
  const pickDay = (i) => {
    if (pickingEnd && i > range[0]) {
      setRange([range[0], i]);
      setPickingEnd(false);
    } else {
      const start = Math.min(i, DAYS.length - 2);
      setRange([start, start + 1]);
      setPickingEnd(true);
    }
  };

  const pay = () => {
    setStage("paying");
    setTimeout(() => {
      setStage("done");
      app.addTrip({ stayId: s.id, option: option.name, dates: `${DAYS[range[0]].d} – ${DAYS[Math.min(range[1], 13)].d} Jan`, nights, guests: app.booking.guests, total });
    }, 1100);
  };

  return (
    <>
      <motion.div className="absolute inset-0 z-40 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={stage === "paying" ? undefined : app.closeSheet} />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-50 h-[700px] rounded-t-[30px] bg-[#f5f5f7] shadow-[0_-20px_60px_rgba(0,0,0,0.25)]"
        initial={{ y: 720 }}
        animate={{ y: 0 }}
        exit={{ y: 720 }}
        transition={SPRING}
        role="dialog"
        aria-label="Confirm and pay"
      >
        <div className="flex justify-center pt-2">
          <span className="h-[5px] w-9 rounded-full bg-[rgba(17,17,19,0.2)]" />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {stage !== "done" ? (
            <motion.div key="review" className="ios-scroll h-[660px] overflow-y-auto px-5 pb-10" exit={{ opacity: 0, scale: 0.98 }}>
              <div className="flex items-center justify-between pt-3">
                <button type="button" onClick={app.closeSheet} className="text-[16px] text-[#6e6e73]">
                  Cancel
                </button>
                <h2 className="text-[17px] font-semibold text-[#111113]">Confirm and pay</h2>
                <span className="w-[50px]" />
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-[18px] bg-white p-3">
                <span className="relative h-[64px] w-[64px] overflow-hidden rounded-[12px]">
                  <Photo id={s.photos[0]} alt={s.name} sizes="70px" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-semibold text-[#111113]">{s.name}</span>
                  <span className="block text-[13px] text-[#6e6e73]">{option.name}</span>
                  <Rating value={s.rating} reviews={s.reviews} />
                </span>
              </div>

              <h3 className="mt-6 text-[15px] font-semibold text-[#111113]">Dates · January</h3>
              <div className="ios-scroll-x -mx-5 mt-3 flex gap-1.5 overflow-x-auto px-5">
                {DAYS.map((day, i) => {
                  const inRange = i > range[0] && i < range[1];
                  const edge = i === range[0] || i === range[1];
                  return (
                    <button key={day.d} type="button" onClick={() => pickDay(i)} className={`flex h-[62px] w-[46px] shrink-0 flex-col items-center justify-center rounded-[14px] text-[#111113] transition-colors ${edge ? "bg-[#111113] text-[#f5f5f7]" : inRange ? "bg-[#e5e5ea]" : "bg-white"}`}>
                      <span className={`text-[11px] ${edge ? "text-[#f5f5f7]/70" : "text-[#6e6e73]"}`}>{day.w}</span>
                      <span className="text-[17px] font-semibold">{day.d}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-[16px] bg-white px-4 py-3">
                <span>
                  <span className="block text-[15px] font-semibold text-[#111113]">Guests</span>
                  <span className="block text-[13px] text-[#6e6e73]">Adults and children</span>
                </span>
                <Stepper value={app.booking.guests} max={8} onChange={(g) => app.setBooking((b) => ({ ...b, guests: g }))} />
              </div>

              <h3 className="mt-6 text-[15px] font-semibold text-[#111113]">Price details</h3>
              <dl className="mt-2 space-y-2 text-[15px] text-[#111113]">
                <div className="flex justify-between">
                  <dt className="text-[#6e6e73]">
                    {formatINR(nightly)} × {nights} nights
                  </dt>
                  <dd>{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6e6e73]">Service fee</dt>
                  <dd>{formatINR(fee)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#6e6e73]">Taxes (GST)</dt>
                  <dd>{formatINR(taxes)}</dd>
                </div>
                <div className="flex justify-between border-t border-[rgba(17,17,19,0.1)] pt-3 text-[17px] font-semibold">
                  <dt>Total</dt>
                  <dd>{formatINR(total)}</dd>
                </div>
              </dl>

              <motion.button type="button" whileTap={{ scale: 0.98 }} disabled={stage === "paying"} onClick={pay} className="mt-6 flex h-[54px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#111113] text-[17px] font-semibold text-[#f5f5f7]">
                {stage === "paying" ? (
                  <motion.span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} />
                ) : (
                  <>
                    <CreditCard size={18} /> Confirm &amp; pay {formatINR(total)}
                  </>
                )}
              </motion.button>
              <p className="mt-3 text-center text-[12px] text-[#a1a1a6]">Prototype · no real payment is taken</p>
            </motion.div>
          ) : (
            <motion.div key="done" className="flex h-[660px] flex-col items-center px-8 pt-24 text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={SPRING}>
              <motion.span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#111113]" initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14 }}>
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#f5f5f7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.25, duration: 0.5 }} />
                </svg>
              </motion.span>
              <h2 className="mt-8 text-[28px] font-bold tracking-[-0.025em] text-[#111113]">You&apos;re going to {s.city}!</h2>
              <p className="mt-2 text-[15px] leading-snug text-[#6e6e73]">
                {s.name} is confirmed for {nights} nights. Your check-in pass is ready in Trips.
              </p>
              <motion.button type="button" whileTap={{ scale: 0.97 }} onClick={app.viewTrips} className="mt-10 h-[54px] w-full rounded-[16px] bg-[#111113] text-[17px] font-semibold text-[#f5f5f7]">
                View trip
              </motion.button>
              <button type="button" onClick={app.closeSheet} className="mt-4 text-[15px] font-medium text-[#6e6e73]">
                Keep exploring
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

/** Deterministic QR-like pass pattern derived from the booking id. */
function PassCode({ seed }) {
  const cells = useMemo(() => {
    let h = 0;
    for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const out = [];
    for (let i = 0; i < 21 * 21; i += 1) {
      h = (h * 1103515245 + 12345) >>> 0;
      out.push((h >> 16) & 1);
    }
    return out;
  }, [seed]);
  const finder = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  return (
    <svg viewBox="0 0 21 21" className="h-[150px] w-[150px]" shapeRendering="crispEdges" aria-label="Check-in pass code">
      {cells.map((v, i) => {
        const x = i % 21;
        const y = Math.floor(i / 21);
        if (finder(x, y)) return null;
        return v ? <rect key={i} x={x} y={y} width="1" height="1" fill="#111113" /> : null;
      })}
      {[
        [0, 0],
        [14, 0],
        [0, 14],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" fill="none" stroke="#111113" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#111113" />
        </g>
      ))}
    </svg>
  );
}

function TripsScreen({ app }) {
  const [seg, setSeg] = useState("upcoming");
  const [openPass, setOpenPass] = useState(app.trips.find((t) => t.status === "upcoming")?.id || null);
  const list = app.trips.filter((t) => t.status === seg);
  return (
    <div className="ios-scroll h-full overflow-y-auto pb-[110px]">
      <LargeTitle title="Trips" />
      <div className="px-5">
        <Segmented
          items={[
            { id: "upcoming", label: "Upcoming" },
            { id: "past", label: "Past" },
          ]}
          value={seg}
          onChange={setSeg}
        />
      </div>
      <div className="mt-4 space-y-4 px-5">
        {list.length === 0 && <p className="pt-16 text-center text-[15px] text-[#6e6e73]">No {seg} trips yet.</p>}
        {list.map((t) => {
          const s = findStay(t.stayId);
          const open = openPass === t.id;
          return (
            <motion.div layout key={t.id} className="overflow-hidden rounded-[22px] bg-white shadow-[0_10px_30px_-18px_rgba(17,17,19,0.35)]">
              <div className="relative h-[150px]">
                <Photo id={s.photos[0]} alt={s.name} sizes="360px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${t.status === "upcoming" ? "bg-[#34c759] text-white" : "bg-white/85 text-[#111113]"}`}>
                  {t.status === "upcoming" ? "Confirmed" : "Completed"}
                </span>
                <div className="absolute inset-x-4 bottom-3 text-white">
                  <p className="text-[19px] font-semibold tracking-[-0.02em]">{s.name}</p>
                  <p className="text-[13px] text-white/80">
                    {s.city} · {t.dates}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-[14px]">
                <span className="text-[#6e6e73]">
                  {t.option} · {t.guests} guests
                </span>
                <span className="font-semibold text-[#111113]">{formatINR(t.total)}</span>
              </div>
              {t.status === "upcoming" && (
                <>
                  <button type="button" onClick={() => setOpenPass(open ? null : t.id)} className="flex w-full items-center justify-between border-t border-[rgba(17,17,19,0.07)] px-4 py-3 text-[15px] font-medium text-[#111113]">
                    Check-in pass
                    <ChevronRight size={18} className={`transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={SPRING} className="overflow-hidden">
                        <div className="flex flex-col items-center gap-2 pb-5 pt-1">
                          <PassCode seed={t.id} />
                          <p className="text-[13px] font-medium tracking-[0.12em] text-[#111113]">{t.id}</p>
                          <p className="text-[12px] text-[#6e6e73]">Show at the front desk · {s.unit} assigned at check-in</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function SavedScreen({ app }) {
  const list = STAYS.filter((s) => app.saved.includes(s.id));
  return (
    <div className="ios-scroll h-full overflow-y-auto pb-[110px]">
      <LargeTitle title="Saved" eyebrow={`${list.length} stays`} />
      {list.length === 0 ? (
        <div className="flex flex-col items-center px-10 pt-24 text-center">
          <Heart size={36} className="text-[#a1a1a6]" />
          <p className="mt-4 text-[17px] font-semibold text-[#111113]">Nothing saved yet</p>
          <p className="mt-1 text-[14px] text-[#6e6e73]">Tap the heart on any stay to keep it here.</p>
          <button type="button" onClick={() => app.setTab("explore")} className="mt-6 rounded-full bg-[#111113] px-5 py-2.5 text-[15px] font-semibold text-[#f5f5f7]">
            Start exploring
          </button>
        </div>
      ) : (
        <motion.ul layout className="grid grid-cols-2 gap-3 px-5">
          <AnimatePresence>
            {list.map((s) => (
              <motion.li key={s.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }} transition={SPRING}>
                <div role="button" tabIndex={0} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), app.openStay(s.id))} onClick={() => app.openStay(s.id)} className="w-full cursor-pointer text-left">
                  <span className="relative block aspect-square overflow-hidden rounded-[18px]">
                    <Photo id={s.photos[0]} alt={s.name} sizes="180px" />
                    <HeartButton saved onToggle={() => app.toggleSave(s.id)} className="absolute right-2 top-2 h-8 w-8" />
                  </span>
                  <span className="mt-2 block truncate text-[14px] font-semibold text-[#111113]">{s.name}</span>
                  <span className="block text-[12px] text-[#6e6e73]">
                    {s.city} · {formatINR(s.price)}
                  </span>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}

const CELL_STYLE = {
  b: "bg-[#111113] text-[#f5f5f7]",
  a: "bg-white text-[#111113] border border-[rgba(17,17,19,0.12)]",
  x: "bg-[repeating-linear-gradient(135deg,#e5e5ea_0_4px,#efeff4_4px_8px)] text-[#a1a1a6]",
};

function HostingScreen({ app }) {
  const [propIdx, setPropIdx] = useState(0);
  const [cells, setCells] = useState(() => HOST_PROPERTIES.map((p) => p.cells.split("")));
  const [prices, setPrices] = useState(() => HOST_PROPERTIES.map((p) => p.price));
  const [smart, setSmart] = useState(true);
  const p = HOST_PROPERTIES[propIdx];
  const grid = cells[propIdx];
  const booked = grid.filter((c) => c === "b").length;
  const occupancy = Math.round((booked / grid.length) * 100);
  const monthly = booked * prices[propIdx] * 26;

  const tapCell = (i) => {
    if (grid[i] === "b") {
      app.toast("Booked by a guest — open the reservation to change it");
      return;
    }
    setCells((all) => all.map((g, gi) => (gi === propIdx ? g.map((c, ci) => (ci === i ? (c === "a" ? "x" : "a") : c)) : g)));
  };

  return (
    <div className="ios-scroll h-full overflow-y-auto pb-[110px]">
      <LargeTitle eyebrow="Owner hub" title="Hosting" right={<Bell size={22} className="mb-1 text-[#111113]" />} />
      <div className="px-5">
        <Segmented items={HOST_PROPERTIES.map((h, i) => ({ id: i, label: h.name.split(" ")[0] }))} value={propIdx} onChange={setPropIdx} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 px-5">
        {[
          ["Occupancy", `${occupancy}%`],
          ["Check-ins", "3 today"],
          ["This month", `₹${(monthly / 100000).toFixed(1)}L`],
        ].map(([k, v]) => (
          <div key={k} className="rounded-[16px] bg-white p-3">
            <p className="text-[11px] font-medium text-[#6e6e73]">{k}</p>
            <p className="mt-1 text-[19px] font-bold tracking-[-0.02em] text-[#111113]">{v}</p>
          </div>
        ))}
      </div>

      <div className="mx-5 mt-4 rounded-[20px] bg-white p-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-[16px] font-semibold text-[#111113]">Tonight · {p.unitLabel}</h2>
          <span className="text-[12px] text-[#6e6e73]">Tap to block / open</span>
        </div>
        <div className="mt-3 grid grid-cols-6 gap-1.5">
          {grid.map((c, i) => (
            <motion.button key={i} type="button" layout whileTap={{ scale: 0.88 }} onClick={() => tapCell(i)} className={`flex aspect-square items-center justify-center rounded-[10px] text-[12px] font-semibold ${CELL_STYLE[c]}`} aria-label={`${p.unitLabel.slice(0, -1)} ${i + 1}: ${c === "b" ? "booked" : c === "a" ? "available" : "blocked"}`}>
              {i + 1}
            </motion.button>
          ))}
        </div>
        <div className="mt-3 flex gap-4 text-[12px] text-[#6e6e73]">
          {[
            ["b", "Booked"],
            ["a", "Available"],
            ["x", "Blocked"],
          ].map(([k, l]) => (
            <span key={k} className="flex items-center gap-1.5">
              <span className={`h-3 w-3 rounded-[4px] ${CELL_STYLE[k]}`} />
              {l}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-5 mt-3 rounded-[20px] bg-white px-4">
        <div className="flex items-center justify-between border-b border-[rgba(17,17,19,0.07)] py-3">
          <span>
            <span className="block text-[15px] font-semibold text-[#111113]">Nightly price</span>
            <span className="block text-[12px] text-[#6e6e73]">Per {p.unitLabel.slice(0, -1).toLowerCase()}</span>
          </span>
          <Stepper value={prices[propIdx]} min={300} max={50000} step={prices[propIdx] >= 5000 ? 500 : 50} format={formatINR} onChange={(v) => setPrices((all) => all.map((x, i) => (i === propIdx ? v : x)))} />
        </div>
        <div className="flex items-center justify-between py-3">
          <span>
            <span className="block text-[15px] font-semibold text-[#111113]">Smart pricing</span>
            <span className="block text-[12px] text-[#6e6e73]">Adjust for weekends &amp; demand</span>
          </span>
          <Switch on={smart} onChange={setSmart} label="Smart pricing" />
        </div>
      </div>

      <h2 className="mt-5 px-5 text-[16px] font-semibold text-[#111113]">Today</h2>
      <ul className="mx-5 mt-2 rounded-[20px] bg-white px-4">
        {TODAY.map((t, i) => (
          <li key={t.name} className={`flex items-center gap-3 py-3 ${i < TODAY.length - 1 ? "border-b border-[rgba(17,17,19,0.07)]" : ""}`}>
            <span className={`flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold ${t.type === "in" ? "bg-[#e3f5e7] text-[#1f7a35]" : "bg-[#efeff4] text-[#3a3a3c]"}`}>
              {t.name
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </span>
            <span className="flex-1">
              <span className="block text-[15px] font-medium text-[#111113]">{t.name}</span>
              <span className="block text-[12px] text-[#6e6e73]">{t.detail}</span>
            </span>
            <ChevronRight size={16} className="text-[#a1a1a6]" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProfileScreen({ app }) {
  const [notify, setNotify] = useState(true);
  const rows = [
    { icon: User, label: "Personal information" },
    { icon: CreditCard, label: "Payments & payouts" },
    { icon: Bell, label: "Notifications", toggle: true },
    { icon: Home, label: "Switch to hosting", action: () => app.setTab("hosting") },
    { icon: HelpCircle, label: "Help centre" },
  ];
  return (
    <div className="ios-scroll h-full overflow-y-auto pb-[110px]">
      <LargeTitle title="Profile" />
      <div className="mx-5 flex items-center gap-4 rounded-[20px] bg-white p-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#111113] text-[24px] font-semibold text-[#f5f5f7]">R</span>
        <span>
          <span className="block text-[19px] font-semibold tracking-[-0.02em] text-[#111113]">Riya Sharma</span>
          <span className="block text-[13px] text-[#6e6e73]">
            {app.trips.length} trips · {app.saved.length} saved
          </span>
        </span>
      </div>
      <ul className="mx-5 mt-4 rounded-[20px] bg-white px-4">
        {rows.map((r, i) => (
          <li key={r.label} className={i < rows.length - 1 ? "border-b border-[rgba(17,17,19,0.07)]" : ""}>
            <div role={r.toggle ? undefined : "button"} tabIndex={r.toggle ? undefined : 0} onClick={r.action} onKeyDown={(e) => e.key === "Enter" && r.action?.()} className="flex w-full items-center gap-3 py-3.5 text-left">
              <r.icon size={19} strokeWidth={1.8} className="text-[#111113]" />
              <span className="flex-1 text-[15px] text-[#111113]">{r.label}</span>
              {r.toggle ? <Switch on={notify} onChange={setNotify} label="Notifications" /> : <ChevronRight size={16} className="text-[#a1a1a6]" />}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-[12px] text-[#a1a1a6]">StayEase · private build · v0.9</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  App shell & navigation                                             */
/* ------------------------------------------------------------------ */

const SCENES = {
  explore: { tab: "explore", stay: null, sheet: false },
  detail: { tab: "explore", stay: "cove", sheet: false },
  booking: { tab: "explore", stay: "cove", sheet: true },
  trips: { tab: "trips", stay: null, sheet: false },
  saved: { tab: "saved", stay: null, sheet: false },
  hosting: { tab: "hosting", stay: null, sheet: false },
  profile: { tab: "profile", stay: null, sheet: false },
};

/**
 * StayEase iOS prototype. `scene` drives it from outside (scroll walkthroughs); every control
 * inside stays fully interactive.
 */
export default function StayEaseApp({ scene = "explore" }) {
  const initial = SCENES[scene] || SCENES.explore;
  const [tab, setTab] = useState(initial.tab);
  const [stay, setStay] = useState(initial.stay);
  const [sheet, setSheet] = useState(initial.sheet ? initial.stay : null);
  const [saved, setSaved] = useState(["cove", "dar-noor", "pine"]);
  const [trips, setTrips] = useState(INITIAL_TRIPS);
  const [newTrips, setNewTrips] = useState(0);
  const [booking, setBooking] = useState({ optionId: null, nights: 3, guests: 2 });
  const [toastMsg, setToastMsg] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    const next = SCENES[scene] || SCENES.explore;
    setTab(next.tab);
    setStay(next.stay);
    setSheet(next.sheet ? next.stay : null);
  }, [scene]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const app = {
    saved,
    trips,
    booking,
    setBooking,
    setTab: (t) => {
      setStay(null);
      setSheet(null);
      setTab(t);
      if (t === "trips") setNewTrips(0);
    },
    openStay: (id) => {
      setBooking((b) => ({ ...b, optionId: null }));
      setStay(id);
    },
    back: () => setStay(null),
    openSheet: (id) => setSheet(id),
    closeSheet: () => setSheet(null),
    toggleSave: (id) => {
      setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
      app.toast(saved.includes(id) ? "Removed from saved" : "Saved to your list");
    },
    addTrip: (t) => {
      setTrips((all) => [{ id: `SE-${4822 + all.length}`, status: "upcoming", ...t }, ...all]);
      setNewTrips((n) => n + 1);
    },
    viewTrips: () => {
      setSheet(null);
      setStay(null);
      setTab("trips");
      setNewTrips(0);
    },
    toast: (msg) => {
      setToastMsg(msg);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastMsg(null), 1800);
    },
  };

  const groupId = useId();
  const Screen = { explore: ExploreScreen, saved: SavedScreen, trips: TripsScreen, hosting: HostingScreen, profile: ProfileScreen }[tab];

  return (
    <LayoutGroup id={groupId}>
    <div className="stayease-app relative h-full w-full overflow-hidden bg-[#f5f5f7] text-[#111113]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={tab} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1, x: stay ? -90 : 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
          <Screen app={app} />
        </motion.div>
      </AnimatePresence>

      {!stay && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[54px] bg-[rgba(245,245,247,0.82)] backdrop-blur-xl" />
          <StatusBar />
        </>
      )}

      <AnimatePresence>
        {stay && (
          <motion.div key={stay} className="absolute inset-0 z-30 shadow-[-20px_0_40px_rgba(0,0,0,0.15)]" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={SPRING}>
            <DetailScreen app={app} stayId={stay} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{!stay && <TabBar key="tabbar" tab={tab} onChange={app.setTab} badge={newTrips} />}</AnimatePresence>

      <AnimatePresence>{sheet && <BookingSheet key="sheet" app={app} stayId={sheet} />}</AnimatePresence>

      <AnimatePresence>
        {toastMsg && (
          <motion.div key={toastMsg} className="pointer-events-none absolute inset-x-0 top-[60px] z-[60] flex justify-center" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={SPRING}>
            <span className="rounded-full bg-[#111113]/90 px-4 py-2 text-[13px] font-medium text-[#f5f5f7] backdrop-blur">{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <HomeIndicator />
    </div>
    </LayoutGroup>
  );
}
