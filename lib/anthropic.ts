import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-4-5";
const TEMPERATURE = 0.1;

export class AnthropicError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown
  ) {
    super(message);
    this.name = "AnthropicError";
  }
}

/**
 * Runs a prompt against Claude and returns the text response.
 * @param systemPrompt - The system-level instructions
 * @param userMessage  - The user's message
 */
export async function runPrompt(
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  try {
    const message = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 4096,
      temperature: TEMPERATURE,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new AnthropicError("Unexpected response type from Anthropic API");
    }

    return content.text;
  } catch (err) {
    if (err instanceof AnthropicError) throw err;
    throw new AnthropicError("Failed to call Anthropic API", err);
  }
}

export default anthropic;
