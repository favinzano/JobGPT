import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { runPrompt, AnthropicError } from "@/lib/anthropic";

export async function POST(request: NextRequest) {
  // Auth check
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Parse body
  let body: { system?: string; user?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { system, user: userMessage } = body;

  if (!userMessage) {
    return NextResponse.json(
      { error: "Missing required field: user" },
      { status: 400 }
    );
  }

  try {
    const result = await runPrompt(system ?? "", userMessage);
    return NextResponse.json({ result });
  } catch (err) {
    if (err instanceof AnthropicError) {
      return NextResponse.json(
        { error: err.message },
        { status: 502 }
      );
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
