import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "文字数カウンター — 文字数・単語数・行数をリアルタイム表示",
  description:
    "テキストの文字数、単語数、行数、バイト数をリアルタイムでカウントする無料オンラインツールです。",
  openGraph: {
    title: "文字数カウンター",
    description: "テキストの文字数・単語数・行数・バイト数をリアルタイムカウント",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
