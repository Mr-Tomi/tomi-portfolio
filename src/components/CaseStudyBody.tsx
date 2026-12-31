"use client";

/* ------------------------------------------------------------------
   The body of a case study, with scroll motion: paragraphs rise in,
   images slide in from alternating sides, and the sticky column on
   the left follows along, showing the section you're reading.
------------------------------------------------------------------- */

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import LazyVideo from "@/components/LazyVideo";
import { Rise, SlideIn, EASE_OUT } from "@/components/motion/Reveal";

type Props = {
  title: string;
  descriptions: string[];
  sizes: Record<string, [number, number]>;
};

export default function CaseStudyBody({ title, descriptions, sizes }: Props) {
  const sizeOf = (src: string): [number, number] => sizes[src] ?? [1600, 1200];
  const sections = descriptions.filter((d) => d.startsWith("H2::")).map((d) => d.replace("H2::", ""));
  const [active, setActive] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);

  // The section whose heading most recently passed the upper third of the screen is the one being read.
  useEffect(() => {
    const heads = Array.from(bodyRef.current?.querySelectorAll<HTMLElement>("[data-section]") ?? []);
    if (!heads.length) return;
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let idx = -1;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top < line) idx = i;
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

  let imageCount = 0;
  let sectionCount = 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
      <div className="md:col-span-4">
        <div className="sticky top-24">
          <h3 className="text-3xl font-semibold tracking-tight">The Challenge & Process</h3>
          {sections.length > 0 && (
            <div className="hidden md:block mt-8">
              <div className="flex items-baseline gap-3 text-white/40 text-sm tracking-widest uppercase tabular-nums">
                <span>{String(Math.max(active, 0) + 1).padStart(2, "0")}</span>
                <span className="h-px w-10 bg-white/20" />
                <span>{String(sections.length).padStart(2, "0")}</span>
              </div>
              <div className="relative h-20 mt-3 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={active}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="text-[#FF6B00] text-lg font-medium leading-snug"
                  >
                    {active >= 0 ? sections[active] : "Start reading"}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="mt-2 h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#FF6B00] origin-left"
                  animate={{ scaleX: (active + 1) / sections.length }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <div ref={bodyRef} className="md:col-span-8 space-y-8 text-white/70 text-lg leading-relaxed font-light">
        {descriptions.map((desc, index) => {
          if (desc.startsWith("IMG::")) {
            const src = desc.replace("IMG::", "");
            const [w, h] = sizeOf(src);
            const side = imageCount++ % 2 ? "right" : "left";
            if (src.endsWith(".mp4")) {
              return (
                <SlideIn key={index} from={side} phoneFrom={side}>
                  <div className="w-full rounded-3xl overflow-hidden my-12 border border-white/10 bg-white/5" style={{ aspectRatio: `${w} / ${h}` }}>
                    <LazyVideo src={src} label={`${title} detail`} className="block w-full h-full" />
                  </div>
                </SlideIn>
              );
            }
            return (
              <SlideIn key={index} from={side} phoneFrom={side}>
                <div className="w-full rounded-3xl overflow-hidden my-12 border border-white/10 bg-white/5">
                  <Image
                    src={src}
                    alt={`${title} detail`}
                    width={w}
                    height={h}
                    sizes="(min-width: 1280px) 704px, (min-width: 768px) 62vw, 100vw"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </SlideIn>
            );
          }
          if (desc.startsWith("H2::")) {
            const n = sectionCount++;
            return (
              <Rise key={index} data-section={n} className="mt-16 mb-6 scroll-mt-28">
                <p className="text-[#FF6B00]/80 text-xs tracking-widest uppercase mb-2 tabular-nums">{String(n + 1).padStart(2, "0")}</p>
                <h2 className="text-2xl font-bold text-white">{desc.replace("H2::", "")}</h2>
              </Rise>
            );
          }
          if (desc.startsWith("H3::")) {
            return (
              <Rise key={index} distance={18}>
                <h3 className="text-xl font-semibold text-white/90 mt-10 mb-4">{desc.replace("H3::", "")}</h3>
              </Rise>
            );
          }
          if (desc.startsWith("BULLET::")) {
            return (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="ml-6 mb-4 list-disc marker:text-[#FF6B00]"
                dangerouslySetInnerHTML={{ __html: desc.replace("BULLET::", "") }}
              />
            );
          }
          if (desc.startsWith("QUOTE::")) {
            return (
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.8, ease: EASE_OUT }}
                className="border-l-4 border-[#FF6B00] pl-6 my-10 italic text-white/90 text-xl"
                dangerouslySetInnerHTML={{ __html: desc.replace("QUOTE::", "") }}
              />
            );
          }
          return (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              dangerouslySetInnerHTML={{ __html: desc }}
              className="mb-6"
            />
          );
        })}
      </div>
    </div>
  );
}
