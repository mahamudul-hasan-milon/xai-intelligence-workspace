import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "XAI Intelligence Workspace",
  description:
    "A premium AI-powered workspace designed for clarity, control, and modern product experiences.",
  keywords: ["AI", "workspace", "design system", "nextjs", "saas"],
  metadataBase: new URL("https://example.com"),
  applicationName: "XAI Intelligence Workspace",
  category: "technology",
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f7fb",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-textPrimary focus:shadow-md"
        >
          Skip to content
        </a>
        <PageWrapper>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </PageWrapper>
      </body>
    </html>
  );
}
