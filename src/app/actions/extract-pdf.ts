'use server';

import { z } from 'zod';
import { extractTextFromPDF, extractBodyCompositionFromText } from '@/lib/extraction/pdf';
import { ExtractedBodyCompositionSchema } from '@/lib/validation/schemas';
import type { ExtractedBodyComposition } from '@/types/report';

// Server action result type
type ActionResult<T> =
  | { error: null; data: T }
  | { error: string; data: null };

// File validation schema
const FileValidationSchema = z.object({
  name: z.string(),
  size: z.number().max(5 * 1024 * 1024, 'File size must be under 5MB'),
  type: z.string().refine(
    (type) => type === 'application/pdf',
    { message: 'File must be a PDF' }
  ),
});

/**
 * Server action to extract body composition data from uploaded PDF
 * @param formData FormData containing the PDF file under 'file' key
 * @returns ActionResult with extracted data or error message
 */
export async function extractPDFAction(
  formData: FormData
): Promise<ActionResult<ExtractedBodyComposition>> {
  try {
    // Get file from FormData
    const file = formData.get('file');

    if (!file || !(file instanceof File)) {
      return {
        error: 'No file provided or invalid file',
        data: null,
      };
    }

    // Validate file metadata
    const fileValidation = FileValidationSchema.safeParse({
      name: file.name,
      size: file.size,
      type: file.type,
    });

    if (!fileValidation.success) {
      return {
        error: fileValidation.error.errors[0]?.message || 'Invalid file',
        data: null,
      };
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Extract text from PDF
    let text: string;
    try {
      text = await extractTextFromPDF(buffer);
    } catch (error) {
      return {
        error: `Failed to read PDF: ${error instanceof Error ? error.message : 'Unknown error'}`,
        data: null,
      };
    }

    // Parse body composition from text
    const extracted = extractBodyCompositionFromText(text);

    // Validate extracted data
    const validation = ExtractedBodyCompositionSchema.safeParse(extracted);

    if (!validation.success) {
      return {
        error: `Invalid extracted data: ${validation.error.errors[0]?.message || 'Unknown error'}`,
        data: null,
      };
    }

    return {
      error: null,
      data: validation.data,
    };

  } catch (error) {
    return {
      error: `Unexpected error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      data: null,
    };
  }
}
