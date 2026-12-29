"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, BookOpen } from "lucide-react";
import { SiGithub } from "react-icons/si";

import {
  type TechIcon,
  type TechKey,
  type TechItem,
  type Project,
  iconMap,
  techNames,
  techColors,
  projectsData,
} from "@/data/projectsData";

export {
  type TechIcon,
  type TechKey,
  type TechItem,
  type Project,
  iconMap,
  techNames,
  techColors,
  projectsData,
};

export const ProjectCard = ({
  project,
  setActiveVideo,
  isPriority = false,
}: {
  project: Project;
  setActiveVideo: (v: string) => void;
  isPriority?: boolean;
}) => {
  const { resolvedTheme } = useTheme();

  const imageSrc = resolvedTheme === "light" && project.lightModeSrc ? project.lightModeSrc : project.src;

  const statusColor = project.status === "planned" ? "bg-zinc-400" : project.status === "building" ? "bg-red-500" : "bg-emerald-500";
  const statusLabel = project.status === "planned" ? "Planned" : project.status === "building" ? "Building" : "Live";

  return (
    <div className="group flex flex-col">
      {/* Outer Wrapper exactly like screenshot */}
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`${project.title} details`}
        className="relative block w-full aspect-[1.25] rounded-xl border border-black/5 dark:border-white/5 bg-zinc-50/80 dark:bg-[#09090b]/80 shadow-sm p-3.5 pb-0 flex flex-col overflow-hidden transition-all duration-300 hover:shadow-md hover:border-black/10 dark:hover:border-white/10 sm:aspect-[1.4] sm:p-4 sm:pb-0"
      >
        <div className="flex items-center justify-end z-10 min-h-[24px]">
          {project.hasPin && (
            <div className="w-6 h-6 rounded-[6px] bg-transparent border border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-center text-zinc-400 dark:text-zinc-500">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 17v5" /><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
              </svg>
            </div>
          )}
        </div>

        {project.video && (
          <div className="absolute inset-0 z-40 flex scale-75 items-center justify-center opacity-0 transition duration-200 pointer-events-none group-hover:scale-100 group-hover:opacity-100">
            <div 
              className="pointer-events-none h-10 w-10 group-hover:pointer-events-auto bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-200 border border-white/50"
              onClick={(e) => {
                // The whole card is a link: only the play button opens the video.
                e.preventDefault();
                e.stopPropagation();
                if (project.video) setActiveVideo(project.video);
              }}
            >
              <svg className="w-4 h-4 text-zinc-900 ml-0.5 fill-current" viewBox="0 0 24 24">
                <path d="M5.25 5.653v12.694c0 .856.926 1.39 1.668.958l11.1-6.347a1.125 1.125 0 000-1.916L6.918 4.695c-.742-.432-1.668.102-1.668.958z" />
              </svg>
            </div>
          </div>
        )}

        {/* Floating screenshot sitting directly at the bottom of the outer wrapper */}
        <div className="absolute bottom-0 left-1/2 h-[78%] w-[85%] -translate-x-1/2 rounded-t-[10px] bg-white dark:bg-[#0a0a0a] p-0 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.5)] z-20 border border-black/5 dark:border-white/[0.15] border-b-0">
          <div className="flex size-full items-center justify-center overflow-hidden rounded-t-[9px] bg-zinc-50 text-center dark:bg-[#0a0a0a]">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={`${project.title} preview`}
                width={600}
                height={400}
                preload={isPriority}
                sizes="(min-width: 768px) 17vw, calc(100vw - 2rem)"
                quality={70}
                className="size-full object-cover object-top"
              />
            ) : (
              <span className="text-[13px] font-semibold text-zinc-400 dark:text-zinc-500">
                {project.title}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Content area: summary, stack and links */}
      <div className="mt-4 flex flex-1 flex-col px-0.5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[15px] font-bold leading-tight text-zinc-900 dark:text-zinc-100">{project.title}</h3>
          <div className="flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-zinc-200/50 bg-white px-2 py-0.5 dark:border-zinc-800/50 dark:bg-zinc-900/50">
            <div className={`h-1.5 w-1.5 rounded-full ${statusColor}`} />
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">{statusLabel}</span>
          </div>
        </div>
        <p className="mt-0.5 text-[12px] font-medium text-zinc-400 dark:text-zinc-500">{project.imageTitle}</p>

        <p className="mt-2 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{project.summary}</p>

        {/* Tech stack: icon + name chips */}
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
          {project.tech.map((item) => {
            const isIconItem = typeof item === "string";
            const label = isIconItem ? techNames[item] : item.label;
            const Icon = isIconItem ? iconMap[item] : null;
            return (
              <li
                key={label}
                className="flex items-center gap-1 rounded-[5px] border border-black/10 bg-zinc-50 px-1.5 py-0.5 text-[10.5px] font-medium leading-none text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400"
              >
                {Icon && <Icon className={`size-3 ${techColors[item as TechKey]}`} />}
                {label}
              </li>
            );
          })}
        </ul>

        {/* Links: always visible, one clear target each */}
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
          {project.live && <ProjectLink href={project.live} label="Live" kind="live" />}
          {project.github && <ProjectLink href={project.github} label="Code" kind="code" />}
          {project.docs && <ProjectLink href={project.docs} label="Docs" kind="docs" />}
          <Link
            href={`/projects/${project.slug}`}
            className="ml-auto text-[12px] font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

function ProjectLink({ href, label, kind }: { href: string; label: string; kind: "live" | "code" | "docs" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-7 items-center gap-1.5 rounded-[6px] border border-black/10 bg-white px-2.5 text-[12px] font-medium text-zinc-700 transition-colors hover:border-black/20 hover:bg-zinc-50 dark:border-white/10 dark:bg-[#0c0c0e] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-[#151518]"
    >
      {kind === "live" && <ExternalLink className="size-3" />}
      {kind === "code" && <SiGithub className="size-3" />}
      {kind === "docs" && <BookOpen className="size-3" />}
      {label}
    </a>
  );
}

export function ProjectsGrid() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <div className="flex flex-col relative z-10 w-full">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-0 pb-10 md:pb-6">
          {projectsData.slice(0, 2).map((project) => (
            <ProjectCard key={project.title} project={project} setActiveVideo={setActiveVideo} />
          ))}
        </div>

        {/* Middle Horizontal Line Container */}
        <div className="relative w-full h-0 hidden md:block">
          <div className="absolute left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none" style={{ maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)' }} />
          {/* Intersections */}
          <div className="absolute top-0 -left-4 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
          <div className="absolute top-0 -right-4 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
          <div className="absolute top-0 left-1/2 w-[2px] h-[2px] bg-black/40 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-0 pt-0 md:pt-6">
          {projectsData.slice(2, 4).map((project) => (
            <ProjectCard key={project.title} project={project} setActiveVideo={setActiveVideo} />
          ))}
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-[100] cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-black rounded-xl overflow-hidden w-[90%] max-w-3xl shadow-2xl"
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-3 right-3 p-2 bg-neutral-800/80 hover:bg-neutral-700 rounded-full cursor-pointer transition-colors z-50"
              >
                <X size={20} className="text-neutral-200" />
              </button>

              {activeVideo.includes("youtube") ? (
                <iframe
                  src={activeVideo}
                  className="w-full aspect-video border-0"
                  allowFullScreen
                ></iframe>
              ) : (
                <video src={activeVideo} className="w-full h-auto" controls autoPlay />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
