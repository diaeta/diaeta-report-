---
phase: 01-foundation-document-generation
plan: 02
subsystem: calculations
tags: [mifflin-st-jeor, bmr, tdee, protein, body-composition, zod, vitest, tdd]

# Dependency graph
requires:
  - phase: 01-01
    provides: Type system with Zod schemas for validation
provides:
  - BMR calculation using Mifflin-St Jeor formula
  - TDEE calculation with activity multipliers (1.2 to 1.9)
  - Evidence-based protein requirements (Morton et al. 2018, 0.8-2.4 g/kg)
  - Body composition analysis with ACE/InBody standards
  - Body fat formatting with measurement error ranges
affects: [03-pdf-generation, 04-ui-workflow, phase-3-personalization]

# Tech tracking
tech-stack:
  added: []
  patterns: [TDD with RED-GREEN-REFACTOR cycle, Evidence-based formulas with research citations, Measurement error ranges instead of exact values]

key-files:
  created: [src/lib/calculations/bmr.ts, src/lib/calculations/bmr.test.ts, src/lib/calculations/tdee.ts, src/lib/calculations/tdee.test.ts, src/lib/calculations/protein.ts, src/lib/calculations/protein.test.ts, src/lib/calculations/bodyComposition.ts, src/lib/calculations/bodyComposition.test.ts, src/lib/calculations/index.ts]
  modified: []

key-decisions:
  - "Used Mifflin-St Jeor formula for BMR (more accurate than Harris-Benedict)"
  - "Protein ratios from Morton et al. 2018 meta-analysis (0.8-2.4 g/kg)"
  - "Body fat displayed as ranges with ±3% error (reflects measurement uncertainty)"
  - "Followed strict TDD methodology with RED-GREEN-REFACTOR for all calculations"

patterns-established:
  - "All calculation functions validate inputs with Zod before computing"
  - "Research citations in code comments for evidence-based formulas"
  - "Test files co-located with implementation files (.test.ts pattern)"
  - "Barrel exports in index.ts for clean imports"

# Metrics
duration: 4min
completed: 2026-02-06
---

# Phase 01 Plan 02: Calculation Engine Summary

**Evidence-based BMR (Mifflin-St Jeor), TDEE, protein (Morton et al. 2018), and body composition calculations with comprehensive test coverage (44/44 tests passing)**

## Performance

- **Duration:** 4 minutes
- **Started:** 2026-02-06T21:15:30Z
- **Completed:** 2026-02-06T21:19:09Z
- **Tasks:** 2
- **Files created:** 9
- **Tests:** 44 passing (100% pass rate)

## Accomplishments

- BMR calculation using Mifflin-St Jeor equation (more accurate than Harris-Benedict)
- TDEE calculation with 5 activity levels (sedentary 1.2 to very_active 1.9)
- Protein requirements using evidence-based ratios from Morton et al. 2018 (0.8-2.4 g/kg)
- Body composition analysis with ACE/InBody standards for male/female categories
- Body fat percentage displayed as ranges with measurement error (±3%)
- All calculations validated with Zod schemas before computing
- TDD methodology followed: RED (failing tests) → GREEN (implementation) → commit pattern
- 44 comprehensive tests covering formulas, edge cases, and validation

## Task Commits

Each task followed TDD methodology with separate commits for test and implementation:

### Task 1: BMR and TDEE calculations
1. **RED phase: Failing tests** - `fdbd315` (test)
2. **GREEN phase: Implementation** - `00ed297` (feat)

### Task 2: Protein and body composition calculations
3. **RED phase: Failing tests** - `bc7c973` (test)
4. **GREEN phase: Implementation** - `0b1ae74` (feat)

**Total commits:** 4 (2 test commits + 2 feat commits)

_TDD pattern: Each task committed failing tests first (RED), then implementation (GREEN). No refactoring needed - code clean on first pass._

## Files Created/Modified

### BMR Calculation
- `src/lib/calculations/bmr.ts` - Mifflin-St Jeor formula: Men: (10×weight) + (6.25×height) - (5×age) + 5, Women: -161
- `src/lib/calculations/bmr.test.ts` - 5 tests validating formula accuracy and input validation

### TDEE Calculation
- `src/lib/calculations/tdee.ts` - TDEE = BMR × activity multiplier (1.2 to 1.9)
- `src/lib/calculations/tdee.test.ts` - 7 tests for all activity levels and multipliers

### Protein Requirements
- `src/lib/calculations/protein.ts` - Morton et al. 2018 ratios (0.8-2.4 g/kg) with ±10% flexibility range
- `src/lib/calculations/protein.test.ts` - 13 tests covering all goal/activity combinations

### Body Composition
- `src/lib/calculations/bodyComposition.ts` - ACE/InBody body fat categories and range formatting
- `src/lib/calculations/bodyComposition.test.ts` - 19 tests for male/female categories and error formatting

### Exports
- `src/lib/calculations/index.ts` - Barrel export for clean imports

## Decisions Made

1. **Mifflin-St Jeor over Harris-Benedict**: More accurate formula based on modern research (validated in tests with known values)

2. **Evidence-based protein ratios**: Used Morton et al. 2018 systematic review meta-analysis ratios instead of arbitrary values. Provides scientific backing for recommendations.

3. **Body fat as ranges, not exact values**: formatBodyFatWithError() displays ±3% error range (e.g., "22.0-28.0%") to reflect inherent measurement uncertainty in bioimpedance/DEXA.

4. **TDD with strict RED-GREEN cycle**: Committed failing tests before implementation for each task. Ensures tests were written independently and actually validate behavior.

5. **Research citations in code**: Added references to Mifflin et al. 1990, Morton et al. 2018, ACE/InBody standards in code comments for transparency.

## Deviations from Plan

None - plan executed exactly as written. All formulas, ratios, and test cases implemented as specified in the plan.

## Issues Encountered

None - TDD methodology ensured clean implementation. All tests passed on first GREEN phase implementation.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

Calculation engine complete. Ready for:
- **Phase 01 Plan 03:** PDF generation using these calculations
- **Phase 01 Plan 04-05:** UI workflow for entering patient data and generating reports

**Blockers:** None

**Available for next plans:**
- `calculateBMR()` - Mifflin-St Jeor BMR calculation
- `calculateTDEE()` - TDEE with activity multipliers
- `calculateProteinRequirement()` - Evidence-based protein targets with ranges
- `analyzeBodyFat()` - Body fat categorization with healthy ranges
- `formatBodyFatWithError()` - Display body fat with measurement error
- All functions fully tested and validated

---
*Phase: 01-foundation-document-generation*
*Completed: 2026-02-06*

## Self-Check: PASSED

All files exist and commits verified.
