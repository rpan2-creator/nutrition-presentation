"use client";

import { motion } from "framer-motion";
import { IDEA_SCENES } from "@/components/home/BigIdeas";
import { useCount, useStill } from "../kit";

/*
  The home page's five colour blocks, replayed on a clock: each lesson's panel
  rises over the last, its giant word drifts across, and the lesson's hero
  food drops in. Loops through all five.
*/

const DWELL = 2600;
const F = (id: string) => `/food/${id}.webp`;

function Art({ i, on }: { i: number; on: boolean }) {
  const drop = (d = 0) => ({ initial: { y: 260, opacity: 0 }, animate: on ? { y: 0, opacity: 1 } : { y: 260, opacity: 0 }, transition: { type: "spring" as const, stiffness: 140, damping: 17, delay: d } });
  const chip = (d: number) => ({ initial: { scale: 0, opacity: 0 }, animate: on ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }, transition: { type: "spring" as const, stiffness: 300, damping: 18, delay: d } });
  if (i === 0)
    return (
      <div className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2">
        <motion.img src={F("milk")} alt="" className="illus w-[170px] max-w-none" {...drop()} />
        {[
          { t: "Carbohydrate", c: "#b86e00", x: -150, y: -40 },
          { t: "Protein", c: "#8f1d3a", x: 120, y: -60 },
          { t: "Fat", c: "#8a6d1d", x: -120, y: 120 },
          { t: "Calcium", c: "#4f7a2b", x: 130, y: 110 },
        ].map((c, k) => (
          <motion.span key={c.t} className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[15px] font-semibold text-white" style={{ background: c.c, x: c.x, y: c.y }} {...chip(0.5 + k * 0.12)}>
            {c.t}
          </motion.span>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <>
        <motion.img src={F("oatmeal")} alt="" className="illus absolute left-1/2 top-[30%] w-[250px] -translate-x-1/2" {...drop()} />
        <motion.img src={F("banana")} alt="" className="illus absolute left-[8%] top-[20%] w-[120px]" {...drop(0.15)} />
        <motion.img src={F("raspberries")} alt="" className="illus absolute right-[8%] top-[26%] w-[96px]" {...drop(0.25)} />
      </>
    );
  if (i === 2)
    return (
      <>
        <motion.img src={F("orange")} alt="" className="illus absolute left-[10%] top-[28%] w-[130px]" {...drop()} />
        <motion.span className="absolute left-[6%] top-[52%] rounded-full bg-white/75 px-3 py-1 text-[14px] font-semibold" {...chip(0.6)}>
          Vitamin C: gone by tomorrow
        </motion.span>
        <motion.img src={F("salmon")} alt="" className="illus absolute right-[8%] top-[22%] w-[190px]" {...drop(0.15)} />
        <motion.span className="absolute right-[8%] top-[52%] rounded-full bg-white/75 px-3 py-1 text-[14px] font-semibold" {...chip(0.8)}>
          Vitamin D: stored
        </motion.span>
      </>
    );
  if (i === 3)
    return (
      <div className="absolute inset-x-[8%] top-[24%] flex items-end justify-between">
        {[
          { id: "almonds", t: "Almonds" },
          { id: "chocolate", t: "Chocolate" },
        ].map((f, k) => (
          <motion.div key={f.id} className="flex flex-col items-center" {...drop(k * 0.15)}>
            <img src={F(f.id)} alt="" className="illus w-[150px]" />
            <span className="mt-1 rounded-full bg-white/80 px-3 py-1 text-[14px] font-semibold">{f.t} · 200 kcal</span>
          </motion.div>
        ))}
      </div>
    );
  return (
    <>
      <div className="absolute inset-x-0 top-[24%] flex justify-center gap-5">
        {["oatmeal", "sandwich", "banana", "salmon"].map((f, k) => (
          <motion.img key={f} src={F(f)} alt="" className="illus h-[70px] w-[70px] object-contain" {...drop(k * 0.12)} />
        ))}
      </div>
      <motion.img src="/art/jamie-run.webp" alt="" className="illus absolute top-[38%] h-[180px]" initial={{ x: -80 }} animate={on ? { x: 360 } : { x: -80 }} transition={{ duration: DWELL / 1000 + 0.4, ease: "linear" }} />
    </>
  );
}

export function LessonScenes() {
  const still = useStill();
  const n = useCount(DWELL);
  const cur = still ? 4 : Math.max(0, n - 1) % 5;
  return (
    <div className="relative h-[640px] overflow-hidden rounded-[28px]">
      {IDEA_SCENES.map((s, i) => {
        const shown = i <= cur;
        return (
          <motion.div
            key={s.n}
            className="absolute inset-0 overflow-hidden will-change-transform"
            style={{ background: s.bg, color: s.fg, zIndex: i, boxShadow: "0 -26px 50px -24px rgba(46,27,18,.45)" }}
            initial={false}
            animate={{ y: shown ? "0%" : "100%" }}
            transition={shown && i === cur ? { duration: 0.8, ease: [0.3, 0.7, 0.2, 1] } : { duration: 0 }}
          >
            <div className="grain absolute inset-0 opacity-50" />
            <motion.p aria-hidden className="font-giant absolute left-1/2 top-[40%] -translate-y-1/2 whitespace-nowrap text-[230px]" style={{ opacity: 0.92 }} initial={false} animate={i === cur ? { x: ["-38%", "-62%"] } : { x: "-50%" }} transition={i === cur ? { duration: DWELL / 1000 + 0.8, ease: "linear" } : { duration: 0 }}>
              {s.word}
            </motion.p>
            <Art i={i} on={i === cur} />
            <div className="absolute inset-x-7 bottom-7">
              <p className="text-[15px] font-semibold" style={{ color: s.accent }}>
                Lesson {s.n} of 5
              </p>
              <p className="font-display mt-1 text-[38px] font-bold leading-[1]">{s.title}</p>
              <p className="mt-2 text-[16px] leading-snug opacity-80">{s.line}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
