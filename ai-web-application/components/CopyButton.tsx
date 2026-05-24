"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 px-4 py-2 border border-line text-[10px] tracking-[0.25em] uppercase text-muted hover:border-accent/40 hover:text-accent transition-all duration-200"
    >
      {copied ? (
        <>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-accent">
            <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <rect x="3.5" y="0.5" width="6" height="6" rx="0.5" stroke="currentColor" strokeWidth="1"/>
            <path d="M0.5 3.5V9.5H6.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
          </svg>
          Copy
        </>
      )}
    </button>
  );
}
