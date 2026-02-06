import { extractText } from 'unpdf';
import type { ExtractedBodyComposition, ConfidenceLevel } from '@/types/report';

/**
 * Extract text content from a PDF buffer
 * @param buffer PDF file as Buffer
 * @returns Extracted text as string
 * @throws Error if PDF is invalid or cannot be parsed
 */
export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    const data = new Uint8Array(buffer);
    const { text } = await extractText(data);
    // unpdf returns text as string[] or string, normalize to string
    return Array.isArray(text) ? text.join('\n') : text;
  } catch (error) {
    throw new Error(`Failed to extract text from PDF: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Extract body composition data from text using regex patterns
 * Handles both French and English labels
 * @param text Raw text extracted from PDF
 * @returns ExtractedBodyComposition with nullable fields and confidence levels
 */
export function extractBodyCompositionFromText(text: string): ExtractedBodyComposition {
  const confidence: Record<string, ConfidenceLevel> = {};

  // Age patterns: "27 ans", "Age: 27", "age 27 ans"
  const agePatterns = [
    /(\d{1,3})\s*ans/i,
    /age\s*:?\s*(\d{1,3})/i,
  ];
  const age = extractNumber(text, agePatterns);
  confidence.age = age !== null ? 'high' : 'low';

  // Height patterns: "163 cm", "Taille: 163", "163.0 cm"
  const heightPatterns = [
    /(\d{2,3}(?:\.\d+)?)\s*cm/i,
    /taille\s*:?\s*(\d{2,3}(?:\.\d+)?)/i,
  ];
  const height = extractNumber(text, heightPatterns);
  confidence.height = height !== null ? 'high' : 'low';

  // Weight patterns: "73.80 kg", "Poids: 73.8", "73.8 kg"
  const weightPatterns = [
    /(\d{2,3}(?:\.\d+)?)\s*kg/i,
    /poids\s*:?\s*(\d{2,3}(?:\.\d+)?)/i,
  ];
  const weight = extractNumber(text, weightPatterns);
  confidence.weight = weight !== null ? 'high' : 'low';

  // Body fat patterns: "32.5%", "Masse grasse: 32.5", "Body fat: 25.0%", "MG: 32.5%"
  const bodyFatPatterns = [
    /masse\s+grasse\s*:?\s*(\d{1,2}(?:\.\d+)?)\s*%?/i,
    /body\s+fat\s*:?\s*(\d{1,2}(?:\.\d+)?)\s*%?/i,
    /MG\s*:?\s*(\d{1,2}(?:\.\d+)?)\s*%?/i,
  ];
  const bodyFatPercentage = extractNumber(text, bodyFatPatterns);
  confidence.bodyFatPercentage = bodyFatPercentage !== null ? 'high' : 'low';

  // Muscle mass patterns: "Masse musculaire: 28.5 kg", "Muscle mass: 30 kg", "28.5 kg" near muscle keyword
  const muscleMassPatterns = [
    /masse\s+musculaire\s*:?\s*(\d{1,3}(?:\.\d+)?)\s*kg/i,
    /muscle\s+mass\s*:?\s*(\d{1,3}(?:\.\d+)?)\s*kg/i,
    /masse\s+maigre\s*:?\s*(\d{1,3}(?:\.\d+)?)\s*kg/i,
  ];
  const muscleMass = extractNumber(text, muscleMassPatterns);
  confidence.muscleMass = muscleMass !== null ? 'high' : 'low';

  // BMR patterns: "Metabolisme de base: 1450 kcal", "BMR: 1450", "1450 kcal" near metabolism keyword
  const bmrPatterns = [
    /metabolisme\s+(?:de\s+)?base\s*:?\s*(\d{3,4})\s*kcal/i,
    /métabolisme\s+basal\s*:?\s*(\d{3,4})\s*kcal/i,
    /BMR\s*:?\s*(\d{3,4})/i,
  ];
  const bmr = extractNumber(text, bmrPatterns);
  confidence.bmr = bmr !== null ? 'high' : 'low';

  return {
    age,
    height,
    weight,
    bodyFatPercentage,
    muscleMass,
    bmr,
    confidence,
  };
}

/**
 * Helper function to extract a number using multiple regex patterns
 * Returns the first match found or null if no match
 */
function extractNumber(text: string, patterns: RegExp[]): number | null {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const num = parseFloat(match[1]);
      if (!isNaN(num)) {
        return num;
      }
    }
  }
  return null;
}
