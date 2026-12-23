// Every fact on the site lives here. Source: Nishika_CV-1.pdf, plus details confirmed in chat.
import type { RoleId } from "./roles";

export const person = {
  name: "Nishika Kansal",
  email: "kansalnish1204@gmail.com",
  linkedin: "https://www.linkedin.com/in/nishika-kansal-b3a041288/",
  resume: "/Nishika-Kansal-Resume.pdf",
};

export type Milestone = { title: string; detail: string; roles: RoleId[] };
export type Year = { year: number; line: string; items: Milestone[] };

export const journey: Year[] = [
  {
    year: 2021,
    line: "It starts with commerce.",
    items: [{ title: "Class 12, Commerce", detail: "Shree Thakurdwara Balika Vidyalaya, Ghaziabad. 91.2%", roles: [] }],
  },
  {
    year: 2022,
    line: "First model, first microphone.",
    items: [
      { title: "Presented at a national conference", detail: "ICSSR-sponsored, Gautam Buddha University, August", roles: ["equity"] },
      { title: "Financial Valuation and Modelling", detail: "Certificate of training, Internshala", roles: ["equity", "corpfin"] },
    ],
  },
  {
    year: 2023,
    line: "The price gets interesting.",
    items: [
      { title: "Presented at an international conference", detail: "Delhi Technological University, January", roles: ["equity"] },
      { title: "Internship at Stocnerv Learning", detail: "Financial statements and technical indicators", roles: ["equity", "corpfin", "audit"] },
      { title: "Cleared NISM Series XV", detail: "Research Analyst exam", roles: ["equity"] },
    ],
  },
  {
    year: 2024,
    line: "A degree, and derivatives.",
    items: [
      { title: "Cleared NISM Series VIII", detail: "Equity Derivatives exam", roles: ["equity"] },
      { title: "BBA, 90%", detail: "Guru Gobind Singh Indraprastha University", roles: ["equity", "audit", "corpfin"] },
    ],
  },
  {
    year: 2025,
    line: "Real markets, then the CFA exam.",
    items: [
      { title: "ICFM Certified Pro Trader", detail: "Equity and derivatives, in real market conditions", roles: ["equity"] },
      { title: "Passed Level I of the CFA Program", detail: "CFA Institute", roles: ["equity", "audit", "corpfin"] },
    ],
  },
  {
    year: 2026,
    line: "Inside the books.",
    items: [
      { title: "Internship at CRA & Associates", detail: "Audit, February to June", roles: ["audit", "corpfin"] },
      { title: "Started the PGDM at IMT Ghaziabad", detail: "Dual Country Programme, 2026-28", roles: ["equity", "audit", "corpfin"] },
    ],
  },
];

// Audit clients are described by industry until CRA & Associates agrees to naming them.
export const auditWork = [
  { title: "Expense audit", detail: "Audited the expenses of a cosmetics brand." },
  { title: "Reconciliation", detail: "Matched financial records for an online car marketplace." },
  { title: "Tests of controls", detail: "Tested controls as part of audit procedures for a manufacturer." },
];

// Results below are quoted from Nishika's two project reports.
export const calls = { total: 40, right: 28, averageReturn: "7.96%" };

export const lenders = ["HDFC", "ICICI", "IDFC"];
/** A null value means the report's conclusion ranks that lender lower without quoting its figure. */
export const ratios: { name: string; values: (number | null)[]; unit: string; best: number; formula: string }[] = [
  { name: "Current ratio", values: [3.38, 2.2, 1.9], unit: "", best: 0, formula: "MAX(HDFC:IDFC)" },
  { name: "Debt to equity", values: [7.39, 6.53, 7.81], unit: "", best: 1, formula: "MIN(HDFC:IDFC)" },
  { name: "Net profit margin", values: [27.29, 29.2, null], unit: "%", best: 1, formula: "MAX(HDFC:IDFC)" },
];
export const speaking = [
  { title: "2nd International Conference on Business and Management", place: "Delhi Technological University", date: "19 to 20 January 2023", detail: "Led the research team, shared out the work and kept everyone coordinated. Our paper was selected and presented." },
  { title: "National conference sponsored by ICSSR", place: "Gautam Buddha University", date: "26 to 27 August 2022", detail: "Presented at this two-day conference during my BBA." },
];

