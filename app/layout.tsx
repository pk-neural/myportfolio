import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pruthviraj Kokate | AI/ML Enthusiast & Frontend Developer",
  description:
    "Portfolio of Pruthviraj Kokate — Computer Science Engineering student at MMCOE Pune. AI/ML Enthusiast, Data Science Learner, DSA Problem Solver, Frontend Developer. 600+ LeetCode problems, multiple hackathon winner.",
  keywords: [
    "Pruthviraj Kokate",
    "AI ML",
    "Data Science",
    "Frontend Developer",
    "MMCOE",
    "LeetCode",
    "Portfolio",
  ],
  authors: [{ name: "Pruthviraj Kokate" }],
  openGraph: {
    title: "Pruthviraj Kokate | AI/ML Enthusiast & Frontend Developer",
    description: "World-class portfolio of Pruthviraj Kokate — Future top software engineer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-[#020408] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
