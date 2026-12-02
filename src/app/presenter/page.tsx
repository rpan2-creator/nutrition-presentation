"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SLIDES, SPEAKERS, TOTAL_SECONDS } from "@/deck/content";
import { Stage } from "@/deck/Stage";
import { SlideView } from "@/deck/slides";
import { useDeck, useKeys } from "@/deck/sync";
import { StillCtx } from "@/deck/kit";

const LIMIT = 7 * 60;
const mmss = (s: number) => `${s < 0 ? "−" : ""}${Math.floor(Math.abs(s) / 60)}:${String(Math.floor(Math.abs(s)) % 60).padStart(2, "0")}`;

/**
 * Presenter view: this slide, the next one, the script, a 7:00 timer with a
 * budget for each slide, and the demo steps. Stays in sync with the audience
 * window. On a phone it becomes a large-type script with its own page turns.
 */
export default function Presenter() {
  const d = useDeck();
  const { slide, step } = d.pos;
  const meta = SLIDES[slide];

  const [startAt, setStartAt] = useState<number | null>(null);
  const [slideAt, setSlideAt] = useState(0);
  const [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, []);
  const firstSlide = useRef<number | null>(null);
  useEffect(() => {
    setSlideAt(Date.now());
    if (!d.ready) return;
    if (firstSlide.current === null) firstSlide.current = slide;
    // the timer starts on the first page turn, not when the window opens
    else if (slide !== firstSlide.current) setStartAt((s) => s ?? Date.now());
  }, [slide, d.ready]);

  const elapsed = startAt ? (now - startAt) / 1000 : 0;
  const onSlide = now && slideAt ? Math.max(0, (now - slideAt) / 1000) : 0;
  const budgetBefore = useMemo(() => SLIDES.slice(0, slide).reduce((a, s) => a + s.seconds, 0), [slide]);
  const pace = startAt ? elapsed - budgetBefore - Math.min(onSlide, meta.seconds) : 0; // + behind, − ahead

  const extra = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "t" || e.key === "T") setStartAt((s) => (s ? null : Date.now()));
      if (e.key === "r" || e.key === "R") d.reset(slide);
    },
    [d, slide],
  );
  useKeys(d, extra);

  const nextPos = step < meta.steps - 1 ? { slide, step: step + 1 } : slide < SLIDES.length - 1 ? { slide: slide + 1, step: 0 } : null;
  const over = onSlide > meta.seconds;

  return (
    <main className="min-h-dvh bg-night text-porcelain">
      {/* top bar */}
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/10 bg-night/95 px-5 py-3 backdrop-blur">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[34px] font-semibold tabular-nums">{mmss(elapsed)}</span>
          <span className="text-[14px] text-white/50">of {mmss(LIMIT)}</span>
        </div>
        <div className="hidden h-2 w-[220px] overflow-hidden rounded-full bg-white/10 sm:block">
          <div className="h-full rounded-full transition-[width]" style={{ width: `${Math.min(100, (elapsed / LIMIT) * 100)}%`, background: elapsed > LIMIT ? "var(--red)" : elapsed > TOTAL_SECONDS ? "#e9b949" : "#9fd39a" }} />
        </div>
        {startAt ? (
          <span className={`rounded-full px-3 py-1 text-[13px] font-semibold ${pace > 10 ? "bg-red text-white" : pace < -10 ? "bg-white/10" : "bg-[#9fd39a]/20 text-[#cfe9c9]"}`}>
            {Math.abs(pace) <= 10 ? "On pace" : pace > 0 ? `${Math.round(pace)} s behind` : `${Math.round(-pace)} s ahead`}
          </span>
        ) : (
          <button onClick={() => setStartAt(Date.now())} className="rounded-full bg-white/10 px-3 py-1 text-[13px] font-semibold hover:bg-white/20">
            Start timer (T)
          </button>
        )}
        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => window.open("/", "nm-audience")} className="hidden rounded-full border border-white/20 px-3.5 py-1.5 text-[13px] font-semibold hover:bg-white/10 md:block">
            Open audience window
          </button>
          <button onClick={d.toggleBlack} className={`hidden rounded-full border px-3.5 py-1.5 text-[13px] font-semibold md:block ${d.black ? "border-red bg-red" : "border-white/20 hover:bg-white/10"}`}>
            {d.black ? "Screen is black" : "Black screen (B)"}
          </button>
          <span className="text-[14px] text-white/50" suppressHydrationWarning>{now ? new Date(now).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : ""}</span>
        </div>
      </header>

      <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        {/* slides */}
        <section className="hidden gap-4 md:grid">
          <div>
            <div className="mb-2 flex items-center gap-3 text-[14px] text-white/60">
              <span className="font-semibold text-porcelain">Now: {slide + 1}. {meta.title}</span>
              {meta.steps > 1 && (
                <span className="flex gap-1">
                  {Array.from({ length: meta.steps }).map((_, i) => (
                    <i key={i} className={`h-2 w-5 rounded-full ${i <= step ? "bg-red" : "bg-white/15"}`} />
                  ))}
                </span>
              )}
            </div>
            <div className="aspect-video overflow-hidden rounded-xl ring-2 ring-red">
              <Stage>
                <div className="pointer-events-none h-full w-full bg-porcelain text-ink">
                  <StillCtx.Provider value={true}>
                    <SlideView index={slide} step={step} thumb />
                  </StillCtx.Provider>
                </div>
              </Stage>
            </div>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4">
            <div>
              <p className="mb-2 text-[14px] text-white/60">{nextPos ? (nextPos.slide === slide ? "Next click: reveal" : `Next: ${nextPos.slide + 1}. ${SLIDES[nextPos.slide].title}`) : "End of deck"}</p>
              <div className="aspect-video overflow-hidden rounded-xl opacity-80 ring-1 ring-white/15">
                {nextPos && (
                  <Stage>
                    <div className="pointer-events-none h-full w-full bg-porcelain text-ink">
                      <StillCtx.Provider value={true}>
                        <SlideView key={`${nextPos.slide}-${nextPos.step}`} index={nextPos.slide} step={nextPos.step} thumb />
                      </StillCtx.Provider>
                    </div>
                  </Stage>
                )}
              </div>
            </div>
            <div className="grid content-start gap-2">
              <button onClick={d.next} className="rounded-2xl bg-red px-4 py-4 text-[18px] font-semibold transition hover:brightness-110 active:scale-[.98]">
                Next →
              </button>
              <button onClick={d.prev} className="rounded-2xl bg-white/10 px-4 py-3 text-[16px] font-semibold hover:bg-white/15 active:scale-[.98]">
                ← Back
              </button>
              <button onClick={() => d.reset(slide)} className="rounded-2xl border border-white/20 px-4 py-3 text-[15px] font-semibold hover:bg-white/10">
                Replay this slide on screen (R)
              </button>
            </div>
          </div>
        </section>

        {/* script */}
        <section className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-[14px] font-bold ${meta.who === "L" ? "bg-[#e9b949] text-night" : meta.who === "R" ? "bg-red text-white" : "bg-white text-night"}`}>{SPEAKERS[meta.who]}</span>
              <span className="text-[14px] text-white/60 md:hidden">
                {slide + 1} / {SLIDES.length}
              </span>
            </div>
            <span className={`text-[15px] font-semibold tabular-nums ${over ? "text-[#ff8a7a]" : "text-white/70"}`}>
              {mmss(onSlide)} / {mmss(meta.seconds)} on this slide
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full" style={{ background: over ? "var(--red)" : "#9fd39a" }} animate={{ width: `${Math.min(100, (onSlide / meta.seconds) * 100)}%` }} transition={{ duration: 0.25 }} />
          </div>
          <h1 className="mt-4 font-display text-[30px] font-semibold leading-tight md:text-[26px]">{meta.title}</h1>

          {meta.rubric && <p className="mt-1 text-[13px] text-white/50">Rubric {meta.rubric}</p>}

          <p className="mt-5 text-[26px] leading-[1.45] md:text-[23px]">{meta.script}</p>

          {meta.notes && (
            <div className="mt-6 rounded-2xl border border-[#e9b949]/40 p-4">
              <p className="text-[14px] font-bold text-[#e9b949]">For Q&amp;A, not on the slide</p>
              <ul className="mt-2 grid gap-1.5 text-[16px] leading-snug text-white/85">
                {meta.notes.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          )}
          {meta.screen && (
            <div className="mt-6 rounded-2xl bg-white/[0.06] p-4">
              <p className="text-[14px] font-bold text-[#e9b949]">Plays on screen by itself</p>
              <ul className="mt-2 grid gap-1.5 text-[16px] leading-snug text-white/85">
                {meta.screen.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </div>
          )}

          {/* phone controls */}
          <div className="sticky bottom-0 mt-8 grid grid-cols-[1fr_2fr] gap-3 bg-night pb-4 pt-2 md:hidden">
            <button onClick={d.prev} className="rounded-2xl bg-white/10 py-5 text-[18px] font-semibold active:scale-[.98]">
              ← Back
            </button>
            <button onClick={d.next} className="rounded-2xl bg-red py-5 text-[20px] font-semibold active:scale-[.98]">
              Next →
            </button>
          </div>
        </section>
      </div>

      {/* jump list */}
      <nav className="hidden flex-wrap gap-1.5 px-5 pb-5 md:flex" aria-label="All slides">
        {SLIDES.map((s, i) => (
          <button key={s.id} onClick={() => d.go({ slide: i, step: 0 })} className={`rounded-lg px-2.5 py-1.5 text-left text-[12.5px] leading-tight transition ${i === slide ? "bg-porcelain text-night" : "bg-white/[0.06] text-white/70 hover:bg-white/15"}`}>
            <span className="font-bold">{i + 1}</span> {s.title} <span className="opacity-60">{s.seconds}s {s.who}</span>
          </button>
        ))}
      </nav>
      <p className="px-5 pb-6 text-[12.5px] text-white/40">Keys: → / space next · ← back · T timer · R replay the slide&rsquo;s animation · B black screen. Total script budget {mmss(TOTAL_SECONDS)}.</p>
    </main>
  );
}
