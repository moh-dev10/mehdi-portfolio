"use client";

import { useState } from "react";

const observations = [
  { id: 1, x: 0.14, y: 0.22 },
  { id: 2, x: 0.24, y: 0.34 },
  { id: 3, x: 0.33, y: 0.29 },
  { id: 4, x: 0.44, y: 0.49 },
  { id: 5, x: 0.54, y: 0.52 },
  { id: 6, x: 0.65, y: 0.68 },
  { id: 7, x: 0.75, y: 0.71 },
  { id: 8, x: 0.86, y: 0.88 },
];

const modes = [
  { id: "linear", label: "Linear Fit" },
  { id: "cv", label: "5-Fold CV" },
  { id: "log", label: "Log Scale" },
];

export default function HeroInteractivePlot() {
  const [mode, setMode] = useState("linear");
  const [hoveredPoint, setHoveredPoint] = useState(observations[4]);
  const [activeFold, setActiveFold] = useState(0);

  // Coordinate mapping for 360x170 plot frame
  const plotLeft = 36;
  const plotRight = 356;
  const plotTop = 22;
  const plotBottom = 148;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;

  const mapX = (nx) => plotLeft + nx * plotW;
  const mapY = (ny) => plotBottom - ny * plotH;
  const predictY = (nx) => 0.1 + 0.84 * nx;

  const activeResidual = (hoveredPoint.y - predictY(hoveredPoint.x)).toFixed(2);

  return (
    <div className="flex h-full flex-col justify-between rounded-[2px] border border-border bg-surface p-5 sm:p-6">
      {/* Header + Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <span className="mono block text-[11px] text-accent">
            Analytical Playground
          </span>
          <span className="text-xs font-medium text-muted">
            Interactive modeling concepts
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-[2px] border border-border bg-background-soft p-0.5">
          {modes.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`rounded-[1px] px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  active
                    ? "bg-accent text-accent-fg"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Canvas */}
      <div className="my-5">
        {mode === "linear" && (
          <div>
            <div className="mb-2 flex items-center justify-between mono text-[11px] text-muted-2">
              <span>Hover an observation to inspect residual</span>
              <span className="text-foreground">
                x={hoveredPoint.x.toFixed(2)} · e={Number(activeResidual) >= 0 ? `+${activeResidual}` : activeResidual}
              </span>
            </div>

            <svg
              viewBox="0 0 380 170"
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="Interactive scatter plot showing linear regression baseline and residual offsets"
            >
              {/* Coordinate Grid */}
              <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} style={{ stroke: "var(--border-strong)" }} strokeWidth="1" />
              <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} style={{ stroke: "var(--border-strong)" }} strokeWidth="1" />
              {[0.25, 0.5, 0.75].map((tick) => (
                <line
                  key={tick}
                  x1={plotLeft}
                  y1={mapY(tick)}
                  x2={plotRight}
                  y2={mapY(tick)}
                  style={{ stroke: "var(--border-muted)" }}
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              ))}

              {/* Confidence Envelope */}
              <polygon
                points={`${mapX(0.05)},${mapY(predictY(0.05) + 0.08)} ${mapX(0.95)},${mapY(predictY(0.95) + 0.07)} ${mapX(0.95)},${mapY(predictY(0.95) - 0.07)} ${mapX(0.05)},${mapY(predictY(0.05) - 0.08)}`}
                style={{ fill: "var(--accent-soft)" }}
              />

              {/* Regression Line */}
              <line
                x1={mapX(0.05)}
                y1={mapY(predictY(0.05))}
                x2={mapX(0.95)}
                y2={mapY(predictY(0.95))}
                style={{ stroke: "var(--accent)" }}
                strokeWidth="1.75"
              />

              {/* Points + Interactive Residuals */}
              {observations.map((pt) => {
                const cx = mapX(pt.x);
                const cy = mapY(pt.y);
                const py = mapY(predictY(pt.x));
                const isSelected = hoveredPoint.id === pt.id;

                return (
                  <g
                    key={pt.id}
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onClick={() => setHoveredPoint(pt)}
                    className="cursor-pointer"
                  >
                    <line
                      x1={cx}
                      y1={cy}
                      x2={cx}
                      y2={py}
                      style={{
                        stroke: isSelected ? "var(--accent)" : "var(--muted-2)",
                      }}
                      strokeOpacity={isSelected ? 0.9 : 0.35}
                      strokeWidth={isSelected ? 1.75 : 1}
                    />
                    <circle cx={cx} cy={cy} r="12" fill="transparent" />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 4.8 : 3.2}
                      style={{
                        fill: isSelected ? "var(--accent)" : "var(--surface)",
                        stroke: "var(--accent)",
                      }}
                      strokeWidth="1.6"
                      className="transition-all duration-150"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {mode === "cv" && (
          <div className="space-y-3 py-1">
            <div className="flex items-center justify-between mono text-[11px] text-muted-2">
              <span>Click a fold to inspect validation split</span>
              <span className="text-foreground">Fold {activeFold + 1} / 5</span>
            </div>

            <div className="space-y-2">
              {[0, 1, 2, 3, 4].map((row) => {
                const isCurrentRow = activeFold === row;
                return (
                  <button
                    key={row}
                    type="button"
                    onClick={() => setActiveFold(row)}
                    className={`grid w-full grid-cols-[56px_repeat(5,1fr)] items-center gap-1.5 rounded-[2px] border p-1.5 text-left transition-colors cursor-pointer ${
                      isCurrentRow
                        ? "border-accent/50 bg-background-soft"
                        : "border-border-muted hover:border-border"
                    }`}
                  >
                    <span className="mono pl-1 text-[10px] text-muted-2">
                      Split {row + 1}
                    </span>
                    {[0, 1, 2, 3, 4].map((col) => {
                      const isVal = row === col;
                      return (
                        <span
                          key={col}
                          className={`h-5 rounded-[1px] transition-colors ${
                            isVal
                              ? "bg-accent"
                              : "bg-surface-2"
                          }`}
                          title={isVal ? "Validation fold" : "Training fold"}
                        />
                      );
                    })}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 pt-1 mono text-[10px] text-muted-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block size-2.5 rounded-[1px] bg-surface-2 border border-border" />
                Training (80%)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block size-2.5 rounded-[1px] bg-accent" />
                Validation (20%)
              </span>
            </div>
          </div>
        )}

        {mode === "log" && (
          <div>
            <div className="mb-2 flex items-center justify-between mono text-[11px] text-muted-2">
              <span>Skewed target compression</span>
              <span className="text-foreground">y → log(1 + y)</span>
            </div>

            <svg
              viewBox="0 0 380 170"
              className="w-full h-auto"
              role="img"
              aria-label="Comparison of right-skewed raw distribution and stabilized log-transformed distribution"
            >
              <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} style={{ stroke: "var(--border-strong)" }} strokeWidth="1" />
              <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} style={{ stroke: "var(--border-strong)" }} strokeWidth="1" />

              {/* Right-skewed raw curve (muted dashed) */}
              <path
                d="M 42 145 Q 68 30 112 75 T 230 136 T 350 146"
                fill="none"
                style={{ stroke: "var(--muted-2)" }}
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />

              {/* Log-transformed stabilized bell curve (accent solid) */}
              <path
                d="M 42 146 C 110 144 140 34 196 34 C 252 34 282 144 350 146 Z"
                style={{ fill: "var(--accent-soft)" }}
              />
              <path
                d="M 42 146 C 110 144 140 34 196 34 C 252 34 282 144 350 146"
                fill="none"
                style={{ stroke: "var(--accent)" }}
                strokeWidth="1.8"
              />

              <text x="74" y="40" style={{ fill: "var(--muted-2)" }} className="mono text-[9px]">
                Raw skewed
              </text>
              <text x="208" y="30" style={{ fill: "var(--accent)" }} className="mono text-[9px]">
                Log-normalized
              </text>
            </svg>
          </div>
        )}
      </div>

      {/* Bottom Verified Coordinates */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5 text-xs">
        <span className="mono text-[11px] text-muted-2">
          USTHB · Algiers (36.71° N, 3.18° E)
        </span>
        <span className="font-medium text-accent">
          Seeking Summer Internships
        </span>
      </div>
    </div>
  );
}
