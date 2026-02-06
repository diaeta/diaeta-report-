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
  type ExtractedBodyComposition,
  type ExtractedPatientNotes,
  type FastingWindow,
  type MedicalCondition,
  type ComprehensiveReport,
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
  comprehensiveReport: ComprehensiveReport | null;
  conditions: MedicalCondition[];
  medications: string;
  approved: boolean;
  isGeneratingReport: boolean;
  generationError: string | null;

  // Extraction state
  pdfFile: File | null;
  extractedBodyComposition: ExtractedBodyComposition | null;
  patientNotes: string;
  extractedNotes: ExtractedPatientNotes | null;
  fastingWindow: FastingWindow;
  customProteinRatio: number | null;
  isExtractingPdf: boolean;
  isExtractingNotes: boolean;
  extractionError: string | null;

  // Actions
  setStep: (step: WorkflowStep) => void;
  setPatient: (patient: PatientData) => void;
  setBodyComposition: (bodyComposition: BodyComposition) => void;
  setActivityLevel: (activityLevel: ActivityLevel) => void;
  setGoal: (goal: NutritionGoal) => void;
  calculateTargets: () => void;
  setGeneratedContent: (content: GeneratedContent) => void;
  setComprehensiveReport: (report: ComprehensiveReport) => void;
  setConditions: (conditions: MedicalCondition[]) => void;
  setMedications: (medications: string) => void;
  setIsGeneratingReport: (v: boolean) => void;
  setGenerationError: (error: string | null) => void;
  approve: () => void;
  reset: () => void;
  getReportData: () => ReportData | null;

  // Extraction actions
  setPdfFile: (file: File | null) => void;
  setExtractedBodyComposition: (data: ExtractedBodyComposition | null) => void;
  updateExtractedField: (field: string, value: number | null) => void;
  setPatientNotes: (notes: string) => void;
  setExtractedNotes: (notes: ExtractedPatientNotes | null) => void;
  setFastingWindow: (window: FastingWindow) => void;
  setCustomProteinRatio: (ratio: number | null) => void;
  setIsExtractingPdf: (v: boolean) => void;
  setIsExtractingNotes: (v: boolean) => void;
  setExtractionError: (error: string | null) => void;
  applyExtractedToBodyComposition: () => void;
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
  comprehensiveReport: null,
  conditions: [],
  medications: '',
  approved: false,
  isGeneratingReport: false,
  generationError: null,

  // Extraction initial state
  pdfFile: null,
  extractedBodyComposition: null,
  patientNotes: '',
  extractedNotes: null,
  fastingWindow: { eatingStartTime: '12:00', eatingEndTime: '20:00' },
  customProteinRatio: null,
  isExtractingPdf: false,
  isExtractingNotes: false,
  extractionError: null,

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

  setComprehensiveReport: (report) => set({ comprehensiveReport: report }),

  setConditions: (conditions) => set({ conditions }),

  setMedications: (medications) => set({ medications }),

  setIsGeneratingReport: (v) => set({ isGeneratingReport: v }),

  setGenerationError: (error) => set({ generationError: error }),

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
      comprehensiveReport: null,
      conditions: [],
      medications: '',
      approved: false,
      isGeneratingReport: false,
      generationError: null,
      pdfFile: null,
      extractedBodyComposition: null,
      patientNotes: '',
      extractedNotes: null,
      fastingWindow: { eatingStartTime: '12:00', eatingEndTime: '20:00' },
      customProteinRatio: null,
      isExtractingPdf: false,
      isExtractingNotes: false,
      extractionError: null,
    }),

  // Extraction actions
  setPdfFile: (file) => set({ pdfFile: file }),

  setExtractedBodyComposition: (data) => set({ extractedBodyComposition: data }),

  updateExtractedField: (field, value) => {
    const { extractedBodyComposition } = get();
    if (!extractedBodyComposition) return;

    set({
      extractedBodyComposition: {
        ...extractedBodyComposition,
        [field]: value,
      },
    });
  },

  setPatientNotes: (notes) => set({ patientNotes: notes }),

  setExtractedNotes: (notes) => set({ extractedNotes: notes }),

  setFastingWindow: (window) => set({ fastingWindow: window }),

  setCustomProteinRatio: (ratio) => set({ customProteinRatio: ratio }),

  setIsExtractingPdf: (v) => set({ isExtractingPdf: v }),

  setIsExtractingNotes: (v) => set({ isExtractingNotes: v }),

  setExtractionError: (error) => set({ extractionError: error }),

  applyExtractedToBodyComposition: () => {
    const { extractedBodyComposition, patient } = get();
    if (!extractedBodyComposition) return;

    // Apply extracted body composition values (only non-null values)
    const newBodyComposition: Partial<BodyComposition> = {};
    if (extractedBodyComposition.bodyFatPercentage !== null) {
      newBodyComposition.bodyFatPercentage = extractedBodyComposition.bodyFatPercentage;
    }
    if (extractedBodyComposition.muscleMass !== null) {
      newBodyComposition.muscleMass = extractedBodyComposition.muscleMass;
    }
    if (extractedBodyComposition.bmr !== null) {
      newBodyComposition.bmr = extractedBodyComposition.bmr;
    }

    // If we have existing body composition, merge with it
    const currentBodyComp = get().bodyComposition;
    if (currentBodyComp) {
      set({
        bodyComposition: {
          ...currentBodyComp,
          ...newBodyComposition,
        },
      });
    } else if (Object.keys(newBodyComposition).length > 0) {
      // Create new body composition with defaults for missing required fields
      set({
        bodyComposition: {
          bodyFatPercentage: newBodyComposition.bodyFatPercentage || 0,
          muscleMass: newBodyComposition.muscleMass || 0,
          bmr: newBodyComposition.bmr || 0,
          measurementMethod: 'other',
          measurementError: 3,
        },
      });
    }

    // Apply extracted patient data (weight, height, age)
    if (patient) {
      const newPatient: Partial<PatientData> = {};
      if (extractedBodyComposition.weight !== null) {
        newPatient.weight = extractedBodyComposition.weight;
      }
      if (extractedBodyComposition.height !== null) {
        newPatient.height = extractedBodyComposition.height;
      }
      if (extractedBodyComposition.age !== null) {
        newPatient.age = extractedBodyComposition.age;
      }

      if (Object.keys(newPatient).length > 0) {
        set({
          patient: {
            ...patient,
            ...newPatient,
          },
        });
      }
    }
  },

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
      comprehensiveReport: state.comprehensiveReport,
      conditions: state.conditions,
      medications: state.medications,
      dietitianInfo: null, // Will be filled from settingsStore at call site
      approved: state.approved,
    };
  },
}));
