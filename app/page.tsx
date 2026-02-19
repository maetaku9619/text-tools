import ToolCard from "@/components/ToolCard";

const tools = [
  {
    title: "文字数カウンター",
    description: "文字数・単語数・行数・バイト数をリアルタイムで表示します。",
    href: "/character-counter",
    icon: "🔢",
  },
  {
    title: "テキスト変換",
    description: "大文字/小文字、全角/半角、カタカナ/ひらがなの変換ができます。",
    href: "/text-converter",
    icon: "🔄",
  },
  {
    title: "テキスト差分比較",
    description: "2つのテキストの違いをハイライトして表示します。",
    href: "/text-diff",
    icon: "📊",
  },
  {
    title: "Markdownプレビュー",
    description: "Markdownをリアルタイムでプレビューできます。",
    href: "/markdown-preview",
    icon: "📝",
  },
  {
    title: "テキスト置換",
    description: "正規表現対応の検索・置換ツールです。",
    href: "/text-replace",
    icon: "🔍",
  },
];

export default function Home() {
  return (
    <>
      <section className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-3">テキストツール</h1>
        <p className="text-gray-600">
          無料で使えるオンラインテキストユーティリティ集
        </p>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <ToolCard key={tool.href} {...tool} />
        ))}
      </div>
    </>
  );
}
