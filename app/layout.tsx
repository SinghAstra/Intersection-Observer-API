import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Intersection Observer API",
  description: "Learn Observer through Implementation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background">{children}</body>
    </html>
  );
}
