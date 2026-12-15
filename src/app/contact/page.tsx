"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { motion, useScroll } from "framer-motion";

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const experiences = [
    {
      role: "AI Trainer, Creative UI/UX Design",
      company: "Mercor",
      year: "Oct 2026 - Dec 2026"
    },
    {
      role: "Senior Product Designer",
      company: "Freelance",
      year: "Dec 2024 - Present"
    },
    {
      role: "Senior Product Designer / Creative Lead UX/UI",
      company: "Superside",
      year: "Nov 2023 - Dec 2024"
    },
    {
      role: "Senior Product Designer & Mentor",
      company: "CVSpan",
      year: "Sep 2022 - Oct 2023"
    },
    {
      role: "Product Designer",
      company: "CVSpan",
      year: "May 2022 - Aug 2022"
    },
    {
      role: "Product Designer",
      company: "Freelance",
      year: "Oct 2019 - Apr 2022"
    }
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/30 pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column - Sticky Image */}
          <div className="relative">
            <div className="sticky top-32 w-full aspect-[3/4] lg:aspect-[4/5] rounded-3xl overflow-hidden border border-white/10">
              {/* Note: The user should place their uploaded portrait at public/images/profile.jpg */}
              <Image
                src="/images/tomi-tech-dp.jpg"
                alt="Tomi Campbell"
                fill
                priority
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="pt-8 lg:pt-32 space-y-24">
            
            {/* Intro Section */}
            <section>
              <p className="text-white/40 tracking-widest uppercase text-sm font-medium mb-6">
                About me
              </p>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
                Tomi Campbell
              </h1>
              <a 
                href="mailto:campbelltomike@gmail.com" 
                className="inline-flex items-center space-x-2 text-xl text-white/80 hover:text-[#FF6B00] border-b border-white/30 hover:border-[#FF6B00] transition-all pb-1 mb-12"
              >
                <span>campbelltomike@gmail.com</span>
                <ArrowUpRight size={20} />
              </a>

              <div className="space-y-6 text-white/70 text-lg leading-relaxed font-light">
                <p>
                  Hi, I'm Tomi, a Senior Product Designer obsessed with one thing: making technology feel effortless for the people who use it.
                </p>
                <p>
                  UX isn't just what I do, it's how I think. I'm endlessly fascinated by the gap between how products work and how people actually experience them, and I've made it my mission to close that gap. With a strong foundation in user experience design and no-code front-end development using AI, I craft responsive websites and mobile applications that don't just look great, but feel intuitive at every touchpoint.
                </p>
                <p>
                  Lately, that passion has collided with AI in the most exciting way. I'm currently in the validation stage of two startups, one built entirely around full AI agent workflows, and another using AI to meaningfully enhance core product features. Both are a direct reflection of where I believe the future of product design is heading: intelligent, adaptive, and deeply human-centred.
                </p>
                <p>
                  Beyond client work, I run a faceless YouTube channel with over 80,000 subscribers and 5 million+ views in 12 months, built entirely at the intersection of UX thinking and AI tools. I understand your users because I move through the same digital products they do, every single day.
                </p>
                <p>
                  I've worked with startups and established brands alike, helping them translate vision into experience. If you're building something in the AI space and care deeply about how it feels to use.
                </p>
                <p className="text-white font-medium">
                  Let's build something that actually works for people.
                </p>
              </div>
            </section>

            {/* Experience Section */}
            <section ref={containerRef}>
              <p className="text-white/40 tracking-widest uppercase text-sm font-medium mb-12">
                My journey so far
              </p>
              
              <div className="relative space-y-12">
                {/* The background line */}
                <div className="absolute left-0 top-2 bottom-0 w-[1px] bg-white/10" />
                
                {/* The animated moving line */}
                <motion.div 
                  className="absolute left-0 top-2 bottom-0 w-[1px] bg-white origin-top"
                  style={{ scaleY: scrollYProgress }}
                />

                {experiences.map((exp, idx) => (
                  <div key={idx} className="group relative pl-8 md:pl-12 py-2">
                    <motion.div 
                      initial={{ backgroundColor: "rgba(255,255,255,0.1)", boxShadow: "0 0 0px rgba(255,255,255,0)" }}
                      whileInView={{ backgroundColor: "rgba(255,255,255,1)", boxShadow: "0 0 12px rgba(255,255,255,0.8)" }}
                      viewport={{ once: false, margin: "-45% 0px -45% 0px" }}
                      transition={{ duration: 0.3 }}
                      className="absolute w-3 h-3 rounded-full -left-[5.5px] top-4 z-10" 
                    />
                    <p className="text-white/50 text-sm tracking-widest mb-2">{exp.year}</p>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <p className="text-lg text-white/70 font-light">{exp.company}</p>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </main>
  );
}
