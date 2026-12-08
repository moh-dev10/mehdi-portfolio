import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const workflowStages = ["01. Ingest", "02. Clean", "03. Encode", "04. 5-Fold CV"];

const scatterPoints = [
  { cx: 52, cy: 112 },
  { cx: 78, cy: 102 },
  { cx: 104, cy: 106 },
  { cx: 132, cy: 88 },
  { cx: 162, cy: 84 },
  { cx: 192, cy: 70 },
  { cx: 222, cy: 66 },
  { cx: 252, cy: 52 },
  { cx: 282, cy: 48 },
  { cx: 314, cy: 36 },
  { cx: 344, cy: 30 },
];

export default function Hero() {
  return (
    <section id="hero" className="border-b border-border pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="wrap">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Editorial Headline & CTAs */}
          <Reveal delay={0} duration={420} y={10} className="flex flex-col justify-between">
            <div>
              <p className="mono text-xs tracking-wide text-accent">
                Mehdi · Data Science · USTHB Algiers
              </p>

              <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold tracking-tight text-foreground leading-[1.08] text-balance">
                Analytical pipelines and statistical modeling.
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                Second-year Data Science undergraduate working in Python, SQL, and Scikit-learn—focused on exploratory clarity and sound validation before model complexity.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[2px] border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent whitespace-nowrap shrink-0"
              >
                <span>Contact</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Analytical Workflow & Validation Diagram */}
          <Reveal delay={70} duration={460} y={12}>
            <div className="flex h-full flex-col justify-between rounded-[2px] border border-border bg-surface p-6">
              <div className="flex items-baseline justify-between border-b border-border pb-3.5">
                <span className="mono text-xs font-medium text-foreground">
                  Analytical Workflow
                </span>
                <span className="mono text-[11px] text-muted-2">
                  Licence 2 · Bac 2025
                </span>
              </div>

              {/* Minimal Statistical Regression & Pipeline Diagram */}
              <div className="my-5">
                <svg
                  viewBox="0 0 390 140"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Linear baseline fit and data validation pipeline diagram"
                >
                  {/* Subtle coordinate grid */}
                  <line x1="28" y1="20" x2="28" y2="120" style={{ stroke: "var(--border-strong)" }} strokeWidth="1" />
                  <line x1="28" y1="120" x2="368" y2="120" style={{ stroke: "var(--border-strong)" }} strokeWidth="1" />
                  <line x1="28" y1="70" x2="368" y2="70" style={{ stroke: "var(--border-muted)" }} strokeDasharray="3 3" strokeWidth="1" />
                  <line x1="28" y1="45" x2="368" y2="45" style={{ stroke: "var(--border-muted)" }} strokeDasharray="3 3" strokeWidth="1" />
                  <line x1="28" y1="95" x2="368" y2="95" style={{ stroke: "var(--border-muted)" }} strokeDasharray="3 3" strokeWidth="1" />

                  {/* Confidence band polygon */}
                  <polygon
                    points="42,102 356,18 356,42 42,120"
                    style={{ fill: "var(--accent-soft)" }}
                  />

                  {/* Regression baseline */}
                  <line
                    x1="42"
                    y1="111"
                    x2="356"
                    y2="30"
                    style={{ stroke: "var(--accent)" }}
                    strokeWidth="1.75"
                  />

                  {/* Observation points & residual ticks */}
                  {scatterPoints.map((pt, idx) => {
                    const lineY = 111 + ((pt.cx - 42) / (356 - 42)) * (30 - 111);
                    return (
                      <g key={idx}>
                        <line
                          x1={pt.cx}
                          y1={pt.cy}
                          x2={pt.cx}
                          y2={lineY}
                          style={{ stroke: "var(--muted-2)" }}
                          strokeOpacity="0.45"
                          strokeWidth="1"
                        />
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r="3"
                          style={{
                            fill: "var(--surface)",
                            stroke: "var(--accent)",
                          }}
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })}

                  <text
                    x="36"
                    y="16"
                    style={{ fill: "var(--muted-2)" }}
                    className="mono text-[9px]"
                  >
                    ŷ = f(x) · residual discipline
                  </text>
                </svg>

                {/* Pipeline sequence strip */}
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {workflowStages.map((stage) => (
                    <div
                      key={stage}
                      className="mono rounded-[2px] border border-border bg-background-soft px-2.5 py-1.5 text-[11px] text-muted text-center"
                    >
                      {stage}
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Academic Context */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs">
                <span className="text-muted">Algiers, Algeria</span>
                <span className="font-medium text-accent">
                  Available for Summer Internships
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}