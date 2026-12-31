"use client";

/* ------------------------------------------------------------------
   Scroll motion for the whole site, in the spirit of the Veyla site:
   text rises into place one line after another, cards slide in from
   their own side (alternating on phones), images drift as you scroll.
   MotionConfig reducedMotion="user" (in Providers) turns the moves
   into plain fades for anyone with Reduce Motion on.
------------------------------------------------------------------- */

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type HTMLMotionProps,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** True below the md breakpoint. Starts false so the server and first paint agree. */
export function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const set = () => setPhone(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return phone;
}

type RiseProps = HTMLMotionProps<"div"> & { delay?: number; distance?: number };

/** One element fading up into place as it enters the screen. */
export function Rise({ delay = 0, distance = 28, children, ...rest }: RiseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** A heading whose words rise one after another. Line breaks: pass "\n". */
export function WordsRise({
  text,
  className,
  as = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  const Tag = motion[as];
  const lines = text.split("\n");
  let n = 0;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      aria-label={text.replace(/\n/g, " ")}
    >
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((w, wi) => {
            const i = n++;
            return (
              <span key={wi} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: "105%", opacity: 0 },
                    shown: { y: "0%", opacity: 1, transition: { duration: 0.75, delay: i * 0.07, ease: EASE_OUT } },
                  }}
                >
                  {w}
                </motion.span>
                {wi < line.split(" ").length - 1 ? "\u00a0" : null}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

type Side = "left" | "right";

/**
 * Slides in from one side as it enters the screen. On wide screens it comes from `from`
 * (the side of the page it sits on); on phones, where everything stacks, from `phoneFrom`.
 */
export function SlideIn({
  from,
  phoneFrom,
  delay = 0,
  className,
  children,
}: {
  from: Side;
  phoneFrom?: Side;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const phone = useIsPhone();
  const side = phone ? phoneFrom ?? from : from;
  const x = side === "left" ? (phone ? -48 : -80) : phone ? 48 : 80;
  return (
    <motion.div
      key={side}
      className={className}
      initial={{ opacity: 0, x, rotate: side === "left" ? -1.5 : 1.5 }}
      whileInView={{ opacity: 1, x: 0, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Wraps an image (or anything) so it drifts slightly slower than the page while it's on screen. */
export function Drift({
  children,
  className,
  amount = 6,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div
        className="absolute"
        style={reduce ? { inset: `-${amount + 1}%` } : { inset: `-${amount + 1}%`, y }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** A hero image that settles from slightly zoomed in to normal as you scroll past it. */
export function ScrollZoom({ children, className, max = 1.14 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [max, 1, 1 + (max - 1) / 3]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Thin orange bar along the top that fills as you read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#FF6B00] origin-left z-[60]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
