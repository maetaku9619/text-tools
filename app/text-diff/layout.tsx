import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "テキスト差分比較 — 2つのテキストの違いをハイライト表示",
  description:
    "2つのテキストを比較して、追加・削除された箇所をハイライト表示する無料オンラインツールです。",
  openGraph: {
    title: "テキスト差分比較",
    description: "2つのテキストの違いをハイライト表示",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
