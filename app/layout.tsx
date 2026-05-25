import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayTerm Optimizer – Maximize Freelancer Cash Flow",
  description:
    "Analyze client payment patterns and get personalized invoice term recommendations to maximize your cash flow as a freelancer."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="7a42168d-6205-4ca5-b366-6e0a6259cba4"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
