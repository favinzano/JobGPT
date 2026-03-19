import { NextResponse } from 'next/server';
import { getSupabaseServiceClient } from '@/lib/supabase/server';
import { sendWelcomeEmail } from '@/lib/resend';
import type { AtsResult } from '@/types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  let body: { email?: string; scan_id?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const { email, scan_id } = body;

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  if (!scan_id || !UUID_REGEX.test(scan_id)) {
    return NextResponse.json({ error: 'Invalid scan ID.' }, { status: 400 });
  }

  const supabase = getSupabaseServiceClient();

  // Fetch scan to get result data for the welcome email
  const { data: scan } = await supabase
    .from('scans')
    .select('id, score, ats_type, result_json, email')
    .eq('id', scan_id)
    .single();

  if (!scan) {
    return NextResponse.json({ error: 'Scan not found.' }, { status: 404 });
  }

  // Idempotent guard: if email already captured, treat as success
  if (scan.email) {
    return NextResponse.json({ success: true });
  }

  // Update the scan with the email
  const { error: updateError } = await supabase
    .from('scans')
    .update({ email })
    .eq('id', scan_id)
    .is('email', null); // Extra guard against race conditions

  if (updateError) {
    console.error('Email update error:', updateError);
    return NextResponse.json({ error: 'Failed to save email. Please try again.' }, { status: 500 });
  }

  // Send welcome email (non-blocking failure - don't fail the request if email fails)
  try {
    const result = scan.result_json as AtsResult;
    await sendWelcomeEmail({
      email,
      score: scan.score,
      atsType: scan.ats_type,
      topKeywords: result.missing_keywords,
      scanId: scan_id,
    });
  } catch (err) {
    console.error('Welcome email error:', err);
    // Don't fail - the email gate should still unlock
  }

  return NextResponse.json({ success: true });
}
