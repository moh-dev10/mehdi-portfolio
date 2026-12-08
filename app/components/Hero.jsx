import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const toolset = [
  "Python",
  "SQL",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "Matplotlib",
  "Seaborn",
  "Jupyter",
  "Git",
];

export default function Hero() {
  return (
    <section id="hero" className="border-b border-border pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="wrap">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          {/* Editorial Headline & CTAs */}
          <Reveal delay={0} duration={420} y={10} className="flex flex-col justify-between">
            <div>
              <p className="mono text-xs tracking-wide text-olive">
                USTHB, Algiers · Data Science Undergraduate
              </p>

              <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold tracking-tight text-foreground leading-[1.08] text-balance">
                Statistical modeling and disciplined data pipelines.
              </h1>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                Second-year Data Science student working with Python, SQL, and Scikit-learn—focused on exploratory clarity and sound validation before complexity.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-[2px] bg-olive px-5 py-2.5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-olive-hover whitespace-nowrap shrink-0"
              >
                <span>View Selected Work</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[2px] border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-olive hover:text-olive whitespace-nowrap shrink-0"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Swiss Tabular Profile Index */}
          <Reveal delay={70} duration={460} y={12}>
            <div className="flex h-full flex-col justify-between rounded-[2px] border border-border bg-surface p-6">
              <div className="border-b border-border pb-3.5">
                <span className="mono text-xs text-muted-2">Profile Index</span>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  Mehdi · Licence Data Science (L2)
                </p>
              </div>

              <dl className="my-2 divide-y divide-border-muted text-xs">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="mono text-muted-2">University</dt>
                  <dd className="text-right font-medium text-foreground">USTHB, Algiers</dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="mono text-muted-2">Baccalauréat</dt>
                  <dd className="mono text-right font-medium text-foreground">2025</dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="mono text-muted-2">Coursework</dt>
                  <dd className="text-right font-medium text-foreground">
                    Probability · Linear Algebra · SQL · ML
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="mono text-muted-2">Projects</dt>
                  <dd className="mono text-right font-medium text-foreground">
                    4 Documented Studies
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="mono text-muted-2">Availability</dt>
                  <dd className="text-right font-medium text-olive">
                    Summer Internships
                  </dd>
                </div>
              </dl>

              <div className="border-t border-border pt-3.5 text-xs text-muted-2">
                Algiers, Algeria · French, English, Arabic
              </div>
            </div>
          </Reveal>
        </div>

        {/* Calm Full-Width Toolset Bar */}
        <div className="mt-12 border-t border-border pt-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-2">
            <span className="mono font-medium text-foreground">Core Toolset</span>
            <span aria-hidden="true" className="text-border-strong">/</span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mono">
              {toolset.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span>{item}</span>
                  {idx < toolset.length - 1 && (
                    <span aria-hidden="true" className="text-border-strong">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}