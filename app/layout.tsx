import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

const title = "Nishika Kansal | Equity research and finance portfolio";
const description =
  "Finance student portfolio of Nishika Kansal, PGDM at IMT Ghaziabad. Passed Level I of the CFA Program. Seeking a 2027 equity research internship in India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Nishika Kansal" },
  description,
  authors: [{ name: "Nishika Kansal", url: siteUrl }],
  openGraph: { title, description, type: "website", siteName: "Nishika Kansal", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  verification: { google: "6XzMOo8H2M72nHmNYehlXkFlv5eDd_4ExIb0p9M45JU" },
};
export const viewport: Viewport = { themeColor: "#0c1513" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
