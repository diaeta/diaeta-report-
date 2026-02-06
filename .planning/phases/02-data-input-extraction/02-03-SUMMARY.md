---
phase: 02-data-input-extraction
plan: 03
subsystem: ui-extraction
tags: [zustand, react, shadcn-ui, extraction-ui, pdf-upload, confidence-badges, french-labels]

# Dependency graph
requires:
  - phase: 02-data-input-extraction
    plans: [02-01, 02-02]
    provides: Server actions, extraction types, confidence config
  - phase: 01-foundation-document-generation
    provides: Zustand store, shadcn/ui components, type system
provides:
  - Extended Zustand store with extraction state and loading indicators
  - PDF upload component with drag-and-drop and extraction workflow
  - Extracted data review with editable fields and confidence badges
  - Patient notes textarea with AI extraction and structured display
  - Custom fields for fasting window and protein ratio
  - Barrel export index for extraction components
affects: [workflow-integration, report-generation-flow]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - Extended Zustand store with extraction state slice
    - File upload with FormData and server action integration
    - Editable extracted data with field-level confidence indicators
    - Calculated values from user input (fasting duration from time inputs)
    - French-localized UI labels throughout

key-files:
  created:
    - src/components/extraction/ConfidenceBadge.tsx
    - src/components/extraction/PdfUpload.tsx
    - src/components/extraction/ExtractedDataReview.tsx
    - src/components/extraction/PatientNotesInput.tsx
    - src/components/extraction/CustomFields.tsx
    - src/components/extraction/index.ts
  modified:
    - src/lib/store/reportStore.ts

key-decisions:
  - "Extended existing store instead of creating separate extraction store"
  - "applyExtractedToBodyComposition() bridges extraction to main workflow"
  - "Native file input with drag-and-drop styled with Tailwind (no react-dropzone)"
  - "Field-level confidence badges show extraction quality per value"
  - "Fasting duration calculated and displayed from time inputs"
  - "Custom protein ratio optional (null = use calculated default)"

patterns-established:
  - "Extraction workflow pattern: upload → extract → review → apply"
  - "Store action pattern: setters for state + bridge action to apply to workflow"
  - "Loading state pattern: isExtracting* boolean + extractionError string"
  - "Confidence display pattern: badge component with config-driven styling"

# Metrics
duration: 4min
completed: 2026-02-06
---

# Phase 02 Plan 03: Extraction UI Components Summary

**Extended Zustand store with extraction state and built 6 UI components for PDF upload, extracted data review with editing, patient notes with AI extraction, confidence badges, and custom fasting/protein fields**

## Performance

- **Duration:** 4 minutes
- **Started:** 2026-02-06T21:12:25Z
- **Completed:** 2026-02-06T21:16:53Z
- **Tasks:** 3
- **Files created:** 6
- **Files modified:** 1

## Accomplishments

