import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "テキスト変換 — 大文字/小文字/全角/半角/カタカナ/ひらがな変換",
  description:
    "テキストの大文字・小文字変換、全角・半角変換、カタカナ・ひらがな変換が無料でできるオンラインツールです。",
  openGraph: {
    title: "テキスト変換",
    description: "大文字/小文字/全角/半角/カタカナ/ひらがな変換ツール",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
