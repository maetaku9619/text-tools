import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "テキストツール — 無料オンラインテキストユーティリティ",
    template: "%s | テキストツール",
  },
  description:
    "文字数カウント、テキスト変換、差分比較、Markdownプレビュー、テキスト置換など、便利なテキスト系ツールを無料で使えるサイトです。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "テキストツール",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Header />
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
