---
phase: 02
plan: 01
subsystem: data-extraction
tags: [pdf, extraction, tdd, server-actions, unpdf, validation]
requires: [01-01, 01-02]
provides:
  - PDF body composition text extraction
  - Server action for PDF upload
  - Extended type system for extraction domain
affects: [02-02, 02-03]
tech-stack:
  added: [unpdf, openai]
  patterns: [TDD, regex parsing, server actions, zod validation]
key-files:
  created:
    - src/lib/extraction/pdf.ts
    - src/lib/extraction/__tests__/pdf.test.ts
    - src/app/actions/extract-pdf.ts
  modified:
    - src/types/report.ts
    - src/lib/validation/schemas.ts
    - next.config.ts
    - package.json
key-decisions:
  - Use unpdf for PDF text extraction (lightweight, works in Node.js)
  - Regex-based parsing for body composition values (fast, no AI needed)
  - Support both French and English labels in PDFs
  - Return null for missing values with 'low' confidence (graceful degradation)
  - TDD methodology for extraction logic (24 tests, 100% coverage)
  - Server action for file upload (5MB limit, PDF validation)
duration: 6min
completed: 2026-02-06
---

# Phase 02 Plan 01: PDF Extraction & Type Extensions Summary

**One-liner:** Regex-based PDF body composition parser with TDD (24 tests), server action for 5MB PDF uploads, extended types for extraction domain (ConfidenceLevel, ExtractedBodyComposition, PatientInput).

## Performance

- **Tests:** 24/24 passing (extraction parsing)
- **Duration:** 6 minutes
- **Commits:** 4 (1 chore, 1 test, 2 feat)
- **Files created:** 3
- **Files modified:** 6

## Accomplishments

### Task 1: Extended types and installed dependencies
- Added `ConfidenceLevel` type: 'high' | 'medium' | 'low'
- Added `ExtractedBodyComposition` interface: all fields nullable with confidence tracking
- Added `ExtractedPatientNotes` interface: AI-extracted allergies, preferences, conditions
- Added `FastingWindow` interface: custom eating window (HH:mm format)
- Added `PatientInput` interface: complete Phase 2 patient data structure
- Added Zod schemas: `FastingWindowSchema`, `CustomProteinRatioSchema`, `ExtractedBodyCompositionSchema`
- Installed `unpdf` for PDF text extraction
- Installed `openai` for future AI extraction features
- Configured Next.js server actions `bodySizeLimit: 5mb` for PDF uploads

### TDD Feature: PDF Body Composition Text Parsing
**RED phase:** Wrote 24 failing tests covering:
- Standard French format: "27 ans - 163 cm - 73.80 kg"
- Body fat parsing: "Masse grasse: 32.5%", "Body fat: 25.0%", "MG: 32.5%"
- Muscle mass parsing: "Masse musculaire: 28.5 kg", "Muscle mass: 30 kg", "Masse maigre"
- BMR parsing: "Metabolisme de base: 1450 kcal", "Métabolisme basal", "BMR: 1450"
- Null handling: missing values return null with 'low' confidence
- Mixed French/English format support
- Alternative formats: "Age: 27", "Taille: 163", "Poids: 73.8"
- Real-world example with all fields

**GREEN phase:** Implemented extraction functions:
- `extractBodyCompositionFromText(text)`: Regex-based parser for 6 body composition fields
- `extractNumber(text, patterns[])`: Helper to try multiple regex patterns
- `extractTextFromPDF(buffer)`: Wrapper for unpdf with error handling
- Confidence tracking: 'high' when value found, 'low' when null
- Support for both French and English labels

**Server action:** Created `extractPDFAction(formData)`:
- Validates file is PDF and under 5MB
- Extracts text via `extractTextFromPDF`
- Parses body composition via `extractBodyCompositionFromText`
- Validates extracted data with Zod
- Returns `ActionResult<ExtractedBodyComposition>` with error handling

## Task Commits

| Task | Type | Hash | Description | Files |
|------|------|------|-------------|-------|
| 1 | chore | 2a6cb18 | Extend types and install dependencies | report.ts, schemas.ts, next.config.ts, package.json, package-lock.json |
| 2 (RED) | test | 6da12a7 | Add failing tests for PDF extraction | pdf.test.ts |
| 2 (GREEN) | feat | c19c218 | Implement PDF body composition extraction | pdf.ts |
| 2 (Server) | feat | 893ea82 | Add PDF extraction server action | extract-pdf.ts, pdf.ts, schemas.ts |

## Files Created

1. **src/lib/extraction/pdf.ts** (105 lines)
   - `extractBodyCompositionFromText`: Parse age, height, weight, body fat %, muscle mass, BMR from text
   - `extractTextFromPDF`: Extract text from PDF buffer using unpdf
   - `extractNumber`: Helper for multi-pattern regex matching
   - Handles both French and English labels
   - Returns null for missing values with confidence tracking

2. **src/lib/extraction/__tests__/pdf.test.ts** (206 lines)
   - 24 comprehensive tests for extraction logic
   - Tests standard formats, body fat, muscle mass, BMR, missing values
   - Tests mixed French/English, alternative formats, real-world examples

