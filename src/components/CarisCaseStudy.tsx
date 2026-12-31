"use client";

/* ------------------------------------------------------------------
   CARIS case study: short, visual, and built around the survey.
------------------------------------------------------------------- */

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { Rise, SlideIn, WordsRise, EASE_OUT, useIsPhone } from "@/components/motion/Reveal";
import CarisFindings from "@/components/CarisFindings";
import { Tilt } from "@/components/motion/Pointer";

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-14 md:py-20 border-t border-white/10">
      <div className="md:col-span-4">
        <Rise className="md:sticky md:top-28">
          <p className="text-[#FF6B00]/80 text-xs tracking-widest uppercase mb-2 tabular-nums">{n}</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">{title}</h2>
        </Rise>
      </div>
      <div className="md:col-span-8 space-y-6 text-white/70 text-lg leading-relaxed font-light">{children}</div>
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return (
    <Rise distance={20}>
      <p>{children}</p>
    </Rise>
  );
}

/* The real app screens, fanned out. On wide screens each phone drifts at its own speed as you scroll. */
const screens = [
  { f: "welcome", alt: "CARIS welcome screen: keep your car’s maintenance history organised" },
  { f: "vehicle", alt: "CARIS step 1: add your vehicle, make, model, year and plate" },
  { f: "vin", alt: "CARIS step 2: the VIN, the one number that stays with the car" },
  { f: "usage", alt: "CARIS step 3: how often you use the car, which sets service reminders" },
  { f: "done", alt: "CARIS: your 2016 Toyota Camry is on record, with a QR code for mechanics" },
];

function CarisPhone({ f, alt }: { f: string; alt: string }) {
  return (
    <div className="relative w-full rounded-[2rem] bg-[#0e100e] p-[6px] ring-1 ring-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
      <div className="relative w-full overflow-hidden isolate [transform:translateZ(0)] [-webkit-mask-image:-webkit-radial-gradient(white,black)] rounded-[1.65rem]" style={{ aspectRatio: "500 / 992" }}>
        <Image quality={90} src={`/images/caris/${f}.webp`} alt={alt} fill sizes="(min-width: 1280px) 220px, (min-width: 768px) 18vw, 45vw" className="object-cover" />
      </div>
    </div>
  );
}

