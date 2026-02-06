'use server';

import { z } from 'zod';
import { extractPatientNotes } from '@/lib/extraction/ai';
import type { ExtractedPatientNotes } from '@/types/report';

// Input validation schema
const NotesInputSchema = z.object({
  notes: z.string().min(10, 'Notes must be at least 10 characters').max(5000, 'Notes must be under 5000 characters'),
});

type ExtractionResult = {
  error: string | null;
  data: ExtractedPatientNotes | null;
};

/**
 * Server action to extract structured data from patient notes using AI
 * Accepts FormData from form submissions
 */
export async function extractNotesAction(formData: FormData): Promise<ExtractionResult> {
  try {
    // Extract notes from FormData
    const notes = formData.get('notes');

    // Validate input
    const validation = NotesInputSchema.safeParse({ notes });

    if (!validation.success) {
      const errorMessage = validation.error.errors[0]?.message || 'Invalid input';
      return { error: errorMessage, data: null };
    }

    // Call AI extraction
    const data = await extractPatientNotes(validation.data.notes);

    return { error: null, data };
  } catch (error: unknown) {
    console.error('AI extraction error:', error);

    // Handle missing API key specifically
    if (error instanceof Error && error.message?.includes('ANTHROPIC_API_KEY')) {
      return {
        error: 'Anthropic API key not configured. Please enter data manually.',
        data: null
      };
    }

    // Generic error message for other failures
    return {
      error: 'AI extraction failed. Please try again or enter data manually.',
      data: null
    };
  }
}

/**
 * Server action to extract structured data from patient notes using AI
 * Accepts string directly for programmatic calls
 */
export async function extractNotesFromText(notes: string): Promise<ExtractionResult> {
  try {
    // Validate input
    const validation = NotesInputSchema.safeParse({ notes });

    if (!validation.success) {
      const errorMessage = validation.error.errors[0]?.message || 'Invalid input';
      return { error: errorMessage, data: null };
    }

    // Call AI extraction
    const data = await extractPatientNotes(validation.data.notes);

    return { error: null, data };
  } catch (error: unknown) {
    console.error('AI extraction error:', error);

    // Handle missing API key specifically
    if (error instanceof Error && error.message?.includes('ANTHROPIC_API_KEY')) {
      return {
        error: 'Anthropic API key not configured. Please enter data manually.',
        data: null
      };
    }

    // Generic error message for other failures
    return {
      error: 'AI extraction failed. Please try again or enter data manually.',
      data: null
    };
  }
}
