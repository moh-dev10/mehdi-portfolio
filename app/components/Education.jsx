import Reveal from "./Reveal";
import { getEducation } from "@/lib/repositories/educationRepository";

export default async function Education() {
  const education = await getEducation();

  return (
    <section id="education" className="section border-b border-border">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="mono text-xs text-accent">05. Education</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
                Academic timeline{" "}
                <span className="font-editorial italic font-normal text-accent">
                  &amp; coursework.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm text-muted">
              Data Science undergraduate curriculum following the 2025 Baccalauréat.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-border border-y border-border">
          {education.map((item, index) => (
            <Reveal key={item.period + item.qualification} delay={index * 60} duration={460}>
              <div className="grid gap-4 py-8 lg:grid-cols-[240px_1fr] lg:gap-10">
                <div>
                  <span className="font-editorial italic text-xl text-accent">
                    {item.period}
                  </span>
                  <span className="mono mt-1 block text-xs text-muted-2">
                    {item.location}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.qualification}
                  </h3>

                  <p className="mt-0.5 text-xs text-muted-2">
                    {item.institution}
                  </p>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>

                  {item.coursework?.length > 0 && (
                    <p className="mono mt-3 text-xs text-muted-2">
                      {item.coursework.join(" · ")}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
