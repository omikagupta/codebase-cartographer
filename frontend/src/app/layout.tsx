import type { Metadata, Viewport } from "next";
import "../styles/app.css";

export const metadata: Metadata = {
  title: "Codebase Cartographer",
  description:
    "Understand any codebase. See how everything connects. Evidence-first AI engineering workspace.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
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
