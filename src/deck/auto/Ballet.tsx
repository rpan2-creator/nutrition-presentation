"use client";

import { useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useTime, useTransform, type MotionValue } from "framer-motion";
import { MACRO, type Macro } from "@/content/kcs";
import { easeIO, prog, useStill } from "../kit";

/*
  The module's home-page opening ("lunch ballet"), replayed on a clock instead
  of on scroll. Everything runs on framer-motion values (no React re-render per
  frame), so it stays smooth on a projector laptop.
*/

interface Piece {
  id: string;
  name: string;
  roles: Macro[];
  size: number;
  plate: [number, number];
}
const PIECES: Piece[] = [
  { id: "spinach", name: "Spinach", roles: ["fiber"], size: 1.0, plate: [0.1, 0.12] },
  { id: "salmon", name: "Salmon", roles: ["protein", "fat"], size: 1.1, plate: [-0.08, -0.06] },
  { id: "brown-rice", name: "Brown rice", roles: ["carb", "fiber"], size: 1.0, plate: [-0.27, -0.1] },
  { id: "egg", name: "Soft egg", roles: ["protein", "fat"], size: 0.8, plate: [0.27, 0.12] },
  { id: "avocado", name: "Avocado", roles: ["fat", "fiber"], size: 0.9, plate: [0.24, -0.08] },
  { id: "edamame", name: "Edamame", roles: ["protein", "fiber"], size: 0.85, plate: [-0.28, 0.12] },
  { id: "broccoli", name: "Broccoli", roles: ["fiber"], size: 0.95, plate: [0.12, -0.16] },
  { id: "tomato", name: "Tomatoes", roles: ["fiber"], size: 0.8, plate: [-0.06, 0.16] },
  { id: "lemon", name: "Lemon", roles: [], size: 0.6, plate: [0.36, 0.0] },
];
const MAROON = "#3b1f14";
const CREAM = "#f1e6d2";
const CX = 1200;
const PLATE_W = 600;
const PLATE_CY = 520;
const UNIT = 150;
const R = 160;
const TOP = 150;
const SPAN = 560;
const IN = 2.0;
const SPIN_END = 6.4;
const LAND: [number, number] = [5.9, 7.4];
const MEAL: [number, number] = [7.3, 8.0];

function place(i: number, piece: Piece, t: number) {
  const n = PIECES.length;
  const size = UNIT * piece.size;
  const landing = easeIO(prog(t, LAND[0] + i * 0.05, LAND[1]));
  const spin = prog(t, IN, SPIN_END) * Math.PI * 2.4 + Math.min(t, LAND[1]) * 0.35 * (1 - landing);
  const theta = i * 1.15 + spin;
  const depth = Math.cos(theta);
  const enter = easeIO(prog(t, IN - 0.4 + i * 0.06, IN + 0.6 + i * 0.06));
  const sx = CX + Math.sin(theta) * R;
  const sy = TOP + (i / (n - 1)) * SPAN + (1 - enter) * 900;
  const ss = 0.8 + (0.26 * (depth + 1)) / 2;
  const px = CX + piece.plate[0] * PLATE_W;
  const py = PLATE_CY + piece.plate[1] * PLATE_W * 0.55;
  return {
    x: sx + (px - sx) * landing - size / 2,
    y: sy + (py - sy) * landing - size / 2,
    s: ss + (0.6 - ss) * landing,
    r: (1 - landing) * Math.sin(theta) * 16,
    z: Math.round(landing > 0.5 ? 20 + piece.plate[1] * 100 : 20 + depth * 10),
    side: Math.sin(theta) >= 0 ? 1 : -1,
    label: prog(t, IN + 0.6, IN + 1.1) * (1 - prog(t, LAND[0] - 0.4, LAND[0])) * Math.min(1, Math.max(0, (depth + 0.2) / 0.5)),
    show: enter > 0 ? 1 - prog(t, MEAL[0] + 0.1, MEAL[1]) : 0,
  };
}

