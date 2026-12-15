"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const routes = {
  crossing: "M-100 70 H165 C390 70 295 274 550 274 H1300",
  loop: "M1300 70 H974 C710 70 820 290 535 290 H-100",
  return: "M-100 70 H270 C500 70 570 290 920 290 H1300",
};

export function SignalLines({ route }: { route: keyof typeof routes }) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 20%"] });
  const length = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const pulse = useTransform(length, (value) => `${-value}`);
  const path = routes[route];

  return (
    <div className="signal-lines" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 1200 360" preserveAspectRatio="none" fill="none" stroke="currentColor">
        {Array.from({ length: 12 }, (_, i) => (
          <motion.path key={i} d={path} transform={`translate(0 ${(i - 6) * 8})`}
            strokeOpacity={i === 6 ? 0.95 : 0.46} strokeWidth={i === 6 ? 3 : 1.5}
            stroke={i === 6 ? "var(--signal)" : "currentColor"}
            style={{ pathLength: length }} />
        ))}
        <motion.path className="signal-pulse" d={path} strokeWidth="12" strokeLinecap="round" stroke="var(--signal)" pathLength="1"
          strokeDasharray="0.001 1" style={{ strokeDashoffset: pulse }} />
      </svg>
    </div>
  );
}