function ScreenRow() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const phone = useIsPhone();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const b = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  return (
    <div ref={ref} className="relative my-6 md:py-6">
      <div className="absolute inset-x-[15%] top-1/2 -translate-y-1/2 h-1/2 bg-[#39ff14]/10 blur-3xl rounded-full" aria-hidden="true" />
      {/* Centred, with room on every side; on phones two to a row, then the last one centred */}
      <div className="relative mx-auto max-w-[520px] md:max-w-none px-4 sm:px-8 md:px-0 flex flex-wrap justify-center gap-5 md:grid md:grid-cols-5 md:gap-6 lg:gap-8">
        {screens.map((s, i) => (
          <motion.div
            key={s.f}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: EASE_OUT }}
            className="w-[44%] md:w-auto"
          >
            <motion.div style={reduce || phone ? undefined : { y: i % 2 ? b : a }}>
              <Tilt max={8} radius="2rem">
                <motion.div
                  whileHover={phone || reduce ? undefined : { y: -10, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <CarisPhone f={s.f} alt={s.alt} />
                </motion.div>
              </Tilt>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const steps = [
  { t: "Share a code", d: "The owner shows the mechanic a link or QR code tied to the car." },
  { t: "The mechanic logs the job", d: "Old part, new part, price. Done on the mechanic’s phone." },
  { t: "The owner adds what they noticed", d: "A noise, a vibration. The mechanic sees it before they start." },
  { t: "A flag for repeat repairs", d: "If the same part is replaced again too soon, the owner hears about it." },
  { t: "A record worth sharing", d: "A record can only be shared after seven months of logging, so nobody builds one the week before a sale." },
];

function Flow() {
  return (
    <ol className="relative grid gap-4 md:gap-5">
      <span aria-hidden="true" className="absolute left-[19px] top-4 bottom-4 w-px bg-gradient-to-b from-[#FF6B00]/70 via-white/15 to-transparent" />
      {steps.map((s, i) => (
        <motion.li
          key={s.t}
          initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="relative flex gap-5"
        >
          <span className="relative z-10 shrink-0 w-10 h-10 rounded-full bg-black border border-[#FF6B00]/70 text-[#FF6B00] flex items-center justify-center text-sm font-semibold tabular-nums">
            {i + 1}
          </span>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 flex-1">
            <p className="text-white font-semibold">{s.t}</p>
            <p className="text-white/65 text-base mt-1">{s.d}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

/* Survey charts with tabs: one question at a time, bars grow when they come into view. */
const charts = [
  {
    key: "records",
    tab: "Records",
    q: "Where is the record of your last repair?",
    rows: [
      ["Paper receipts, somewhere at home", 5],
      ["I’d have to ask my mechanic", 2],
      ["Photos on my phone", 1],
      ["In an app or a file", 1],
      ["I couldn’t find it at all", 1],
    ],
  },
  {
    key: "trust",
    tab: "Trust",
    q: "How sure are you the work you paid for was done?",
    rows: [
      ["Mostly sure", 5],
      ["I sometimes wonder", 4],
      ["Completely sure", 1],
    ],
  },
  {
    key: "resale",
    tab: "Resale",
    q: "Would a service history change what you’d pay for a used car?",
    rows: [
      ["Yes, a lot", 4],
      ["Yes, a little", 1],
      ["No, it wouldn’t", 2],
      ["No answer", 3],
    ],
  },
  {
    key: "price",
    tab: "Paying",
    q: "How would you rather pay?",
    rows: [
      ["Pay once", 6],
      ["Only if there were a free version", 2],
      ["Pay monthly", 1],
      ["I wouldn’t pay for this", 1],
    ],
  },
] as const;

function SurveyCharts() {
  const [k, setK] = useState(0);
  const c = charts[k];
  return (
    <Rise>
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-8">
        <div role="tablist" aria-label="Survey questions" className="flex flex-wrap gap-2 mb-6">
          {charts.map((ch, i) => (
            <button
              key={ch.key}
              role="tab"
              aria-selected={i === k}
              onClick={() => setK(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                i === k ? "bg-[#FF6B00] text-black" : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {ch.tab}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={c.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <p className="text-white text-lg md:text-xl font-medium mb-5">{c.q}</p>
            <div className="space-y-3">
              {c.rows.map(([label, n], i) => (
                <div key={label}>
                  <div className="flex justify-between text-sm md:text-base text-white/70 mb-1.5">
                    <span>{label}</span>
                    <span className="tabular-nums text-white">{n}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/[0.07] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF6B00] to-[#ff9a4d] origin-left"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: n / 10 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_OUT }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-white/40 text-sm mt-5">10 responses</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Rise>
  );
}

const voices = [
  "Most time what was replaced was not properly fixed or fastened, I have to return the car to correct the mistake.",
  "Waste of his time... He’d want to state verbally what was done.",
  "Cus I want to know how the mechanics adopt this.",
  "I’d like to see what I’m paying for.",
];

export default function CarisCaseStudy() {
  return (
    <div className="mb-24">

      <Section n="01" title="The problem">
        <P>
          Nobody in Nigeria can really tell you what&apos;s been done to a used car. The history lives in a
          mechanic&apos;s memory and a pile of receipts, if the receipts still exist.
        </P>
        <P>
          So buyers guess. They lean on the car papers, a friend who knows engines, or word of mouth, and they price
          for the worst case. Owners have the same problem with their own cars: was that part really changed?
        </P>
      </Section>

      <Section n="02" title="The idea">
        <P>
          CARIS gives each car a record that the mechanic fills in as they work. Over time that record becomes proof of
          how the car was looked after, and the long-term plan was a CARIS score that lifts a well-kept car&apos;s
          resale value.
        </P>
        <Flow />
      </Section>

      <section className="py-10 md:py-16 border-t border-white/10">
        <Rise className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">The prototype</h2>
          <p className="text-white/50 text-base max-w-md">Adding a car takes four steps. At the end, the car gets a QR code any mechanic can use without installing anything.</p>
        </Rise>
        <ScreenRow />
      </section>

      <Section n="03" title="Fleets, too">
        <P>
          There was a second use I kept coming back to: small fleet owners running three to five Uber cars. They
          can&apos;t stand over every repair, and they want to know their drivers&apos; mechanics changed what they say
          they changed.
        </P>
      </Section>

      <Section n="04" title="What the survey said">
        <P>
          I ran a survey from September to October 2026 and got ten answers. Toyota, Honda, Hyundai, a Renault, a Ford,
          cars from 2009 to 2019. Small, so I read it as direction.
        </P>
        <CarisFindings />
        <SurveyCharts />
        <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
          {voices.map((v, i) => (
            <SlideIn key={i} from={i % 2 ? "right" : "left"} phoneFrom={i % 2 ? "right" : "left"}>
              <blockquote className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 italic text-white/85 text-base">
                “{v}”
              </blockquote>
            </SlideIn>
          ))}
        </div>
      </Section>

      <Section n="05" title="What I changed because of it">
        <P>
          The answer people cared about most was simple: have the mechanic record what was changed. Old part, new
          part, price. So that moved to the centre of the product.
        </P>
        <P>
          The home screen now does three things: share your code with the mechanic, note something you noticed so the
          mechanic sees it, and add a maintenance job. The bigger ideas, the score and the fleet view, waited behind
          that.
        </P>
        <P>
          The answers also told me something I didn&apos;t want to hear. Every single person said &quot;maybe, I&apos;d need
          to see it working first&quot;, and half had never tried to track their car&apos;s maintenance at all.
        </P>
      </Section>

      <Section n="06" title="Why I paused it">
        <P>
          CARIS has real potential, but it asks Nigerians to change how they maintain their cars, and it needs
          mechanics to change how they work too. That kind of change takes money for marketing and education, more
          than I could put behind it.
        </P>
        <P>
          So I put CARIS on hold and turned to a problem that fits my budget and that far more people already feel:
          dating with intention. That became Veyla, and it&apos;s much easier to explain to someone in one sentence.
        </P>
        <SlideIn from="left" phoneFrom="left">
          <Link
            href="/projects/veyla"
            className="group mt-4 flex items-center gap-5 rounded-2xl border border-white/10 bg-[#42162b]/60 hover:bg-[#42162b] p-4 md:p-5 transition-colors"
          >
            <span className="relative shrink-0 w-24 md:w-32 aspect-[4/3] rounded-xl overflow-hidden">
              <Image quality={90} src="/images/veyla/cover.webp" alt="" fill sizes="128px" className="object-cover" />
            </span>
            <span>
              <span className="block text-xs tracking-widest uppercase text-[#f3e1df]/70 mb-1">What I built next</span>
              <span className="block text-white text-xl md:text-2xl font-semibold">Veyla case study</span>
            </span>
            <span aria-hidden="true" className="ml-auto text-white/60 text-2xl transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </SlideIn>
      </Section>
    </div>
  );
}
