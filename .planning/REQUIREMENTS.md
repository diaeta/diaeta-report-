# Requirements: Diaeta Report Generator

**Defined:** 2026-02-06
**Core Value:** Generate personalized, evidence-based dietetic reports quickly, replacing manual report creation while maintaining professional quality and scientific rigor.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Data Input

- [ ] **INPUT-01**: User can upload body composition PDF for automatic data extraction
- [ ] **INPUT-02**: User can manually edit/correct extracted body composition values
- [ ] **INPUT-03**: User can enter free text notes about patient (health, preferences, culture)
- [ ] **INPUT-04**: AI extracts structured data from free text notes (allergies, likes, dislikes, cultural background, health conditions)
- [ ] **INPUT-05**: User can set custom intermittent fasting window (start/end times)
- [ ] **INPUT-06**: User can set custom protein ratio (g/kg body weight)
- [ ] **INPUT-07**: User can select report language (French, English, Arabic, Dutch, German)

### Calculations & Analysis

- [ ] **CALC-01**: System calculates daily protein requirements based on body weight and ratio
- [ ] **CALC-02**: System displays body composition metrics (body fat %, muscle mass, metabolic rate)
- [ ] **CALC-03**: System calculates TDEE and caloric targets
- [ ] **CALC-04**: System shows ranges for body composition (not absolute values) accounting for measurement variability

### Meal Planning

- [ ] **MEAL-01**: System generates meal examples based on patient's cultural background
- [ ] **MEAL-02**: System provides IF protocol templates with customizable eating windows
- [ ] **MEAL-03**: System ensures meal suggestions comply with Mediterranean diet principles
- [ ] **MEAL-04**: Meal suggestions adapt to patient's food preferences (likes/dislikes)
- [ ] **MEAL-05**: Meal suggestions respect patient's allergies and restrictions

### Report Generation

- [ ] **REPORT-01**: System generates professional report with Diaeta branding (logo, colors #8cc63f, #0096c9)
- [ ] **REPORT-02**: Report includes real-time evidence citations from research
- [ ] **REPORT-03**: Report available in multiple languages (French, English, Arabic, Dutch, German)
- [ ] **REPORT-04**: Arabic reports support RTL layout
- [ ] **REPORT-05**: Report follows consistent professional layout template

### Educational Content

- [ ] **CONTENT-01**: Report includes full intermittent fasting protocol guidelines
- [ ] **CONTENT-02**: Report includes what's allowed during fasting window
- [ ] **CONTENT-03**: Report includes what breaks the fast
- [ ] **CONTENT-04**: Report includes Mediterranean diet guidelines
- [ ] **CONTENT-05**: Report includes evening meal recommendations
- [ ] **CONTENT-06**: Report includes satiety-promoting foods list
- [ ] **CONTENT-07**: Report includes fermented foods list
- [ ] **CONTENT-08**: Report includes low-carb bread recipes (4 variants)
- [ ] **CONTENT-09**: Report includes health benefits summary
- [ ] **CONTENT-10**: Report includes monitoring and support section

### Validation & Quality

- [ ] **VALID-01**: AI-extracted values display confidence indicators
- [ ] **VALID-02**: User can review and approve AI-generated content before final report
- [ ] **VALID-03**: Nutritional calculations validated against evidence-based formulas
- [ ] **VALID-04**: System stays in "general wellness" territory (no medical diagnoses)

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Enhanced Features

- **ENHANCE-01**: Word document (.docx) output option
- **ENHANCE-02**: Additional languages beyond initial 5
- **ENHANCE-03**: Patient history tracking across sessions
- **ENHANCE-04**: Expanded food database with commercial licensing
- **ENHANCE-05**: Body composition device API integration
- **ENHANCE-06**: Custom template editor for report sections

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Patient database | One-time reports only, simplifies privacy/GDPR |
| User authentication | Single user personal tool |
| Team/multi-user support | Not needed for personal practice |
| Appointment scheduling | Focus is report generation, not practice management |
| Payment processing | Not a commercial SaaS |
| Mobile app | Web-first, accessible from any device |
| Real-time chat/telehealth | Out of scope for report generator |
| Medical diagnoses | Regulatory risk (FDA medical device classification) |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| INPUT-01 | Phase 2 | Pending |
| INPUT-02 | Phase 2 | Pending |
| INPUT-03 | Phase 2 | Pending |
| INPUT-04 | Phase 2 | Pending |
| INPUT-05 | Phase 2 | Pending |
| INPUT-06 | Phase 2 | Pending |
| INPUT-07 | Phase 4 | Pending |
| CALC-01 | Phase 1 | Pending |
| CALC-02 | Phase 1 | Pending |
| CALC-03 | Phase 1 | Pending |
| CALC-04 | Phase 1 | Pending |
| MEAL-01 | Phase 3 | Pending |
| MEAL-02 | Phase 3 | Pending |
| MEAL-03 | Phase 3 | Pending |
| MEAL-04 | Phase 3 | Pending |
| MEAL-05 | Phase 3 | Pending |
| REPORT-01 | Phase 1 | Pending |
| REPORT-02 | Phase 3 | Pending |
| REPORT-03 | Phase 4 | Pending |
| REPORT-04 | Phase 4 | Pending |
| REPORT-05 | Phase 1 | Pending |
| CONTENT-01 | Phase 3 | Pending |
| CONTENT-02 | Phase 3 | Pending |
| CONTENT-03 | Phase 3 | Pending |
| CONTENT-04 | Phase 3 | Pending |
| CONTENT-05 | Phase 3 | Pending |
| CONTENT-06 | Phase 3 | Pending |
| CONTENT-07 | Phase 3 | Pending |
| CONTENT-08 | Phase 3 | Pending |
| CONTENT-09 | Phase 3 | Pending |
| CONTENT-10 | Phase 3 | Pending |
| VALID-01 | Phase 2 | Pending |
| VALID-02 | Phase 1 | Pending |
| VALID-03 | Phase 1 | Pending |
| VALID-04 | Phase 1 | Pending |

**Coverage:**
- v1 requirements: 35 total
- Mapped to phases: 35 ✓
- Unmapped: 0

---
*Requirements defined: 2026-02-06*
*Last updated: 2026-02-06 after roadmap creation*
