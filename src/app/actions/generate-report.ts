'use server';

import { generateComprehensiveReport } from '@/lib/generation/report';
import type { GenerationRequest, ComprehensiveReport } from '@/types/report';

export async function generateReportAction(
  request: GenerationRequest
): Promise<{ success: true; report: ComprehensiveReport } | { success: false; error: string }> {
  try {
    const report = await generateComprehensiveReport(request);
    return { success: true, report };
  } catch (error) {
    console.error('Report generation error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error during report generation';
    return { success: false, error: message };
  }
}
