import { z } from 'zod';

// Patient data validation
export const PatientDataSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  age: z.number().int().min(18, 'Must be 18+').max(120),
  sex: z.enum(['male', 'female']),
  height: z.number().min(100, 'Height must be at least 100cm').max(250),
  weight: z.number().min(30, 'Weight must be at least 30kg').max(300),
});

// Body composition validation
export const BodyCompositionSchema = z.object({
  bodyFatPercentage: z.number().min(2).max(60),
  muscleMass: z.number().min(10).max(100),
  bmr: z.number().min(800).max(4000),
  measurementMethod: z.enum(['bioimpedance', 'dexa', 'formula', 'other']),
  measurementError: z.number().min(0).max(10).default(3),
});

// Activity level enum
export const ActivityLevelSchema = z.enum([
  'sedentary',
  'light',
  'moderate',
  'active',
  'very_active',
]);

// Nutrition goal enum
export const NutritionGoalSchema = z.enum([
  'maintenance',
  'muscle_gain',
  'fat_loss',
]);

// TDEE calculation input
export const TDEEInputSchema = z.object({
  weight: z.number().positive(),
  height: z.number().positive(),
  age: z.number().int().positive(),
  sex: z.enum(['male', 'female']),
  activityLevel: ActivityLevelSchema,
});

// Protein calculation input
export const ProteinInputSchema = z.object({
  weight: z.number().positive(),
  goal: NutritionGoalSchema,
  activityLevel: z.enum(['sedentary', 'active', 'athlete']),
});

// Fasting window validation
export const FastingWindowSchema = z.object({
  eatingStartTime: z.string().regex(/^\d{2}:\d{2}$/, 'Must be HH:mm format'),
  eatingEndTime: z.string().regex(/^\d{2}:\d{2}$/, 'Must be HH:mm format'),
});

// Custom protein ratio validation
export const CustomProteinRatioSchema = z.number().min(0.5).max(3.5).nullable();

// Extracted body composition validation (all nullable)
export const ExtractedBodyCompositionSchema = z.object({
  bodyFatPercentage: z.number().min(2).max(60).nullable(),
  muscleMass: z.number().min(10).max(100).nullable(),
  bmr: z.number().min(800).max(4000).nullable(),
  weight: z.number().min(30).max(300).nullable(),
  height: z.number().min(100).max(250).nullable(),
  age: z.number().int().min(1).max(120).nullable(),
  confidence: z.record(z.enum(['high', 'medium', 'low'])),
});

// Type exports for use with z.infer
export type PatientDataInput = z.infer<typeof PatientDataSchema>;
export type BodyCompositionInput = z.infer<typeof BodyCompositionSchema>;
export type TDEEInput = z.infer<typeof TDEEInputSchema>;
export type ProteinInput = z.infer<typeof ProteinInputSchema>;
