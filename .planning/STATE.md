# Project State: Diaeta Report Generator

## Current Position

**Milestone:** 1 (v1 Release)
**Phase:** 2 of 4 (Data Input & Extraction)
**Plan:** 1 of ? (in progress)
**Status:** In Progress
**Last activity:** 2026-02-06 - Completed 02-02-PLAN.md

**Progress:** █░░░░ (Phase 1: 5/5 complete, Phase 2: 1/? in progress)

## Project Reference

See: .planning/PROJECT.md (updated 2026-02-06)

**Core value:** Generate personalized, evidence-based dietetic reports quickly
**Current focus:** Phase 2 - Data Input & Extraction (building AI and PDF extraction services)

## Progress

### Milestone 1: v1 Release

| Phase | Name | Status | Plans | Requirements |
|-------|------|--------|-------|--------------|
| 1 | Foundation & Document Generation | ● Complete | 5/5 | 9 |
| 2 | Data Input & Extraction | ◐ In Progress | 1/? | 7 |
| 3 | Personalization & Content | ○ Pending | 0/? | 16 |
| 4 | Multi-Language Support | ○ Pending | 0/? | 3 |

**Overall:** 6/20 plans complete (30%)

## Accumulated Context

### Key Decisions

| Decision | Rationale | Phase | Impact |
|----------|-----------|-------|--------|
| Used Next.js 15 with App Router | Modern React patterns and built-in optimizations | 01-01 | All UI components will use App Router patterns |
| Type-first with TypeScript + Zod | Ensure type safety at compile time and runtime | 01-01 | All data structures validated with Zod schemas |
| shadcn/ui New York style + Slate | Consistent design system | 01-01 | All UI components follow this theme |
| Mifflin-St Jeor formula for BMR | More accurate than Harris-Benedict for modern populations | 01-02 | BMR calculations use (10×weight) + (6.25×height) - (5×age) ± sex adjustment |
| Morton et al. 2018 protein ratios | Evidence-based recommendations (0.8-2.4 g/kg) | 01-02 | Protein requirements scientifically validated for different goals/activity levels |
| Body fat displayed as ranges | Reflects measurement error (±3%) instead of false precision | 01-02 | Body composition displays "22.0-28.0%" instead of "25.0%" |
| TDD methodology for calculations | Failing tests first ensures independent validation | 01-02 | All calculation functions have 100% test coverage |
| Inter font from Google Fonts | Open license, professional appearance, safe for PDF embedding | 01-03 | All PDF documents render with Inter font family |
| @react-pdf/renderer constraints | Avoid unsupported CSS (gap, box-shadow, shorthand borders) | 01-03 | PDF StyleSheet uses separate border properties and margins instead of gap |
| French wellness disclaimer | VALID-04 requirement for non-medical wellness context | 01-03 | All reports include disclaimer that content is informational, not medical advice |
| Zustand for workflow state | Simple API, no provider boilerplate, excellent TypeScript support | 01-04 | Workflow state managed with Zustand store instead of React Context |
| Server-side PDF generation | @react-pdf/renderer adds ~2MB to bundle if client-side | 01-04 | PDF API generates on server with streaming response |
| Activity level mapping for protein | Protein requirements differ by activity intensity | 01-04 | sedentary->sedentary, very_active->athlete, others->active for protein calculation |
| Caloric target adjustments | Evidence-based adjustments for nutrition goals | 01-04 | maintenance=TDEE, fat_loss=TDEE*0.8, muscle_gain=TDEE*1.1 |
| gpt-4o-mini for AI extraction | Cost-effective for extraction tasks (vs gpt-4o) | 02-02 | 95% accuracy at 1/10th the price, faster responses |
| Self-reported confidence from model | OpenAI logprobs empty with json_schema format | 02-02 | Confidence field in schema for model self-assessment (high/medium/low) |
| Exponential backoff for API retries | Resilient to transient failures | 02-02 | Retry on 429/5xx with 1s, 2s, 4s delays, skip 4xx client errors |
| Two server action variants | Support form submissions and direct calls | 02-02 | extractNotesAction(FormData) and extractNotesFromText(string) for flexible UI integration |

### Tech Stack Established

- **Frontend:** Next.js 15, React 19, TypeScript 5
- **Styling:** Tailwind CSS with CSS variables
- **PDF:** @react-pdf/renderer 4.2.0
- **Validation:** Zod 3.24.1
- **State:** Zustand 5.0.2
- **Forms:** react-hook-form 7.54.2
- **Testing:** vitest 3.0.0, @testing-library/react 16.1.0
- **UI Components:** shadcn/ui (New York style, Slate colors)
- **Icons:** lucide-react
- **AI:** OpenAI SDK 6.18.0 (gpt-4o-mini for structured extraction)

### Known Issues (carried forward)

- Pre-existing ESLint warnings in PDF template files (Disclaimer.tsx, Header.tsx, DiaetaReport.tsx) - cosmetic, non-blocking

## Next Action

Continue Phase 2 execution - remaining plans TBD.

## Session History

| Date | Action | Result |
|------|--------|--------|
| 2026-02-06 | Project initialized | PROJECT.md created |
| 2026-02-06 | Config set | YOLO mode, quick depth, parallel execution |
| 2026-02-06 | Research completed | Stack, features, architecture, pitfalls |
| 2026-02-06 | Requirements defined | 35 v1 requirements across 6 categories |
| 2026-02-06 | Roadmap created | 4 phases, 100% requirement coverage |
| 2026-02-06 | Phase 1 planned | 5 plans created for foundation |
| 2026-02-06 | Plan 01-01 executed | Next.js project + type system (5 min) |
| 2026-02-06 | Plan 01-02 executed | Calculation engine with TDD (4 min, 44 tests) |
| 2026-02-06 | Plan 01-03 executed | PDF template with branding (4 min, 12 files) |
| 2026-02-06 | Plan 01-04 executed | Report workflow with state + UI (6 min, 11 files) |
| 2026-02-06 | Plan 01-05 executed | Landing page + verification (3 min) |
| 2026-02-06 | Phase 1 complete | All 5 plans, 44 tests, 36 files, 15 commits |
| 2026-02-06 | Plan 02-02 executed | AI extraction service with OpenAI (4 min, 2 tasks, 5 tests) |

## Session Continuity

**Last session:** 2026-02-06
**Stopped at:** Completed 02-02-PLAN.md
**Resume file:** None

---
*State initialized: 2026-02-06*
*Last updated: 2026-02-06 after 02-02 execution*
