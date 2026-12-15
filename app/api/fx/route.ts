import { NextResponse } from "next/server";

export const runtime = "edge";
export const revalidate = 3600;

export async function GET() {
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD", {
      headers: { accept: "application/json" },
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error("Exchange-rate provider unavailable");
    const data = await response.json() as { result?: string; rates?: { BDT?: number }; time_last_update_utc?: string };
    const bdt = data.rates?.BDT;
    if (data.result !== "success" || typeof bdt !== "number") throw new Error("BDT rate missing");
    return NextResponse.json(
      { base: "USD", quote: "BDT", bdt, updatedAt: data.time_last_update_utc ?? null, source: "open.er-api.com" },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200" } },
    );
  } catch {
    return NextResponse.json({ error: "Exchange rate temporarily unavailable" }, { status: 503 });
  }
}
