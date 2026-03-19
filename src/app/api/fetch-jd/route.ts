import { NextResponse } from 'next/server';
import { fetchJdText, validateJdUrl } from '@/lib/jd-fetcher';

export async function POST(request: Request) {
  let body: { url?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const { url } = body;
  if (!url || typeof url !== 'string') {
    return NextResponse.json({ error: 'URL is required' }, { status: 400 });
  }

  const validation = validateJdUrl(url);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const text = await fetchJdText(url);
    if (text.length < 100) {
      return NextResponse.json(
        { error: "We couldn't extract enough text from that URL. Please check it's a public job posting." },
        { status: 422 }
      );
    }
    return NextResponse.json({ text });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message.includes('HTTP')) {
      return NextResponse.json(
        { error: "We couldn't fetch that URL. Please check it's publicly accessible." },
        { status: 422 }
      );
    }
    if (message.includes('timeout') || message.includes('abort')) {
      return NextResponse.json(
        { error: 'The URL took too long to respond. Please try again.' },
        { status: 422 }
      );
    }
    return NextResponse.json(
      { error: "We couldn't fetch that URL. Please check it's publicly accessible." },
      { status: 422 }
    );
  }
}
