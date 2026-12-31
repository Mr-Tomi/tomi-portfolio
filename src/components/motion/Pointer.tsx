"use client";

/* ------------------------------------------------------------------
   Subtle mouse interactions, desktop only (fine pointer + hover) and
   off when Reduce Motion is on:
   - Tilt: a card leans a few degrees toward the cursor, with a soft
     light following it.
   - Magnetic: a button drifts a little toward the cursor.
------------------------------------------------------------------- */

import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

function useFinePointer() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const set = () => setOk(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return ok;
}

export function Tilt({ children, className, max = 4, radius = "1rem" }: { children: ReactNode; className?: string; max?: number; radius?: string }) {
  const ok = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 150, damping: 18 });
  const sy = useSpring(py, { stiffness: 150, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const lx = useTransform(px, (v) => `${v * 100}%`);
  const ly = useTransform(py, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(520px circle at ${lx} ${ly}, rgba(255,255,255,0.10), transparent 45%)`;
  const [hover, setHover] = useState(false);

  if (!ok) return <div className={className}>{children}</div>;

  return (
    <div className={className} style={{ perspective: 1200 }}>
      <motion.div
        ref={ref}
        className="relative"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          setHover(false);
          px.set(0.5);
          py.set(0.5);
        }}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: glow, opacity: hover ? 1 : 0, borderRadius: radius }}
        />
      </motion.div>
    </div>
  );
}

export function Magnetic({ children, className, strength = 0.25 }: { children: ReactNode; className?: string; strength?: number }) {
  const ok = useFinePointer();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={ok ? { x, y } : undefined}
      onPointerMove={(e) => {
        if (!ok) return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}
