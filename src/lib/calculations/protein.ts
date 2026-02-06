import { z } from 'zod';

/**
 * Protein requirements based on activity level and goal
 * Evidence-based ratios from Morton et al. 2018
 *
 * Reference: Morton RW, Murphy KT, McKellar SR, et al.
 * "A systematic review, meta-analysis and meta-regression of the effect of protein
 * supplementation on resistance training-induced gains in muscle mass and strength
 * in healthy adults." Br J Sports Med. 2018;52(6):376-384.
 */
export const PROTEIN_RATIOS = {
  maintenance: {
    sedentary: 0.8,   // RDA baseline
    active: 1.2,      // Regular exercise
    athlete: 1.6,     // High training volume
  },
  muscle_gain: {
    sedentary: 1.6,   // Minimum for hypertrophy
    active: 1.8,      // Optimal for active individuals
    athlete: 2.2,     // Maximum benefit for athletes
  },
  fat_loss: {
    sedentary: 1.6,   // Preserve muscle during deficit
    active: 2.0,      // Active individuals in deficit
    athlete: 2.4,     // Athletes in deficit (muscle preservation)
  },
} as const;

/**
 * Input validation schema for protein calculation
 */
const ProteinInputSchema = z.object({
  weight: z.number().positive('Weight must be positive'),
  goal: z.enum(['maintenance', 'muscle_gain', 'fat_loss']),
  activityLevel: z.enum(['sedentary', 'active', 'athlete']),
});

type ProteinInput = z.infer<typeof ProteinInputSchema>;

/**
 * Result of protein requirement calculation
 */
export interface ProteinRequirement {
  grams: number;
  ratioUsed: number;
  range: {
    min: number;
    max: number;
  };
  evidenceSource: string;
}

/**
 * Calculate protein requirement based on goal and activity level
 *
 * Returns protein target in grams with ±10% flexibility range
 *
 * @param input - Weight, goal, and activity level
 * @returns Protein requirement with range and evidence source
 */
export function calculateProteinRequirement(input: ProteinInput): ProteinRequirement {
  // Validate input
  const validated = ProteinInputSchema.parse(input);

  const { weight, goal, activityLevel } = validated;

  // Get appropriate ratio
  const ratio = PROTEIN_RATIOS[goal][activityLevel];

  // Calculate protein requirement
  const grams = weight * ratio;

  // Calculate ±10% range
  const rangeMin = grams * 0.9;
  const rangeMax = grams * 1.1;

  return {
    grams,
    ratioUsed: ratio,
    range: {
      min: rangeMin,
      max: rangeMax,
    },
    evidenceSource: 'Morton RW, et al. Br J Sports Med. 2018;52(6):376-384',
  };
}
