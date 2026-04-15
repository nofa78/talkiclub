import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ta!k — Languages, lived.",
  description:
    "Kuwait's boldest language and cultural hub. Italian, Spanish, French, German, Turkish, English, Japanese, Korean.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
