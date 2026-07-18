import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikita Singh - Full-Stack Developer",
  description:
    "Portfolio of Nikita Singh, a full-stack developer focused on React, Node.js, Python, APIs, and cybersecurity-minded applications.",
  authors: [{ name: "Nikita Singh" }]
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbfcff"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
