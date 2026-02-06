import { z } from 'zod';
import { calculateBMR } from './bmr';
import { ActivityLevelSchema } from '../validation/schemas';

/**
 * Activity multipliers for TDEE calculation
 * Based on standard activity level definitions
 */
export const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,      // Little or no exercise
  light: 1.375,        // Exercise 1-3 times/week
  moderate: 1.55,      // Exercise 4-5 times/week
  active: 1.725,       // Daily exercise or intense exercise 3-4 times/week
  very_active: 1.9,    // Intense exercise 6-7 times/week
} as const;

/**
 * Input validation schema for TDEE calculation
 */
const TDEEInputSchema = z.object({
  weight: z.number().positive(),
  height: z.number().positive(),
  age: z.number().int().positive(),
  sex: z.enum(['male', 'female']),
  activityLevel: ActivityLevelSchema,
});

type TDEEInput = z.infer<typeof TDEEInputSchema>;

/**
 * Calculate Total Daily Energy Expenditure
 *
 * TDEE = BMR × Activity Multiplier
 *
 * @param input - Patient data including activity level
 * @returns TDEE in kcal/day (rounded to nearest whole number)
 */
export function calculateTDEE(input: TDEEInput): number {
  // Validate input
  const validated = TDEEInputSchema.parse(input);

  // Calculate BMR
  const bmr = calculateBMR({
    weight: validated.weight,
    height: validated.height,
    age: validated.age,
    sex: validated.sex,
  });

  // Apply activity multiplier
  const multiplier = ACTIVITY_MULTIPLIERS[validated.activityLevel];
  const tdee = bmr * multiplier;

  // Round to nearest whole number
  return Math.round(tdee);
}
