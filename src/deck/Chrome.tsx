"use client";

import { motion } from "framer-motion";
import { FIRST_BACKUP, SLIDES } from "./content";

/** Quiet progress rail along the bottom of every slide: design part, then the study. */
export function Rail({ slide, step, dark = false, onJump }: { slide: number; step: number; dark?: boolean; onJump?: (i: number) => void }) {
  return (
    <div className="pointer-events-auto absolute bottom-[34px] left-[88px] right-[88px] flex items-center gap-5" data-demo>
      <div className="flex flex-1 items-center gap-1.5">
        {SLIDES.slice(0, FIRST_BACKUP).map((s, i) => {
          const done = i < slide;
          const now = i === slide;
          const study = i >= 9 && i <= 15;
          const frac = now ? (step + 1) / s.steps : done ? 1 : 0;
          return (
            <button key={s.id} onClick={(e) => (e.stopPropagation(), onJump?.(i))} aria-label={`Slide ${i + 1}: ${s.title}`} className="group relative h-[18px] flex-1">
              <span className={`absolute inset-x-0 top-1/2 h-[5px] -translate-y-1/2 overflow-hidden rounded-full transition-[height] group-hover:h-[9px] ${dark ? "bg-white/15" : "bg-ink/10"}`}>
                <motion.span className="absolute inset-y-0 left-0 rounded-full" style={{ background: study ? (dark ? "#f4ecdd" : "var(--night)") : "var(--red)" }} initial={false} animate={{ width: `${frac * 100}%` }} transition={{ duration: 0.4 }} />
              </span>
            </button>
          );
        })}
      </div>
      <span className={`text-[17px] font-semibold tabular-nums ${dark ? "text-white/60" : "text-muted"}`}>
        {slide >= FIRST_BACKUP ? `Backup ${slide - FIRST_BACKUP + 1}` : `${slide + 1} / ${FIRST_BACKUP}`}
      </span>
    </div>
  );
}
