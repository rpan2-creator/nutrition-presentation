"use client";

import { useLayoutEffect, useRef, useState } from "react";

export const W = 1600;
export const H = 900;

/** A fixed 1600×900 canvas, scaled to fit whatever box it sits in. */
export function Stage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setK(Math.min(el.clientWidth / W, el.clientHeight / H));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className={`relative h-full w-full overflow-hidden ${className}`}>
      <div
        className="absolute left-1/2 top-1/2 origin-center"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${k || 0.0001})`, opacity: k ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}
