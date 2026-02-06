// Patient input data
export interface PatientData {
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

// Medical conditions
export type MedicalCondition =
  | 'diabetes_t2'
  | 'hypertension'
  | 'pcos'
  | 'hypothyroidism'
  | 'hypercholesterolemia'
  | 'obesity'
  | 'insulin_resistance'
  | 'other';

// Dietitian profile info
export interface DietitianInfo {
  name: string;
  title: string;
  inami: string;
  email: string;
  phone: string;
  website: string;
}

// Complete report data
export interface ReportData {
  patient: PatientData;
  bodyComposition: BodyComposition;
  activityLevel: ActivityLevel;
  goal: NutritionGoal;
  targets: NutritionalTargets;
  bodyFatAnalysis: BodyFatAnalysis;
  generatedContent: GeneratedContent | null;
  comprehensiveReport: ComprehensiveReport | null;
  conditions: MedicalCondition[];
  medications: string;
  dietitianInfo: DietitianInfo | null;
  approved: boolean;
}

// AI-generated content sections (legacy simple version)
export interface GeneratedContent {
  recommendations: string[];
  guidelines: string[];
  disclaimer: string;
  generatedAt: Date;
}

// --- Comprehensive Report Types ---

export interface HealthSection {
  conditionName: string;
  explanation: string;
  nutritionalImpact: string;
}

export interface DailyGoal {
  label: string;
  value: string;
  icon: string; // emoji or descriptor
}

export interface FastingProtocol {
  method: string;
  eatingWindow: string;
  fastingWindow: string;
  benefits: string[];
  mealTimings: { time: string; meal: string }[];
}

export interface ConditionSection {
  conditionName: string;
  title: string;
  explanation: string;
  recommendations: string[];
  foodsToFavor: string[];
  foodsToLimit: string[];
  tableData?: { label: string; value: string }[];
}

export interface ProteinSource {
  food: string;
  portion: string;
  protein: string;
  advantages: string;
}

export interface MealIdea {
  name: string;
  calories: number;
  protein: number;
  advantages: string;
  ingredients: string[];
  preparation?: string;
}

export interface SnackIdea {
  name: string;
  calories: number;
  protein: number;
  description: string;
}

export interface StarchAlt {
  food: string;
  portion: string;
  calories: string;
  benefits: string;
}

export interface Recipe {
  name: string;
  description: string;
  ingredients: string[];
  steps: string[];
  nutritionInfo: string;
}

export interface FunctionalFood {
  name: string;
  benefits: string;
  howToUse: string;
}

export interface DayMealRow {
  time: string;
  meal: string;
  description: string;
  calories: number;
  protein: number;
}

export interface ComprehensiveReport {
  coverSummary: string;
  healthUnderstanding: HealthSection[];
  dailyGoals: DailyGoal[];
  fastingProtocol: FastingProtocol | null;
  conditionManagement: ConditionSection[];
  proteinSources: ProteinSource[];
  lunchIdeas: MealIdea[];
  dinnerIdeas: MealIdea[];
  snackIdeas: SnackIdea[];
  starchAlternatives: StarchAlt[];
  recipes: Recipe[];
  functionalFoods: FunctionalFood[];
  labelReading: string[];
  daySummary: DayMealRow[];
  dailyChecklist: string[];
  physicalActivity: string[];
  generatedAt: string;
}

// --- End Comprehensive Report Types ---

// Confidence level for AI/extraction results
export type ConfidenceLevel = 'high' | 'medium' | 'low';

// Extracted body composition from PDF (values can be null if not found)
export interface ExtractedBodyComposition {
  bodyFatPercentage: number | null;
  muscleMass: number | null;
  bmr: number | null;
  weight: number | null;
  height: number | null;
  age: number | null;
  confidence: Record<string, ConfidenceLevel>;
}

// AI-extracted patient notes
export interface ExtractedPatientNotes {
  allergies: string[];
  foodPreferences: string[];
  foodDislikes: string[];
  culturalBackground: string | null;
  healthConditions: string[];
  otherNotes: string | null;
  confidence: ConfidenceLevel;
}

// Custom fasting window
export interface FastingWindow {
  eatingStartTime: string; // HH:mm format
  eatingEndTime: string;   // HH:mm format
}

// Extended report data for Phase 2
export interface PatientInput {
  patientData: PatientData;
  bodyComposition: BodyComposition;
  patientNotes: string;
  extractedNotes: ExtractedPatientNotes | null;
  fastingWindow: FastingWindow;
  customProteinRatio: number | null; // g/kg, null = use calculated default
}

// Generation request sent to server action
export interface GenerationRequest {
  patient: PatientData;
  bodyComposition: BodyComposition;
  targets: NutritionalTargets;
  bodyFatAnalysis: BodyFatAnalysis;
  activityLevel: ActivityLevel;
  goal: NutritionGoal;
  conditions: MedicalCondition[];
  medications: string;
  extractedNotes: ExtractedPatientNotes | null;
  patientNotes: string;
  fastingWindow: FastingWindow;
  customProteinRatio: number | null;
  dietitianInfo: DietitianInfo | null;
}
