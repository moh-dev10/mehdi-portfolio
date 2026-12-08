import Reveal from "./Reveal";
import { getSkillCategories } from "@/lib/repositories/skillsRepository";

const nextStudies = [
  { topic: "PyTorch", note: "Deep learning mathematical foundations" },
  { topic: "Docker", note: "Containerized environments for reproducibility" },
  { topic: "Streamlit", note: "Interactive model demonstration" },
  { topic: "NLP", note: "Text preprocessing & tokenization" },
];

export default async function Skills() {
  const skillMatrix = await getSkillCategories();

  return (
    <section id="skills" className="section border-b border-border bg-background-soft">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="mono text-xs text-accent">04. Skills &amp; Expertise</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
                Technical toolset &amp;{" "}
                <span className="font-editorial italic font-normal text-accent">
                  academic foundations.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm text-muted">
              Core languages, analytical libraries, and mathematical foundations applied in coursework and projects.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {skillMatrix.map((group, index) => (
            <Reveal key={group.category} delay={index * 50}>
              <div className="h-full rounded-[2px] border border-border bg-surface p-6 transition-colors duration-150 hover:border-border-strong">
                <div className="flex items-baseline justify-between border-b border-border-muted pb-3">
                  <span className="mono text-xs font-medium text-accent">
                    {group.category}
                  </span>
                  <span className="font-editorial italic text-lg text-muted-2">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-4 divide-y divide-border-muted">
                  {group.items.map((item) => (
                    <div key={item.name} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-sm font-semibold text-foreground">
                          {item.name}
                        </span>
                        <span className="mono shrink-0 text-[11px] text-muted-2">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 rounded-[2px] border border-border bg-surface p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="shrink-0">
                <span className="mono text-xs font-medium text-accent">
                  Upcoming Exploration
                </span>
                <p className="mt-1 text-xs text-muted">
                  Next topics in active academic roadmap
                </p>
              </div>

              <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {nextStudies.map((study) => (
                  <div key={study.topic} className="border-t border-border pt-3">
                    <span className="block text-sm font-semibold text-foreground">
                      {study.topic}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted">
                      {study.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}