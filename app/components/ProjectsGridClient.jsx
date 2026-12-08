"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

export default function ProjectsGridClient({ projects }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <>
      {/* Category Filter Controls */}
      <div className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-border pb-4">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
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

      {/* 2-Column Visual Grid */}
      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <Reveal key={project.id} delay={index * 60} duration={460}>
            <ProjectCard project={project} onInspect={setSelectedProject} />
          </Reveal>
        ))}
      </div>

      {/* Unobstructed Project Lightbox / Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2px] border border-border-strong bg-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5 sm:px-6">
              <span className="mono text-xs text-accent">{selectedProject.category}</span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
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
              <h3 id="project-modal-title" className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {selectedProject.title}
              </h3>

              <div className="mono mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted-2">
                <span>Stack:</span>
                <span>{selectedProject.tags?.join(" · ")}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {selectedProject.details || selectedProject.description}
              </p>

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

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-medium text-muted hover:text-foreground cursor-pointer"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
