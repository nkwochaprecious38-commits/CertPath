import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", axes: ["opsz"], display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: { default: "CertPath: Automated compliance for SOC 2, ISO 27001 and more", template: "%s | CertPath" },
  description: "CertPath automates SOC 2, ISO 27001, HIPAA and GDPR compliance with continuous monitoring and AI.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  icons: { icon: "/brand/icon.png" },
};

export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>);
}
