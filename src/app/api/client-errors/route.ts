import { NextRequest, NextResponse } from 'next/server';

const recent = new Map<string, number[]>();
const LIMIT = 20;
const WINDOW_MS = 10 * 60 * 1000;

const clip = (value: unknown, max: number) => (typeof value === 'string' ? value.slice(0, max) : undefined);

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-real-ip') || 'unknown';
  const now = Date.now();
  const times = (recent.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (times.length >= LIMIT) return new NextResponse(null, { status: 204 });
  times.push(now);
  recent.set(ip, times);
  if (recent.size > 5000) recent.delete(recent.keys().next().value!);

  try {
    const body = await request.json();
    // process.stderr is used because next.config strips all console.* calls in production
    process.stderr.write(`[client-error] ${JSON.stringify({
      message: clip(body?.message, 500),
      source: clip(body?.source, 300),
      stack: clip(body?.stack, 2000),
      url: clip(body?.url, 300),
      ua: clip(request.headers.get('user-agent'), 200),
    })}\n`);
  } catch {
    // Ignore malformed reports
  }
  return new NextResponse(null, { status: 204 });
}
