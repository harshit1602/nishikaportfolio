// The marketing thinking behind the site. Notes appear beside each section; the rest fills the Marketing plan section.
export const notes = {
  about: { concept: "Segmentation and targeting", text: "Recruiters are split into three segments. Picking one changes the evidence here and the skills highlighted below. A link ending in ?role=audit opens on the right version." },
  journey: { concept: "Brand story", text: "A rising sequence is easier to remember than a list of dates. It shows momentum, which is what a recruiter is really buying in an intern." },
  experience: { concept: "Reducing perceived risk", text: "Hiring is a risky purchase, because ability can't be seen in advance. Named firms, dates and tasks lower that risk." },
  projects: { concept: "Point of difference", text: "Many candidates list projects. Few show a measured result. The 12 wrong calls are shown too, because admitting misses makes the 28 more believable." },
  skills: { concept: "Reasons to believe", text: "Every claim is tied to the work behind it, the way an advert backs a promise with proof." },
  credentials: { concept: "Signalling and points of parity", text: "Exams are costly to pass, so they signal quality. They also meet the minimum a recruiter expects before comparing candidates." },
  contact: { concept: "Call to action", text: "One request, stated once, with the shortest possible route to acting on it." },
} as const;
export type NoteId = keyof typeof notes;

export const stp = [
  { step: "Segmentation", lead: "Three kinds of finance recruiter", points: ["Equity research", "Audit and assurance", "Corporate finance"] },
  { step: "Targeting", lead: "Equity research comes first", points: ["Best match with the CFA Program, NISM and both stock projects", "Audit and corporate finance are served by the role picker in About"] },
  { step: "Positioning", lead: "The equity research candidate who has also worked on the audit side", points: ["Parity: strong marks, Excel, finance internships", "Difference: market training and audit practice together"] },
];

/** Why people keep scrolling, and where each idea is at work. */
export const retention = [
  { idea: "Goal gradient effect", text: "People speed up as a goal gets closer. The chart in the bottom bar gains a candle for every section, so stopping early leaves it unfinished.", where: "Bottom bar", id: "top" },
  { idea: "Product sampling", text: "Trying beats being told. Two rounds of reading charts let a recruiter feel the skill before seeing the results.", where: "Your call", id: "your-call" },
  { idea: "Novelty", text: "Attention fades when things repeat, so each section has its own shape and its own movement.", where: "Journey", id: "journey" },
  { idea: "Peak-end rule", text: "People remember the high point and the ending. The page closes on photos of a real person and one clear request.", where: "When the market closes", id: "life" },
];

/** x: audit and accounting practice, y: market knowledge, both 0 to 100. Judgement, not measurement. */
export const positioningMap = [
  { name: "General finance student", x: 24, y: 26 },
  { name: "Market-certified student", x: 22, y: 76 },
  { name: "Audit trainee", x: 78, y: 24 },
  { name: "Nishika", x: 74, y: 80, self: true },
];

export const aida = [
  { stage: "Attention", job: "Say who this is and what is on offer within five seconds", where: "Home", id: "top" },
  { stage: "Interest", job: "Match the recruiter's role and show momentum", where: "About, Journey", id: "about" },
  { stage: "Desire", job: "Prove ability with results and credentials", where: "Projects, Skills", id: "projects" },
  { stage: "Action", job: "Ask for one thing: an interview", where: "Contact", id: "contact" },
];

export const mix = [
  { p: "Product", means: "Nishika's ability to read markets and accounts", decision: "Show both, each with evidence" },
  { p: "Price", means: "The recruiter's time, and the risk of a wrong shortlist", decision: "Lead with the offer and make every claim checkable" },
  { p: "Place", means: "Where recruiters already look", decision: "LinkedIn, email applications and a QR code on the résumé" },
  { p: "Promotion", means: "How the message travels", decision: "Role-specific links that carry the same story everywhere" },
];

export const swot = [
  { k: "Strengths", v: "Audit work and market training together. CFA Program Level I passed before the PGDM. A 70% hit rate in a tested project." },
  { k: "Weaknesses", v: "Early career. Experience so far comes from internships and academic projects." },
  { k: "Opportunities", v: "Summer internship season. A dual-country programme. Recruiters who want proof they can check." },
  { k: "Threats", v: "Many applicants hold similar certificates. Very little reading time for each candidate." },
];
