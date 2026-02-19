"use client";

import { useState, useCallback } from "react";

function toFullWidth(str: string): string {
  return str.replace(/[\x21-\x7E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) + 0xfee0)
  ).replace(/ /g, "\u3000");
}

function toHalfWidth(str: string): string {
  return str.replace(/[\uFF01-\uFF5E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  ).replace(/\u3000/g, " ");
}

function katakanaToHiragana(str: string): string {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function hiraganaToKatakana(str: string): string {
  return str.replace(/[\u3041-\u3096]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) + 0x60)
  );
}

const converters = [
  { label: "大文字に変換", fn: (s: string) => s.toUpperCase() },
  { label: "小文字に変換", fn: (s: string) => s.toLowerCase() },
  { label: "全角に変換", fn: toFullWidth },
  { label: "半角に変換", fn: toHalfWidth },
  { label: "カタカナ → ひらがな", fn: katakanaToHiragana },
  { label: "ひらがな → カタカナ", fn: hiraganaToKatakana },
];

export default function TextConverter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const handleConvert = useCallback(
    (fn: (s: string) => string) => {
      setOutput(fn(input));
      setCopied(false);
    },
    [input]
  );

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [output]);

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">テキスト変換</h1>
      <textarea
        className="w-full h-36 p-4 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        placeholder="変換したいテキストを入力してください..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div className="flex flex-wrap gap-2 mt-4">
        {converters.map((c) => (
          <button
            key={c.label}
            onClick={() => handleConvert(c.fn)}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            {c.label}
          </button>
        ))}
      </div>
      {output && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-gray-700">変換結果</h2>
            <button
              onClick={handleCopy}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition-colors"
            >
              {copied ? "コピーしました!" : "コピー"}
            </button>
          </div>
          <div className="w-full p-4 bg-white border border-gray-200 rounded-lg whitespace-pre-wrap break-all min-h-[80px]">
            {output}
          </div>
        </div>
      )}
    </>
  );
}
