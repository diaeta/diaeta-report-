/**
 * Body fat percentage ranges
 * Based on ACE (American Council on Exercise) and InBody standards
 */
export const BODY_FAT_RANGES = {
  male: {
    essential: { min: 2, max: 5 },
    athlete: { min: 6, max: 13 },
    fitness: { min: 14, max: 17 },
    average: { min: 18, max: 24 },
    obese: { min: 25, max: 100 },
  },
  female: {
    essential: { min: 10, max: 13 },
    athlete: { min: 14, max: 20 },
    fitness: { min: 21, max: 24 },
    average: { min: 25, max: 31 },
    obese: { min: 32, max: 100 },
  },
} as const;

type BodyFatCategory = 'essential' | 'athlete' | 'fitness' | 'average' | 'obese';

/**
 * Body fat analysis result
 */
export interface BodyFatAnalysis {
  category: BodyFatCategory;
  healthyRange: {
    min: number;
    max: number;
  };
}

/**
 * Analyze body fat percentage and categorize
 *
 * @param bodyFatPercentage - Body fat percentage (0-100)
 * @param sex - Biological sex for category determination
 * @returns Analysis with category and healthy range
 */
export function analyzeBodyFat(
  bodyFatPercentage: number,
  sex: 'male' | 'female'
): BodyFatAnalysis {
  const ranges = BODY_FAT_RANGES[sex];

  // Determine category
  let category: BodyFatCategory;
  if (bodyFatPercentage <= ranges.essential.max) {
    category = 'essential';
  } else if (bodyFatPercentage <= ranges.athlete.max) {
    category = 'athlete';
  } else if (bodyFatPercentage <= ranges.fitness.max) {
    category = 'fitness';
  } else if (bodyFatPercentage <= ranges.average.max) {
    category = 'average';
  } else {
    category = 'obese';
  }

  // Healthy range is the "average" category
  const healthyRange = ranges.average;

  return {
    category,
    healthyRange,
  };
}

/**
 * Format body fat percentage with measurement error range
 *
 * IMPORTANT: Body fat measurements have inherent error (typically ±3%)
 * Display as range to reflect measurement uncertainty
 *
 * @param bodyFatPercentage - Measured body fat percentage
 * @param measurementError - Error margin (default: 3%)
 * @returns Formatted string like "22.0-28.0%"
 */
export function formatBodyFatWithError(
  bodyFatPercentage: number,
  measurementError: number = 3
): string {
  // Calculate range
  const min = Math.max(0, bodyFatPercentage - measurementError);
  const max = bodyFatPercentage + measurementError;

  // Format with 1 decimal place
  return `${min.toFixed(1)}-${max.toFixed(1)}%`;
}
