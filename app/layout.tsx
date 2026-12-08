import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Software Engineering Reviewer",
  description: "A calm, interactive finals reviewer for software testing, maintenance, and reengineering."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
