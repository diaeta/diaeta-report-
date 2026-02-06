# Roadmap: Diaeta Report Generator

**Created:** 2026-02-06
**Depth:** Quick (3-5 phases)
**Core Value:** Generate personalized, evidence-based dietetic reports quickly

## Milestone 1: v1 Release

### Phase 1: Foundation & Document Generation

**Goal:** User can generate professional branded reports with validated calculations

**Plans:** 5 plans (4 waves)

Plans:
- [x] 01-01-PLAN.md - Project setup + type definitions
- [x] 01-02-PLAN.md - TDD: BMR, TDEE, protein, body composition calculations
- [x] 01-03-PLAN.md - PDF template + Diaeta branding
- [x] 01-04-PLAN.md - Workflow store + UI (Input/Review/Export)
- [x] 01-05-PLAN.md - Landing page + end-to-end verification

**Requirements:**
- REPORT-01: Diaeta branding (logo, colors)
- REPORT-05: Professional layout template
- CALC-01: Calculate daily protein requirements
- CALC-02: Display body composition (fat %, muscle, BMR)
- CALC-03: Calculate TDEE and caloric targets
- CALC-04: Show ranges for body composition
- VALID-02: Review/approve AI content before final report
- VALID-03: Evidence-based calculation validation
- VALID-04: Stay in "general wellness" territory

**Success Criteria:**
1. User sees Diaeta-branded PDF with logo and corporate colors (#8cc63f, #0096c9)
2. User can review and approve generated content before final export
3. Protein, TDEE, and body composition calculations match evidence-based formulas
4. Report displays consistent professional layout matching template
5. System displays "general wellness" disclaimer, no medical diagnoses

---

### Phase 2: Data Input & Extraction

**Goal:** User can upload body composition data and provide patient notes with AI-powered extraction

**Plans:** 4 plans (3 waves)

Plans:
- [ ] 02-01-PLAN.md - Types extension + PDF extraction with TDD
- [ ] 02-02-PLAN.md - AI extraction with OpenAI structured outputs
- [ ] 02-03-PLAN.md - Store extension + extraction UI components
- [ ] 02-04-PLAN.md - Workflow integration + end-to-end verification

**Requirements:**
- INPUT-01: Upload body composition PDF for automatic extraction
- INPUT-02: Manually edit/correct extracted values
- INPUT-03: Enter free text notes about patient
- INPUT-04: AI extracts structured data from free text
- INPUT-05: Set custom fasting window (start/end times)
- INPUT-06: Set custom protein ratio (g/kg)
- VALID-01: Confidence indicators for AI extraction

**Success Criteria:**
1. User uploads PDF and sees extracted body composition values (fat %, muscle mass, BMR)
2. User can edit any extracted value before proceeding
3. User enters free text notes and AI extracts: allergies, preferences, cultural background, health conditions
4. AI-extracted data shows confidence indicators (high/medium/low)
5. User sets custom fasting window and protein ratio that appear in report

---

### Phase 3: Personalization & Content

**Goal:** User can generate personalized, evidence-based reports with culturally-adapted meal plans

**Requirements:**
- MEAL-01: Cultural meal examples
- MEAL-02: IF protocol templates with custom times
- MEAL-03: Mediterranean diet compliance
- MEAL-04: Adapt to food preferences
- MEAL-05: Respect allergies/restrictions
- CONTENT-01: Fasting protocol guidelines
- CONTENT-02: What's allowed during fasting
- CONTENT-03: What breaks the fast
- CONTENT-04: Mediterranean diet guidelines
- CONTENT-05: Evening meal recommendations
- CONTENT-06: Satiety-promoting foods list
- CONTENT-07: Fermented foods list
- CONTENT-08: Low-carb bread recipes (4 variants)
- CONTENT-09: Health benefits summary
- CONTENT-10: Monitoring and support section
- REPORT-02: Evidence citations from research

**Success Criteria:**
1. Report includes meal examples from patient's cultural background (e.g., Middle Eastern, European, etc.)
2. IF protocol shows patient's custom eating window with adjusted times
3. All educational content sections appear in report (fasting, Mediterranean, bread recipes, foods lists)
4. Report includes real-time research citations with links/references
5. Meal suggestions exclude patient's allergies and incorporate preferences

---

### Phase 4: Multi-Language Support

**Goal:** User can generate reports in multiple languages with proper cultural adaptation

**Requirements:**
- INPUT-07: Select report language
- REPORT-03: Multi-language (French, English, Arabic, Dutch, German)
- REPORT-04: RTL support for Arabic

**Success Criteria:**
1. User can select from 5 languages (FR, EN, AR, NL, DE) before generating report
2. Report text displays correctly in selected language with proper nutrition terminology
3. Arabic reports display with proper RTL layout
4. Cultural food examples adapt to language/region context

---

## Coverage Summary

| Category | Requirements | Mapped |
|----------|--------------|--------|
| Data Input | 7 | 7 |
| Calculations | 4 | 4 |
| Meal Planning | 5 | 5 |
| Report Generation | 5 | 5 |
| Educational Content | 10 | 10 |
| Validation | 4 | 4 |
| **Total** | **35** | **35** |

## Phase Dependencies

```
Phase 1 (Foundation)
    |
Phase 2 (Data Input) --- depends on document generation from Phase 1
    |
Phase 3 (Personalization) --- depends on data extraction from Phase 2
    |
Phase 4 (Multi-Language) --- depends on content from Phase 3
```

---
*Roadmap created: 2026-02-06*
*Last updated: 2026-02-06 after Phase 2 planning*
