import { NextRequest, NextResponse } from "next/server";
import { rateLimited, sameOrigin } from "@/lib/email/guard";
import { findAnswer } from "@/lib/chatbot/faq";
import { getEntry } from "@/lib/cms/server";
import { toContact } from "@/lib/cms/siteContent";
import { ask, DOCX_TYPE, IMAGE_TYPES, UnreadableFile, type ChatFile, type ChatTurn } from "@/lib/chatbot/assistant";

export const runtime = "nodejs";
export const maxDuration = 60;
// the status check (GET) must read the server's settings each time, never a copy saved at build time
export const dynamic = "force-dynamic";

const FILE_TYPES = [...IMAGE_TYPES, "application/pdf", "text/plain", DOCX_TYPE];
const validFile = (f: unknown) => !f || (typeof (f as ChatFile).data === "string" &&
  (f as ChatFile).data.length <= 6_000_000 && FILE_TYPES.includes((f as ChatFile).type));
const validTurn = (m: Partial<ChatTurn> | null) => !!m && (m.role === "user" || m.role === "assistant") &&
  typeof m.content === "string" && !!m.content.trim() && m.content.length <= 8000 && validFile(m.file);

/** The website chatbot: ready-made answers first, Claude for everything else. */
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  // Simple per-IP limit to protect the API bill: 20 messages per minute
  if (rateLimited(request, 20, 60_000)) {
    return NextResponse.json({ error: "Too many messages. Please wait a minute." }, { status: 429 });
  }
  if (Number(request.headers.get("content-length")) > 8 * 1024 * 1024) {
    return NextResponse.json({ error: "The file must be 4 MB or smaller." }, { status: 413 });
  }

  const body = await request.json().catch(() => null);
  let history: ChatTurn[] = body?.messages;
  const valid = Array.isArray(history) && history.length > 0 && history.every(validTurn) &&
    history.filter((m) => m.file).length <= 1;
  if (!valid || history[history.length - 1].role !== "user") {
    return NextResponse.json({ error: "Invalid message." }, { status: 400 });
  }

  const last = history[history.length - 1];
  const answer = !last.file && findAnswer(last.content);
  if (answer) return NextResponse.json({ reply: answer, sources: [] });

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ reply: "I'm still being set up, so for now I can only answer common questions about us and Oracle EPM. For anything else, please use the Contact page and our team will get back to you.", sources: [] });
  }

  history = history.slice(-11);
  while (history[0].role !== "user") history.shift();

  try {
    // Phone, email, working hours and office address come from the admin portal (Contact details), so one edit updates the chatbot too
    const { email, phone, hours, office } = toContact((await getEntry("siteContent", "contact"))?.data);
    return NextResponse.json(await ask(history, { email, phone, hours, office }));
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    if (err instanceof UnreadableFile) {
      return NextResponse.json({ error: "I couldn't read that Word file. Please save it as .docx or PDF and try again." }, { status: 400 });
    }
    return NextResponse.json({ error: "The assistant is unavailable right now. Please try again." }, { status: 500 });
  }
}

/** Lets the chat panel tell visitors when the assistant is still being set up (no AI key on this server yet) */
export async function GET() {
  return NextResponse.json({ ready: Boolean(process.env.ANTHROPIC_API_KEY) });
}
