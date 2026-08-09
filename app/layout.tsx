import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "素材统一化 · 在线版",
  description: "免费、不上传图片的在线素材处理工具，支持浏览器本地抠图与高清放大。",
  icons: {
    icon: "/avatar.png",
    shortcut: "/avatar.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
