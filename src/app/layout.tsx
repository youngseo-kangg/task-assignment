import type { Metadata } from "next";
import { pretendard } from "@/shared/config/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Task Assignment",
  description: "Frontend assignment app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
