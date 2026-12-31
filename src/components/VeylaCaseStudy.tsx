"use client";

/* ------------------------------------------------------------------
   Veyla case study. The middle of the page borrows meetveyla.com's
   trick: one phone stays on screen while you scroll and turns over to
   a new app screen for each chapter. On phones each chapter carries
   its own phone, sliding in from alternating sides.
------------------------------------------------------------------- */

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Rise, SlideIn, WordsRise, EASE_OUT } from "@/components/motion/Reveal";
import Rings, { Dots } from "@/components/motion/Rings";
import { Tilt } from "@/components/motion/Pointer";

const PLUM = "#42162b";

type Chapter = { eyebrow: string; title: string; screen: string; alt: string; body: ReactNode };

const chapters: Chapter[] = [
  {
    eyebrow: "Matching",
    title: "Only people going your way",
    screen: "match",
    alt: "Veyla match screen explaining a 94% values match in plain words",
    body: (
      <>
        <p>
          Matching starts with direction. If you want marriage, you only meet people who want marriage or are open to
          it, and nothing a match says later can override that.
        </p>
        <p>
          Faith and age work both ways. If faith is a dealbreaker for you, you only see people who share it, and they
          only see you if their own answers allow it. Then the match screen explains itself in plain words, so 94%
          actually means something.
        </p>
      </>
    ),
  },
  {
    eyebrow: "Reveal stages",
    title: "The face comes last",
    screen: "veil",
    alt: "Veyla reveal stages: first name, then lifestyle and voice, then photos and chat",
    body: (
      <>
        <p>
          Every connection moves in stages. First name, age and city. Then lifestyle, interests and a voice note.
          Photos and chat open only when you both agree, and each game you play together unlocks the next stage.
        </p>
        <p>
          I made the photo reveal the one slow animation in the app, 900 milliseconds, because it&apos;s the moment the
          whole product is building toward.
        </p>
      </>
    ),
  },
  {
    eyebrow: "Daily questions",
    title: "Games, not a questionnaire",
    screen: "game",
    alt: "This or That game in Veyla: Sunday morning, brunch with friends or quiet at home",
    body: (
      <>
        <p>
          Long sign-up forms lose people. So onboarding stays short, and Veyla learns you a little each day: two
          questions land daily, usually a &quot;what would you do?&quot; like an ex asking to hang out tomorrow.
        </p>
        <p>
          Tap a ready-made answer, write your own, or skip. This or That games do the same job inside a connection.
          No right answer. Go with your gut.
        </p>
      </>
    ),
  },
  {
    eyebrow: "Heart questions",
    title: "A fear meets a strength",
    screen: "answers",
    alt: "Veyla screen comparing two people's answers side by side",
    body: (
      <>
        <p>
          One of the daily questions goes deeper over time: what makes you feel safe, what scares you, what you
          won&apos;t put up with again. Gentle ones first. The deeper ones start around day 11.
        </p>
        <p>
          The rule I gave the matching: pair a fear with a strength, never with the same fear. Someone afraid of being
          ghosted meets someone whose answers show they keep in touch. Two people scared of the same thing can feed
          each other&apos;s worry.
        </p>
      </>
    ),
  },
  {
    eyebrow: "Attraction",
    title: "Looks still count",
    screen: "type",
    alt: "Veyla physical type screen, blurred on purpose",
    body: (
      <>
        <p>
          Values first doesn&apos;t mean looks don&apos;t matter, and pretending otherwise would be dishonest. Veyla
          learns each person&apos;s type privately.
        </p>
        <p>How it does that stays off the website on purpose. I&apos;d rather people find it in the app.</p>
      </>
    ),
  },
  {
    eyebrow: "Safety",
    title: "Real people, and a quiet warning",
    screen: "safety",
    alt: "Veyla chat where a match asks for money and a private safety note appears",
    body: (
      <>
        <p>
          Everyone you can talk to has passed a government ID check plus a live selfie matched to it. One ID and one
          face get one account, so a banned scammer can&apos;t come back with a new email.
        </p>
        <p>
          If a match asks for money or pushes you to WhatsApp, you get a private note. They never see it, and a flag
          never bans anyone by itself; a person on the team looks first. (The checks run against stand-in providers
          until launch.)
        </p>
      </>
    ),
  },
  {
    eyebrow: "The reveal",
    title: "When you both say yes",
    screen: "meet",
    alt: "Veyla reveal screen: Meet Amara, 29, Abuja",
    body: (
      <>
        <p>
          By the time you see Amara&apos;s face, you already know she wants her own design studio and kind, curious
          children. You&apos;ve heard her voice.
        </p>
        <p>That&apos;s the trade Veyla asks for. A slower start, in exchange for fewer wasted months.</p>
      </>
    ),
  },
];

