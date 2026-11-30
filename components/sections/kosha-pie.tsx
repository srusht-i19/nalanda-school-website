import { aboutExtra } from "@/content/about-extra";

const items = aboutExtra.panchakosha.items;
const colors = ["#013c1c", "#f97316", "#157347", "#fdba74", "#0f5233"];
const textColors = ["#ffffff", "#062915", "#ffffff", "#062915", "#ffffff"];
const cx = 150;
const cy = 150;
const r = 140;

function point(angle: number, radius: number): [number, number] {
  const a = ((angle - 90) * Math.PI) / 180;
  return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
}

export function KoshaPie() {
  const step = 360 / items.length;
  return (
    <div className="mt-10 grid items-center gap-10 min-[900px]:grid-cols-2">
      <svg
        viewBox="0 0 300 300"
        role="img"
        aria-label={`Pie chart of the five koshas: ${items.map((i) => i.name).join(", ")}`}
        className="mx-auto w-full max-w-[420px]"
      >
        {items.map((it, i) => {
          const [x1, y1] = point(i * step, r);
          const [x2, y2] = point((i + 1) * step, r);
          const [tx, ty] = point(i * step + step / 2, r * 0.62);
          return (
            <g key={it.name}>
              <path
                d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                fill={colors[i]}
                stroke="#ffffff"
                strokeWidth="3"
              />
              <text
                x={tx}
                y={ty}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="14"
                fontWeight="700"
                fill={textColors[i]}
              >
                {it.name}
              </text>
            </g>
          );
        })}
      </svg>
      <ol className="space-y-3">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-3 text-lg">
            <span
              aria-hidden="true"
              className="h-4 w-4 shrink-0 rounded-full"
              style={{ backgroundColor: colors[i] }}
            />
            <span>
              <strong>{it.name}</strong> — {it.theme}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
