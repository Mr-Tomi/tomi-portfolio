"use client";

import { motion } from "framer-motion";
import { Rise, SlideIn, WordsRise, Drift } from "@/components/motion/Reveal";
import Rings, { Dots } from "@/components/motion/Rings";
import { Tilt } from "@/components/motion/Pointer";
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative z-20 bg-black min-h-screen py-24 px-6 md:px-12 lg:px-24 text-white overflow-x-clip">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Area */}
        <div className="relative flex flex-col md:flex-row justify-between items-start mb-20">
          <Rings className="-top-72 -right-80 md:-right-52" size={820} />
          <Dots className="-inset-x-24 -inset-y-16" />
          <div className="max-w-3xl">
            <WordsRise
              text={"Making Complexity\nLook Easy"}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-[1.35] mb-4"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-xs mt-6 md:mt-2 text-white/70 text-lg leading-relaxed font-light"
          >
            These case studies show how I think, the trade-offs I make, and the research that drives decisions.
          </motion.div>
        </div>

        {/* Grid Area: Shipped. Cards slide in from their own side; on phones they alternate. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.filter(p => !p.group || p.group === "shipped").map((project, idx) => (
            <SlideIn key={project.id} from={idx % 2 ? "right" : "left"} phoneFrom={idx % 2 ? "right" : "left"} delay={(idx % 2) * 0.12}>
              <ProjectCard project={project} sizes="(min-width: 1400px) 650px, (min-width: 768px) 50vw, 100vw" />
            </SlideIn>
          ))}
        </div>

        {/* Header Area: Personal Projects */}
        <div id="personal-project" className="relative flex flex-col md:flex-row justify-between items-start mt-32 mb-20">
          <Rings className="-top-64 -left-72 md:-left-60" size={760} />
          <div className="max-w-3xl">
            <WordsRise
              text={"Personal\nProjects"}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-[1.35] mb-4"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-sm mt-6 md:mt-2 text-white/70 text-lg leading-relaxed font-light"
          >
            Two products I own end to end, from research to code, with Claude Code as my build partner. Veyla is a dating app for people who want marriage or something long-term. CARIS gives Nigerian car owners a record of what was done to their car.
          </motion.div>
        </div>

        {/* Personal projects: Veyla and CARIS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.filter(p => p.group === "personal").map((project, idx) => (
            <SlideIn key={project.id} from={idx % 2 ? "right" : "left"} phoneFrom={idx % 2 ? "right" : "left"} delay={(idx % 2) * 0.12}>
              <ProjectCard project={project} sizes="(min-width: 1400px) 650px, (min-width: 768px) 50vw, 100vw" />
            </SlideIn>
          ))}
        </div>

        {/* Header Area: What Didn't Ship */}
        <div className="relative flex flex-col md:flex-row justify-between items-start mt-32 mb-20">
          <div className="max-w-3xl">
            <WordsRise
              text={"What Didn't\nShip"}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-[1.35] mb-4"
            />
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-xs mt-6 md:mt-2 text-white/70 text-lg leading-relaxed font-light"
          >
            The project I learned the most from never made it to production. Here's what went wrong, what I'd do differently, and why the design still holds up.
          </motion.div>
        </div>

        {/* Grid Area: Did Not Ship */}
        <div className="grid grid-cols-1 gap-8 lg:gap-12">
          {projects.filter(p => p.group === "did-not-ship").map((project, idx) => (
            <SlideIn key={project.id} from={idx % 2 ? "right" : "left"}>
              <ProjectCard project={project} wide sizes="(min-width: 1400px) 1300px, 100vw" />
            </SlideIn>
          ))}
        </div>
 
      </div>
    </section>
  );
}

/* A project card: cover drifts as the page scrolls, label shows on hover (or always, for the lead project). */
function ProjectCard({
  project,
  wide = false,
  alwaysShowLabel = false,
  sizes,
}: {
  project: Project;
  wide?: boolean;
  alwaysShowLabel?: boolean;
  sizes: string;
}) {
  // Same as the original cards: the label only shows on hover, so phones see the image alone.
  const showLabel = alwaysShowLabel;
  return (
    <Tilt>
    <Link href={`/projects/${project.slug}`} className="block group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 backdrop-blur-sm bg-white/5">
      <Drift className={`w-full ${wide ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"}`} amount={project.group === "personal" ? 1.5 : 5}>
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes={sizes}
          quality={project.group === "personal" ? 90 : undefined}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Drift>

      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8 ${showLabel ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
        <div className={`transition-transform duration-500 ${showLabel ? "" : "translate-y-4 group-hover:translate-y-0"}`}>
          <p className="text-white/70 text-xs md:text-sm font-medium tracking-widest uppercase mb-2">
            {project.category}
          </p>
          <h4 className="text-xl md:text-2xl font-bold text-white drop-shadow-md">
            {project.title}
          </h4>
        </div>
      </div>
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-white/30 transition-all duration-500 pointer-events-none" />
    </Link>
    </Tilt>
  );
}
