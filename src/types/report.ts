// Patient input data
export interface PatientData {
  name: string;
  age: number;
  sex: 'male' | 'female';
  height: number; // cm
  weight: number; // kg
}

// Body composition from measurements
export interface BodyComposition {
  bodyFatPercentage: number;
  muscleMass: number; // kg
  bmr: number; // kcal/day (basal metabolic rate)
  measurementMethod: 'bioimpedance' | 'dexa' | 'formula' | 'other';
  measurementError: number; // typically 3-4%
}

// Activity level for TDEE calculation
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

// Goal for protein calculation
export type NutritionGoal = 'maintenance' | 'muscle_gain' | 'fat_loss';

// Calculated nutritional targets
export interface NutritionalTargets {
  bmr: number; // kcal/day
  tdee: number; // kcal/day
  caloricTarget: number; // kcal/day (adjusted for goal)
  proteinGrams: number;
  proteinRange: { min: number; max: number };
  proteinRatioUsed: number; // g/kg
}

// Body fat category and ranges
export interface BodyFatAnalysis {
  category: 'essential' | 'athlete' | 'fitness' | 'average' | 'obese';
  displayRange: string; // e.g., "22.0-28.0%"
  healthyRange: { min: number; max: number };
}

// Workflow state
export type WorkflowStep = 'input' | 'calculate' | 'generate' | 'review' | 'export';

// Complete report data
export interface ReportData {
  patient: PatientData;
  bodyComposition: BodyComposition;
  activityLevel: ActivityLevel;
  goal: NutritionGoal;
  targets: NutritionalTargets;
  bodyFatAnalysis: BodyFatAnalysis;
  generatedContent: GeneratedContent | null;
  approved: boolean;
}

// AI-generated content sections
export interface GeneratedContent {
  recommendations: string[];
  guidelines: string[];
  disclaimer: string;
  generatedAt: Date;
}
