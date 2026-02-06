import Anthropic from '@anthropic-ai/sdk';
import { buildReportPrompt } from './prompt';
import type { GenerationRequest, ComprehensiveReport } from '@/types/report';

export async function generateComprehensiveReport(
  request: GenerationRequest
): Promise<ComprehensiveReport> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error('ANTHROPIC_API_KEY is not configured');
  }

  const client = new Anthropic({ apiKey });
  const prompt = buildReportPrompt(request);

  const message = await client.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 8192,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  // Extract text content from response
  const textBlock = message.content.find((block) => block.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('No text response from Claude API');
  }

  let jsonText = textBlock.text.trim();

  // Strip markdown code fences if present
  if (jsonText.startsWith('```')) {
    jsonText = jsonText.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '');
  }

  try {
    const report: ComprehensiveReport = JSON.parse(jsonText);
    return report;
  } catch {
    console.error('Failed to parse Claude response as JSON:', jsonText.substring(0, 500));
    throw new Error('Failed to parse AI response. The model did not return valid JSON.');
  }
}
