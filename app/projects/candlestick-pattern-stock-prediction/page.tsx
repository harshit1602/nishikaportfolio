import { CaseStudy, studyMetadata } from "@/components/frame/CaseStudy";

export const metadata = studyMetadata(0);

const results = [
  { name: "Hammer", right: 6, of: 6 },
  { name: "Marubozu", right: 18, of: 21 },
  { name: "All patterns", right: 28, of: 40 },
];

const Shape = ({ label, bars }: { label: string; bars: { up: boolean; top: number; bottom: number; high: number; low: number }[] }) => (
  <svg viewBox={`0 0 ${bars.length * 70} 140`} role="img" aria-label={label} className="h-36 w-auto shrink-0">
    {bars.map((b, i) => (
      <g key={i} fill={b.up ? "var(--color-up)" : "var(--color-down)"}>
        <rect x={i * 70 + 34} y={b.high} width="2.5" height={b.low - b.high} />
        <rect x={i * 70 + 20} y={b.top} width="30" height={b.bottom - b.top} />
      </g>
    ))}
  </svg>
);

export default function Page() {
  return (
    <CaseStudy index={0} title="Can candlestick patterns predict stock prices?" lead="I made 40 predictions using technical and fundamental analysis, then checked each one against what the market did over the next two months.">
      <h2>The short answer</h2>
      <p>28 of the 40 predictions were right, a 70% success rate, and the average return was 7.96%. The other 12 were wrong. The Hammer and Marubozu patterns stood out.</p>

      <h2>Results by pattern</h2>
      <table className="grid-table">
        <caption className="sr-only">Correct predictions by candlestick pattern</caption>
        <thead><tr><th scope="col">Pattern</th><th scope="col">Right</th><th scope="col">Success rate</th></tr></thead>
        <tbody>{results.map((r) => <tr key={r.name}><th scope="row" className="font-medium">{r.name}</th><td>{r.right} of {r.of}</td><td className="font-semibold text-up">{Math.round((r.right / r.of) * 100)}%</td></tr>)}</tbody>
      </table>
      <p className="small">&ldquo;All patterns&rdquo; includes the Hammer and Marubozu calls.</p>

      <h2>What the two patterns mean</h2>
      <div className="flex flex-col gap-x-10 gap-y-5 border border-line bg-panel p-6 sm:flex-row sm:items-center">
        <Shape label="A Hammer: a small body at the top with a long lower wick" bars={[{ up: true, top: 14, bottom: 34, high: 10, low: 128 }]} />
        <div>
          <h3 className="!mt-0">Hammer candlestick pattern</h3>
          <p>A Hammer has a small body and a long lower wick, and it appears after a fall. Sellers pushed the price down during the session, and buyers brought it back up. Traders read it as a sign that the price may turn upwards.</p>
        </div>
      </div>
      <div className="flex flex-col gap-x-10 gap-y-5 border border-line bg-panel p-6 sm:flex-row sm:items-center">
        <Shape label="Two Marubozu candles, one green and one red, each a full body with no wicks" bars={[{ up: true, top: 10, bottom: 130, high: 10, low: 130 }, { up: false, top: 10, bottom: 130, high: 10, low: 130 }]} />
        <div>
          <h3 className="!mt-0">Marubozu candlestick pattern</h3>
          <p>A Marubozu is a long body with little or no wick. One side was in control from open to close. A green one suggests buyers are strong, and a red one suggests sellers are.</p>
        </div>
      </div>
      <p className="small">Shapes drawn as examples, not real prices.</p>

      <h2>How I tested them</h2>
      <ol>
        <li>Learned the chart patterns and the fundamentals behind them.</li>
        <li>Made 40 predictions about where a price would go over the next two months.</li>
        <li>Compared every prediction with what the market did, and recorded the misses as well as the hits.</li>
      </ol>

      <h2>What to take from it</h2>
      <p>Patterns can help with timing, but they are not certain: three in ten calls were still wrong. Forty predictions is also a small sample. A larger test across different market conditions would show how well the results hold up.</p>
      <p className="small">Academic research, not investment advice.</p>
    </CaseStudy>
  );
}
