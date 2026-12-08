import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const profiles = [
  {
    name: "GitHub",
    handle: "@mehdi-ds",
    description: "Coursework notebooks, data cleaning pipelines, and ML experiments.",
    href: "https://github.com/",
    cta: "View Profile",
  },
  {
    name: "LinkedIn",
    handle: "in/mehdi-datascience",
    description: "Academic collaborations and summer 2026 internship inquiries.",
    href: "https://www.linkedin.com/",
    cta: "Connect",
  },
];

export default function Connect() {
  return (
    <section id="connect" className="section border-b border-border">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="grid gap-6 md:grid-cols-2">
            {profiles.map((profile) => (
              <a
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-[2px] border border-border bg-surface p-6 transition-colors duration-150 hover:border-border-strong"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base font-semibold text-foreground">
                      {profile.name}
                    </h3>
                    <span className="mono text-xs text-muted-2">
                      {profile.handle}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-muted">
                    {profile.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 border-t border-border-muted pt-3.5 text-xs font-semibold text-accent">
                  <span>{profile.cta}</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