export const ratioText = (r: (typeof ratios)[number], i: number) => {
  const v = r.values[i];
  return v === null ? "Lower" : v.toFixed(2) + r.unit;
};

export const education = [
  { course: "PGDM, Dual Country Programme", place: "IMT Ghaziabad", year: "2026-28", score: "In progress" },
  { course: "BBA", place: "Guru Gobind Singh Indraprastha University", year: "2024", score: "90%" },
  { course: "Class 12, Commerce", place: "Shree Thakurdwara Balika Vidyalaya, Ghaziabad", year: "2021", score: "91.2%" },
  { course: "Class 10", place: "Shree Thakurdwara Balika Vidyalaya, Ghaziabad", year: "2019", score: "88.5%" },
];

export const certifications = [
  { title: "Passed Level I of the CFA Program", by: "CFA Institute", year: "2025" },
  { title: "Certified Pro Trader", by: "ICFM, September 2024 to March 2025", year: "2025" },
  { title: "NISM Series VIII: Equity Derivatives", by: "Cleared, National Institute of Securities Markets", year: "2024" },
  { title: "NISM Series XV: Research Analyst", by: "Cleared, National Institute of Securities Markets", year: "2023", id: "NISM-202300198604" },
  { title: "Financial Valuation and Modelling", by: "Internshala Trainings", year: "2022", id: "FAB1ACDC-FB1F-5EC4-FC41-0084C78FE3AF" },
];

/** Carousel photos, in order. Files live in public/interests. */
export const photos = [
  { file: "viewpoint", alt: "Nishika Kansal at a hilltop viewpoint above a town and forested hills" },
  { file: "waterfall", alt: "Nishika Kansal with one arm raised beside a small waterfall" },
  { file: "pasta", alt: "A plate of spaghetti with olives, cheese and garlic bread" },
  { file: "running", alt: "Nishika running across a misty meadow" },
  { file: "green-wall", alt: "Nishika standing in front of a plant-covered stone wall" },
  { file: "cafe", alt: "Nishika Kansal holding a drink at a café table" },
  { file: "mist", alt: "Nishika on a foggy forest road" },
  { file: "path", alt: "A paved path winding through trees" },
  { file: "meadow", alt: "Nishika standing in an open meadow below dark hills" },
  { file: "clouds", alt: "Low clouds over a dark valley" },
  { file: "night-out", alt: "Nishika crouching beside a parked car at night" },
];

export type Skill = { name: string; formula: string; roles: RoleId[] };
export const skillColumns: { title: string; skills: Skill[] }[] = [
  {
    title: "Markets",
    skills: [
      { name: "Equity research", formula: "Stocnerv internship + HDFC, ICICI, IDFC comparison + NISM Series XV", roles: ["equity"] },
      { name: "Technical analysis", formula: "Stocnerv internship + Price prediction project + ICFM", roles: ["equity"] },
      { name: "Derivatives", formula: "ICFM + NISM Series VIII", roles: ["equity"] },
      { name: "Price forecasting", formula: "Price prediction project, 28 of 40 calls right", roles: ["equity"] },
      { name: "Valuation and modelling", formula: "Internshala training certificate", roles: ["equity", "corpfin"] },
    ],
  },
  {
    title: "Accounts",
    skills: [
      { name: "Statement analysis", formula: "Stocnerv internship + HDFC, ICICI, IDFC comparison", roles: ["equity", "audit", "corpfin"] },
      { name: "Ratio analysis", formula: "HDFC, ICICI, IDFC comparison", roles: ["equity", "corpfin"] },
      { name: "Reconciliation", formula: "CRA & Associates internship", roles: ["audit", "corpfin"] },
      { name: "Tests of controls", formula: "CRA & Associates internship", roles: ["audit"] },
      { name: "Expense audit", formula: "CRA & Associates internship", roles: ["audit"] },
    ],
  },
  {
    title: "Tools and people",
    skills: [
      { name: "Excel", formula: "Advanced", roles: ["equity", "audit", "corpfin"] },
      { name: "Microsoft Office", formula: "Intermediate", roles: ["corpfin"] },
      { name: "MySQL", formula: "Databases and queries", roles: ["corpfin"] },
      { name: "Presenting", formula: "Delhi Technological University 2023 + Gautam Buddha University 2022", roles: ["equity"] },
      { name: "Leading a team", formula: "Research paper selected for the DTU conference", roles: ["equity", "corpfin"] },
    ],
  },
];
