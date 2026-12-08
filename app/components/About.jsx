import Reveal from "./Reveal";

const pillars = [
  {
    num: "01",
    title: "Exploratory Analysis",
    text: "Inspecting distributions, missingness, and collection artifacts before fitting any model.",
  },
  {
    num: "02",
    title: "Applied Modeling",
    text: "Evaluating linear baselines and tree ensembles in Scikit-learn with honest validation splits.",
  },
  {
    num: "03",
    title: "Visual Clarity",
    text: "Building readable charts in Matplotlib and Seaborn that surface empirical findings plainly.",
  },
];

export default function About() {
  return (
    <section id="about" className="section border-b border-border">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <span className="mono text-xs text-accent">03. Background</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
                Mathematical rigor{" "}
                <span className="font-editorial italic font-normal text-accent">
                  applied to real data.
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-muted">
              <p>
                Studying in the Data Science undergraduate program at{" "}
                <strong className="font-medium text-foreground">USTHB Algiers</strong>, I balance core coursework in probability, statistical inference, and linear algebra with applied Python laboratories.
              </p>
              <p>
                My focus is straightforward: check assumptions early, verify data integrity in Pandas and SQL, and prioritize sound cross-validation over premature model complexity.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 3 Core Pillars */}
        <div className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.num} delay={index * 60}>
              <div className="space-y-2.5">
                <span className="font-editorial italic text-2xl text-accent leading-none block">
                  {pillar.num}
                </span>
                <h3 className="text-sm font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {pillar.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}