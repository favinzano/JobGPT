import { NextResponse } from 'next/server';
import { parsePdf } from '@/lib/unpdf';
import { analyzeResume } from '@/lib/anthropic';
import { getSupabaseServiceClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

function isPdf(buffer: ArrayBuffer): boolean {
  const bytes = new Uint8Array(buffer.slice(0, 4));
  return (
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46    // F
  );
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const resumeFile = formData.get('resume') as File | null;
  const jdUrl = formData.get('jd_url') as string | null;
  const jdText = formData.get('jd_text') as string | null;

  // Validate inputs
  if (!resumeFile) {
    return NextResponse.json({ error: 'Resume file is required' }, { status: 400 });
  }
  if (!jdUrl || !jdText) {
    return NextResponse.json({ error: 'Job description URL and text are required' }, { status: 400 });
  }

  if (resumeFile.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: 'Resume is too large. Please use a PDF under 5MB.' },
      { status: 400 }
    );
  }

  const resumeBuffer = await resumeFile.arrayBuffer();

  if (!isPdf(resumeBuffer)) {
    return NextResponse.json(
      { error: "That file doesn't look like a PDF. Please upload a PDF resume." },
      { status: 400 }
    );
  }

  // Parse PDF and prepare Claude call in parallel
  let resumeText: string;
  try {
    resumeText = await parsePdf(resumeBuffer);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'PDF parsing failed';
    return NextResponse.json({ error: message }, { status: 422 });
  }

  // Call Claude for ATS analysis
  let result;
  try {
    result = await analyzeResume({ resumeText, jdText, jdUrl });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Analysis failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }

  // Upload resume to Supabase Storage
  const supabase = getSupabaseServiceClient();
  const fileExt = resumeFile.name.split('.').pop() || 'pdf';
  const filePath = `anon/${crypto.randomUUID()}.${fileExt}`;

  const { error: uploadError } = await supabase.storage
    .from('resumes')
    .upload(filePath, resumeBuffer, {
      contentType: 'application/pdf',
      upsert: false,
    });

  if (uploadError) {
    console.error('Storage upload error:', uploadError);
    // Don't fail the whole request if storage fails - the scan result is still valid
  }

  // Save scan record
  const { data: scan, error: dbError } = await supabase
    .from('scans')
    .insert({
      resume_url: uploadError ? null : filePath,
      jd_url: jdUrl,
      ats_type: result.ats_type,
      score: result.score,
      result_json: result,
    })
    .select('id')
    .single();

  if (dbError || !scan) {
    console.error('DB insert error:', dbError);
    return NextResponse.json(
      { error: "Couldn't save your results. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ scan_id: scan.id, result });
}
