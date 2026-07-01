import { NextResponse } from "next/server";
import { scanUrl } from "@/lib/scanner";

// Scanning launches a headless browser, so this must run on Node, not Edge.
export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

function isValidUrl(value: string): boolean {
  try {
    const withProto = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    const u = new URL(withProto);
    return u.hostname.includes(".");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let body: { url?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const url = body.url?.trim();
  if (!url) {
    return NextResponse.json({ error: "Please provide a URL to scan." }, { status: 400 });
  }
  if (!isValidUrl(url)) {
    return NextResponse.json(
      { error: "That doesn't look like a valid website address." },
      { status: 400 },
    );
  }

  try {
    const result = await scanUrl(url);
    return NextResponse.json(result);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Something went wrong during the scan.";
    // Common, user-friendly translations.
    if (/net::ERR|timeout|Timeout/.test(message)) {
      return NextResponse.json(
        { error: "We couldn't reach that site. Check the URL and try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
