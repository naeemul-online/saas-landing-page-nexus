import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus — AI-Powered Workflow Intelligence",
  description:
    "Automate, orchestrate, and accelerate your team's workflows with Nexus — the AI platform built for modern engineering teams.",
  keywords: [
    "AI",
    "workflow automation",
    "SaaS",
    "productivity",
    "engineering",
    "orchestration",
  ],
  openGraph: {
    title: "Nexus — AI-Powered Workflow Intelligence",
    description: "Automate and accelerate your team's workflows with AI.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus — AI-Powered Workflow Intelligence",
    description: "Automate and accelerate your team's workflows with AI.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
