"use client";

import { useState } from "react";
import { diffChars, type Change } from "diff";

export default function TextDiff() {
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");
  const [result, setResult] = useState<Change[] | null>(null);

  const handleCompare = () => {
    setResult(diffChars(textA, textB));
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">テキスト差分比較</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            テキスト A（元のテキスト）
          </label>
          <textarea
            className="w-full h-48 p-4 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            placeholder="元のテキストを入力..."
            value={textA}
            onChange={(e) => setTextA(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            テキスト B（変更後のテキスト）
          </label>
          <textarea
            className="w-full h-48 p-4 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            placeholder="変更後のテキストを入力..."
            value={textB}
            onChange={(e) => setTextB(e.target.value)}
          />
        </div>
      </div>
      <button
        onClick={handleCompare}
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        比較する
      </button>
      {result && (
        <div className="mt-6">
          <h2 className="font-semibold text-gray-700 mb-2">比較結果</h2>
          <div className="p-4 bg-white border border-gray-200 rounded-lg whitespace-pre-wrap break-all leading-relaxed">
            {result.map((part, i) => (
              <span
                key={i}
                className={
                  part.added
                    ? "bg-green-200 text-green-900"
                    : part.removed
                    ? "bg-red-200 text-red-900 line-through"
                    : ""
                }
              >
                {part.value}
              </span>
            ))}
          </div>
          <div className="flex gap-4 mt-3 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <span className="inline-block w-4 h-4 bg-green-200 rounded" />
              追加
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-4 h-4 bg-red-200 rounded" />
              削除
            </span>
          </div>
        </div>
      )}
    </>
  );
}
