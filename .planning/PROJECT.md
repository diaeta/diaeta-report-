# Diaeta Report Generator

## What This Is

A web application for generating professional, evidence-based dietetic reports. The app takes body composition data (from PDF uploads) and patient notes (free text), calculates nutritional requirements, searches for current research, and generates comprehensive health program reports in the patient's preferred language with Diaeta branding.

## Core Value

Generate personalized, evidence-based dietetic reports quickly, replacing manual report creation while maintaining professional quality and scientific rigor.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Upload body composition PDF with automatic data extraction
- [ ] Manual editing of extracted body composition values
- [ ] Free text input for patient health summary, food preferences, and cultural background
- [ ] AI-powered extraction of structured data from free text notes
- [ ] Customizable intermittent fasting window (eating start/end times)
- [ ] Customizable protein ratio (g/kg body weight)
- [ ] Protein requirement calculation based on body weight
- [ ] Body composition analysis (body fat %, muscle mass, metabolic rate)
- [ ] Real-time web search for evidence-based research
- [ ] Personalized meal examples based on patient's culture
- [ ] Meal recommendations aligned with Mediterranean diet principles
- [ ] Full educational content inclusion (fasting protocol, what breaks fast, diet guidelines, bread recipes, satiety foods, fermented foods)
- [ ] Multi-language report generation (French, English, Arabic, Dutch, German, and others)
- [ ] Diaeta branding (logo, corporate colors #8cc63f green, #0096c9 blue)
- [ ] Professional report output with consistent layout

### Out of Scope

- Patient database/storage — one-time reports only
- User authentication — single user personal tool
- Team features — no multi-user support
- Mobile app — web-only for now
- Appointment scheduling — focus is report generation
- Payment processing — not a commercial SaaS

## Context

**Business Context:**
- Used by a single dietitian (Diaeta practice)
- Patients receive printed/digital reports as part of consultations
- Reports serve as educational roadmaps for intermittent fasting + Mediterranean diet
- International patient base requires multi-language support

**Technical Environment:**
- Body composition data comes from measurement devices generating PDFs
- Example format: "3941342 - 27 ans - 163 cm - 73.80 kg - Mesure du 06 février 2026 - 14_52.pdf"
- Contains metrics: age, height, weight, body fat %, muscle mass, metabolic rate

**Branding:**
- Logo: "Diaeta - Custom Made Diet" with DNA helix and green apple
- Primary colors: Green #8cc63f, Blue #0096c9
- Full palette from Paletton includes cyan variants (#0097C9, #14C2FB, #03C0FF) and green variants (#00D849, #00AD3A)

**Content Template:**
- Intermittent fasting protocol with customizable hours
- What's allowed during fasting (water, black coffee, tea, electrolytes)
- What breaks the fast (caloric beverages, sweeteners, protein sources)
- Mediterranean diet guidelines
- Evening meal recommendations (avoid vs prefer)
- Satiety-promoting foods list
- Fermented foods list
- Low-carb bread recipes (4 variants)
- Health benefits summary
- Monitoring and support section

## Constraints

- **Language**: Reports must support French, English, Arabic (RTL), Dutch, German, and be extensible to other languages
- **Branding**: All reports must use Diaeta visual identity consistently
- **Evidence-based**: Recommendations must be backed by real-time research, not just AI knowledge
- **Privacy**: No patient data stored — reports generated and delivered, then data discarded
- **Single User**: No need for authentication or multi-tenancy infrastructure

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Web app over desktop | Accessibility from any device, easier updates | — Pending |
| PDF upload with editing | Balance between automation and control | — Pending |
| Free text over forms | More natural workflow for dietitian, AI handles extraction | — Pending |
| Real-time research | Ensures current evidence, not outdated training data | — Pending |
| No patient storage | Simplifies privacy, GDPR compliance, reduces complexity | — Pending |

---
*Last updated: 2026-02-06 after initialization*
