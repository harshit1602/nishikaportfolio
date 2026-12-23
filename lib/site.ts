/** The one address search engines should index. Set NEXT_PUBLIC_SITE_URL in Vercel after moving to a custom domain. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://nishikakansal.vercel.app").replace(/\/$/, "");

/** Change this when the content changes, so search engines know to look again. */
export const updated = "2026-12-23";

export const studies = [
  {
    path: "/projects/candlestick-pattern-stock-prediction",
    name: "Candlestick pattern stock prediction project",
    short: "Stock price prediction with candlestick patterns",
    description: "Can candlestick patterns predict stock prices? I made 40 predictions and got 28 right. See how the Hammer and Marubozu patterns performed, and what I learned.",
  },
  {
    path: "/projects/hdfc-icici-idfc-ratio-analysis",
    name: "HDFC, ICICI and IDFC ratio analysis",
    short: "HDFC, ICICI and IDFC ratio analysis",
    description: "A comparative analysis of HDFC, ICICI and IDFC using profitability, liquidity, efficiency and leverage ratios, with the figures and what they mean.",
  },
] as const;

/** JSON-LD is printed inside a script tag, so "<" must be escaped. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
export const personId = `${siteUrl}/#nishika`;
