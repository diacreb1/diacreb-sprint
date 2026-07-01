import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DiacreB Sprint — Ship AI in 7 Days",
  description:
    "A done-with-you sprint where I personally build one high-impact AI workflow, chatbot, or automation for your business — in seven days flat. $5,000 flat fee, 7-day delivery.",
  openGraph: {
    title: "DiacreB Sprint — Ship AI in 7 Days",
    description:
      "Stop talking about AI. Ship it in 7 days. A done-with-you sprint for founders and operators.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}