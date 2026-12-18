import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

const description =
  "PGDM student at IMT Ghaziabad seeking a 2027 summer internship in equity research. Passed Level I of the CFA Program, with audit experience at CRA & Associates.";

// Link previews need the full address. Vercel supplies its own; NEXT_PUBLIC_SITE_URL overrides it for a custom domain.
const site =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Nishika Kansal | Equity research and audit", template: "%s | Nishika Kansal" },
  description,
  openGraph: { title: "Nishika Kansal", description, type: "website" },
  verification: { google: "6XzMOo8H2M72nHmNYehlXkFlv5eDd_4ExIb0p9M45JU" },
};
export const viewport: Viewport = { themeColor: "#0c1513" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
