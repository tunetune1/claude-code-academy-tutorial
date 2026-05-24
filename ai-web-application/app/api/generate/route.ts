import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
  const { theme } = await req.json();

  if (!theme || typeof theme !== "string" || theme.trim() === "") {
    return NextResponse.json(
      { error: "テーマを入力してください" },
      { status: 400 }
    );
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `あなたはプロのブログライターです。以下のテーマでSEOを意識した日本語のブログ記事をMarkdown形式で書いてください。

テーマ: ${theme.trim()}

記事の要件:
- タイトル（H1）から始める
- 導入、本文（複数のH2セクション）、まとめの構成
- 約1500〜2000字
- 読者にとって価値のある具体的な情報を含める
- Markdown記法のみを出力し、前置きや説明は不要`,
    });

    const content = response.text;
    if (!content) {
      return NextResponse.json(
        { error: "予期しないレスポンスが返されました" },
        { status: 500 }
      );
    }

    return NextResponse.json({ content });
  } catch (err: unknown) {
    const apiStatus = (err as { status?: number }).status;
    if (apiStatus === 429) {
      return NextResponse.json(
        { error: "APIのリクエスト上限に達しました。しばらく待ってから再試行してください。" },
        { status: 429 }
      );
    }
    if (apiStatus === 404) {
      return NextResponse.json(
        { error: "指定したAIモデルが見つかりません。設定を確認してください。" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: "記事の生成中にエラーが発生しました。もう一度お試しください。" },
      { status: 500 }
    );
  }
}
