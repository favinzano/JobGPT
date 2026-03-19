import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobGPT — Land your dream job with AI",
  description:
    "AI-powered job search assistant. Tailor your CV, ace interviews, and track applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
