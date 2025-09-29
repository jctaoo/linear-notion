import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "linear-notion — 把 Notion 变成可治理的工程中枢（免费模板 + 托管 & 自部署）",
  description:
    "一键导入免费 Notion 模板；使用开源表格渲染与受控自动化（托管 cloud 或 自部署 Vercel），自动记录完成项并同步 GitHub 状态，生成可嵌入的报表图像。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
