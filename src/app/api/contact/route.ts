import { NextResponse } from 'next/server';
import { siteConfig } from '../../data/site';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedFields = ['name', 'email', 'phone', 'experience', 'projectType', 'location', 'timeline', 'budget', 'builderStatus', 'builder', 'message', 'referral', 'referralDetails'] as const;
const attempts = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW = 10 * 60 * 1000;
const RATE_LIMIT = 5;

function limited(ip: string) {
  const now = Date.now();
  const record = attempts.get(ip);
  if (!record || record.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
    return false;
  }
  record.count += 1;
  return record.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > 32_000) return NextResponse.json({ message: 'This enquiry is too large.' }, { status: 413 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ message: 'Too many attempts. Please wait before trying again.' }, { status: 429 });

  try {
    const raw = await request.json() as Record<string, unknown>;
    if (String(raw.website || '').trim()) return NextResponse.json({ message: 'Thank you. Your enquiry has been received.' });

    const data = Object.fromEntries(allowedFields.map((field) => [field, String(raw[field] || '').trim().slice(0, field === 'message' ? 5_000 : 500)]));
    if (data.name.length < 2 || !emailPattern.test(data.email) || data.message.length < 10) {
      return NextResponse.json({ message: 'Please complete your name, email, and project message.' }, { status: 400 });
    }

    const webhook = process.env.CONTACT_WEBHOOK_URL;
    if (!webhook) return NextResponse.json({ message: `Online delivery is not configured yet. Please email ${siteConfig.email} directly.` }, { status: 503 });

    const endpoint = new URL(webhook);
    if (endpoint.protocol !== 'https:' && process.env.NODE_ENV === 'production') throw new Error('Webhook must use HTTPS in production.');

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString(), source: 'grandarch-website' }),
      signal: AbortSignal.timeout(10_000),
      cache: 'no-store',
    });
    if (!response.ok) return NextResponse.json({ message: `We could not send your enquiry. Please email ${siteConfig.email} directly.` }, { status: 502 });
    return NextResponse.json({ message: 'Thank you. The studio will be in touch shortly.' });
  } catch (error) {
    console.error('Contact enquiry failed:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json({ message: `We could not send your enquiry. Please email ${siteConfig.email} directly.` }, { status: 500 });
  }
}