function Ingredient({ piece, i, sec }: { piece: Piece; i: number; sec: MotionValue<number> }) {
  const size = UNIT * piece.size;
  const x = useTransform(sec, (t) => place(i, piece, t).x);
  const y = useTransform(sec, (t) => place(i, piece, t).y);
  const scale = useTransform(sec, (t) => place(i, piece, t).s);
  const rotate = useTransform(sec, (t) => place(i, piece, t).r);
  const zIndex = useTransform(sec, (t) => place(i, piece, t).z);
  const opacity = useTransform(sec, (t) => place(i, piece, t).show);
  const label = useTransform(sec, (t) => place(i, piece, t).label);
  const [side, setSide] = useState(1);
  useMotionValueEvent(sec, "change", (t) => {
    const s = place(i, piece, t).side;
    if (s !== side) setSide(s);
  });
  return (
    <motion.div className="absolute left-0 top-0 will-change-transform" style={{ x, y, zIndex, opacity, width: size, height: size }}>
      <motion.img src={`/food/${piece.id}.webp`} alt="" className="illus h-full w-full object-contain" style={{ scale, rotate }} />
      {piece.roles.length > 0 && (
        <motion.div className={`absolute top-1/2 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap ${side > 0 ? "left-[96%]" : "right-[96%] flex-row-reverse"}`} style={{ opacity: label }}>
          <span className="h-px w-10 bg-[#3b1f14]/50" />
          <span className={`flex flex-col gap-1 ${side > 0 ? "items-start" : "items-end"}`}>
            <span className="text-[17px] font-semibold text-[#3b1f14]">{piece.name}</span>
            <span className="flex gap-1">
              {piece.roles.map((r) => (
                <span key={r} className="rounded-full px-2 py-0.5 text-[12px] font-semibold text-white" style={{ background: MACRO[r].color }}>
                  {MACRO[r].label}
                </span>
              ))}
            </span>
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}

function Title({ ink }: { ink: boolean }) {
  return (
    <>
      <p className="text-[22px] font-semibold" style={{ color: ink ? "#a93421" : "#e9c9a8" }}>
        E-Learning Design final presentation
      </p>
      <h1 className="font-giant mt-6 text-[150px]" style={{ color: ink ? "#24160f" : "#f4e7d3" }}>
        What&rsquo;s in your bowl?
      </h1>
      <p className="mt-9 max-w-[640px] text-[30px] leading-[1.3]" style={{ color: ink ? "#3b2418" : "#f4e7d3cc" }}>
        A 30-minute nutrition module for college students, and an A/B test of self-explanation.
      </p>
      <p className="mt-12 text-[24px] font-semibold" style={{ color: ink ? "#24160f" : "#f4e7d3" }}>
        Lexuan Pan and Ruilin Wu
      </p>
      <p className="mt-1 text-[20px]" style={{ color: ink ? "#76645a" : "#f4e7d399" }}>
        Carnegie Mellon University
      </p>
    </>
  );
}

export function Ballet() {
  const still = useStill();
  const time = useTime();
  const fixed = useMotionValue(12);
  const live = useTransform(time, (ms) => Math.min(ms / 1000, 12));
  const sec = still ? fixed : live;

  const panelY = useTransform(sec, (t) => `${(1 - easeIO(prog(t, 0.9, 2.0))) * 100}%`);
  const forkY = useTransform(sec, (t) => -easeIO(prog(t, 0.3, 2.0)) * 1100);
  const forkR = useTransform(sec, (t) => -8 + prog(t, 0.3, 2.0) * 22);
  const forkO = useTransform(sec, (t) => 1 - prog(t, 1.4, 2.0));
  const plateO = useTransform(sec, (t) => prog(t, LAND[0] - 0.2, LAND[0] + 0.5) * (1 - prog(t, MEAL[0], MEAL[1])));
  const plateS = useTransform(sec, (t) => 0.85 + 0.15 * prog(t, LAND[0] - 0.2, LAND[0] + 0.5));
  const mealO = useTransform(sec, (t) => prog(t, MEAL[0], MEAL[1]));
  const mealS = useTransform(sec, (t) => 0.96 + 0.04 * prog(t, MEAL[0], MEAL[1]));
  const light = useTransform(sec, (t) => prog(t, 1.0, 1.9));
  const dark = useTransform(light, (k) => 1 - k);

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: MAROON }}>
      <motion.div className="absolute inset-0 will-change-transform" style={{ background: CREAM, y: panelY }}>
        <div className="grain absolute inset-0 opacity-60" />
      </motion.div>
      <motion.img src="/food/fork.webp" alt="" className="illus absolute will-change-transform" style={{ height: 760, left: 920, top: 70, y: forkY, rotate: forkR, opacity: forkO }} />
      <motion.img src="/food/plate.webp" alt="" className="illus absolute" style={{ width: PLATE_W, left: CX - PLATE_W / 2, top: PLATE_CY - (PLATE_W * 0.585) / 2, opacity: plateO, scale: plateS }} />
      {PIECES.map((p, i) => (
        <Ingredient key={p.id} piece={p} i={i} sec={sec} />
      ))}
      <motion.img src="/food/meal.webp" alt="The finished lunch on a plate" className="illus absolute z-[60]" style={{ width: 640, left: CX - 320, top: PLATE_CY - (640 * 0.744) / 2, opacity: mealO, scale: mealS }} />
      <motion.p className="absolute z-[70] w-[600px] text-center text-[19px] font-semibold text-[#3b1f14]/70" style={{ left: CX - 300, top: 806, opacity: mealO }}>
        Carbohydrate, protein, fat and fiber, together
      </motion.p>
      {/* title cross-fades cream-on-maroon → ink-on-cream (opacity only, no per-frame colour repaint) */}
      <motion.div className="absolute left-[96px] top-[170px] z-[80] w-[760px]" style={{ opacity: dark }}>
        <Title ink={false} />
      </motion.div>
      <motion.div className="absolute left-[96px] top-[170px] z-[80] w-[760px]" style={{ opacity: light }}>
        <Title ink />
      </motion.div>
    </div>
  );
}