function Phone({ screen, alt, priority = false }: { screen: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative w-full rounded-[2.6rem] bg-[#1b0b13] p-[9px] shadow-[0_30px_80px_rgba(66,22,43,0.55)] ring-1 ring-white/10">
      <div className="relative w-full overflow-hidden isolate [transform:translateZ(0)] [-webkit-mask-image:-webkit-radial-gradient(white,black)] rounded-[2.1rem]" style={{ aspectRatio: "780 / 1688" }}>
        <Image src={`/images/veyla/${screen}.webp`} alt={alt} fill sizes="320px" priority={priority} className="object-cover" />
      </div>
    </div>
  );
}

/** "For Tomi" box: a spot that needs real numbers or a real story before this goes live. */
function ToFill({ children }: { children: ReactNode }) {
  return (
    <Rise distance={16}>
      <div className="my-8 rounded-2xl border border-dashed border-[#FF6B00]/60 bg-[#FF6B00]/[0.06] px-5 py-4 text-base text-white/80">
        <span className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FF6B00] mb-1">For Tomi to fill in</span>
        {children}
      </div>
    </Rise>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 py-14 md:py-20 border-t border-white/10">
      <div className="md:col-span-4">
        <Rise>
          <p className="text-[#FF6B00]/80 text-xs tracking-widest uppercase mb-2 tabular-nums">{n}</p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white md:sticky md:top-28">{title}</h2>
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

function Decision({ title, children, i }: { title: string; children: ReactNode; i: number }) {
  return (
    <SlideIn from={i % 2 ? "right" : "left"} phoneFrom={i % 2 ? "right" : "left"}>
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-7">
        <h3 className="text-white text-xl font-semibold mb-2">{title}</h3>
        <p className="text-white/70 text-base md:text-lg leading-relaxed">{children}</p>
      </div>
    </SlideIn>
  );
}

export default function VeylaCaseStudy() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();
  const last = useRef(0);
  const dir = active >= last.current ? 1 : -1;
  useEffect(() => {
    last.current = active;
  }, [active]);

  // The chapter crossing the middle of the screen decides which screen the phone shows.
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight * 0.5;
      let idx = 0;
      refs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < mid) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Warm the cache so a screen never turns over half loaded.
  useEffect(() => {
    chapters.forEach((c) => {
      const img = new window.Image();
      img.src = `/images/veyla/${c.screen}.webp`;
    });
  }, []);

  return (
    <div className="mb-24">
      {/* ---------------- Why ---------------- */}
      <Section n="01" title="Why I'm building it">
        <P>
          People come to me for relationship advice more than for anything else. The dating apps they use all start
          with a photo: you swipe on a face, match, then spend weeks finding out you want different lives.
        </P>
        <P>
          Veyla flips the order. You learn how someone thinks about money, family, faith and fights first. The face
          comes last.
        </P>
        <P>
          Veyla also came after I paused{" "}
          <Link href="/projects/caris" className="text-[#FF6B00] hover:underline">CARIS</Link>, my car maintenance
          app. CARIS needed money to change how people look after their cars. Far more people already feel the problem
          Veyla solves, so it fits my budget and it&apos;s easier to market.
        </P>
        <ToFill>
          The moment or the pattern that made you start Veyla, in one or two real sentences. A conversation with
          someone you advised works well here.
        </ToFill>
      </Section>

      {/* ---------------- Research ---------------- */}
      <Section n="02" title="What I looked at first">
        <P>
          Before any screens, I went through the complaints people leave about Tinder, Hinge and Bumble. Fake profiles
          and scammers came up more than anything. Close behind: dealbreakers treated as soft preferences, profiles
          with nothing in them, paywalls on basic filters, and apps that feel empty on day one.
        </P>
        <P>Almost every decision further down answers one of those.</P>
        <ToFill>
          Any interviews, polls or waitlist answers you have. The waitlist asks &quot;What&apos;s the one thing that
          would make you trust a dating app?&quot;, so two or three real answers would fit here.
        </ToFill>
      </Section>

      {/* ---------------- Chapters with the travelling phone ---------------- */}
      <section className="relative border-t border-white/10 pt-14 md:pt-20">
        <div className="relative mb-10 md:mb-16">
          <p className="text-[#FF6B00]/80 text-xs tracking-widest uppercase mb-2">03</p>
          <WordsRise text="How it works, screen by screen" className="text-3xl md:text-5xl font-semibold tracking-tight text-white" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-7">
            {chapters.map((c, i) => (
              <div
                key={c.screen}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="md:min-h-[78vh] flex flex-col justify-center py-10 md:py-0"
              >
                <Rise>
                  <p className="text-xs tracking-widest uppercase text-white/40 mb-3 tabular-nums">
                    {String(i + 1).padStart(2, "0")} · {c.eyebrow}
                  </p>
                </Rise>
                <WordsRise as="h3" text={c.title} className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-5" />
                <Rise delay={0.1} className="space-y-4 text-white/70 text-lg leading-relaxed font-light max-w-xl">
                  {c.body}
                </Rise>

                {/* Phones: each chapter brings its own phone, alternating sides */}
                <div className="md:hidden mt-8 relative">
                  <SlideIn from={i % 2 ? "right" : "left"} phoneFrom={i % 2 ? "right" : "left"} className="w-[68%] max-w-[280px] mx-auto">
                    <Phone screen={c.screen} alt={c.alt} />
                  </SlideIn>
                </div>
              </div>
            ))}
          </div>

          {/* Wide screens: one phone that stays put and turns over to each chapter's screen */}
          <div className="hidden md:block md:col-span-5">
            <div className="sticky top-[12vh] h-[76vh] flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <Rings className="" size={620} tone="rgba(197,120,126,0.16)" />
              </div>
              <Dots />
              <div className="relative w-[min(300px,22vw)]" style={{ perspective: 1400 }}>
                <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                  <motion.div
                    key={chapters[active].screen}
                    custom={dir}
                    initial={reduce ? { opacity: 0 } : { rotateY: 90 * dir, opacity: 0, scale: 0.94 }}
                    animate={reduce ? { opacity: 1 } : { rotateY: 0, opacity: 1, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { rotateY: -90 * dir, opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.55, ease: EASE_OUT }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <Tilt max={7} radius="2.6rem">
                      <Phone screen={chapters[active].screen} alt={chapters[active].alt} priority={active === 0} />
                    </Tilt>
                  </motion.div>
                </AnimatePresence>
              </div>
              {/* chapter dots */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                {chapters.map((c, i) => (
                  <span
                    key={c.screen}
                    className="block w-1.5 rounded-full transition-all duration-500"
                    style={{ height: i === active ? 22 : 6, background: i === active ? "#c5787e" : "rgba(255,255,255,0.2)" }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Decisions ---------------- */}
      <Section n="04" title="Decisions I'd defend">
        <div className="space-y-5">
          <Decision i={0} title="Six questions before an account">
            Part one of onboarding comes before sign-up, and the sign-up button says &quot;Save your answers&quot;. The
            first thing anyone does in Veyla is the thing Veyla is about. The form can wait.
          </Decision>
          <Decision i={1} title="An honesty screen up front">
            Before the first question, one screen says plainly that lying on Veyla gets you banned for three years.
            Better to say it on day one than in a ban email.
          </Decision>
          <Decision i={2} title="Veyla asks before the phone does">
            The notification ask is Veyla&apos;s own screen first. Only &quot;Yes&quot; brings up the phone&apos;s
            prompt, because a phone usually lets an app ask once. &quot;Not now&quot; leaves the door open in settings.
          </Decision>
          <Decision i={3} title="Private until it matters">
            On sex before marriage, a match only sees whether your answers line up. Your exact answer shows once you&apos;re
            both in chat.
          </Decision>
          <Decision i={4} title="Church, not just faith">
            Christians pick a denomination, then a church where that matters. Catholic, Anglican and the other
            one-body churches are a single entry, so every Catholic matches every other Catholic. Pentecostal and
            independent churches get a searchable list of about 70, Nigeria first, with a box for anything missing.
            Muslims are matched on faith and location only.
          </Decision>
        </div>
      </Section>

      {/* ---------------- Motion ---------------- */}
      <Section n="05" title="Motion with a job">
        <P>
          Veyla is mostly words, so motion gets one job: pull your eye to the next thing to read. Nothing bounces for
          fun.
        </P>
        <P>
          Content rises 10 pixels over 300 milliseconds. Lists stagger 45 milliseconds apart and stop counting after
          six items, so a cascade never drags. Anything leaving takes about half the time it took to arrive. With Reduce
          Motion on, every screen simply appears settled.
        </P>
        <P>The scroll motion on this page is the same idea, carried over to my portfolio.</P>
      </Section>

      {/* ---------------- Website ---------------- */}
      <Section n="06" title="The website">
        <P>
          <a href="https://meetveyla.com" target="_blank" rel="noreferrer" className="text-[#FF6B00] hover:underline">
            meetveyla.com
          </a>{" "}
          is plain HTML, CSS and JavaScript on Vercel, with sign-ups going to Supabase. One phone travels down the page
          and changes screen in each section, with a different move each time: a cartwheel, a somersault, a flip with
          a shake.
        </P>
        <SlideIn from="left" phoneFrom="left">
          <div className="rounded-3xl overflow-hidden border border-white/10 my-4">
            <Image src="/images/veyla/site-desktop.webp" alt="meetveyla.com on a laptop" width={1440} height={900} sizes="(min-width: 1280px) 704px, 100vw" className="w-full h-auto" />
          </div>
        </SlideIn>
        <P>
          On phones the feature cards slide in from alternating sides and nothing scrolls sideways. Every text colour
          is checked against its background in light and dark mode.
        </P>
        <div className="grid grid-cols-2 gap-4 md:gap-6 my-4">
          <SlideIn from="left" phoneFrom="left">
            <div className="rounded-[1.6rem] overflow-hidden border border-white/10">
              <Image src="/images/veyla/site-phone-hero.webp" alt="meetveyla.com hero on a phone" width={780} height={1688} sizes="(min-width: 768px) 340px, 50vw" className="w-full h-auto" />
            </div>
          </SlideIn>
          <SlideIn from="right" phoneFrom="right" delay={0.1}>
            <div className="rounded-[1.6rem] overflow-hidden border border-white/10">
              <Image src="/images/veyla/site-phone-strip.webp" alt="meetveyla.com founding offer strip on a phone" width={780} height={1688} sizes="(min-width: 768px) 340px, 50vw" className="w-full h-auto" />
            </div>
          </SlideIn>
        </div>
        <P>
          The founding offer is live on the page: the first 50 members pay ₦20,000 once and keep Veyla for life,
          everyone after pays ₦5,000 a month, and nobody pays anything until the app opens. A founding member who meets
          their person can pass lifetime access to one single friend.
        </P>
      </Section>

      {/* ---------------- Changes ---------------- */}
      <Section n="07" title="What changed along the way">
        <ul className="space-y-4">
          {[
            "The founding offer started at 100 lifetime spots. I cut it to 50.",
            "The offer first sat as a line in the hero. It made the first screen feel cluttered, so it became a slow ticker under the hero with a round “First 50” sticker.",
            "My first spec held the notification ask back until a good moment, like a first connection. I moved it into onboarding, right after people save their answers, so Veyla can nudge anyone who stops halfway through signing up.",
          ].map((t, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_OUT }}
              className="ml-6 list-disc marker:text-[#FF6B00]"
            >
              {t}
            </motion.li>
          ))}
        </ul>
      </Section>

      {/* ---------------- Status ---------------- */}
      <Section n="08" title="Where it stands">
        <P>
          Veyla isn&apos;t in the app stores yet. The website and waitlist are live, the app runs as a test build, and
          the server side for real matching is still being built. The people in these screenshots are sample profiles.
        </P>
        <ToFill>
          Your waitlist count, and anything people have said in the trust question. No numbers go on this page until
          you give them.
        </ToFill>
        <P>
          After launch I want to watch three things: how many people finish part one, how many come back for their
          daily questions, and how many connections make it to the photo reveal.
        </P>
        <Rise>
          <a
            href="https://meetveyla.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 mt-4 px-6 py-3 rounded-full text-white font-semibold tracking-wide transition-transform hover:scale-[1.03]"
            style={{ background: PLUM }}
          >
            Visit meetveyla.com <span aria-hidden="true">→</span>
          </a>
        </Rise>
      </Section>
    </div>
  );
}
