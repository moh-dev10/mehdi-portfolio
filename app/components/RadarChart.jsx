const data = [
  { label: "Python", value: 75 },
  { label: "Pandas", value: 75 },
  { label: "NumPy", value: 70 },
  { label: "SQL", value: 60 },
  { label: "ML", value: 55 },
  { label: "Statistics", value: 70 },
];

const size = 300;
const center = size / 2;
const radius = 92;
const levels = 4;

const angleStep = (Math.PI * 2) / data.length;

function getPoint(index, value = 1) {
  const angle = index * angleStep - Math.PI / 2;

  return {
    x: center + Math.cos(angle) * radius * value,
    y: center + Math.sin(angle) * radius * value,
  };
}

function createPolygon(value) {
  return data
    .map((_, index) => {
      const point = getPoint(index, value);
      return `${point.x},${point.y}`;
    })
    .join(" ");
}

function createDataPolygon() {
  return data
    .map((item, index) => {
      const point = getPoint(index, item.value / 100);
      return `${point.x},${point.y}`;
    })
    .join(" ");
}

export default function RadarChart() {
  return (
    <div className="w-full max-w-[280px]">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Skill balance radar chart"
      >
        {/* Grid levels */}
        {Array.from({ length: levels }, (_, index) => {
          const scale = (index + 1) / levels;

          return (
            <polygon
              key={`level-${index}`}
              points={createPolygon(scale)}
              fill="none"
              style={{ stroke: "var(--border)" }}
              strokeWidth="1"
            />
          );
        })}

        {/* Axis lines */}
        {data.map((_, index) => {
          const point = getPoint(index);

          return (
            <line
              key={`axis-${index}`}
              x1={center}
              y1={center}
              x2={point.x}
              y2={point.y}
              style={{ stroke: "var(--border)" }}
              strokeWidth="1"
            />
          );
        })}

        {/* Data polygon */}
        <polygon
          points={createDataPolygon()}
          style={{
            fill: "var(--accent-soft)",
            stroke: "var(--accent)",
          }}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {data.map((item, index) => {
          const point = getPoint(index, item.value / 100);

          return (
            <circle
              key={`point-${item.label}`}
              cx={point.x}
              cy={point.y}
              r="3"
              style={{
                fill: "var(--accent)",
                stroke: "var(--surface)",
              }}
              strokeWidth="1.5"
            />
          );
        })}

        {/* Labels */}
        {data.map((item, index) => {
          const point = getPoint(index, 1.24);

          const textAnchor =
            point.x < center - 8
              ? "end"
              : point.x > center + 8
                ? "start"
                : "middle";

          return (
            <text
              key={`label-${item.label}`}
              x={point.x}
              y={point.y}
              textAnchor={textAnchor}
              dominantBaseline="middle"
              style={{ fill: "var(--muted)" }}
              className="mono text-[10px]"
            >
              {item.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}