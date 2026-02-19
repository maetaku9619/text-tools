"use client";

import { useState, useMemo } from "react";

export default function TextReplace() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [replace, setReplace] = useState("");
  const [useRegex, setUseRegex] = useState(false);
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [regexError, setRegexError] = useState("");

  const { highlighted, replaced, matchCount } = useMemo(() => {
    if (!search || !text) {
      return { highlighted: null, replaced: text, matchCount: 0 };
    }

    try {
      setRegexError("");
      const flags = caseSensitive ? "g" : "gi";
      const regex = useRegex
        ? new RegExp(search, flags)
        : new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);

      let count = 0;
      const parts: { text: string; isMatch: boolean }[] = [];
      let lastIndex = 0;

      text.replace(regex, (match, offset) => {
        if (offset > lastIndex) {
          parts.push({ text: text.slice(lastIndex, offset), isMatch: false });
        }
        parts.push({ text: match, isMatch: true });
        lastIndex = offset + match.length;
        count++;
        return match;
      });

      if (lastIndex < text.length) {
        parts.push({ text: text.slice(lastIndex), isMatch: false });
      }

      const replacedText = text.replace(regex, replace);

      return { highlighted: parts, replaced: replacedText, matchCount: count };
    } catch (e) {
      setRegexError(e instanceof Error ? e.message : "正規表現エラー");
      return { highlighted: null, replaced: text, matchCount: 0 };
    }
  }, [text, search, replace, useRegex, caseSensitive]);

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(replaced);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">テキスト置換</h1>
      <textarea
        className="w-full h-36 p-4 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        placeholder="テキストを入力してください..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            検索文字列
          </label>
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            placeholder="検索..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            置換文字列
          </label>
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            placeholder="置換..."
            value={replace}
            onChange={(e) => setReplace(e.target.value)}
          />
        </div>
      </div>
      <div className="flex gap-4 mt-3">
        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={useRegex}
            onChange={(e) => setUseRegex(e.target.checked)}
            className="rounded"
          />
          正規表現を使用
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="rounded"
          />
          大文字/小文字を区別
        </label>
      </div>
      {regexError && (
        <p className="mt-2 text-sm text-red-600">{regexError}</p>
      )}
      {search && text && (
        <p className="mt-3 text-sm text-gray-600">
          {matchCount} 件のマッチが見つかりました
        </p>
      )}
      {highlighted && highlighted.length > 0 && (
        <div className="mt-4">
          <h2 className="font-semibold text-gray-700 mb-2">
            マッチ箇所ハイライト
          </h2>
          <div className="p-4 bg-white border border-gray-200 rounded-lg whitespace-pre-wrap break-all">
            {highlighted.map((part, i) => (
              <span
                key={i}
                className={part.isMatch ? "bg-yellow-200 text-yellow-900" : ""}
              >
                {part.text}
              </span>
            ))}
          </div>
        </div>
      )}
      {search && text && (
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-gray-700">置換結果</h2>
            <button
              onClick={handleCopy}
              className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 transition-colors"
            >
              {copied ? "コピーしました!" : "コピー"}
            </button>
          </div>
          <div className="p-4 bg-white border border-gray-200 rounded-lg whitespace-pre-wrap break-all">
            {replaced}
          </div>
        </div>
      )}
    </>
  );
}
