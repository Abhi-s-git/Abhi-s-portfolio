import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Abhi Universe | Abhi Nishan",
  description:
    "Explore the personal, academic and professional universe of Abhi Nishan through an interactive cinematic 3D experience.",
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