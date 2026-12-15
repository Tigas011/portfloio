"use client";

import { useMotionPreference } from "@/components/interactive/MotionPreference";
import { useEffect } from "react";

const easing = "cubic-bezier(.2,.75,.25,1)";

function animatePress(control: HTMLElement) {
  const target = control.querySelector("svg") ?? control;
  target.animate([
    { scale: "1" },
    { scale: target === control ? ".93" : ".62", offset: .22 },
    { scale: target === control ? "1.03" : "1.2", offset: .6 },
    { scale: "1" },
  ], { duration: 430, easing });

  if (control.matches("button, .byline-links a, nav a")) {
    control.animate([
      { boxShadow: "0 0 0 0 rgb(223 87 40 / .85)" },
      { boxShadow: "0 0 0 9px rgb(223 87 40 / 0)" },
    ], { duration: 580, easing });
  }
}

// Keep native disclosure semantics and measure the actual content on each toggle.
// An interrupted transition starts from the current rendered height.
function togglePanel(panel: HTMLDetailsElement, summary: HTMLElement) {
  const height = panel.getBoundingClientRect().height;
  const opening = !panel.open || panel.hasAttribute("data-closing");
  panel.getAnimations().find(animation => animation.id === "panel-height")?.cancel();
  panel.open = true;
  panel.toggleAttribute("data-closing", !opening);
  const destination = opening ? panel.offsetHeight : summary.offsetHeight + panel.offsetHeight - panel.clientHeight;
  const animation = panel.animate([
    { height: height + "px", overflow: "clip" },
    { height: destination + "px", overflow: "clip" },
  ], { id: "panel-height", duration: opening ? 600 : 400, easing });

  animation.onfinish = () => {
    panel.open = opening;
    panel.removeAttribute("data-closing");
  };

  if (opening) {
    // Keep the first steps in view when opening a panel near the bottom edge.
    const top = summary.getBoundingClientRect().top;
    const space = window.innerHeight - top;
    if (space < Math.min(destination, 300) && top > 96) {
      window.scrollBy({ top: Math.min(top - 96, 320 - space), behavior: "smooth" });
    }
    const rows = panel.querySelectorAll(":scope > ol > li, :scope > ul > li, :scope > div, :scope > p, :scope > section");
    rows.forEach((row, index) => {
      row.animate([
        { opacity: 0, transform: "translate(-20px, 12px)" },
        { opacity: 1, transform: "translate(0, 0)" },
      ], { duration: 460, delay: 75 + Math.min(index, 4) * 105, easing, fill: "backwards" });
    });
  }
}

export function ControlMotion() {
  const { enabled } = useMotionPreference();
  useEffect(() => {
    if (!enabled) return;
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const control = event.target.closest<HTMLElement>("button, a, summary");
      if (!control || !control.closest("header, main, footer") || !control.animate) return;
      const panel = control.parentElement;
      if (control.matches("summary") && panel instanceof HTMLDetailsElement) {
        event.preventDefault();
        togglePanel(panel, control);
      } else {
        animatePress(control);
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [enabled]);
  return null;
}
