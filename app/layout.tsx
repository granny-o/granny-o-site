import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Granny O | Milkweed, Native Pollinator Plants & Monarch Gifts",
  description:
    "Milkweed and native pollinator plants for Monarch butterfly habitat restoration (Spring 2027 Fort Wayne local pickup) plus Monarch-themed clothing, books, and school supplies shipping nationwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-stone-50 text-stone-900">{children}</body>
    </html>
  );
}
