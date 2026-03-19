import Anthropic from '@anthropic-ai/sdk';
import { z } from 'zod';
import type { AtsResult } from '@/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const AtsKeywordSchema = z.object({
  keyword: z.string(),
  context: z.string(),
  priority: z.enum(['high', 'medium', 'low']),
});

const AtsSuggestionSchema = z.object({
  title: z.string(),
  detail: z.string(),
});

const AtsResultSchema = z.object({
  score: z.number().int().min(0).max(100),
  ats_type: z.enum(['Greenhouse', 'Lever', 'Workday', 'iCIMS', 'Taleo', 'Other']),
  ats_type_confidence: z.enum(['high', 'medium', 'low']),
  score_rationale: z.string(),
  missing_keywords: z.array(AtsKeywordSchema).length(5),
  suggestions: z.array(AtsSuggestionSchema).length(3),
});

const SYSTEM_PROMPT = `You are an expert ATS (Applicant Tracking System) analyst. Your job is to compare a resume against a job description and return a precise, structured JSON analysis.

You must return ONLY valid JSON matching the schema provided. No markdown, no explanation outside the JSON.

Scoring rubric:
- 90-100: Exceptional match. Keywords, experience level, and format all align.
- 70-89: Strong match with minor gaps.
- 50-69: Moderate match. Key skills or experience missing.
- 30-49: Weak match. Significant gaps.
- 0-29: Poor match. Fundamental misalignment.

ATS type detection: Examine the job description URL and any system-specific language to infer which ATS platform likely parsed this resume. Common signals: Greenhouse uses /jobs/ paths and gh.io links; Lever uses lever.co; Workday uses myworkdayjobs.com; iCIMS uses icims.com; Taleo uses taleo.net.`;

export async function analyzeResume(params: {
  resumeText: string;
  jdText: string;
  jdUrl: string;
}): Promise<AtsResult> {
  const { resumeText, jdText, jdUrl } = params;

  const userMessage = `Analyze this resume against this job description.

JOB DESCRIPTION URL: ${jdUrl}

JOB DESCRIPTION TEXT:
${jdText}

RESUME TEXT:
${resumeText}

Return JSON in exactly this schema:
{
  "score": <integer 0-100>,
  "ats_type": <"Greenhouse"|"Lever"|"Workday"|"iCIMS"|"Taleo"|"Other">,
  "ats_type_confidence": <"high"|"medium"|"low">,
  "score_rationale": <string, 1-2 sentences explaining the score>,
  "missing_keywords": [
    {
      "keyword": <string>,
      "context": <string, why this keyword matters for this specific role>,
      "priority": <"high"|"medium"|"low">
    }
  ],
  "suggestions": [
    {
      "title": <string, short action title>,
      "detail": <string, specific actionable advice>
    }
  ]
}

Rules:
- missing_keywords must contain EXACTLY 5 items, ordered high to low priority
- suggestions must contain EXACTLY 3 items
- score_rationale must reference specific evidence from the resume and JD
- Keywords should be exact phrases an ATS would search for, not generic advice`;

  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 1024,
    temperature: 0,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userMessage }],
  });

  const rawText = response.content[0].type === 'text' ? response.content[0].text : '';

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('ATS analysis returned invalid JSON. Please try again.');
  }

  const validated = AtsResultSchema.safeParse(parsed);
  if (!validated.success) {
    throw new Error('ATS analysis returned unexpected format. Please try again.');
  }

  return validated.data;
}
