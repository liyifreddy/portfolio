import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://yili-dev.com"),
  title: "Yi Li — Robot Learning, Embodied AI & Object-Centric AI",
  description:
    "Yi Li — M.Sc. Computer Science, TU Darmstadt. Evaluation, state representations and world models for robot manipulation; M.Sc. thesis on object-centric visual representations. First-author paper at the RSS 2026 workshop From Perception to Action. NeurIPS 2026 RoboSynChallenge — 5th overall in the simulation round (solo); advanced to the real-robot final (21 teams); final round ongoing. Based in Darmstadt, Germany.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Yi Li",
    title: "Yi Li — Robot Learning, Embodied AI & Object-Centric AI",
    description:
      "Evaluation, state representations and world models for robot manipulation. M.Sc. TU Darmstadt (IAS Lab × LIRIS). RSS 2026 workshop paper. NeurIPS 2026 RoboSynChallenge — 5th overall in the simulation round (solo); advanced to the real-robot final (21 teams); final round ongoing.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Yi Li — Robot Learning, Embodied AI & Object-Centric AI",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yi Li — Robot Learning, Embodied AI & Object-Centric AI",
    description:
      "Evaluation, state representations and world models for robot manipulation. NeurIPS 2026 RoboSynChallenge — 5th overall in the simulation round (solo); advanced to the real-robot final (21 teams); final round ongoing.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yi Li",
  url: "https://yili-dev.com",
  jobTitle: "AI Researcher",
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Technische Universität Darmstadt",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Chongqing University of Posts and Telecommunications",
    },
  ],
  sameAs: [
    "https://www.linkedin.com/in/yi-li-dev/",
    "https://github.com/liyifreddy",
    "https://scholar.google.com/citations?user=Ffr3i_YAAAAJ",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
