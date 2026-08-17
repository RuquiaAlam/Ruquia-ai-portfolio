import { NextRequest, NextResponse } from "next/server";
import { DIGITAL_TWIN_SYSTEM_PROMPT } from "@/lib/profile-context";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const MODEL = "openai/gpt-oss-120b";
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2_000;

function isValidMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Partial<ChatMessage>;
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    message.content.trim().length > 0 &&
    message.content.length <= MAX_MESSAGE_LENGTH
  );
}

export async function GET() {
  return NextResponse.json({
    ready: Boolean(process.env.OPENROUTER_API_KEY),
    model: MODEL,
  });
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "The Digital Twin is not configured yet." },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as { messages?: unknown };
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json({ error: "A message is required." }, { status: 400 });
    }

    const messages = body.messages.slice(-MAX_MESSAGES);
    if (!messages.every(isValidMessage)) {
      return NextResponse.json({ error: "The conversation contains an invalid message." }, { status: 400 });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": request.nextUrl.origin,
        "X-Title": "Ruquia Alam - Digital Twin",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: "system", content: DIGITAL_TWIN_SYSTEM_PROMPT },
          ...messages,
        ],
        temperature: 0.35,
        max_tokens: 650,
      }),
      signal: AbortSignal.timeout(60_000),
    });

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
      error?: { message?: string };
    };

    if (!response.ok) {
      console.error("OpenRouter request failed", response.status, data.error?.message ?? "Unknown error");
      return NextResponse.json(
        { error: "The Digital Twin is temporarily unavailable. Please try again." },
        { status: response.status >= 500 ? 502 : response.status },
      );
    }

    const rawReply = data.choices?.[0]?.message?.content?.trim();
    if (!rawReply) {
      return NextResponse.json({ error: "The Digital Twin returned an empty response." }, { status: 502 });
    }

    const reply = rawReply
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/__(.*?)__/g, "$1");

    return NextResponse.json({ reply, model: MODEL });
  } catch (error) {
    const isTimeout = error instanceof Error && error.name === "TimeoutError";
    console.error(
      "Digital Twin route error",
      error instanceof Error ? `${error.name}: ${error.message}` : "Unknown request failure",
    );
    return NextResponse.json(
      { error: isTimeout ? "The response took too long. Please try again." : "Something went wrong. Please try again." },
      { status: isTimeout ? 504 : 500 },
    );
  }
}
