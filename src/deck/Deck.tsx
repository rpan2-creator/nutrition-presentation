"use client";

import { useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SLIDES } from "./content";
import { Stage } from "./Stage";
import { SlideView } from "./slides";
import { Rail } from "./Chrome";
import { useDeck, useKeys } from "./sync";

const DARK = new Set([16]);
const INTERACTIVE = "[data-demo],button,a,input,textarea,select,label,[role=button],[role=radio],[draggable=true]";

/** Audience view: the slide, full screen. Click / space / → to advance. */
export function Deck() {
  const d = useDeck();
  const openPresenter = useCallback((e: KeyboardEvent) => {
    if (e.key === "p" || e.key === "P") window.open("/presenter", "nm-presenter", "width=1400,height=860");
    if (e.key === "f" || e.key === "F") {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen?.();
    }
  }, []);
  useKeys(d, openPresenter);
  const { slide, step } = d.pos;

  return (
    <main
      className="fixed inset-0 select-none bg-[#1a100b]"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest(INTERACTIVE)) return;
        d.next();
      }}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest(INTERACTIVE)) return;
        e.preventDefault();
        d.prev();
      }}
    >
      <Stage>
        <div className="relative h-full w-full overflow-hidden bg-porcelain text-ink">
          {d.ready && (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${slide}-${d.resets[slide] ?? 0}`}
                className="absolute inset-0"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.38, ease: [0.3, 0.7, 0.2, 1] }}
              >
                <SlideView index={slide} step={step} resetKey={d.resets[slide] ?? 0} onReset={() => d.reset(slide)} />
              </motion.div>
            </AnimatePresence>
          )}
          {d.ready && slide !== 0 && <Rail slide={slide} step={step} dark={DARK.has(slide)} onJump={(i) => d.go({ slide: i, step: 0 })} />}
        </div>
      </Stage>
      <AnimatePresence>{d.black && <motion.div className="fixed inset-0 z-50 bg-black" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />}</AnimatePresence>
      <Hint />
      <span className="sr-only" aria-live="polite">
        Slide {slide + 1} of {SLIDES.length}: {SLIDES[slide].title}
      </span>
    </main>
  );
}

/** A one-time hint for whoever opens the deck: how to drive it. Fades after a few seconds. */
function Hint() {
  return (
    <motion.div
      className="pointer-events-none fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-black/70 px-5 py-2 text-[13px] text-white/90"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: [0, 1, 1, 0], y: 0 }}
      transition={{ duration: 6, times: [0, 0.08, 0.8, 1] }}
    >
      Click or → to advance · ← back · P presenter view · F full screen · B black screen
    </motion.div>
  );
}
