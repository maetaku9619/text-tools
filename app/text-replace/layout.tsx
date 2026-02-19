import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "テキスト置換 — 正規表現対応の検索・置換ツール",
  description:
    "テキストの検索・置換が無料でできるオンラインツールです。正規表現にも対応し、マッチ箇所をハイライト表示します。",
  openGraph: {
    title: "テキスト置換",
    description: "正規表現対応の検索・置換ツール",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
