import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={lexend.variable}>
      <body className="min-h-screen bg-navy font-sans text-base text-mist antialiased">
        {children}
      </body>
    </html>
  );
}
