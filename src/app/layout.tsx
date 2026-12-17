import type { Metadata } from "next";
import "./globals.css";
import ChatbotWidget from "../components/chatbot/chatbot_widget";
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
      <body>{children}
        <ChatbotWidget />
      </body>
    </html>
  );
}