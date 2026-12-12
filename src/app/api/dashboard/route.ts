import { NextResponse } from "next/server";

import { getDashboard } from "@/lib/matka-data";

export const dynamic = "force-dynamic";

/** Live dashboard JSON for the browser poll. It never exposes the backend URL. */
export async function GET() {
  const data = await getDashboard();
  return NextResponse.json(data, {
    headers: { "cache-control": "no-store" },
  });
}
