import Link from "next/link";

const tools = [
  {
    href: "/blog-generator",
    index: "01",
    title: "ブログ記事生成",
    subtitle: "Blog Article Generator",
    description: "テーマを入力するだけで、SEOを意識した質の高い日本語ブログ記事を自動生成します。",
    active: true,
  },
  {
    href: "#",
    index: "02",
    title: "テキスト要約",
    subtitle: "Text Summarizer",
    description: "URLやテキストを貼り付けると、要点を整理したわかりやすい要約を生成します。",
    active: false,
  },
  {
    href: "#",
    index: "03",
    title: "メール文章生成",
    subtitle: "Email Composer",
    description: "状況と相手を指定するだけで、適切なトーンのビジネスメールを下書きします。",
    active: false,
  },
];

export default function Home() {
  return (
    <main className="relative z-10 min-h-dvh flex flex-col">
      {/* Top meta bar */}
      <div className="px-8 pt-8 fade-up">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <span className="text-[10px] tracking-[0.35em] text-muted uppercase">
            Powered by Gemini
          </span>
          <span className="text-[10px] tracking-[0.35em] text-muted uppercase">
            Personal Studio
          </span>
        </div>
      </div>

      {/* Hero */}
      <section className="px-8 pt-14 pb-10 max-w-5xl mx-auto w-full">
        <div className="fade-up-1">
          <h1 className="font-display text-[clamp(3.2rem,7.5vw,6.5rem)] leading-[0.92] tracking-tight text-ink">
            AI Writing<br />
            <em className="text-accent not-italic">Studio.</em>
          </h1>
        </div>
        <div className="fade-up-2 mt-6 flex items-center gap-6">
          <div className="h-px w-12 bg-accent/40" />
          <p className="text-dim text-sm leading-relaxed max-w-xs">
            AIを使った文章作成ツール集。<br />
            ブログから要約・メールまで、文書業務を効率化。
          </p>
        </div>
      </section>

      {/* Tool Grid */}
      <section className="px-8 pb-20 max-w-5xl mx-auto w-full flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line">
          {tools.map((tool, i) => {
            const delay = `fade-up-${i + 3}`;
            if (!tool.active) {
              return (
                <div
                  key={tool.index}
                  className={`${delay} bg-bg p-8 flex flex-col gap-5 opacity-35 select-none`}
                >
                  <span className="font-display text-[3.5rem] leading-none text-muted/30">
                    {tool.index}
                  </span>
                  <div className="flex-1">
                    <p className="text-[10px] tracking-[0.3em] text-muted uppercase mb-2">
                      {tool.subtitle}
                    </p>
                    <h2 className="text-base font-medium text-ink mb-3">{tool.title}</h2>
                    <p className="text-sm text-muted leading-relaxed">{tool.description}</p>
                  </div>
                  <span className="text-[10px] tracking-[0.3em] text-muted/50 uppercase">
                    Coming Soon
                  </span>
                </div>
              );
            }
            return (
              <Link
                key={tool.index}
                href={tool.href}
                className={`${delay} bg-bg p-8 flex flex-col gap-5 group relative overflow-hidden transition-colors duration-300 hover:bg-elevated`}
              >
                {/* Gold top border on hover */}
                <div className="absolute inset-x-0 top-0 h-px bg-accent/0 group-hover:bg-accent/60 transition-all duration-400" />

                <span className="font-display text-[3.5rem] leading-none text-accent/20 group-hover:text-accent/50 transition-colors duration-300">
                  {tool.index}
                </span>
                <div className="flex-1">
                  <p className="text-[10px] tracking-[0.3em] text-muted uppercase mb-2">
                    {tool.subtitle}
                  </p>
                  <h2 className="text-base font-medium text-ink mb-3">{tool.title}</h2>
                  <p className="text-sm text-muted leading-relaxed">{tool.description}</p>
                </div>
                <div className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-accent/60 group-hover:text-accent uppercase transition-colors duration-200">
                  <span>Open Tool</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-200">
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
