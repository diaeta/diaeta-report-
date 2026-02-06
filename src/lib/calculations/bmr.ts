import { z } from 'zod';

/**
 * Input validation schema for BMR calculation
 */
const BMRInputSchema = z.object({
  weight: z.number().positive('Weight must be positive'),
  height: z.number().positive('Height must be positive'),
  age: z.number().int().positive('Age must be positive'),
  sex: z.enum(['male', 'female']),
});

type BMRInput = z.infer<typeof BMRInputSchema>;

/**
 * Calculate Basal Metabolic Rate using the Mifflin-St Jeor equation
 *
 * Reference: Mifflin et al. (1990) - More accurate than Harris-Benedict
 *
 * Formula:
 * - Men: (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5
 * - Women: (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
 *
 * @param input - Patient data (weight in kg, height in cm, age in years, sex)
 * @returns BMR in kcal/day
 */
export function calculateBMR(input: BMRInput): number {
  // Validate input
  const validated = BMRInputSchema.parse(input);

  const { weight, height, age, sex } = validated;

  // Base calculation (same for both sexes)
  const base = (10 * weight) + (6.25 * height) - (5 * age);

  // Apply sex-specific adjustment
  const bmr = sex === 'male' ? base + 5 : base - 161;

  return bmr;
}
