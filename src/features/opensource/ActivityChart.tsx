import { useId } from "react";
import { Card } from "@/components/ui/Card";
import type { MonthBucket } from "./activity";

const WIDTH = 600;
const HEIGHT = 200;
const PAD = { top: 16, bottom: 28, side: 8 };

/** Dependency-free SVG bar chart of PRs per month. */
export function ActivityChart({ data }: { data: MonthBucket[] }) {
  const gradientId = useId();
  const max = Math.max(1, ...data.map((bucket) => bucket.count));
  const total = data.reduce((sum, bucket) => sum + bucket.count, 0);
  const slot = (WIDTH - PAD.side * 2) / data.length;
  const barWidth = Math.min(28, slot * 0.6);
  const plotHeight = HEIGHT - PAD.top - PAD.bottom;

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-lg font-semibold">Pull requests per month</h3>
        <p className="text-sm text-muted">
          {total} in the last {data.length} months
        </p>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={`Bar chart: ${total} pull requests over the last ${data.length} months`}
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((ratio) => (
          <line
            key={ratio}
            x1={PAD.side}
            x2={WIDTH - PAD.side}
            y1={PAD.top + plotHeight * (1 - ratio)}
            y2={PAD.top + plotHeight * (1 - ratio)}
            stroke="var(--border)"
            strokeDasharray="3 5"
          />
        ))}
        {data.map((bucket, index) => {
          const height = (bucket.count / max) * plotHeight;
          const x = PAD.side + slot * index + (slot - barWidth) / 2;
          return (
            <g key={bucket.key}>
              <title>{`${bucket.label}: ${bucket.count} pull request${bucket.count === 1 ? "" : "s"}`}</title>
              <rect
                x={x}
                y={PAD.top + plotHeight - Math.max(height, bucket.count ? 3 : 0)}
                width={barWidth}
                height={Math.max(height, bucket.count ? 3 : 0)}
                rx={6}
                fill={`url(#${gradientId})`}
                opacity={bucket.count ? 1 : 0}
              />
              {bucket.count > 0 && (
                <text
                  x={x + barWidth / 2}
                  y={PAD.top + plotHeight - height - 6}
                  textAnchor="middle"
                  fontSize="11"
                  fill="var(--muted)"
                >
                  {bucket.count}
                </text>
              )}
              <text
                x={x + barWidth / 2}
                y={HEIGHT - 8}
                textAnchor="middle"
                fontSize="11"
                fill="var(--muted)"
              >
                {bucket.label}
              </text>
            </g>
          );
        })}
      </svg>
    </Card>
  );
}
