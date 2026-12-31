"use client";

/* What the CARIS survey said, as count-up tiles. Ten responses: shown as direction, not proof. */

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT } from "@/components/motion/Reveal";

const findings = [
  { n: 7, label: "take their car to one mechanic they trust" },
  { n: 5, label: "couldn’t find the record of their last repair within a minute" },
  { n: 8, label: "have doubted a repair, or say they’ll never know if a part was really changed" },
  { n: 7, label: "think their mechanic would log the work if they asked" },
  { n: 6, label: "would rather pay once than every month" },
  { n: 10, label: "said maybe: they’d need to see it working first" },
];

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduce) { setV(to); return; }
    const c = animate(0, to, { duration: 1.1, ease: EASE_OUT, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, to, reduce]);
  return <span ref={ref}>{v}</span>;
}

export default function CarisFindings() {
  return (
    <div className="mt-10 md:mt-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight">What 10 car owners told me</h3>
        <p className="text-white/50 text-sm max-w-sm">
          A survey I ran from September to October 2026. Ten people is a small sample, so I read it as direction, not proof.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {findings.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: EASE_OUT }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:p-6"
          >
            <p className="text-4xl md:text-5xl font-semibold tracking-tight text-white tabular-nums">
              <Count to={f.n} />
              <span className="text-white/30 text-2xl md:text-3xl"> of 10</span>
            </p>
            <p className="mt-2 text-white/65 text-sm md:text-base leading-snug">{f.label}</p>
          </motion.div>
        ))}
      </div>
      <motion.blockquote
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="mt-8 border-l-4 border-[#FF6B00] pl-6 italic text-white/85 text-lg md:text-xl max-w-3xl"
      >
        “Brake pads... Not sure they were changed.”
        <span className="block not-italic text-sm text-white/45 mt-2">One of the survey answers</span>
      </motion.blockquote>
    </div>
  );
}
