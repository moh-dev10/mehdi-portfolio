import RadarChart from "./RadarChart";
import Reveal from "./Reveal";
import { getSkillCategories } from "@/lib/repositories/skillsRepository";

const nextStudies = [
  { topic: "PyTorch", note: "Deep learning foundations" },
  { topic: "Docker", note: "Reproducible environments" },
  { topic: "Streamlit", note: "Interactive model demos" },
  { topic: "NLP", note: "Text preprocessing & embeddings" },
];

export default async function Skills() {
  const skillMatrix = await getSkillCategories();

  return (
    <section id="skills" className="section border-b border-border">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="mono text-xs text-olive">04. Technical Matrix</span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl text-balance">
                Working toolset & domain focus.
              </h2>
            </div>

            <p className="max-w-sm text-sm text-muted">
              Organized by practical application across coursework and exploratory projects.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* Structured Domain Matrix */}
          <Reveal delay={40}>
            <div className="space-y-8">
              {skillMatrix.map((group) => (
                <div key={group.category} className="border-t border-border pt-4">
                  <span className="mono text-xs font-medium text-muted-2">
                    {group.category}
                  </span>

                  <div className="mt-3 divide-y divide-border-muted">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="text-sm font-medium text-foreground">
                            {item.name}
                          </span>
                          <span className="text-xs text-muted">
                            {item.desc}
                          </span>
                        </div>

                        <span className="mono shrink-0 text-xs text-olive">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Radar Chart & Upcoming Focus */}
          <Reveal delay={90}>
            <div className="space-y-8">
              <div className="rounded-[2px] border border-border bg-surface p-6">
                <span className="mono block text-xs text-muted-2">
                  Relative Balance
                </span>
                <div className="mt-4 flex items-center justify-center">
                  <RadarChart />
                </div>
              </div>

              <div className="border-t border-border pt-5">
                <span className="mono text-xs font-medium text-muted-2">
                  Upcoming Exploration
                </span>

                <div className="mt-3 divide-y divide-border-muted">
                  {nextStudies.map((study) => (
                    <div
                      key={study.topic}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
                    >
                      <span className="font-medium text-foreground">
                        {study.topic}
                      </span>
                      <span className="mono text-muted-2 text-right">
                        {study.note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}