---
phase: 01-foundation-document-generation
plan: 04
subsystem: ui
tags: [zustand, react-hook-form, zod, nextjs, react-pdf, api-routes]

# Dependency graph
requires:
  - phase: 01-02
    provides: Calculation functions (BMR, TDEE, protein, body fat analysis)
  - phase: 01-03
    provides: PDF template (DiaetaReport component)
  - phase: 01-01
    provides: Type system and validation schemas
provides:
  - Zustand store for workflow state management
  - PDF generation API endpoint with streaming
  - Multi-step UI workflow (Input -> Review -> Export)
  - Form validation with react-hook-form and Zod
  - PDF download functionality
affects: [phase-2, phase-3]

# Tech tracking
tech-stack:
  added: [lucide-react]
  patterns: [zustand-state-management, multi-step-forms, streaming-pdf-api]

key-files:
  created:
    - src/lib/store/reportStore.ts
    - src/app/api/pdf/route.tsx
    - src/app/report/page.tsx
    - src/app/report/components/InputStep.tsx
    - src/app/report/components/ReviewStep.tsx
    - src/app/report/components/ExportStep.tsx
    - src/app/report/components/index.ts
    - src/components/ui/select.tsx
  modified:
    - package.json
    - package-lock.json

key-decisions:
  - "Zustand for workflow state - simple, performant, no provider boilerplate"
  - "Streaming PDF API - server-side rendering prevents client bundle bloat"
  - "Activity level mapping for protein calc: sedentary->sedentary, very_active->athlete, others->active"
  - "Caloric target formulas: maintenance=TDEE, fat_loss=TDEE*0.8, muscle_gain=TDEE*1.1"
  - "3% default measurement error for body composition"

patterns-established:
  - "Multi-step workflow pattern with step indicator"
  - "Brand colors used consistently: #8cc63f (primary green), #0096c9 (secondary blue)"
  - "French UI labels throughout (Saisie, Révision, Export)"
  - "Form validation with react-hook-form + Zod schemas"
  - "Client-side state management with server-side PDF generation"

# Metrics
duration: 6min
completed: 2026-02-06
---

# Phase 01 Plan 04: Report Workflow Summary

**Complete 3-step workflow with Zustand state, streaming PDF API, form validation, and brand-colored UI delivering calculated targets before approval**

## Performance

- **Duration:** 6 min
- **Started:** 2026-02-06T21:05:18Z
- **Completed:** 2026-02-06T21:10:54Z
- **Tasks:** 2
- **Files modified:** 11

## Accomplishments
- Working report workflow: Input form -> Review calculations -> Export PDF
- Calculations displayed before approval (VALID-02 requirement)
- Streaming PDF API prevents client bundle bloat
- Form validation with Zod ensuring data integrity
- French UI with brand colors throughout

## Task Commits

Each task was committed atomically:

1. **Task 1: Create Zustand store and PDF API route** - `8785e8e` (feat)
2. **Task 2: Create workflow UI components** - `9c3010c` (feat)

## Files Created/Modified
- `src/lib/store/reportStore.ts` - Workflow state with calculateTargets, approve, reset, getReportData
- `src/app/api/pdf/route.tsx` - POST endpoint for streaming PDF generation
- `src/app/report/page.tsx` - Main workflow page with step indicator
- `src/app/report/components/InputStep.tsx` - Patient data input form with validation
- `src/app/report/components/ReviewStep.tsx` - Calculated targets review with approval
- `src/app/report/components/ExportStep.tsx` - PDF download with loading/error states
- `src/app/report/components/index.ts` - Barrel exports
- `src/components/ui/select.tsx` - shadcn/ui select component
- `package.json` - Added lucide-react dependency

## Decisions Made

**Zustand for state management**
- Rationale: Simple API, no provider boilerplate, excellent TypeScript support
- Impact: Clean state management without Redux complexity

**Server-side PDF generation**
- Rationale: @react-pdf/renderer adds ~2MB to bundle if client-side
- Impact: Faster page loads, smaller client bundle, streaming response

**Activity level mapping for protein calculation**
- sedentary -> sedentary
- very_active -> athlete
- light/moderate/active -> active
- Rationale: Protein requirements differ by activity intensity
- Impact: More accurate protein recommendations

**Caloric target adjustments**
- maintenance = TDEE (no adjustment)
- fat_loss = TDEE * 0.8 (20% deficit)
- muscle_gain = TDEE * 1.1 (10% surplus)
- Rationale: Evidence-based caloric adjustments for goals
- Impact: Realistic target setting for clients

**3% default measurement error**
- Rationale: Bioimpedance typical error margin
- Impact: Body fat displayed as range (e.g., "22.0-28.0%") reflecting measurement uncertainty

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Added lucide-react dependency**
- **Found during:** Task 2 (Creating UI components)
- **Issue:** shadcn/ui select component requires lucide-react for icons, package not installed
- **Fix:** Ran `npm install lucide-react` to unblock component usage
- **Files modified:** package.json, package-lock.json
- **Verification:** TypeScript compilation passed after install
- **Committed in:** 8785e8e (Task 1 commit - during setup)

**2. [Rule 1 - Bug] Fixed TypeScript `any` type in PDF route**
- **Found during:** Task 2 (Build verification)
- **Issue:** ESLint error on `stream as any` - violates no-explicit-any rule
- **Fix:** Changed to `stream as unknown as ReadableStream` for proper type assertion
- **Files modified:** src/app/api/pdf/route.tsx
- **Verification:** ESLint passes on new files, build succeeds
- **Committed in:** 9c3010c (Task 2 commit)

**3. [Rule 1 - Bug] Fixed unescaped apostrophes in JSX**
- **Found during:** Task 2 (Build verification)
- **Issue:** ESLint errors on unescaped apostrophes in French text
- **Fix:** Changed `d'activité` to `d&apos;activité` and `d'exercice` to `d&apos;exercice`
- **Files modified:** src/app/report/components/InputStep.tsx, ReviewStep.tsx
- **Verification:** ESLint passes on new files
- **Committed in:** 9c3010c (Task 2 commit)

---

**Total deviations:** 3 auto-fixed (1 blocking, 2 bugs)
**Impact on plan:** All auto-fixes necessary for build success and code quality. No scope creep.

## Issues Encountered

**Pre-existing ESLint errors in PDF template files**
- Found during build verification
- Errors in src/lib/pdf/components/Disclaimer.tsx, Header.tsx, and DiaetaReport.tsx (from plan 01-03)
- Did not fix: These are pre-existing issues from previous plan, outside scope of current plan
- Impact: Build succeeds with warnings for old files, new code passes all checks

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

**Ready for next phase:**
- Complete workflow allows data input, calculation review, and PDF export
- State management extensible for AI content generation (phase 3)
- PDF API ready to handle enhanced report data
- Form validation ensures data quality

**For phase 2 (Data Input & Extraction):**
- InBody integration can populate bodyComposition fields
- Store's setBodyComposition method ready to receive parsed data

**For phase 3 (Personalization & Content):**
- Store's setGeneratedContent method ready for AI recommendations
- Placeholder content in ReviewStep can be replaced with real AI output
- PDF template already includes sections for recommendations and guidelines

**No blockers or concerns**

## Self-Check: PASSED

All created files verified on disk:
- src/lib/store/reportStore.ts ✓
- src/app/api/pdf/route.tsx ✓

All commits verified in git log:
- 8785e8e ✓
- 9c3010c ✓

---
*Phase: 01-foundation-document-generation*
*Completed: 2026-02-06*
