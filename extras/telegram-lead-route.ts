import { NextResponse } from "next/server";
import { SERVICES, UPLOAD, leadToText, type LeadInput } from "@/config/lead";

export const runtime = "nodejs";

/**
 * Lead endpoint → Telegram bot.
 * Enable by setting TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID (see .env.example).
 * Without them the endpoint answers 503 and the form falls back to WhatsApp.
 */

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const str = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // honeypot
  if (str(form.get("company"), 100)) return NextResponse.json({ ok: true });

  const lead: LeadInput = {
    name: str(form.get("name"), 80),
    contact: str(form.get("contact"), 80),
    city: str(form.get("city"), 60),
    room: str(form.get("room"), 120),
    message: str(form.get("message"), 2000),
    services: form
      .getAll("services")
      .filter((s): s is string => typeof s === "string" && (SERVICES as readonly string[]).includes(s)),
  };
  if (lead.name.length < 2 || lead.contact.length < 5) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  const total = files.reduce((s, f) => s + f.size, 0);
  if (files.length > UPLOAD.maxFiles || total > UPLOAD.maxTotalMb * 1024 * 1024) {
    return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  const api = `https://api.telegram.org/bot${token}`;
  const text = `<b>Новая заявка · Lamor Office</b>\n\n${esc(leadToText(lead))}\n\nФайлов: ${files.length}`;

  try {
    const r = await fetch(`${api}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
    });
    if (!r.ok) throw new Error(`telegram ${r.status}`);

    for (const f of files) {
      const fd = new FormData();
      fd.append("chat_id", chatId);
      fd.append("caption", `${lead.name} · ${f.name}`.slice(0, 1000));
      fd.append("document", f, f.name);
      const rr = await fetch(`${api}/sendDocument`, { method: "POST", body: fd });
      if (!rr.ok) throw new Error(`telegram file ${rr.status}`);
    }
  } catch (e) {
    console.error("[lead]", e);
    return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
