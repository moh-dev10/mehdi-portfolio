"use client";

import { useState } from "react";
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

const pipelineSamples = [
  {
    id: "sample-a",
    label: "Listing 01 · Bab Ezzouar",
    raw: 'title: "Appart F3 Bab Ezzouar 85m² — 18.5M DZD"',
    parsed: [
      { key: "commune", value: '"bab_ezzouar"' },
      { key: "rooms", value: "3" },
      { key: "surface_m2", value: "85.0" },
      { key: "unit_basis", value: '"total_price"' },
      { key: "price_m2_dzd", value: "217,647" },
    ],
  },
  {
    id: "sample-b",
    label: "Listing 02 · Hydra",
    raw: 'title: "Studio Hydra 42 m2 · 290,000 DA / m²"',
    parsed: [
      { key: "commune", value: '"hydra"' },
      { key: "rooms", value: "1" },
      { key: "surface_m2", value: "42.0" },
      { key: "unit_basis", value: '"per_sqm"' },
      { key: "price_m2_dzd", value: "290,000" },
    ],
  },
];

export default function CaseStudy() {
  const [selectedSampleId, setSelectedSampleId] = useState("sample-a");
  const [viewStage, setViewStage] = useState("parsed");

  const activeSample =
    pipelineSamples.find((s) => s.id === selectedSampleId) ?? pipelineSamples[0];

  return (
    <section id="case" className="section border-b border-border bg-background-soft">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="mono text-xs text-accent">02. Featured Case Study</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
                Algerian property{" "}
                <span className="font-editorial italic font-normal text-accent">
                  price estimation.
                </span>
              </h2>
            </div>

            <p className="mono text-xs text-muted-2">
              Python · Pandas · Scikit-learn
            </p>
          </div>
        </Reveal>

        {/* 3-Column Editorial Phases */}
        <Reveal delay={50} duration={480}>
          <div className="mt-10 rounded-[2px] border border-border bg-surface">
            <div className="grid divide-y divide-border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {phases.map((phase) => (
                <div key={phase.index} className="p-6 sm:p-7">
                  <div className="flex items-baseline justify-between border-b border-border-muted pb-3.5">
                    <span className="font-editorial italic text-3xl text-accent leading-none">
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

            {/* Interactive Preprocessing Inspector */}
            <div className="border-t border-border bg-background-soft/60 p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="mono text-xs font-medium text-accent">
                    Interactive Pipeline Trace
                  </span>
                  <p className="mt-0.5 text-xs text-muted">
                    Toggle between raw classified strings and normalized model features
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 rounded-[2px] border border-border bg-surface p-0.5">
                    {pipelineSamples.map((sample) => (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setSelectedSampleId(sample.id)}
                        className={`rounded-[1px] px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          selectedSampleId === sample.id
                            ? "bg-surface-2 text-foreground"
                            : "text-muted-2 hover:text-foreground"
                        }`}
                      >
                        {sample.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 rounded-[2px] border border-border bg-surface p-0.5">
                    <button
                      type="button"
                      onClick={() => setViewStage("raw")}
                      className={`rounded-[1px] px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        viewStage === "raw"
                          ? "bg-accent text-accent-fg"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      Raw Input
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewStage("parsed")}
                      className={`rounded-[1px] px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        viewStage === "parsed"
                          ? "bg-accent text-accent-fg"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      Normalized Output
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-[2px] border border-border bg-surface p-4 sm:p-5">
                {viewStage === "raw" ? (
                  <div className="mono text-xs sm:text-sm text-foreground break-words">
                    <span className="text-muted-2 mr-2">&gt;</span>
                    {activeSample.raw}
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {activeSample.parsed.map((field) => (
                      <div
                        key={field.key}
                        className="rounded-[2px] border border-border-muted bg-background-soft px-3 py-2"
                      >
                        <span className="mono block text-[10px] text-muted-2">
                          {field.key}
                        </span>
                        <span className="mono mt-0.5 block text-xs font-medium text-foreground">
                          {field.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
