"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gift, MapPin, Phone, Snowflake, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  XMAS_GROUPS,
  XMAS_PROMO,
  formatNaira,
  type PromoGroup,
} from "@/lib/christmas-promo";
import { cn } from "@/lib/utils";

const GOLD = "#E6C36A";
const START = new Date(XMAS_PROMO.startsAt).getTime();
const END = new Date(XMAS_PROMO.endsAt).getTime();

type Phase = "upcoming" | "live" | "ended";
interface Countdown {
  phase: Phase;
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function compute(now: number): Countdown {
  const phase: Phase = now < START ? "upcoming" : now <= END ? "live" : "ended";
  const diff = Math.max(0, (phase === "upcoming" ? START : END) - now);
  return {
    phase,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    mins: Math.floor((diff % 3_600_000) / 60_000),
    secs: Math.floor((diff % 60_000) / 1000),
  };
}

/** null until mounted, which avoids a server/client hydration mismatch. */
function useCountdown(): Countdown | null {
  const [c, setC] = useState<Countdown | null>(null);
  useEffect(() => {
    setC(compute(Date.now()));
    const id = setInterval(() => setC(compute(Date.now())), 1000);
    return () => clearInterval(id);
  }, []);
  return c;
}

const label = (p: Phase) => (p === "upcoming" ? "Sale starts in" : "Sale ends in");

function Snow() {
  const flakes = [
    { l: "8%", d: 0, s: 10 }, { l: "22%", d: 1.2, s: 14 }, { l: "41%", d: 0.6, s: 9 },
    { l: "58%", d: 2, s: 12 }, { l: "74%", d: 0.3, s: 10 }, { l: "90%", d: 1.6, s: 14 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {flakes.map((f, i) => (
        <motion.span
          key={i}
          className="absolute -top-4 text-white/40"
          style={{ left: f.l }}
          animate={{ y: [0, 420], opacity: [0, 0.8, 0], rotate: [0, 180] }}
          transition={{ duration: 8 + i, repeat: Infinity, delay: f.d, ease: "linear" }}
        >
          <Snowflake style={{ width: f.s, height: f.s }} />
        </motion.span>
      ))}
    </div>
  );
}

function TimeBoxes({ c, size = "md" }: { c: Countdown; size?: "sm" | "md" }) {
  const items = [
    { v: c.days, l: "Days" },
    { v: c.hours, l: "Hrs" },
    { v: c.mins, l: "Min" },
    { v: c.secs, l: "Sec" },
  ];
  return (
    <div className="flex items-start gap-2 sm:gap-3" role="timer" aria-label={label(c.phase)}>
      {items.map(({ v, l }) => (
        <div key={l} className="flex flex-col items-center">
          <div
            className={cn(
              "flex items-center justify-center rounded-xl font-display font-medium tabular-nums",
              size === "sm" ? "h-11 w-11 text-xl" : "h-14 w-14 text-2xl sm:h-[4.5rem] sm:w-[4.5rem] sm:text-4xl"
            )}
            style={{
              color: GOLD,
              background: "rgba(230,195,106,0.10)",
              border: "1px solid rgba(230,195,106,0.35)",
            }}
          >
            {String(v).padStart(2, "0")}
          </div>
          <span className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/50">{l}</span>
        </div>
      ))}
    </div>
  );
}

const BG = "linear-gradient(135deg, #0B3B24 0%, #0F5F2E 55%, #0A4321 100%)";

// ── Homepage: floating card over the hero ──────────────────────
export function ChristmasHeroCard() {
  const c = useCountdown();
  if (!c || c.phase === "ended") return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="absolute z-20 left-4 right-4 bottom-[5.5rem] lg:left-auto lg:right-10 xl:right-16 lg:bottom-auto lg:top-28 lg:w-72"
    >
      <Link
        href="/services#christmas"
        className="group relative block overflow-hidden rounded-3xl border p-5"
        style={{ background: BG, borderColor: "rgba(230,195,106,0.4)", boxShadow: "0 24px 60px rgba(0,0,0,0.4)" }}
      >
        <Snow />
        <div className="relative flex lg:flex-col items-center lg:items-stretch justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: GOLD }}>
              <Gift className="h-3.5 w-3.5" /> Christmas Sales
            </p>
            <p className="mt-1 font-display text-2xl lg:text-3xl font-light leading-tight text-white">
              Up to <span className="italic" style={{ color: GOLD }}>₦30,000</span> off
            </p>
            <p className="hidden lg:block mt-1 text-xs text-white/60">
              Spa packages, facials, brows & microneedling · {XMAS_PROMO.rangeLabel}
            </p>
          </div>
          <div className="flex flex-col items-end lg:items-start gap-2 shrink-0">
            <p className="hidden lg:block text-[10px] uppercase tracking-[0.2em] text-white/50">{label(c.phase)}</p>
            <TimeBoxes c={c} size="sm" />
            <span className="hidden lg:inline-flex items-center gap-1 text-xs font-medium text-white group-hover:gap-2 transition-all">
              See all offers <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ── Services hero: slim strip ──────────────────────────────────
export function ChristmasPromoStrip() {
  const c = useCountdown();
  if (!c || c.phase === "ended") return null;
  return (
    <motion.a
      href="#christmas"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.35 }}
      className="relative mx-auto mt-6 flex max-w-3xl flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden rounded-2xl px-5 py-4 text-left"
      style={{ background: BG, border: "1px solid rgba(230,195,106,0.45)" }}
    >
      <Snow />
      <div className="relative flex items-center gap-3">
        <Gift className="h-6 w-6 shrink-0" style={{ color: GOLD }} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: GOLD }}>
            Christmas Sales · {XMAS_PROMO.rangeLabel}
          </p>
          <p className="mt-0.5 text-[11px] text-white/70">Spa packages, facials, brows & more — tap to view prices</p>
        </div>
      </div>
      <div className="relative">
        <TimeBoxes c={c} size="sm" />
      </div>
    </motion.a>
  );
}

