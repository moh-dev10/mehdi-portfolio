import Reveal from "./Reveal";

const phases = [
  {
    index: "01",
    title: "Data Nuances",
    summary:
      "Unstructured bilingual listings with mixed pricing units and no standardized postal taxonomy.",
    items: [
      "Normalized per-square-metre vs. total asking price",
      "Parsed French and Arabic commune descriptions",
      "Isolated central urban vs. suburban variance",
    ],
  },
  {
    index: "02",
    title: "Modeling Pipeline",
    summary:
      "Reproducible Pandas extraction and Scikit-learn evaluation across linear and tree baselines.",
    items: [
      "Regex parsing for surface area and room counts",
      "Ordinal and one-hot encoding for location features",
      "5-fold cross-validation across model families",
    ],
  },
  {
    index: "03",
    title: "Key Findings",
    summary:
      "Practical validation lessons from moving beyond clean synthetic coursework datasets.",
    items: [
      "Domain cleaning outperformed hyperparameter tuning",
      "Log-transforming price targets stabilized residuals",
      "Grouped spatial splits prevented location leakage",
    ],
  },
];

export default function CaseStudy() {
  return (
    <section id="case" className="section border-b border-border">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="mono text-xs text-accent">02. Featured Case Study</span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl text-balance">
                Algerian property price estimation.
              </h2>
            </div>

            <p className="mono text-xs text-muted-2">
              Python · Pandas · Scikit-learn
            </p>
          </div>
        </Reveal>

        <Reveal delay={50} duration={480}>
          <div className="mt-10 rounded-[2px] border border-border bg-surface">
            <div className="grid divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {phases.map((phase) => (
                <div key={phase.index} className="p-6 sm:p-7">
                  <div className="flex items-baseline justify-between border-b border-border-muted pb-3">
                    <span className="mono text-xs font-medium text-accent">
                      {phase.index}
                    </span>
                    <h3 className="text-sm font-semibold text-foreground">
                      {phase.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {phase.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-muted-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mono text-accent" aria-hidden="true">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
