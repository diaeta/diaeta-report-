import OpenAI from 'openai';
import { zodResponseFormat } from 'openai/helpers/zod';
import { z } from 'zod';
import type { ExtractedPatientNotes } from '@/types/report';

// Define the extraction schema with Zod
const PatientNotesSchema = z.object({
  allergies: z.array(z.string()).describe('Food allergies mentioned'),
  foodPreferences: z.array(z.string()).describe('Foods the patient likes or prefers'),
  foodDislikes: z.array(z.string()).describe('Foods the patient dislikes or avoids'),
  culturalBackground: z.string().nullable().describe('Cultural or ethnic dietary background'),
  healthConditions: z.array(z.string()).describe('Relevant health conditions mentioned'),
  otherNotes: z.string().nullable().describe('Any other relevant dietary information'),
  confidence: z.enum(['high', 'medium', 'low']).describe('Self-assessed confidence in extraction accuracy: high if notes are clear and detailed, medium if some ambiguity, low if very brief or unclear'),
});

const SYSTEM_PROMPT = `You are a dietitian's assistant. Extract structured patient data from clinical notes. Only include information explicitly mentioned in the notes. If the notes are in French, still extract the data but keep the extracted values in the original language. Rate your confidence: high if the notes are clear and detailed, medium if some information might be ambiguous, low if the notes are very brief or unclear.`;

// Retry wrapper with exponential backoff
async function extractWithRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error as Error;

      // Check if error is retryable
      const statusCode = (error as { status?: number; response?: { status?: number } })?.status || (error as { status?: number; response?: { status?: number } })?.response?.status;
      const isRateLimitError = statusCode === 429;
      const isServerError = statusCode && statusCode >= 500 && statusCode < 600;

      // Don't retry on client errors (except rate limit)
      if (!isRateLimitError && !isServerError) {
        throw error;
      }

      // If this is the last attempt, throw
      if (attempt === maxRetries - 1) {
        throw error;
      }

      // Calculate exponential backoff: 1s, 2s, 4s
      const delayMs = Math.pow(2, attempt) * 1000;
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }

  throw lastError || new Error('Extraction failed after retries');
}

/**
 * Extract structured patient data from free text notes using OpenAI
 * @param notes - Free text patient notes
 * @returns Structured patient data with confidence level
 */
export async function extractPatientNotes(notes: string): Promise<ExtractedPatientNotes> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable is not set');
  }

  const openai = new OpenAI({ apiKey });

  return extractWithRetry(async () => {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: notes }
      ],
      response_format: zodResponseFormat(PatientNotesSchema, 'patient_notes'),
    });

    const result = completion.choices[0]?.message?.content;

    if (!result) {
      throw new Error('No response from OpenAI');
    }

    // Parse the JSON response
    const parsed = JSON.parse(result);
    return PatientNotesSchema.parse(parsed);
  });
}

export { extractWithRetry };