// ── Full offers section (homepage + services page) ─────────────
function PriceRows({ group }: { group: PromoGroup }) {
  return (
    <div className="divide-y divide-forest/10">
      {group.rows.map((r) => {
        const save = r.was ? r.was - r.now : 0;
        return (
          <div key={r.name} className="flex items-center justify-between gap-4 py-3.5">
            <div className="min-w-0">
              <p className="font-medium text-forest-dark">{r.name}</p>
              {r.items && (
                <p className="mt-0.5 text-xs text-deep/70 leading-relaxed">{r.items.join(" · ")}</p>
              )}
              {r.note && <p className="mt-0.5 text-xs text-deep/70 leading-relaxed">{r.note}</p>}
            </div>
            <div className="shrink-0 text-right">
              {r.was && <p className="text-xs text-red-800/70 line-through">{formatNaira(r.was)}</p>}
              <p className="rounded-full bg-forest px-3 py-1 text-sm font-semibold text-white">{formatNaira(r.now)}</p>
              {save > 0 && (
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-red-800">
                  Save {formatNaira(save)}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ChristmasOffers({ id = "christmas" }: { id?: string }) {
  const c = useCountdown();
  const [active, setActive] = useState(XMAS_GROUPS[0].id);
  if (!c || c.phase === "ended") return null;
  const group = XMAS_GROUPS.find((g) => g.id === active) ?? XMAS_GROUPS[0];

  return (
    <section id={id} className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border shadow-glass-lg" style={{ borderColor: "rgba(230,195,106,0.5)" }}>
        {/* Header */}
        <div className="relative overflow-hidden px-6 py-10 text-center sm:px-10" style={{ background: BG }}>
          <Snow />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: GOLD, borderColor: "rgba(230,195,106,0.5)" }}>
              <Sparkles className="h-3.5 w-3.5" /> {XMAS_PROMO.rangeLabel}
            </span>
            <h2 className="mt-4 font-display text-4xl font-light text-white sm:text-6xl">
              Christmas <span className="italic" style={{ color: GOLD }}>Sales</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/70 sm:text-base">
              Festive savings on our spa packages, facials, brows and skin treatments.
            </p>
            <p className="mt-6 mb-3 text-[10px] uppercase tracking-[0.25em] text-white/50">{label(c.phase)}</p>
            <div className="flex justify-center"><TimeBoxes c={c} /></div>
          </div>
        </div>

        {/* Body */}
        <div className="bg-ivory px-4 py-6 sm:px-8">
          <div className="-mx-1 flex gap-2 overflow-x-auto pb-3" role="tablist" aria-label="Christmas offers">
            {XMAS_GROUPS.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={g.id === active}
                onClick={() => setActive(g.id)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  g.id === active
                    ? "border-forest bg-forest text-white"
                    : "border-forest/25 text-forest hover:bg-forest/5"
                )}
              >
                {g.tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              role="tabpanel"
              className="mt-2"
            >
              <h3 className="font-display text-2xl text-forest-dark">{group.title}</h3>
              <p className="text-sm text-deep/70">{group.subtitle}</p>
              {group.disclaimer && (
                <p className="mt-2 inline-block rounded-md bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">
                  {group.disclaimer}
                </p>
              )}
              <div className="mt-3"><PriceRows group={group} /></div>
            </motion.div>
          </AnimatePresence>

          {/* Footer / CTA */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl bg-forest/5 p-4 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-forest-dark">
              <a href={XMAS_PROMO.phoneHref} className="inline-flex items-center gap-1.5 font-medium hover:underline">
                <Phone className="h-4 w-4" /> {XMAS_PROMO.phone}
              </a>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {XMAS_PROMO.location}</span>
            </div>
            <div className="flex gap-3">
              <a href={XMAS_PROMO.whatsappHref} target="_blank" rel="noopener noreferrer"
                 className="rounded-full border border-forest px-5 py-2.5 text-sm font-medium text-forest hover:bg-forest hover:text-white transition-colors">
                WhatsApp us
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-white hover:bg-forest-dark transition-colors">
                Book your offer <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] text-deep/50">
            Offers valid {XMAS_PROMO.rangeLabel}. Microneedling requires a suitability assessment; skin renewal requires a consultation.
          </p>
        </div>
      </div>
    </section>
  );
}
