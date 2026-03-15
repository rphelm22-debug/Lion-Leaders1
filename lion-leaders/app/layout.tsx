import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lion Leaders | Command Stewardship",
  description: "Leadership intelligence for hiring and executive decision-making. Powered by telOS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
