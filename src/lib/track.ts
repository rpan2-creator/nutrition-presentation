"use client";
import { TRACK_EVT } from "./coach";

export type EventType =
  | "page_view"
  | "page_leave"
  | "click"
  | "answer"
  | "skip"
  | "back"
  | "reveal"
  | "hover"
  | "feedback_view"
  | "drag"
  | "slider"
  | "section_complete"
  | "phase_complete";

export interface TrackEvent {
  phase: string;
  screen: string;
  event_type: EventType;
  item_id?: string;
  kc?: string;
  response?: unknown;
  correct?: boolean | null;
  attempt?: number;
  duration_ms?: number;
  meta?: Record<string, unknown>;
}

/**
 * Presentation build: nothing is recorded or sent anywhere. The event is only
 * re-broadcast locally so components that listen (e.g. the guide) still react.
 */
export function track(e: TrackEvent) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TRACK_EVT, { detail: e }));
}

export function flushNow() {}
