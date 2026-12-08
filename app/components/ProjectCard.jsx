"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function ProjectCard({
  project,
  indexLabel = "01",
  layout = "standard",
  onInspect,
}) {
  const hasGithub = project.githubUrl && project.githubUrl !== "#";
  const hasDemo = Boolean(project.demoUrl);

  const isSplit = layout === "featured-split" || layout === "reversed-split";
  const isReversed = layout === "reversed-split";

  const aspectClass =
    layout === "featured-split"
      ? "aspect-[16/10]"
      : layout === "reversed-split"
        ? "aspect-[16/9]"
        : layout === "portrait"
          ? "aspect-[4/3] lg:aspect-[4/5]"
          : layout === "landscape"
            ? "aspect-[16/10]"
            : "aspect-[4/3]";

  if (isSplit) {
    return (
      <article className="group grid overflow-hidden rounded-[2px] border border-border bg-surface transition-colors duration-200 hover:border-border-strong lg:grid-cols-12">
        {/* Visual Column */}
        <div
          className={`lg:col-span-7 ${
            isReversed
              ? "lg:order-2 lg:border-l border-b lg:border-b-0 border-border"
              : "border-b lg:border-b-0 lg:border-r border-border"
          }`}
        >
          <Reveal variant="curtain" className="h-full">
            <button
              type="button"
              data-cursor="inspect"
              onClick={() => onInspect?.(project)}
              className={`relative block w-full h-full ${aspectClass} overflow-hidden bg-surface-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
              aria-label={`Inspect ${project.title}`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-background-soft p-6 text-center">
                <span className="mono text-xs text-muted-2">{project.category}</span>
                <span className="mt-1 text-sm font-medium text-foreground">{project.title}</span>
              </div>

              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              />
            </button>
          </Reveal>
        </div>

        {/* Editorial Spec Column */}
        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
            isReversed ? "lg:order-1" : ""
          }`}
        >
          <div>
            <div className="flex items-baseline justify-between border-b border-border-muted pb-4">
              <span className="font-editorial italic text-4xl font-normal text-accent leading-none sm:text-5xl">
                {indexLabel}
              </span>
              <span className="mono text-xs text-muted-2">
                {project.category}
              </span>
            </div>

            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.65rem] leading-tight">
              <button
                type="button"
                onClick={() => onInspect?.(project)}
                className="text-left transition-colors hover:text-accent cursor-pointer"
              >
                {project.title}
              </button>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
              {project.description}
            </p>

            {project.tags?.length > 0 && (
              <p className="mono mt-5 text-xs text-muted-2">
                {project.tags.join(" · ")}
              </p>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-border-muted pt-4 text-xs">
            <button
              type="button"
              onClick={() => onInspect?.(project)}
              className="inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-accent cursor-pointer whitespace-nowrap"
            >
              <span>Inspect Study</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>

            <div className="flex items-center gap-4">
              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-accent whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}

              {hasDemo && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-accent whitespace-nowrap"
                >
                  <span>Demo</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between rounded-[2px] border border-border bg-surface transition-colors duration-200 hover:border-border-strong">
      <div>
        <Reveal variant="curtain">
          <button
            type="button"
            data-cursor="inspect"
            onClick={() => onInspect?.(project)}
            className={`relative block w-full ${aspectClass} overflow-hidden border-b border-border bg-surface-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
            aria-label={`Inspect ${project.title}`}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background-soft p-6 text-center">
              <span className="mono text-xs text-muted-2">{project.category}</span>
              <span className="mt-1 text-sm font-medium text-foreground">{project.title}</span>
            </div>

            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
            />
          </button>
        </Reveal>

        <div className="p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <div className="mono flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-2">
              <span className="font-medium text-accent">{project.category}</span>
              {project.tags?.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{project.tags.join(" · ")}</span>
                </>
              )}
            </div>

            <span className="font-editorial italic text-2xl text-accent leading-none shrink-0">
              {indexLabel}
            </span>
          </div>

          <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
            <button
              type="button"
              onClick={() => onInspect?.(project)}
              className="text-left transition-colors hover:text-accent cursor-pointer"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border-muted px-5 py-3.5 text-xs sm:px-6">
        <button
          type="button"
          onClick={() => onInspect?.(project)}
          className="inline-flex items-center gap-1.5 font-semibold text-foreground transition-colors hover:text-accent cursor-pointer whitespace-nowrap"
        >
          <span>Inspect Study</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-4">
          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-accent whitespace-nowrap"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}

          {hasDemo && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-muted transition-colors hover:text-accent whitespace-nowrap"
            >
              <span>Demo</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}