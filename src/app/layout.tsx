import type { Metadata } from "next";
import "./globals.css";

// Fonts, header and footer are added once the design snips are provided.

export const metadata: Metadata = {
  title: {
    default: "IRM Innovations, Inc.",
    template: "%s | IRM Innovations, Inc.",
  },
  description: "IRM Innovations, Inc. — makers of IRM Engage and RiskMan GRC.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
