import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroInteractivePlot from "./HeroInteractivePlot";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative border-b border-border pt-28 pb-16 md:pt-36 md:pb-24 editorial-grid-bg"
    >
      <div className="wrap">
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Editorial Headline & CTAs */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="hero-stagger-1 mono text-xs tracking-wide text-accent">
                Mehdi · Data Science Undergraduate · USTHB Algiers
              </p>

              <h1 className="hero-stagger-2 mt-5 max-w-2xl text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold tracking-tight text-foreground leading-[1.04] text-balance">
                Analytical pipelines{" "}
                <span className="font-editorial italic font-normal text-accent">
                  &amp; statistical modeling.
                </span>
              </h1>

              <p className="hero-stagger-3 mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                Second-year Data Science student working with Python, SQL, and Scikit-learn—treating exploratory rigor and cross-validation as the foundation of every model.
              </p>
            </div>

            <div className="hero-stagger-4 mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-3 text-sm font-semibold text-white dark:text-accent-fg transition-colors duration-150 hover:bg-accent-hover whitespace-nowrap shrink-0"
              >
                <span>Explore Selected Work</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[2px] border border-border-strong bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent whitespace-nowrap shrink-0"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive Data Science Workflow Visual */}
          <div className="hero-stagger-3">
            <HeroInteractivePlot />
          </div>
        </div>
      </div>
    </section>
  );
}