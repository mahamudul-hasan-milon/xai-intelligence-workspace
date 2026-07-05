import type { Metadata } from "next";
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-background text-foreground">
        <PageWrapper>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </PageWrapper>
      </body>
    </html>
  );
}
