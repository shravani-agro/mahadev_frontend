import { NextRequest, NextResponse } from "next/server";

import { API_BASE } from "@/lib/matka-data";

export const dynamic = "force-dynamic";

/** Forwards APK download click telemetry to the backend without exposing API_BASE in client code. */
export async function POST(request: NextRequest) {
  try {
    let payload: Record<string, unknown> = {};
    try {
      const raw = await request.text();
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          payload = parsed as Record<string, unknown>;
        }
      }
    } catch {
      payload = {};
    }

    const forwardHeaders: Record<string, string> = {
      "Content-Type": "application/json",
    };
    const ua = request.headers.get("user-agent");
    const fwd = request.headers.get("x-forwarded-for") ?? request.headers.get("x-real-ip");
    if (ua) forwardHeaders["User-Agent"] = ua;
    if (fwd) forwardHeaders["X-Forwarded-For"] = fwd;

    await fetch(`${API_BASE.replace(/\/$/, "")}/mobile/track-download`, {
      method: "POST",
      headers: forwardHeaders,
      body: JSON.stringify({
        brand: "mahadev",
        source: typeof payload.source === "string" ? payload.source : "website",
        platform: typeof payload.platform === "string" ? payload.platform : "android",
      }),
      signal: AbortSignal.timeout(5_000),
    }).catch(() => {});
  } catch {
    // Non-blocking download telemetry
  }

  return NextResponse.json(
    { status: "ok" },
    { headers: { "cache-control": "no-store" } },
  );
}
