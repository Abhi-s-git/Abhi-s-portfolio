import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Abhi Universe | Abhi Nishan",
  description:
  "Explore the personal universe of Abhi, featuring projects, education, internships, technical skills, and artificial intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}