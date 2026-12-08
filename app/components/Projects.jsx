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
            <div className="max-w-2xl">
              <span className="mono text-xs text-accent">01. Selected Work</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
                Exploratory data &amp;{" "}
                <span className="font-editorial italic font-normal text-accent">
                  machine learning studies.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm text-muted">
              Four applied investigations spanning churn prediction, urban property pricing, Arabic NLP, and retail cohort analytics.
            </p>
          </div>
        </Reveal>

        <ProjectsGridClient projects={projects} />
      </div>
    </section>
  );
}