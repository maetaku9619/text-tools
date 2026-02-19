"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

const defaultMarkdown = `# Markdownプレビュー

これは **Markdown** のプレビューツールです。

## 機能

- リアルタイムプレビュー
- 基本的なMarkdown記法に対応
- コードブロック対応

\`\`\`javascript
console.log("Hello, World!");
\`\`\`

> 引用テキストもサポートしています。

[リンクの例](https://example.com)
`;

export default function MarkdownPreview() {
  const [markdown, setMarkdown] = useState(defaultMarkdown);

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Markdownプレビュー</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Markdown入力
          </label>
          <textarea
            className="w-full h-[500px] p-4 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white font-mono text-sm"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            プレビュー
          </label>
          <div className="w-full h-[500px] p-4 bg-white border border-gray-200 rounded-lg overflow-auto prose prose-sm max-w-none">
            <ReactMarkdown>{markdown}</ReactMarkdown>
          </div>
        </div>
      </div>
    </>
  );
}
