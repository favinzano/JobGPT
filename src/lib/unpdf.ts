export async function parsePdf(buffer: ArrayBuffer): Promise<string> {
  const { extractText } = await import('unpdf');

  const { text } = await extractText(new Uint8Array(buffer), {
    mergePages: true,
  });

  if (!text || text.trim().length < 50) {
    throw new Error(
      'Could not extract text from PDF. Is this a scanned image PDF?'
    );
  }

  // Truncate to 12000 chars - resumes are rarely longer
  return text.slice(0, 12_000);
}
