import type { Metadata } from "next";
import "./globals.css";

// Task 01 moves the title and description into content/site.ts and adds the Lexend font.
export const metadata: Metadata = {
  title: "Mind Before Machine",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
