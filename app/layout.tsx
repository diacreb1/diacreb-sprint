import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL, SITE_NAME, CONTACT_EMAIL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DiacreB Sprint — Ship AI in 7 Days",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "A done-with-you sprint where I personally build one high-impact AI workflow, chatbot, or automation for your business — in seven days flat. $5,000 flat fee, 7-day delivery.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: SITE_NAME,
    title: "DiacreB — Ship AI in 7 Days",
    description:
      "Stop talking about AI. Ship it in 7 days. A done-with-you sprint for founders and operators.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DiacreB — Ship AI in 7 Days",
    description:
      "Stop talking about AI. Ship it in 7 days. A done-with-you sprint for founders and operators.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    founder: {
      "@type": "Person",
      name: "Diacre",
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
  };
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}