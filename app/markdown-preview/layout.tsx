import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Markdownプレビュー — リアルタイムMarkdownプレビュー",
  description:
    "Markdownをリアルタイムでプレビューできる無料オンラインツールです。入力と同時にHTMLレンダリング結果を確認できます。",
  openGraph: {
    title: "Markdownプレビュー",
    description: "Markdownをリアルタイムでプレビュー",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
