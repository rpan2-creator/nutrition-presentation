"use client";

import { MACRO, type Macro } from "@/content/kcs";
import { prog, easeIO, useSeconds } from "../kit";

/*
  The module's home-page opening ("lunch ballet"), replayed on a clock instead
  of on scroll: a maroon hero with a fork lifting a bite, a cream panel rises,
  the lunch's ingredients twirl in a helix wearing their roles, then land on
  the plate and the finished lunch appears. Plays once, then holds.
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

// stage geometry (1600 × 900)
const CX = 1200; // helix and plate centre
const PLATE_W = 600;
const PLATE_CY = 520;
const UNIT = 150;
const R = 160;
const TOP = 150;
const SPAN = 560;

// timeline, seconds
const PANEL = [0.9, 2.0];
const IN = 2.0;
const SPIN_END = 6.4;
const LAND = [5.9, 7.4];
const MEAL = [7.3, 8.0];

function place(i: number, n: number, piece: Piece, t: number) {
  const size = UNIT * piece.size;
  const landing = easeIO(prog(t, LAND[0] + i * 0.05, LAND[1]));
  const spin = prog(t, IN, SPIN_END) * Math.PI * 2.4 + t * 0.35 * (1 - landing);
  const theta = i * 1.15 + spin;
  const depth = Math.cos(theta);
  const enter = easeIO(prog(t, IN - 0.4 + i * 0.06, IN + 0.6 + i * 0.06));
  const sx = CX + Math.sin(theta) * R;
  const sy = TOP + (i / (n - 1)) * SPAN + (1 - enter) * 900;
  const ss = 0.8 + (0.26 * (depth + 1)) / 2;
  const px = CX + piece.plate[0] * PLATE_W;
  const py = PLATE_CY + piece.plate[1] * PLATE_W * 0.55;
  const ps = 0.6;
  return {
    x: sx + (px - sx) * landing - size / 2,
    y: sy + (py - sy) * landing - size / 2,
    s: ss + (ps - ss) * landing,
    r: (1 - landing) * Math.sin(theta) * 16,
    z: Math.round(landing > 0.5 ? 20 + piece.plate[1] * 100 : 20 + depth * 10),
    size,
    depth,
    landing,
    side: Math.sin(theta) >= 0 ? 1 : -1,
    label: prog(t, IN + 0.6, IN + 1.1) * (1 - prog(t, LAND[0] - 0.4, LAND[0])) * Math.min(1, Math.max(0, (depth + 0.2) / 0.5)),
    show: enter > 0 ? 1 - prog(t, MEAL[0] + 0.1, MEAL[1]) : 0,
  };
}

export function Ballet() {
  const t = useSeconds({ stillAt: 12 });
  const panel = easeIO(prog(t, PANEL[0], PANEL[1]));
  const fork = prog(t, 0.3, 2.0);
  const plate = prog(t, LAND[0] - 0.2, LAND[0] + 0.5);
  const meal = prog(t, MEAL[0], MEAL[1]);
  const ink = panel; // title colour: cream on maroon → ink on cream
  const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",")})`;
  const titleColor = mix([244, 231, 211], [36, 22, 15], ink);

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: MAROON }}>
      {/* cream panel rises */}
      <div className="absolute inset-0" style={{ background: CREAM, transform: `translateY(${(1 - panel) * 100}%)` }}>
        <div className="grain absolute inset-0 opacity-60" />
      </div>

      {/* fork lifting a bite, then flying off */}
      <img
        src="/food/fork.webp"
        alt=""
        className="illus absolute"
        style={{ height: 760, left: 920, top: 70, transform: `translateY(${-easeIO(fork) * 1100}px) rotate(${-8 + fork * 22}deg) scale(${1 + fork * 0.15})`, opacity: 1 - prog(t, 1.4, 2.0) }}
      />

      {/* plate, pieces, finished lunch */}
      <img src="/food/plate.webp" alt="" className="illus absolute" style={{ width: PLATE_W, left: CX - PLATE_W / 2, top: PLATE_CY - (PLATE_W * 0.585) / 2, opacity: plate * (1 - meal), transform: `scale(${0.85 + 0.15 * plate})` }} />
      {PIECES.map((piece, i) => {
        const c = place(i, PIECES.length, piece, t);
        return (
          <div key={piece.id} className="absolute left-0 top-0" style={{ transform: `translate(${c.x}px, ${c.y}px)`, width: c.size, height: c.size, zIndex: c.z, opacity: c.show }}>
            <img src={`/food/${piece.id}.webp`} alt="" className="illus h-full w-full object-contain drop-shadow-[0_14px_14px_rgba(60,20,10,0.18)]" style={{ transform: `scale(${c.s}) rotate(${c.r}deg)` }} />
            {piece.roles.length > 0 && (
              <div className={`absolute top-1/2 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap ${c.side > 0 ? "left-[96%]" : "right-[96%] flex-row-reverse"}`} style={{ opacity: c.label }}>
                <span className="h-px w-10 bg-[#3b1f14]/50" />
                <span className={`flex flex-col gap-1 ${c.side > 0 ? "items-start" : "items-end"}`}>
                  <span className="text-[17px] font-semibold text-[#3b1f14]">{piece.name}</span>
                  <span className="flex gap-1">
                    {piece.roles.map((r) => (
                      <span key={r} className="rounded-full px-2 py-0.5 text-[12px] font-semibold text-white" style={{ background: MACRO[r].color }}>
                        {MACRO[r].label}
                      </span>
                    ))}
                  </span>
                </span>
              </div>
            )}
          </div>
        );
      })}
      <img
        src="/food/meal.webp"
        alt="The finished lunch on a plate"
        className="illus absolute z-[60]"
        style={{ width: 640, left: CX - 320, top: PLATE_CY - (640 * 0.744) / 2, opacity: meal, transform: `scale(${0.96 + 0.04 * meal})` }}
      />
      <div className="absolute z-[70] text-center" style={{ left: CX - 300, width: 600, top: 806, opacity: meal }}>
        <p className="text-[19px] font-semibold text-[#3b1f14]/70">Carbohydrate, protein, fat and fiber, together</p>
      </div>

      {/* title, always on the left */}
      <div className="absolute left-[96px] top-[170px] z-[80] w-[760px]">
        <p className="text-[22px] font-semibold" style={{ color: panel > 0.5 ? "#a93421" : "#e9c9a8" }}>
          E-Learning Design final presentation
        </p>
        <h1 className="font-giant mt-6 text-[150px]" style={{ color: titleColor }}>
          What&rsquo;s in your bowl?
        </h1>
        <p className="mt-9 max-w-[640px] text-[30px] leading-[1.3]" style={{ color: titleColor, opacity: 0.85 }}>
          A 30-minute nutrition module for college students, and an A/B test of self-explanation.
        </p>
        <p className="mt-12 text-[24px] font-semibold" style={{ color: titleColor }}>
          Lexuan Pan and Ruilin Wu
        </p>
        <p className="mt-1 text-[20px]" style={{ color: titleColor, opacity: 0.6 }}>
          Carnegie Mellon University
        </p>
      </div>
    </div>
  );
}
