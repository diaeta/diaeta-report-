import { create } from 'zustand';
import {
  type PatientData,
  type BodyComposition,
  type ActivityLevel,
  type NutritionGoal,
  type NutritionalTargets,
  type BodyFatAnalysis,
  type GeneratedContent,
  type ReportData,
  type WorkflowStep,
} from '@/types/report';
import {
  calculateBMR,
  calculateTDEE,
  calculateProteinRequirement,
  analyzeBodyFat,
  formatBodyFatWithError,
} from '@/lib/calculations';

interface ReportStore {
  // State
  step: WorkflowStep;
  patient: PatientData | null;
  bodyComposition: BodyComposition | null;
  activityLevel: ActivityLevel | null;
  goal: NutritionGoal | null;
  targets: NutritionalTargets | null;
  bodyFatAnalysis: BodyFatAnalysis | null;
  generatedContent: GeneratedContent | null;
  approved: boolean;

  // Actions
  setStep: (step: WorkflowStep) => void;
  setPatient: (patient: PatientData) => void;
  setBodyComposition: (bodyComposition: BodyComposition) => void;
  setActivityLevel: (activityLevel: ActivityLevel) => void;
  setGoal: (goal: NutritionGoal) => void;
  calculateTargets: () => void;
  setGeneratedContent: (content: GeneratedContent) => void;
  approve: () => void;
  reset: () => void;
  getReportData: () => ReportData | null;
}

export const useReportStore = create<ReportStore>((set, get) => ({
  // Initial state
  step: 'input',
  patient: null,
  bodyComposition: null,
  activityLevel: null,
  goal: null,
  targets: null,
  bodyFatAnalysis: null,
  generatedContent: null,
  approved: false,

  // Actions
  setStep: (step) => set({ step }),

  setPatient: (patient) => set({ patient }),

  setBodyComposition: (bodyComposition) => set({ bodyComposition }),

  setActivityLevel: (activityLevel) => set({ activityLevel }),

  setGoal: (goal) => set({ goal }),

  calculateTargets: () => {
    const { patient, bodyComposition, activityLevel, goal } = get();

    if (!patient || !bodyComposition || !activityLevel || !goal) {
      console.error('Missing required data for calculation');
      return;
    }

    // Calculate BMR (using provided value or calculate from patient data)
    const bmr = bodyComposition.bmr || calculateBMR(patient);

    // Calculate TDEE
    const tdee = calculateTDEE({
      weight: patient.weight,
      height: patient.height,
      age: patient.age,
      sex: patient.sex,
      activityLevel,
    });

    // Map activity level for protein calculation
    let proteinActivityLevel: 'sedentary' | 'active' | 'athlete';
    if (activityLevel === 'sedentary') {
      proteinActivityLevel = 'sedentary';
    } else if (activityLevel === 'very_active') {
      proteinActivityLevel = 'athlete';
    } else {
      proteinActivityLevel = 'active';
    }

    // Calculate protein requirements
    const proteinRequirement = calculateProteinRequirement({
      weight: patient.weight,
      goal,
      activityLevel: proteinActivityLevel,
    });

    // Calculate caloric target based on goal
    let caloricTarget: number;
    if (goal === 'maintenance') {
      caloricTarget = tdee;
    } else if (goal === 'fat_loss') {
      caloricTarget = Math.round(tdee * 0.8);
    } else {
      // muscle_gain
      caloricTarget = Math.round(tdee * 1.1);
    }

    const targets: NutritionalTargets = {
      bmr,
      tdee,
      caloricTarget,
      proteinGrams: proteinRequirement.grams,
      proteinRange: proteinRequirement.range,
      proteinRatioUsed: proteinRequirement.ratioUsed,
    };

    // Analyze body fat
    const bodyFatAnalysis = analyzeBodyFat(
      bodyComposition.bodyFatPercentage,
      patient.sex
    );

    // Format body fat with measurement error
    const displayRange = formatBodyFatWithError(
      bodyComposition.bodyFatPercentage,
      bodyComposition.measurementError
    );

    const bodyFatAnalysisWithDisplay: BodyFatAnalysis = {
      ...bodyFatAnalysis,
      displayRange,
    };

    set({
      targets,
      bodyFatAnalysis: bodyFatAnalysisWithDisplay,
    });
  },

  setGeneratedContent: (content) => set({ generatedContent: content }),

  approve: () => set({ approved: true }),

  reset: () =>
    set({
      step: 'input',
      patient: null,
      bodyComposition: null,
      activityLevel: null,
      goal: null,
      targets: null,
      bodyFatAnalysis: null,
      generatedContent: null,
      approved: false,
    }),

  getReportData: () => {
    const state = get();

    if (
      !state.patient ||
      !state.bodyComposition ||
      !state.activityLevel ||
      !state.goal ||
      !state.targets ||
      !state.bodyFatAnalysis
    ) {
      return null;
    }

    return {
      patient: state.patient,
      bodyComposition: state.bodyComposition,
      activityLevel: state.activityLevel,
      goal: state.goal,
      targets: state.targets,
      bodyFatAnalysis: state.bodyFatAnalysis,
      generatedContent: state.generatedContent,
      approved: state.approved,
    };
  },
}));
