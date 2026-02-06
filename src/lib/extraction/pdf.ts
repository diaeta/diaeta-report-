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
 * Handles both French and English labels, multiline formats,
 * and comma thousands separators (e.g., "1,421 kcal")
 * @param text Raw text extracted from PDF
 * @returns ExtractedBodyComposition with nullable fields and confidence levels
 */
export function extractBodyCompositionFromText(text: string): ExtractedBodyComposition {
  const confidence: Record<string, ConfidenceLevel> = {};

  // Normalize text: collapse newlines into spaces for multiline matching
  const normalized = text.replace(/\n/g, ' ').replace(/\s+/g, ' ');

  // Age patterns: "27 ans", "Age: 27", "age 27 ans"
  const agePatterns = [
    /(\d{1,3})\s*ans/i,
    /age\s*:?\s*(\d{1,3})/i,
  ];
  const age = extractNumber(normalized, agePatterns);
  confidence.age = age !== null ? 'high' : 'low';

  // Height patterns: "163 cm", "Taille: 163", "163.0 cm"
  const heightPatterns = [
    /(\d{2,3}(?:\.\d+)?)\s*cm/i,
    /taille\s*:?\s*(\d{2,3}(?:\.\d+)?)/i,
  ];
  const height = extractNumber(normalized, heightPatterns);
  confidence.height = height !== null ? 'high' : 'low';

  // Weight patterns: "73.80 kg", "Poids: 73.8", "73.8 kg"
  // Use specific context to avoid matching muscle mass "kg" values
  const weightPatterns = [
    /(\d{2,3}(?:\.\d+)?)\s*kg\s*-\s*mesure/i,
    /poids\s*:?\s*(\d{2,3}(?:\.\d+)?)/i,
    /\d+\s*-\s*\d+\s*ans\s*-\s*\d+(?:\.\d+)?\s*cm\s*-\s*(\d{2,3}(?:\.\d+)?)\s*kg/i,
  ];
  const weight = extractNumber(text, weightPatterns);
  confidence.weight = weight !== null ? 'high' : 'low';

  // Body fat patterns: "Masse grasse brute 30.28 %", "Masse grasse: 32.5%", "Masse grasse: 32.5", "Body fat: 25.0%", "MG: 32.5%"
  const bodyFatPatterns = [
    /masse\s+grasse\s+brute\s+(\d{1,2}(?:\.\d+)?)\s*%/i,
    /masse\s+grasse\s*:?\s*(\d{1,2}(?:\.\d+)?)\s*%?/i,
    /body\s+fat\s*:?\s*(\d{1,2}(?:\.\d+)?)\s*%?/i,
    /MG\s*:?\s*(\d{1,2}(?:\.\d+)?)\s*%/i,
  ];
  const bodyFatPercentage = extractNumber(normalized, bodyFatPatterns);
  confidence.bodyFatPercentage = bodyFatPercentage !== null ? 'high' : 'low';

  // Muscle mass patterns: "MASSE MUSCULAIRE SQUELETTIQUE Valeur Calculée 22.22 kg"
  // Also: "Masse musculaire: 28.5 kg", "Muscle mass: 30 kg"
  const muscleMassPatterns = [
    /masse\s+musculaire\s+squelettique\s+valeur\s+calcul[ée]+\s+(\d{1,3}(?:\.\d+)?)\s*kg/i,
    /masse\s+musculaire\s*:?\s*(\d{1,3}(?:\.\d+)?)\s*kg/i,
    /muscle\s+mass\s*:?\s*(\d{1,3}(?:\.\d+)?)\s*kg/i,
    /masse\s+maigre\s*:?\s*(\d{1,3}(?:\.\d+)?)\s*kg/i,
  ];
  const muscleMass = extractNumber(normalized, muscleMassPatterns);
  confidence.muscleMass = muscleMass !== null ? 'high' : 'low';

  // BMR patterns: "MÉTABOLISME DE BASE Valeur Calculée 1,421 kcal"
  // Also: "Metabolisme de base: 1450 kcal", "BMR: 1450"
  // Handle comma thousands separator (1,421 -> 1421)
  const bmrPatterns = [
    /m[ée]tabolisme\s+(?:de\s+)?base\s+valeur\s+calcul[ée]+\s+([\d,]+)\s*kcal/i,
    /m[ée]tabolisme\s+(?:de\s+)?base\s*:?\s*([\d,]+)\s*kcal/i,
    /m[ée]tabolisme\s+basal\s*:?\s*([\d,]+)\s*kcal/i,
    /BMR\s*:?\s*([\d,]+)/i,
  ];
  const bmr = extractNumberWithComma(normalized, bmrPatterns);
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

/**
 * Helper to extract numbers that may use comma as thousands separator
 * e.g., "1,421" -> 1421
 */
function extractNumberWithComma(text: string, patterns: RegExp[]): number | null {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const cleaned = match[1].replace(/,/g, '');
      const num = parseFloat(cleaned);
      if (!isNaN(num)) {
        return num;
      }
    }
  }
  return null;
}
