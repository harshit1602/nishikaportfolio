export type RoleId = "equity" | "audit" | "corpfin";

export const roles: Record<RoleId, { label: string; need: string; proof: string[] }> = {
  equity: {
    label: "Equity research",
    need: "Then you need someone who can read a company, take a view and present it.",
    proof: [
      "Cleared NISM's Research Analyst exam in 2023",
      "Called 28 of 40 stock price moves correctly in a research project",
      "Presented at two conferences",
    ],
  },
  audit: {
    label: "Audit",
    need: "Then you need someone careful who has already worked on an audit team.",
    proof: [
      "Four months of audit work at CRA & Associates",
      "Expenses audited, records reconciled, controls tested",
      "Passed Level I of the CFA Program in 2025",
    ],
  },
  corpfin: {
    label: "Corporate finance",
    need: "Then you need someone who can build the analysis and explain it.",
    proof: [
      "Trained in financial valuation and modelling",
      "Compared three lenders on profitability, liquidity and leverage",
      "Advanced Excel, and Level I of the CFA Program passed",
    ],
  },
};

export const roleIds = Object.keys(roles) as RoleId[];
