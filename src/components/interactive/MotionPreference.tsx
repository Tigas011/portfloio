"use client";

import { createContext, useContext, useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";

const key = "portfolio-motion";
const MotionContext = createContext({ enabled: false, toggle: () => {} });
let override: boolean | undefined;

function subscribe(update: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  function followSystem() {
    override = undefined;
    try { localStorage.removeItem(key); } catch { /* Storage is optional. */ }
    update();
  }
  media.addEventListener("change", followSystem);
  window.addEventListener(key, update);
  return () => {
    media.removeEventListener("change", followSystem);
    window.removeEventListener(key, update);
  };
}

function isEnabled() {
  if (override !== undefined) return override;
  try {
    const saved = localStorage.getItem(key);
    if (saved === "on" || saved === "off") return saved === "on";
  } catch { /* Fall back to the system preference. */ }
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function toggle() {
  override = !isEnabled();
  try { localStorage.setItem(key, override ? "on" : "off"); } catch { /* Keep the in-memory choice. */ }
  window.dispatchEvent(new Event(key));
}

export function useMotionPreference() {
  return useContext(MotionContext);
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const enabled = useSyncExternalStore(subscribe, isEnabled, () => false);
  useLayoutEffect(() => {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
  }, [enabled]);

  return <MotionContext.Provider value={{ enabled, toggle }}>{children}</MotionContext.Provider>;
}
