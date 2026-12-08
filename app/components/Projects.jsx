import Reveal from "./Reveal";
import ProjectsGridClient from "./ProjectsGridClient";
import { getProjects } from "@/lib/repositories/projectsRepository";

export default async function Projects() {
  const projects = await getProjects();

  return (
    <section id="projects" className="section border-b border-border">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="mono text-xs text-accent">01. Selected Work</span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl text-balance">
                Exploratory data & machine learning projects.
              </h2>
            </div>

            <p className="max-w-sm text-sm text-muted">
              Applied coursework and independent notebooks examining classification, pricing analysis, and Arabic NLP.
            </p>
          </div>
        </Reveal>

        <ProjectsGridClient projects={projects} />
      </div>
    </section>
  );
}