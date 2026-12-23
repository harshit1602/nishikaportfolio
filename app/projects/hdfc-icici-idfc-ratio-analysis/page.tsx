import { CaseStudy, studyMetadata } from "@/components/frame/CaseStudy";

export const metadata = studyMetadata(1);

const none = "Not quoted";
const rows: { group: string; ratio: string; values: [string, string, string]; best: number }[] = [
  { group: "Profitability", ratio: "Net profit margin", values: ["27.29%", "29.2%", none], best: 1 },
  { group: "Profitability", ratio: "Earnings per share (EPS)", values: ["89.6", none, none], best: 0 },
  { group: "Liquidity", ratio: "Current ratio", values: ["3.38", "2.2", "1.9"], best: 0 },
  { group: "Efficiency", ratio: "Asset turnover", values: ["0.07", "0.07", none], best: -1 },
  { group: "Per share", ratio: "Book value", values: ["519", none, none], best: 0 },
  { group: "Leverage", ratio: "Debt to equity", values: ["7.39", "6.53", "7.81"], best: 1 },
  { group: "Solvency", ratio: "Interest coverage", values: [none, "1.86", none], best: 1 },
];

export default function Page() {
  return (
    <CaseStudy index={1} title="HDFC, ICICI and IDFC: a financial ratio analysis" lead="Which of three Finnifty lenders is in the best financial shape? I spent three months comparing their profitability, liquidity, efficiency and leverage.">
      <h2>The short answer</h2>
      <p>HDFC and ICICI were the stronger performers, and IDFC trailed them on most ratios. HDFC led on liquidity and earnings per share. ICICI led on profit margin, had the lowest debt to equity and covered its interest best.</p>

      <h2>The ratios side by side</h2>
      <div className="overflow-x-auto max-sm:text-[0.9rem] max-sm:[&_:is(th,td)]:!px-2">
        <table className="grid-table">
          <caption className="sr-only">Financial ratios of HDFC, ICICI and IDFC from the project report</caption>
          <thead><tr><th scope="col">Ratio</th><th scope="col">HDFC</th><th scope="col">ICICI</th><th scope="col">IDFC</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.ratio}>
                <th scope="row" className="font-medium">{r.ratio}<span className="block font-normal text-soft">{r.group}</span></th>
                {r.values.map((v, i) => <td key={i} className={r.best === i ? "font-semibold text-up" : v === none ? "text-soft" : ""}>{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small">Green marks the strongest figure. &ldquo;Not quoted&rdquo; means the report&rsquo;s conclusion ranks the lenders without giving that number. All figures come from my project report and are not current.</p>

      <h2>What each ratio shows</h2>
      <h3>Profitability: ICICI on margin, HDFC per share</h3>
      <p>Net profit margin is the share of income left after every cost. ICICI kept 29.2% and HDFC 27.29%, so the two were close. HDFC had the highest earnings per share at 89.6. Both also showed strong return on equity (ROE) and return on capital employed (ROCE).</p>
      <h3>Liquidity: HDFC by a distance</h3>
      <p>The current ratio compares what a company can turn into cash within a year with what it must pay in that time. HDFC&rsquo;s 3.38 was the highest, and ICICI&rsquo;s 2.2 was comfortable. IDFC&rsquo;s 1.9 was the lowest, which raised a question about its liquidity.</p>
      <h3>Efficiency: level at 0.07</h3>
      <p>Asset turnover measures the income earned from each rupee of assets. HDFC and ICICI both came out at 0.07. A low figure is normal for lenders, because their assets are mostly loans.</p>
      <h3>Leverage and solvency: ICICI</h3>
      <p>ICICI had the lowest debt to equity at 6.53, against 7.39 for HDFC and 7.81 for IDFC. It also had the highest interest coverage at 1.86, a sign it could service its debt more easily.</p>

      <h2>How to read these numbers</h2>
      <p>Ratios for lenders need care. Borrowed money is their raw material, so debt to equity runs far higher than it would for a manufacturer. That makes the ratios more useful for comparing similar lenders than for judging one alone. They are a starting point, to be read with asset quality, growth and valuation.</p>
      <p className="small">Academic research, not investment advice.</p>
    </CaseStudy>
  );
}
