import type { Evidence } from "@/lib/content/case-study-details";

export type TrafficChartData = Extract<Evidence, { kind: "semrush" }>["chart"];

/** A project's own Semrush lines on a black card: the earlier line grey, the latest one lit (the /case-studies hub). */
export function TrafficChart({ chart, label, className = "", height = "h-44 sm:h-52" }: { chart: TrafficChartData; label: string; className?: string; height?: string }) {
  const top = chart.y ? parseFloat(chart.y[chart.y.length - 1]) : Math.max(...chart.series.flat()) * 1.1;
  const lines = chart.series.map((line) => line.map((v, i) => `${(i / (line.length - 1)) * 600},${200 - (v / top) * 200}`).join(" "));
  const latest = lines[lines.length - 1];
  return (
    <div className={className}>
      {chart.legend && (
        <p className="mb-4 flex flex-wrap gap-x-6 gap-y-1 text-base text-oninverse/90">
          {chart.legend.map((name, i) => (
            <span key={name} className="flex items-center gap-2">
              <svg viewBox="0 0 20 4" className="h-1 w-5" aria-hidden><path d="M0 2h20" strokeWidth="4" className={i ? "cs-line" : "stroke-oninverse/45"} /></svg>
              {name}
            </span>
          ))}
        </p>
      )}
      <div className="flex gap-3" role="img" aria-label={label}>
        <div className={`relative min-w-0 flex-1 bg-[linear-gradient(to_top,transparent_calc(100%-1px),rgb(255_255_255/0.12)_0)] ${height}`} style={{ backgroundSize: `100% ${100 / ((chart.y?.length ?? 5) - 1)}%` }}>
          <svg viewBox="0 0 600 200" preserveAspectRatio="none" className="cs-chart absolute inset-0 size-full overflow-visible" fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
            <polygon points={`0,200 ${latest} 600,200`} className="cs-area" />
            {lines.map((points, i) => (
              <polyline key={i} points={points} vectorEffect="non-scaling-stroke" className={points === latest ? "cs-line" : "stroke-oninverse/45"} />
            ))}
          </svg>
        </div>
        {chart.y && (
          <span className="-my-2.5 flex flex-col-reverse justify-between text-base text-oninverse/80">
            {chart.y.map((mark) => <span key={mark}>{mark}</span>)}
          </span>
        )}
      </div>
      <p className={`mt-3 flex justify-between text-base text-oninverse/80 ${chart.y ? "mr-12" : ""}`} aria-hidden>
        {chart.x.map((month, i) => <span key={month} className={i % 2 ? "max-sm:hidden lg:max-xl:hidden" : ""}>{month}</span>)}
      </p>
    </div>
  );
}
