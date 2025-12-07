import { NextResponse } from "next/server";
import { queryAssistant, type Provider } from "@/lib/aiClient";
import { buildPrompt, sanitizeContext, sanitizeQuestion } from "@/lib/aiSanitizer";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const question: string = body.question ?? "";
  const provider: Provider = ["claude", "gemini", "kolosal"].includes(body.provider) ? body.provider : "claude";
  const context: string = body.context ?? "";

  if (!question) {
    return NextResponse.json({ error: "Pertanyaan kosong." }, { status: 400 });
  }

  try {
    const safeQuestion = sanitizeQuestion(question);
    const safeContext = context ? sanitizeContext(context) : "";
    const prompt = buildPrompt(safeQuestion, safeContext);

    const answer = await queryAssistant({ question: prompt, provider });
    return NextResponse.json({ message: answer, provider });
  } catch (error: any) {
    const message = error?.message ?? "Gagal memanggil AI";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
