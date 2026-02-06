/**
 * Calculation functions for nutritional report
 *
 * Evidence-based formulas and algorithms for:
 * - BMR (Basal Metabolic Rate) - Mifflin-St Jeor equation
 * - TDEE (Total Daily Energy Expenditure)
 * - Protein requirements - Morton et al. 2018
 * - Body composition analysis - ACE/InBody standards
 */

export { calculateBMR } from './bmr';
export { calculateTDEE, ACTIVITY_MULTIPLIERS } from './tdee';
export {
  calculateProteinRequirement,
  PROTEIN_RATIOS,
  type ProteinRequirement,
} from './protein';
export {
  analyzeBodyFat,
  formatBodyFatWithError,
  BODY_FAT_RANGES,
  type BodyFatAnalysis,
} from './bodyComposition';
