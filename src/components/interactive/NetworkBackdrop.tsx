"use client";

import { useEffect, useRef } from "react";

const turn = Math.PI * 2;
const ink = "#41947c";
const copper = "#e96a35";

function drawGlobe(ctx: CanvasRenderingContext2D, radius: number, phase: number) {
  ctx.save();
  ctx.rotate(-0.45 + Math.sin(phase) * 0.32);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, turn);
  ctx.stroke();
  // Project rotating meridians onto the visible hemisphere.
  for (let i = 0; i < 16; i++) {
    const angle = (phase + i * Math.PI / 16) % Math.PI;
    ctx.beginPath();
    ctx.moveTo(0, -radius);
    const x = radius * Math.cos(angle);
    ctx.bezierCurveTo(x * .5523, -radius, x, -radius * .5523, x, 0);
    ctx.bezierCurveTo(x, radius * .5523, x * .5523, radius, 0, radius);
    ctx.stroke();
  }
  for (let i = -8; i <= 8; i++) {
    const angle = i * Math.PI / 18;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    ctx.beginPath();
    ctx.moveTo(-x, y);
    ctx.quadraticCurveTo(0, y + x * .14, x, y);
    ctx.stroke();
  }
  ctx.rotate(phase * .32);
  ctx.setLineDash([3, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.1, 0, turn);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = copper;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, radius * 1.38, radius * .38, 0, 0, turn);
  ctx.stroke();
  ctx.fillStyle = copper;
  for (const angle of [2 * phase, 2 * phase + Math.PI]) {
    ctx.beginPath();
    ctx.arc(Math.cos(angle) * radius * 1.38, Math.sin(angle) * radius * .38, 6, 0, turn);
    ctx.fill();
  }
  ctx.restore();
}

function drawNetwork(ctx: CanvasRenderingContext2D, width: number, height: number, scroll: number) {
  ctx.clearRect(0, 0, width, height);
  if (scroll <= 0) return;
  const phase = scroll / 310;
  const strength = Math.min(1, scroll / 260);
  const radius = Math.min(310, width * .34, height * .34);
  // Alternate sides as the reader moves between chapters.
  for (const side of [0, 1]) {
    const progress = ((scroll / height * .6 + side) % 2) - 1;
    ctx.save();
    ctx.globalAlpha = strength;
    ctx.translate(side * width, height * (.53 - progress * .94));
    drawGlobe(ctx, radius, phase + side);
    ctx.restore();
  }

  const y = height * (.55 + .29 * Math.sin(phase * .87));
  const wave = height * .52;
  ctx.lineWidth = 1.3;
  for (let i = -9; i <= 9; i++) {
    const spread = i * 8;
    ctx.globalAlpha = strength * (i === 0 ? .92 : .55);
    ctx.strokeStyle = i === 0 ? copper : ink;
    ctx.beginPath();
    ctx.moveTo(0, y + spread);
    ctx.bezierCurveTo(width * .32, y + wave * Math.cos(phase) - spread * 2,
      width * .68, height - y + wave * Math.sin(phase) + spread * 2,
      width, height - y - spread);
    ctx.stroke();
  }
}

export function NetworkBackdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let position = window.scrollY;
    let width = 0;
    let height = 0;

    function render() {
      frame = 0;
      const distance = window.scrollY - position;
      position = Math.abs(distance) < .5 ? window.scrollY : position + distance * .16;
      drawNetwork(ctx!, width, height, position);
      if (position !== window.scrollY) schedule();
    }

    function schedule() {
      if (!frame && !reduced.matches) frame = requestAnimationFrame(render);
    }

    const resize = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reduced.matches) return;
      width = element.clientWidth;
      height = element.clientHeight;
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      element.width = Math.round(width * ratio);
      element.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      position = window.scrollY;
      schedule();
    };

    resize();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    reduced.addEventListener("change", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      reduced.removeEventListener("change", resize);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden="true" className="network-backdrop" />;
}
