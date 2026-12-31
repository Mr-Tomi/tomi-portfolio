import { projects } from "@/data/projects";
import { imageSizes } from "@/data/imageSizes";
import Image from "next/image";
import CaseStudyBody from "@/components/CaseStudyBody";
import VeylaCaseStudy from "@/components/VeylaCaseStudy";
import CarisCaseStudy from "@/components/CarisCaseStudy";
import { ReadingProgress, Rise, ScrollZoom, WordsRise } from "@/components/motion/Reveal";
import Rings, { Dots } from "@/components/motion/Rings";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

// Pre-render every case study at build time so clicking a project opens a static page instantly.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

const sizeOf = (src: string): [number, number] => imageSizes[src] ?? [1600, 1200];

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Determine next project for infinite-feeling navigation
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/30 pt-24 pb-32 overflow-x-clip">
      <ReadingProgress />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <Rings className="-top-80 -right-96 md:-right-72" size={900} />
        <Dots className="-inset-x-10 top-0 h-[600px]" />
        {/* Navigation */}
        <Link 
          href="/" 
          className="inline-flex items-center space-x-2 text-white/50 hover:text-[#FF6B00] transition-colors mb-12"
        >
          <ArrowLeft size={20} />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header Section */}
        <div className="mb-16">
          <p className="text-white/60 tracking-widest uppercase text-sm font-medium mb-4">
            {project.category}
          </p>
          <WordsRise as="h1" text={project.title} className="text-5xl md:text-7xl font-bold tracking-tighter mb-8" />
          <Rise delay={0.2} className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-8 mt-12">
            <div className="md:col-span-2 text-lg md:text-xl text-white/80 font-light leading-relaxed">
              {project.overview}
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-white/40 text-sm uppercase tracking-widest mb-2">Project Type</h4>
                <p className="font-medium text-lg">{project.projectType}</p>
              </div>
              <div>
                <h4 className="text-white/40 text-sm uppercase tracking-widest mb-2">Role</h4>
                <p className="font-medium text-lg">{project.role}</p>
              </div>
            </div>
          </Rise>
        </div>

        {/* Hero Image */}
        <ScrollZoom className="w-full rounded-2xl aspect-[16/9] mb-24 border border-white/10" max={project.group === "personal" ? 1.03 : 1.14}>
          <Image
            src={project.heroImage || project.coverImage}
            alt={project.title}
            fill
            priority
            quality={project.group === "personal" ? 90 : undefined}
            sizes="(min-width: 1280px) 1088px, 100vw"
            className="object-cover"
          />
        </ScrollZoom>

        {/* Inner Content Section */}
        {project.slug === "veyla" ? (
          <VeylaCaseStudy />
        ) : project.slug === "caris" ? (
          <CarisCaseStudy />
        ) : (
          <CaseStudyBody title={project.title} descriptions={project.descriptions} sizes={imageSizes} />
        )}

        {/* Inner High-Res Image */}
        {project.innerImage && (
          <div className="w-full rounded-2xl overflow-hidden mb-24 border border-white/10">
            <Image
              src={project.innerImage}
              alt={`${project.title} Details`}
              width={sizeOf(project.innerImage)[0]}
              height={sizeOf(project.innerImage)[1]}
              sizes="(min-width: 1280px) 1088px, 100vw"
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {/* Next Project Block */}
        <div className="border-t border-white/10 pt-24 text-center">
          <p className="text-white/40 tracking-widest uppercase text-sm mb-6">Next Project</p>
          <Link 
            href={`/projects/${nextProject.slug}`}
            className="group inline-block"
          >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/80 group-hover:text-[#FF6B00] transition-colors">
              {nextProject.title}
            </h2>
          </Link>
        </div>

      </div>
    </main>
  );
}
