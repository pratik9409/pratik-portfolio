import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pratik Abnave | AI Engineer — Generative AI & Production ML Systems",
  description:
    "Portfolio of Pratik Abnave — AI Engineer specialising in Generative AI, LLM Engineering, RAG Systems, MLOps, and Production ML for Financial Intelligence. 4+ years building enterprise-grade AI systems.",
  keywords: [
    "Pratik Abnave",
    "AI Engineer",
    "Machine Learning Engineer",
    "Generative AI",
    "LLM Engineering",
    "RAG Systems",
    "MLOps",
    "Data Scientist",
    "LangChain",
    "LangGraph",
    "Financial AI",
    "Production ML",
    "Portfolio",
  ],
  authors: [{ name: "Pratik Abnave", url: "https://github.com/pratik9409" }],
  creator: "Pratik Abnave",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Pratik Abnave | AI Engineer Portfolio",
    description:
      "4+ year AI engineer building production RAG pipelines, fine-tuning LLMs, and designing multimodal AI systems for financial intelligence.",
    siteName: "Pratik Abnave Portfolio",
    images: [
      {
        url: "/images/profile.png",
        width: 400,
        height: 400,
        alt: "Pratik Abnave — AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratik Abnave | AI Engineer Portfolio",
    description:
      "Building production AI systems at the intersection of Generative AI, Financial Intelligence, and Enterprise ML.",
    images: ["/images/profile.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pratik Abnave",
  jobTitle: "AI Engineer",
  description:
    "AI Engineer specialising in Generative AI systems for financial intelligence, RAG pipelines, LLM fine-tuning, and production ML systems.",
  email: "pratikabnave97@gmail.com",
  url: "https://pratik-abnave.dev",
  sameAs: [
    "https://github.com/pratik9409",
    "https://www.linkedin.com/in/pratik-abnave/",
    "https://medium.com/@pratikabnave97",
  ],
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Mumbai University",
    },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI",
    "LLM Engineering",
    "RAG Systems",
    "MLOps",
    "Data Engineering",
    "Cloud Architecture",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
