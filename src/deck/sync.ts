"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "./content";

/*
  One position, shared by every open window of the deck (audience at /, presenter
  at /presenter). Any window can turn the page; the others follow over a
  BroadcastChannel, with localStorage as a fallback and to survive reloads.
*/

export interface Pos {
  slide: number;
  step: number;
}
type Msg = { type: "go"; pos: Pos; t: number } | { type: "reset"; slide: number; t: number } | { type: "black"; on: boolean; t: number } | { type: "hello"; t: number };

const CH = "nm-present";
const KEY = "nm-present-pos";

const clampPos = (p: Pos): Pos => {
  const slide = Math.max(0, Math.min(SLIDES.length - 1, p.slide | 0));
  const step = Math.max(0, Math.min(SLIDES[slide].steps - 1, p.step | 0));
  return { slide, step };
};

function readStored(): Pos {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return clampPos(JSON.parse(raw));
  } catch {}
  return { slide: 0, step: 0 };
}

export function useDeck() {
  const [pos, setPos] = useState<Pos>({ slide: 0, step: 0 });
  const [resets, setResets] = useState<Record<number, number>>({});
  const [black, setBlack] = useState(false);
  const [ready, setReady] = useState(false);
  const posRef = useRef(pos);
  posRef.current = pos;
  const bc = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    // a #7 in the URL jumps straight to slide 7
    const h = parseInt(window.location.hash.replace("#", ""), 10);
    const start = Number.isFinite(h) ? clampPos({ slide: h - 1, step: 0 }) : readStored();
    setPos(start);
    setReady(true);

    const onMsg = (m: Msg) => {
      if (m.type === "go") {
        setPos(clampPos(m.pos));
        try {
          localStorage.setItem(KEY, JSON.stringify(clampPos(m.pos)));
        } catch {}
      }
      if (m.type === "reset") setResets((r) => ({ ...r, [m.slide]: (r[m.slide] ?? 0) + 1 }));
      if (m.type === "black") setBlack(m.on);
      if (m.type === "hello") bc.current?.postMessage({ type: "go", pos: posRef.current, t: Date.now() } satisfies Msg);
    };
    try {
      bc.current = new BroadcastChannel(CH);
      bc.current.onmessage = (e) => onMsg(e.data as Msg);
      bc.current.postMessage({ type: "hello", t: Date.now() } satisfies Msg);
    } catch {}
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY && e.newValue && !bc.current) {
        try {
          setPos(clampPos(JSON.parse(e.newValue)));
        } catch {}
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      bc.current?.close();
      bc.current = null;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  // keep the address bar on the current slide, so a reload comes back here
  useEffect(() => {
    if (ready) history.replaceState(null, "", `#${pos.slide + 1}`);
  }, [ready, pos.slide]);

  const go = useCallback((p: Pos) => {
    const n = clampPos(p);
    setPos(n);
    try {
      localStorage.setItem(KEY, JSON.stringify(n));
    } catch {}
    bc.current?.postMessage({ type: "go", pos: n, t: Date.now() } satisfies Msg);
  }, []);

  const next = useCallback(() => {
    const { slide, step } = posRef.current;
    if (step < SLIDES[slide].steps - 1) go({ slide, step: step + 1 });
    else if (slide < SLIDES.length - 1) go({ slide: slide + 1, step: 0 });
  }, [go]);

  const prev = useCallback(() => {
    const { slide, step } = posRef.current;
    if (step > 0) go({ slide, step: step - 1 });
    else if (slide > 0) go({ slide: slide - 1, step: SLIDES[slide - 1].steps - 1 });
  }, [go]);

  const reset = useCallback((slide: number) => {
    setResets((r) => ({ ...r, [slide]: (r[slide] ?? 0) + 1 }));
    bc.current?.postMessage({ type: "reset", slide, t: Date.now() } satisfies Msg);
  }, []);

  const toggleBlack = useCallback(() => {
    setBlack((b) => {
      bc.current?.postMessage({ type: "black", on: !b, t: Date.now() } satisfies Msg);
      return !b;
    });
  }, []);

  return { pos, ready, go, next, prev, reset, resets, black, toggleBlack };
}

/** Keys: → / space / PageDown next, ← / PageUp back, Home / End, B black screen. */
export function useKeys(d: ReturnType<typeof useDeck>, extra?: (e: KeyboardEvent) => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        d.next();
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        d.prev();
      } else if (e.key === "Home") d.go({ slide: 0, step: 0 });
      else if (e.key === "End") d.go({ slide: SLIDES.length - 1, step: 0 });
      else if (e.key === "b" || e.key === "B" || e.key === ".") d.toggleBlack();
      else extra?.(e);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [d, extra]);
}
