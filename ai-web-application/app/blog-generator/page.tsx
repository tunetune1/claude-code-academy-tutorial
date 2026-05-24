"use client";

import { useState } from "react";
import Link from "next/link";
import MarkdownPreview from "@/components/MarkdownPreview";
import CopyButton from "@/components/CopyButton";

export default function BlogGeneratorPage() {
  const [theme, setTheme] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!theme.trim() || loading) return;
    setLoading(true);
    setError("");
    setContent("");

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ theme }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "エラーが発生しました");
      return;
    }
    setContent(data.content);
  };

  return (
    <main className="relative z-10 min-h-dvh flex flex-col">
      {/* Nav */}
      <nav className="px-8 py-7 fade-up">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link
            href="/"
            className="text-[10px] tracking-[0.3em] text-muted hover:text-dim uppercase transition-colors duration-200"
          >
            ← Studio
          </Link>
          <span className="text-line text-xs">|</span>
          <span className="text-[10px] tracking-[0.3em] text-muted/60 uppercase">
            Blog Generator
          </span>
        </div>
      </nav>

      <div className="px-8 max-w-3xl mx-auto w-full flex-1 pb-24">
        {/* Page title */}
        <div className="pt-6 pb-14 fade-up-1">
          <p className="text-[10px] tracking-[0.35em] text-accent/70 uppercase mb-3">01</p>
          <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] text-ink">
            Blog Article<br />
            <em className="not-italic text-dim">Generator</em>
          </h1>
          <p className="mt-4 text-sm text-muted max-w-sm leading-relaxed">
            テーマを入力すると、AIがSEOを意識した日本語のブログ記事を執筆します。
          </p>
        </div>

        {/* Input */}
        <div className="fade-up-2">
          <label className="block text-[10px] tracking-[0.35em] text-muted uppercase mb-4">
            テーマ / タイトル
          </label>
          <div className="relative border-b border-line focus-within:border-accent/50 transition-colors duration-300">
            <textarea
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleGenerate();
              }}
              placeholder="例：Next.js 15の新機能と開発者体験の向上"
              rows={5}
              className="w-full bg-transparent text-ink placeholder-muted/40 pt-2 pb-4 text-sm leading-relaxed resize-none focus:outline-none"
            />
          </div>
        </div>

        {/* Action row */}
        <div className="fade-up-3 flex items-center justify-between mt-5 mb-14">
          <span className="text-[11px] text-muted/40 tracking-wide">
            ⌘ + Enter で生成
          </span>
          <button
            onClick={handleGenerate}
            disabled={loading || !theme.trim()}
            className="group flex items-center gap-3 px-6 py-3 bg-accent text-bg text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-gold disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="dot-pulse w-1.5 h-1.5 rounded-full bg-bg/70 inline-block" />
                  <span className="dot-pulse w-1.5 h-1.5 rounded-full bg-bg/70 inline-block" />
                  <span className="dot-pulse w-1.5 h-1.5 rounded-full bg-bg/70 inline-block" />
                </span>
                生成中
              </span>
            ) : (
              <span className="flex items-center gap-2">
                記事を生成
                <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                  →
                </span>
              </span>
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-10 flex gap-3 items-start border-l-2 border-danger pl-4 py-0.5 fade-up">
            <p className="text-sm text-danger leading-relaxed">{error}</p>
          </div>
        )}

        {/* Result */}
        {content && (
          <div className="fade-up">
            <div className="border-t border-line pt-10 mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.35em] text-muted uppercase mb-1">
                  Generated Article
                </p>
                <div className="h-px w-8 bg-accent/40 mt-2" />
              </div>
              <CopyButton text={content} />
            </div>
            <MarkdownPreview content={content} />
          </div>
        )}
      </div>
    </main>
  );
}