- Extended Zustand store with extraction state (PDF file, extracted data, notes, fasting window, protein ratio)
- Loading indicators (isExtractingPdf, isExtractingNotes) for async operations
- Bridge action `applyExtractedToBodyComposition()` transfers extracted values to main workflow
- PDF upload component with drag-and-drop zone, 5MB validation, and extraction status display
- Extracted data review shows editable fields with per-field confidence badges
- Patient notes textarea with AI extraction button and structured result display
- Custom fields for fasting window (time pickers with calculated duration) and protein ratio
- All components use French labels and brand colors (#0096c9, #8cc63f)
- Barrel export index for clean component imports

## Task Commits

Each task was committed atomically:

1. **Task 1: Extend Zustand store with extraction state** - `41ceb6b` (feat)
2. **Task 2: Build PDF upload and extracted data review components** - `4f425f1` (feat)
3. **Task 3: Build patient notes input and custom fields components** - `e63c57e` (feat)
4. **Auto-fix: Remove unused useState import** - `8c0f1f1` (fix)

## Files Created/Modified

**Created:**
- `src/components/extraction/ConfidenceBadge.tsx` - Visual confidence indicator with French labels (19 lines)
- `src/components/extraction/PdfUpload.tsx` - Drag-and-drop PDF upload with extraction workflow (162 lines)
- `src/components/extraction/ExtractedDataReview.tsx` - Editable extracted values with confidence badges (90 lines)
- `src/components/extraction/PatientNotesInput.tsx` - Textarea with AI extraction and structured display (161 lines)
- `src/components/extraction/CustomFields.tsx` - Fasting window time pickers and protein ratio input (131 lines)
- `src/components/extraction/index.ts` - Barrel export for all extraction components (5 lines)

**Modified:**
- `src/lib/store/reportStore.ts` - Extended with 9 extraction state fields, 11 extraction actions, and applyExtractedToBodyComposition bridge

## Decisions Made

**1. Extended existing store instead of creating separate extraction store**
- Rationale: Extraction is part of the report workflow, not a separate concern
- Implementation: Added extraction state slice to ReportStore interface
- Impact: Simpler state management, extraction data accessible throughout workflow

**2. applyExtractedToBodyComposition() bridges extraction to workflow**
- Rationale: Extracted values need explicit user approval before affecting calculations
- Implementation: Copies non-null extracted values to patient and bodyComposition state
- Impact: User reviews and edits extracted data before it impacts report generation

**3. Native file input with Tailwind styling (no react-dropzone)**
- Rationale: Keep dependencies minimal, native HTML5 drag-and-drop sufficient
- Implementation: Hidden input + styled drop zone div with drag events
- Impact: Lighter bundle, full control over styling and behavior

**4. Field-level confidence badges**
- Rationale: Users need to see which extracted values are reliable vs uncertain
- Implementation: Confidence badge next to each editable field in ExtractedDataReview
- Impact: Transparent extraction quality, users can prioritize review of low-confidence fields

**5. Fasting duration calculated and displayed**
- Rationale: Users need visual feedback on their fasting protocol choice
- Implementation: Calculate eating hours and fasting hours from time inputs, display as "Jeune: 16h / Alimentation: 8h"
- Impact: Immediate feedback, helps users configure correct fasting window

**6. Custom protein ratio optional (null = use calculated default)**
- Rationale: Most users should use evidence-based calculated ratio, but advanced users may have specific needs
- Implementation: Number input that can be left empty, null stored in state
- Impact: Flexible for power users, safe defaults for typical users

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Removed unused useState import**
- **Found during:** Task 3 (npm run build verification)
- **Issue:** PatientNotesInput imported useState but didn't use it, triggering ESLint warning
- **Fix:** Removed unused import
- **Files modified:** src/components/extraction/PatientNotesInput.tsx
- **Committed in:** 8c0f1f1

---

**Total deviations:** 1 auto-fixed (bug)
**Impact on plan:** Cosmetic ESLint fix, no scope change

## Issues Encountered

None - plan executed smoothly. All components compiled without errors.

**Pre-existing ESLint warnings** in PDF template files (Disclaimer.tsx, Header.tsx, DiaetaReport.tsx) remain, as documented in STATE.md. These are unrelated to Phase 2 work.

## Next Phase Readiness

**Ready for workflow integration:**
- All extraction components export cleanly from barrel index
- Store provides complete extraction state and actions
- Components use established shadcn/ui patterns (Card, Input, Label, Button)
- French labels consistent with Phase 1 UI
- Loading states and error handling complete

**Integration points established:**
1. PdfUpload → extractPDFAction → setExtractedBodyComposition
2. PatientNotesInput → extractNotesFromText → setExtractedNotes
3. ExtractedDataReview → applyExtractedToBodyComposition → workflow state
4. CustomFields → fastingWindow, customProteinRatio stored for report generation

**Testing:**
- TypeScript compilation: ✓ No errors
- Next.js build: ✓ Compiles successfully (only pre-existing warnings)
- Existing tests: ✓ 73 tests pass (no regressions)

**Next steps (Phase 2 completion):**
- Plan 02-04: Integrate extraction components into workflow UI
- Connect extraction step to calculation step
- Wire up custom fasting window and protein ratio to report generation

**No blockers** - all extraction UI components ready for integration

## Self-Check: PASSED

All created files verified on disk:
- ✓ src/components/extraction/ConfidenceBadge.tsx
- ✓ src/components/extraction/PdfUpload.tsx

All commits verified in git log:
- ✓ 41ceb6b (Task 1)
- ✓ 4f425f1 (Task 2)
- ✓ e63c57e (Task 3)
- ✓ 8c0f1f1 (Auto-fix)

---
*Phase: 02-data-input-extraction*
*Completed: 2026-02-06*
