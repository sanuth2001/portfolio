import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sanuth Dasanayaka | Software Engineer | Full-Stack & AI",
  description:
    "Software Engineer specializing in full-stack development, AI agents, intelligent applications, and cloud-native technologies.",
  keywords: [
    "Sanuth Dasanayaka",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "AI Agents",
    "React",
    "Next.js",
    "Spring Boot",
    "LangGraph",
    "MCP",
    "Kubernetes",
  ],
  authors: [{ name: "Sanuth Dasanayaka" }],
  creator: "Sanuth Dasanayaka",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sanuth.dev",
    siteName: "Sanuth Dasanayaka — Portfolio",
    title: "Sanuth Dasanayaka | Software Engineer | Full-Stack & AI",
    description:
      "Software Engineer specializing in full-stack development, AI agents, intelligent applications, and cloud-native technologies.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanuth Dasanayaka | Software Engineer | Full-Stack & AI",
    description:
      "Software Engineer specializing in full-stack development, AI agents, intelligent applications, and cloud-native technologies.",
    creator: "@sanuth",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
