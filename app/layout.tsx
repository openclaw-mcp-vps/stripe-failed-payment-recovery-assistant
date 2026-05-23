import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RecoverIQ — Auto-retry failed payments with smart timing",
  description: "Automatically retries failed Stripe payments using ML-optimized timing and dunning sequences to recover revenue for SaaS founders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="114b5345-5be5-4d87-9971-5f06d7faaadd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
