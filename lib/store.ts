export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};

/** The workbook's sheets: one per section, in page order, with the line shown in the formula bar. */
export const sheets = [
  { id: "top", name: "Home", line: "Nishika Kansal, equity research candidate" },
  { id: "about", name: "About", line: "Who I am, and the evidence for your role" },
  { id: "journey", name: "Journey", line: "Twelve milestones, 2021 to 2026" },
  { id: "experience", name: "Experience", line: "Two internships and two conferences" },
  { id: "projects", name: "Projects", line: "28 of 40 calls right, and three lenders compared" },
  { id: "skills", name: "Skills", line: "Fifteen skills, each traced to where I used it" },
  { id: "credentials", name: "Credentials", line: "Five certifications and four qualifications" },
  { id: "marketing", name: "Marketing plan", line: "How marketing concepts shaped this site" },
  { id: "life", name: "When the market closes", line: "Life outside work" },
  { id: "contact", name: "Contact", line: "Looking for a 2027 summer internship" },
] as const;
