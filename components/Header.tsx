"use client";

import Link from "next/link";
import { useState } from "react";

const tools = [
  { name: "文字数カウンター", href: "/character-counter" },
  { name: "テキスト変換", href: "/text-converter" },
  { name: "テキスト差分比較", href: "/text-diff" },
  { name: "Markdownプレビュー", href: "/markdown-preview" },
  { name: "テキスト置換", href: "/text-replace" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-800">
          テキストツール
        </Link>
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="メニュー"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <nav className="hidden md:flex gap-4">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              {tool.name}
            </Link>
          ))}
        </nav>
      </div>
      {isOpen && (
        <nav className="md:hidden border-t border-gray-100 px-4 py-2 space-y-1">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="block py-2 text-sm text-gray-600 hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              {tool.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
