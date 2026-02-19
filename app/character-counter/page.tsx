"use client";

import { useState } from "react";
import type { Metadata } from "next";

export default function CharacterCounter() {
  const [text, setText] = useState("");

  const charCount = text.length;
  const charCountNoSpaces = text.replace(/\s/g, "").length;
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const lineCount = text === "" ? 0 : text.split("\n").length;
  const byteCount = new TextEncoder().encode(text).length;

  const stats = [
    { label: "文字数", value: charCount },
    { label: "文字数（空白除く）", value: charCountNoSpaces },
    { label: "単語数", value: wordCount },
    { label: "行数", value: lineCount },
    { label: "バイト数", value: byteCount },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">文字数カウンター</h1>
      <textarea
        className="w-full h-48 p-4 border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
        placeholder="ここにテキストを入力してください..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white p-4 rounded-lg border border-gray-200 text-center"
          >
            <div className="text-2xl font-bold text-blue-600">
              {stat.value.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>
    </>
  );
}
