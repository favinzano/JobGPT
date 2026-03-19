import { Resend } from 'resend';
import type { AtsKeyword } from '@/types';

function getResendClient() {
  return new Resend(process.env.RESEND_API_KEY || 'placeholder');
}

function buildWelcomeEmailHtml(params: {
  score: number;
  atsType: string;
  topKeywords: AtsKeyword[];
  scanId: string;
}): string {
  const { score, atsType, topKeywords, scanId } = params;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://jobgpt.app';
  const scoreColor = score >= 70 ? '#22c55e' : score >= 50 ? '#f59e0b' : '#ef4444';

  const keywordsHtml = topKeywords
    .slice(0, 3)
    .map(
      (kw) => `
    <tr>
      <td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">
        <strong style="color: #111827;">${kw.keyword}</strong>
        <p style="color: #6b7280; font-size: 14px; margin: 4px 0 0;">${kw.context}</p>
      </td>
    </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f9fafb; margin: 0; padding: 20px;">
  <div style="max-width: 560px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="background: #1e293b; padding: 32px 40px;">
      <h1 style="color: white; margin: 0; font-size: 24px;">Your ATS Score is In</h1>
    </div>
    <div style="padding: 40px;">
      <div style="text-align: center; margin-bottom: 32px;">
        <div style="font-size: 72px; font-weight: 700; color: ${scoreColor};">${score}</div>
        <div style="color: #6b7280; font-size: 16px;">out of 100 · Detected ATS: ${atsType}</div>
      </div>
      <h2 style="font-size: 18px; color: #111827; margin-bottom: 16px;">Top keywords you're missing:</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tbody>${keywordsHtml}</tbody>
      </table>
      <div style="margin-top: 32px; text-align: center;">
        <a href="${appUrl}/results?id=${scanId}" style="display: inline-block; background: #6366f1; color: white; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 600;">View Full Report + Fix Your Resume</a>
      </div>
      <p style="color: #9ca3af; font-size: 13px; margin-top: 32px; text-align: center;">
        You're receiving this because you scanned your resume on JobGPT.<br>
        <a href="${appUrl}" style="color: #6366f1;">JobGPT</a>
      </p>
    </div>
  </div>
</body>
</html>`;
}

export async function sendWelcomeEmail(params: {
  email: string;
  score: number;
  atsType: string;
  topKeywords: AtsKeyword[];
  scanId: string;
}): Promise<void> {
  const { email, score, atsType, topKeywords, scanId } = params;

  const resend = getResendClient();

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: email,
    subject: `Your ATS Score: ${score}/100 — Here's how to improve`,
    html: buildWelcomeEmailHtml({ score, atsType, topKeywords, scanId }),
  });

  // Add to audience for drip sequence (Day 3 + Day 7 sent as Resend broadcasts)
  if (process.env.RESEND_AUDIENCE_ID) {
    await resend.contacts.create({
      email,
      audienceId: process.env.RESEND_AUDIENCE_ID,
      unsubscribed: false,
    });
  }
}