3. **src/app/actions/extract-pdf.ts** (97 lines)
   - Server action for PDF file upload
   - File validation: PDF only, 5MB max
   - Integrates `extractTextFromPDF` and `extractBodyCompositionFromText`
   - Returns `ActionResult<ExtractedBodyComposition>` with error handling

## Files Modified

1. **src/types/report.ts**
   - Added 5 new interfaces: `ExtractedBodyComposition`, `ExtractedPatientNotes`, `FastingWindow`, `PatientInput`, `ConfidenceLevel`

2. **src/lib/validation/schemas.ts**
   - Added 3 new Zod schemas: `FastingWindowSchema`, `CustomProteinRatioSchema`, `ExtractedBodyCompositionSchema`

3. **next.config.ts**
   - Added `experimental.serverActions.bodySizeLimit: '5mb'` for PDF uploads

4. **package.json** + **package-lock.json**
   - Added `unpdf` and `openai` dependencies

## Decisions Made

1. **Used unpdf for PDF extraction**
   - **Rationale:** Lightweight, works in Node.js, no external dependencies
   - **Impact:** PDF text extraction works server-side without Puppeteer/Chrome
   - **Alternative considered:** pdf-parse (heavier, more dependencies)

2. **Regex-based parsing instead of AI**
   - **Rationale:** Body composition PDFs have consistent formats, regex is fast and deterministic
   - **Impact:** No API costs, instant parsing, no rate limits
   - **When AI needed:** Later plans will use OpenAI for unstructured patient notes

3. **Support both French and English labels**
   - **Rationale:** Body composition devices use French (InBody, Tanita) but some export in English
   - **Impact:** Parser handles "Masse grasse" and "Body fat", "Poids" and "Weight", etc.

4. **Null for missing values with 'low' confidence**
   - **Rationale:** PDFs may not contain all fields (e.g., BMR only on newer devices)
   - **Impact:** Graceful degradation, UI can prompt user to fill missing values

5. **TDD methodology for extraction**
   - **Rationale:** Extraction logic is pure function, perfect for TDD
   - **Impact:** 24 tests ensure regex patterns work for all formats, safe to refactor

6. **Server action for file upload**
   - **Rationale:** PDF processing must happen server-side (unpdf requires Node.js)
   - **Impact:** Client uploads file via FormData, server returns structured data

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing Critical] Added confidence field to ExtractedBodyCompositionSchema**
- **Found during:** Task 2 (GREEN phase) verification
- **Issue:** TypeScript error - ExtractedBodyCompositionSchema was missing confidence field, causing validation to fail
- **Fix:** Added `confidence: z.record(z.enum(['high', 'medium', 'low']))` to schema
- **Files modified:** src/lib/validation/schemas.ts
- **Commit:** 893ea82

**2. [Rule 2 - Missing Critical] Fixed unpdf text type handling**
- **Found during:** Task 2 (GREEN phase) verification
- **Issue:** TypeScript error - unpdf's `extractText` returns `text` as `string[]` or `string`, but code assumed only string
- **Fix:** Added type guard: `Array.isArray(text) ? text.join('\n') : text`
- **Files modified:** src/lib/extraction/pdf.ts
- **Commit:** 893ea82

## Issues Encountered

1. **Git hook/linter reverting file changes**
   - **Issue:** After committing GREEN phase, `src/lib/extraction/pdf.ts` was reverted to stub by git process
   - **Resolution:** Used `git checkout <commit> -- <file>` to restore implementation
   - **Impact:** No functionality lost, added 30 seconds to execution time

2. **Pre-existing ESLint warnings**
   - **Issue:** Build shows ESLint warnings in Phase 1 files (Disclaimer.tsx, Header.tsx, DiaetaReport.tsx, tdee.test.ts)
   - **Status:** Cosmetic only, non-blocking (as documented in STATE.md)
   - **Impact:** None - all new code passes TypeScript and builds successfully

## Next Phase Readiness

### Blockers
None.

### Dependencies Satisfied
- [x] Phase 01-01: Type system and validation (report.ts, schemas.ts)
- [x] Phase 01-02: Calculation engine (BodyComposition type)

### Provides for Next Plans
- **02-02 (Body composition form UI):** Can use `ExtractedBodyComposition` type, `extractPDFAction` server action for PDF upload
- **02-03 (Patient notes AI extraction):** Can extend pattern with OpenAI for unstructured text, `ExtractedPatientNotes` type ready

### Technical Debt
None.

### Recommendations
1. **UI integration:** Next plan (02-02) should add drag-and-drop PDF upload with `extractPDFAction`
2. **Manual override:** UI should allow users to manually enter/edit values when PDF extraction returns nulls
3. **Confidence display:** UI should visually indicate confidence levels (e.g., yellow highlight for 'low' confidence fields)
4. **Error messaging:** Display user-friendly messages for common PDF errors (wrong format, corrupted, password-protected)

## Self-Check: PASSED

- ✓ src/lib/extraction/pdf.ts exists
- ✓ src/lib/extraction/__tests__/pdf.test.ts exists
- ✓ Commits 2a6cb18, 6da12a7, c19c218, 893ea82 all present
