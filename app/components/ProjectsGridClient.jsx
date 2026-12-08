"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function ProjectsGridClient({ projects }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const selectedProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, filteredProjects.length]);

  const openProject = (project) => {
    const idx = filteredProjects.findIndex((p) => p.id === project.id);
    setSelectedIndex(idx >= 0 ? idx : 0);
  };

  const isEditorialAll = activeCategory === "All" && filteredProjects.length >= 4;

  return (
    <>
      {/* Category Filter Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`rounded-[2px] px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-accent text-accent-fg"
                    : "bg-background-soft text-muted hover:text-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="mono text-xs text-muted-2">
          {String(filteredProjects.length).padStart(2, "0")} Projects
        </span>
      </div>

      {/* Asymmetric Editorial Showcase when viewing All */}
      {isEditorialAll ? (
        <div className="mt-10 space-y-10 lg:space-y-14">
          {/* 01: Featured Full-Width Split */}
          <Reveal delay={0} duration={550}>
            <ProjectCard
              project={filteredProjects[0]}
              indexLabel="01"
              layout="featured-split"
              onInspect={openProject}
            />
          </Reveal>

          {/* 02 & 03: Asymmetric Portrait + Offset Landscape Spread */}
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal delay={40} duration={550}>
                <ProjectCard
                  project={filteredProjects[1]}
                  indexLabel="02"
                  layout="portrait"
                  onInspect={openProject}
                />
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:mt-14">
              <Reveal delay={100} duration={550}>
                <ProjectCard
                  project={filteredProjects[2]}
                  indexLabel="03"
                  layout="landscape"
                  onInspect={openProject}
                />
              </Reveal>
            </div>
          </div>

          {/* 04: Reversed Asymmetric Split */}
          <Reveal delay={40} duration={550}>
            <ProjectCard
              project={filteredProjects[3]}
              indexLabel="04"
              layout="reversed-split"
              onInspect={openProject}
            />
          </Reveal>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60} duration={500}>
              <ProjectCard
                project={project}
                indexLabel={String(index + 1).padStart(2, "0")}
                layout="standard"
                onInspect={openProject}
              />
            </Reveal>
          ))}
        </div>
      )}

      {/* Interactive Lightbox Modal with Prev / Next Transitions */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2px] border border-border-strong bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="font-editorial italic text-lg text-accent">
                  {String((selectedIndex ?? 0) + 1).padStart(2, "0")}
                </span>
                <span className="mono text-xs text-muted-2">
                  {selectedProject.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close project details"
                className="inline-flex size-8 items-center justify-center rounded-[2px] border border-border bg-background-soft text-foreground transition-colors hover:border-border-strong cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            {/* High-Resolution Image */}
            <div className="relative aspect-[16/10] w-full border-b border-border bg-surface-2">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>

            {/* Project Detail Copy */}
            <div className="p-5 sm:p-7">
              <h3
                id="project-modal-title"
                className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mono mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted-2">
                <span>Stack:</span>
                <span>{selectedProject.tags?.join(" · ")}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {selectedProject.details || selectedProject.description}
              </p>

              {/* Actions + Prev/Next */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  {selectedProject.githubUrl && selectedProject.githubUrl !== "#" ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[2px] bg-accent px-4 py-2 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <a
                      href="https://github.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-border-strong bg-background-soft px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>GitHub Profile</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}

                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-border-strong px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>

                {filteredProjects.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          ((selectedIndex ?? 0) - 1 + filteredProjects.length) %
                            filteredProjects.length
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-[2px] border border-border bg-background-soft px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong cursor-pointer"
                    >
                      <ArrowLeft size={12} />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          ((selectedIndex ?? 0) + 1) % filteredProjects.length
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-[2px] border border-border bg-background-soft px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
