# Project Research Summary

**Project:** Dietetic Report Generation Web App
**Domain:** Medical Nutrition Therapy / Clinical Nutrition Software
**Researched:** 2026-02-06
**Confidence:** HIGH

## Executive Summary

This is a dietetic report generation web application that combines body composition analysis, personalized protein calculations, culturally-adapted meal planning (Mediterranean diet, intermittent fasting protocols), and multi-language document generation. Based on comprehensive research, the recommended approach is a stateless, serverless Next.js 15 application using Claude Sonnet 4.5 for intelligent PDF parsing and structured data extraction, with no database requirement. The architecture follows a modular monolith pattern with parallel processing pipelines that simultaneously extract PDF data, parse free text with AI, and gather evidence-based research.

The competitive landscape shows that existing dietetic software platforms prioritize practice management (scheduling, billing, client portals) over clinical depth. Your opportunity lies in combining clinical rigor through evidence-based guidelines, specialized protocols (IF, Mediterranean diet), and multi-cultural food adaptation—a combination not comprehensively addressed by general-purpose platforms. The recommended stack leverages modern serverless architecture (Vercel), AI-powered automation (Claude API), and professional document generation (pdf-lib, docx) to create professional-grade reports in seconds.

Critical risks center on three areas: (1) AI content validation—studies show AI models systematically undercalculate nutrients by 28-49% without human oversight, (2) regulatory classification—product claims can inadvertently trigger FDA medical device requirements, and (3) data quality—incomplete food databases compromise all downstream recommendations. These risks are mitigated by building validation architecture from day one, maintaining wellness-focused product claims, and using multiple complementary food databases with proper citations.

## Key Findings

### Recommended Stack

The optimal technology stack for 2026 combines Next.js 15 with TypeScript for type safety in medical data, Claude Sonnet 4.5 for document understanding and structured extraction, and modern document generation libraries. The stateless architecture eliminates database complexity while enabling professional report generation with multi-language support. Deployment via Vercel's serverless platform provides zero-config hosting with edge runtime for globally distributed processing.

**Core technologies:**

- **Next.js 15 + React 19 + TypeScript 5**: Full-stack framework with server actions, edge runtime, and strict type safety for medical data accuracy
- **Claude Sonnet 4.5 API**: Best-in-class document understanding with 200K context window, $3/M input tokens, excellent multilingual support (French, Arabic, Dutch, German)
- **unpdf**: Modern PDF text extraction with metadata support, works across all runtimes (Node, browser, serverless, edge)
- **pdf-lib + docx**: Professional document generation for PDF and Word formats with template support and precise layout control
- **next-intl**: Next.js-optimized internationalization with server component support, type-safe translations, and ICU message formatting
- **Tavily Search API**: AI-first research API for evidence-based guidelines, 1000 free credits/month, optimized for RAG pipelines
- **Vercel**: Serverless deployment with generous free tier (100 GB-Hrs/month), automatic HTTPS, edge functions
- **Tailwind CSS + shadcn/ui**: Copy-paste component library built on Radix UI primitives, fully customizable for Diaeta branding

**What NOT to use:**
- Database (PostgreSQL, MongoDB): No persistence needed, adds complexity and security surface
- Authentication (NextAuth): Single user personal tool, skip auth entirely
- State management (Redux, Zustand): Server Components handle state, React hooks sufficient
- Microservices: Overkill for single-user app, modular monolith provides clarity without operational burden

### Expected Features

Research shows the dietetic software market differentiates between basic nutrition analysis tools (table stakes) and comprehensive clinical decision support platforms (differentiators). The competitive advantage lies in combining clinical depth (evidence-based guidelines, advanced body composition) with specialized protocols (IF, Mediterranean diet) and multi-cultural adaptation.

**Must have (table stakes):**
- Nutrition analysis (macros, energy, micronutrients vs RDA/DRI standards)
- Basic meal planning (breakfast, lunch, dinner, snacks)
- Report generation (professional PDF output with charts and tables)
- Nutrition calculations (BMR, TDEE, macro ratios, calorie targets)
- Progress tracking (weight, measurements, trends over time)

**Should have (competitive differentiators):**
- Body composition analysis (fat mass, lean mass, BMD from manual input or device integration)
- Advanced protein calculations (personalized based on age, weight, activity, goals, body composition)
- Multi-language document generation (French, English, Arabic, Dutch, German)
- Cultural food adaptation (meal plans adapted to Mediterranean, Middle Eastern, Asian preferences)
- Intermittent fasting protocol support (16:8, 5:2, alternate-day with meal timing guidance)
- Mediterranean diet specialization (pre-built meal plans, ingredient libraries, compliance scoring)
- Evidence-based guidelines integration (clinical practice guidelines with GRADE evidence levels)
- AI-powered report generation (auto-populate templates, generate PES statements in 20 seconds)

**Defer (v2+ features):**
- Practice management (scheduling, billing, multi-user support)
- Client engagement tools (mobile app, journaling, habit tracking, gamification)
- Telehealth integration (video calls, messaging)
- Real-time client feedback and accountability features
- All-in-one platform integration with existing practice software

**Anti-features (explicitly avoid):**
- Over-complexity and feature bloat (major cause of tool abandonment)
- Generic meal plans without personalization (reduces adherence)
- AI without clinical validation (dangerous for patient safety)
- Fragmented tool approach requiring multiple subscriptions

### Architecture Approach

The recommended architecture is a modular monolith with clear service boundaries, following a pipeline pattern with parallel processing. The stateless design eliminates database complexity while maintaining professional-grade functionality. Backend-for-Frontend (BFF) pattern provides frontend-specific API shaping, while orchestration layer coordinates parallel execution of PDF processing, AI parsing, and research retrieval.

**Major components:**

1. **API Layer (Express/FastAPI)**: Request validation, file upload handling, response formatting, error handling
2. **Orchestration Layer (Workflow Engine)**: Coordinates data flow between services, manages dependencies, handles parallel execution (PDF + AI + Research simultaneously)
3. **PDF Processor**: Extract body composition data from uploaded PDFs using unpdf with chunked page-by-page processing for granular error handling
4. **AI Service**: Text parsing and structure extraction via Claude API with validation layer and confidence scoring
5. **Research Service**: Web search and RAG pipeline using Tavily API for evidence-based recommendations with citations
6. **Calculation Engine**: Pure functions for protein requirements, BMR/TDEE, IF window logic, macro ratios
7. **Meal Generator**: Culturally-appropriate meal suggestions with Mediterranean diet knowledge base and cultural food databases
8. **Document Generator**: Template-based multi-language PDF/Word generation with i18n support, RTL handling (Arabic), and Diaeta branding

**Data flow pipeline:**
```
Upload (PDF + notes + preferences) →
Parallel Processing (PDF extract + AI parse + research search) →
Aggregation (orchestrator collects results) →
Computation (calculate requirements + generate meals) →
Generation (create multi-language document) →
Delivery (stream PDF to browser) →
Cleanup (delete temporary data)
```

**Build order (dependency-driven):**
- Phase 1: API Layer, Document Generator, Calculation Engine (no dependencies)
- Phase 2: PDF Processor, AI Service (depend on API Layer)
- Phase 3: Research Service, Meal Generator (depend on Phase 1 & 2)
- Phase 4: Orchestration Layer (depends on all services)
- Phase 5: Frontend (depends on complete API)

### Critical Pitfalls

Based on peer-reviewed research and regulatory documentation, five critical pitfalls threaten project success if not addressed in foundation architecture:

1. **Unvalidated AI-Generated Nutrition Content**: AI models systematically undercalculate energy by 36%, protein by 28%, and potassium by 49% without validation. Model variance shows energy recommendations ranging 1357-2273 kcal for the same patient. Prevention requires mandatory human-in-the-loop review, validation layer comparing AI output against established databases, confidence scoring, and test suites with edge cases.

2. **Regulatory Misclassification (FDA Medical Device)**: Product claims can inadvertently trigger FDA medical device oversight through "intended use" doctrine. Marketing language referencing diseases or clinical outcomes requires device clearance. Prevention requires legal review of all claims, maintaining "general wellness" bounds (nutrition, athletic performance, weight management for healthy individuals), avoiding diagnostic/treatment language, and staying current with FDA guidance (updated Jan 2026).

3. **Inadequate Data Privacy Architecture**: Health data mishandling leads to GDPR fines (4% global revenue) and HIPAA penalties ($100-$50K per violation). Prevention requires encryption (AES-256, TLS 1.3), minimum necessary data sharing, Business Associate Agreements with all vendors, regular security audits, access controls (MFA, audit logs), and privacy-by-design from day one.

4. **Incomplete Food Database Integration**: Single database (USDA only) has systematic gaps in fortified foods, branded items, regional Mediterranean foods. Prevention requires tiered database approach (USDA foundation + commercial database for branded foods + custom entries for regional foods), data quality scores, version control with timestamps, and adherence to CFDC (Comprehensive Food Data Citation) standard.

5. **Missing Clinical Validation Framework**: Reports without professional review mechanisms erode trust and create liability exposure. Prevention requires validation UI as core feature (side-by-side AI draft vs editable final), confidence scoring, explainable AI (show calculation logic and source data), audit trails, and quality metrics dashboard tracking validation time and common errors.

## Implications for Roadmap

Based on component dependencies, pitfall prevention requirements, and feature complexity, the roadmap should follow a 5-phase structure that prioritizes validation and compliance over automation speed.

### Phase 1: Foundation & Validation Architecture
**Rationale:** Build validation, privacy, and regulatory safeguards into architecture from day one—retrofitting is expensive and risky. This phase establishes the foundation that all other components depend on.

**Delivers:** API layer with file upload handling, document generation with Diaeta branding, nutrition calculation engine (protein, BMR/TDEE, IF windows), validation UI framework (side-by-side draft vs final), privacy architecture (encryption, minimal data), regulatory posture definition (wellness claims only).

**Addresses:** Table stakes features (report generation, basic calculations), architecture foundation (API Layer, Document Generator, Calculation Engine), critical pitfalls (AI validation framework, regulatory compliance, data privacy).

**Avoids:** Pitfall #1 (unvalidated AI content), Pitfall #2 (regulatory misclassification), Pitfall #3 (inadequate privacy), Pitfall #5 (missing validation framework).

**Stack elements:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, pdf-lib, React Hook Form + Zod, date-fns.

**Research flag:** Standard patterns, skip research-phase. Well-documented Next.js + TypeScript + form validation.

---

### Phase 2: Core Data Input & Food Database
**Rationale:** Once foundation is stable, add data extraction capabilities (PDF parsing, AI text processing) and food database integration. Multi-vendor PDF support prevents brittle parsing. Multi-database approach ensures data quality.

**Delivers:** PDF processor with unpdf (chunked processing, multi-vendor support, OCR fallback), AI service with Claude API (structured extraction, validation layer, confidence scores), food database integration (USDA + commercial API), nutrition analysis engine connecting calculations to food data.

**Uses:** unpdf (PDF extraction), Claude Sonnet 4.5 API (@anthropic-ai/sdk), USDA FoodData Central + Nutritionix/Edamam API, Zod (validation schemas).

**Implements:** PDF Processor component, AI Service component, tiered food database strategy.

**Addresses:** Must-have features (nutrition analysis with food database), differentiators (AI-powered extraction), critical pitfalls (food database completeness with CFDC citations, PDF parsing robustness).

**Avoids:** Pitfall #4 (incomplete food database), Pitfall #6 (PDF parsing over-simplification with single-vendor testing).

**Research flag:** Skip research-phase for PDF parsing (standard patterns). Consider lightweight research for commercial food database selection (licensing costs, coverage comparison).

---

### Phase 3: Enhancement Services & Specialized Protocols
**Rationale:** With data input working, add enhancement services that differentiate the product: evidence-based research, culturally-adapted meal planning, specialized diet protocols (IF, Mediterranean).

**Delivers:** Research service with Tavily API + RAG pipeline (search, retrieval, summarization, citations), meal generator with cultural adaptation (Mediterranean, Middle Eastern, Asian food databases), IF protocol templates (16:8, 5:2, meal timing guidance), Mediterranean diet meal plans (compliance scoring, ingredient libraries), body composition analysis input (manual entry, validation ranges).

**Uses:** Tavily Search API, LangChain (RAG orchestration), custom cultural food databases, advanced protein calculation algorithms.

**Implements:** Research Service component, Meal Generator component, specialized protocol logic.

**Addresses:** Differentiator features (evidence-based guidelines, cultural food adaptation, IF protocols, Mediterranean specialization, advanced protein calculations, body composition analysis).

**Avoids:** Pitfall #10 (citation standard non-compliance with CFDC), Pitfall #7 (translation without cultural context for food terminology).

**Research flag:** May need lightweight research for cultural food databases (Mediterranean, Middle Eastern ingredient coverage). RAG pipeline uses standard LangChain patterns (skip deep research).

---

### Phase 4: Orchestration & Clinical Integration
**Rationale:** Integrate all services with workflow orchestration for parallel processing (PDF + AI + Research simultaneously). Add clinical validation workflows that ensure professional review before report delivery.

**Delivers:** Orchestration layer (workflow engine with dependency management, parallel execution, error handling), validation UI (side-by-side review, highlight changes, audit trail, approval checklist), evidence-based citations (structured citations table, CFDC compliance, automated formatting), quality metrics dashboard (validation time, common errors, confidence scores).

**Implements:** Orchestration Layer component, clinical validation framework, citation management system.

**Addresses:** Architecture goal (parallel processing reduces total time from 18s to 10s), differentiators (evidence-based guidelines with citations), critical pitfall (clinical validation framework).

**Avoids:** Pitfall #5 (missing clinical validation), Pitfall #8 (poor workflow integration), anti-pattern (synchronous sequential processing wastes time).

**Research flag:** Skip research-phase. Workflow orchestration and validation UI use established patterns.

---

### Phase 5: Multi-Language & Polish
**Rationale:** Final phase adds multi-language support across 5 languages with culturally-adapted terminology and RTL support. This is high-value but not MVP-blocking, allowing earlier phases to validate core functionality.

**Delivers:** next-intl integration (type-safe translations, ICU message formatting, server component support), nutrition terminology glossary (validated translations by native-speaking dietitians), multi-language document templates (separate LTR and RTL variants), cultural adaptation (food examples, meal timing, portion norms vary by language/culture), translation workflow (translation memory, terminology consistency).

**Uses:** next-intl, translation memory database, nutrition terminology glossary (French, English, Arabic, Dutch, German).

**Implements:** Multi-language architecture, RTL support (Arabic), cultural adaptation layer.

**Addresses:** Differentiator features (multi-language document generation, cultural food adaptation at linguistic level).

**Avoids:** Pitfall #7 (translation without cultural context), anti-pattern (inline translation strings, monolithic templates).

**Research flag:** May need lightweight research for medical/nutrition terminology validation in target languages. Consider professional translation service selection.

---

### Phase Ordering Rationale

**Dependency-driven sequencing:**
- Phase 1 has zero dependencies and establishes foundation for all other work
- Phase 2 depends on API Layer from Phase 1
- Phase 3 depends on AI Service (Phase 2) for cultural extraction and Calculation Engine (Phase 1) for targets
- Phase 4 depends on all service components existing to orchestrate them
- Phase 5 depends on complete report generation pipeline to translate

**Risk mitigation through early validation:**
- Building validation architecture in Phase 1 prevents technical debt from unvalidated AI content
- Privacy-by-design in Phase 1 avoids costly security retrofits
- Regulatory posture defined in Phase 1 prevents inadvertent medical device classification

**Incremental value delivery:**
- Phase 1 complete: Can generate branded document with hardcoded data
- Phase 2 complete: Can generate document with real PDF + text input
- Phase 3 complete: Can generate document with research + cultural meals
- Phase 4 complete: Can generate document with optimized parallel processing
- Phase 5 complete: Full multi-language application

**Pitfall prevention timeline:**
- Critical pitfalls (#1-5) addressed in Phases 1-2 (foundation)
- Moderate pitfalls (#6-10) addressed in Phases 3-4 (enhancement)
- Minor pitfalls (#11-13) can be addressed post-MVP

### Research Flags

**Phases likely needing deeper research during planning:**
- **Phase 2 (Food Database Selection)**: Compare commercial database licensing costs, coverage, API reliability (Nutritionix vs Edamam vs ESHA). Estimated 2-4 hours research.
- **Phase 3 (Cultural Food Databases)**: Identify sources for Mediterranean, Middle Eastern ingredient data with nutritional composition. May need dietitian consultation. Estimated 3-5 hours research.
- **Phase 5 (Medical Terminology Translation)**: Validate nutrition/medical terminology translations with native speakers. Consider professional medical translation service. Estimated 4-6 hours research + consultation.

**Phases with standard patterns (skip research-phase):**
- **Phase 1 (Foundation)**: Next.js + TypeScript + form validation are well-documented. PDF generation with pdf-lib has comprehensive docs (verified via Context7).
- **Phase 2 (PDF Parsing)**: unpdf and PDF text extraction have standard patterns. OCR fallback (Tesseract) well-documented.
- **Phase 3 (RAG Pipeline)**: LangChain RAG patterns extensively documented. Tavily API has clear integration docs.
- **Phase 4 (Orchestration)**: Workflow patterns and validation UI use established frontend/backend practices.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Core technologies verified via Context7 (/vercel/next.js, /hopding/pdf-lib, /websites/docx_js, /amannn/next-intl). Version recommendations based on official changelogs and 2026 sources. |
| Features | HIGH | Multiple authoritative sources (Practice Better, Capterra, GetApp, Nutrium, NutriAdmin market analyses). Consistent patterns across 2026 dietetic software comparisons. MDPI and PMC studies validate feature priorities. |
| Architecture | HIGH | Established architectural patterns (modular monolith, BFF, RAG, stateless sessions) verified across multiple Azure, AWS, and independent architecture sources. Build order based on clear dependency analysis. |
| Pitfalls | MEDIUM-HIGH | AI content accuracy backed by 2026 Frontiers in Nutrition and British Journal of Nutrition peer-reviewed studies. Regulatory landscape based on official FDA guidance (Jan 2026). Privacy requirements from GDPR/HIPAA documentation. Food database quality from PMC and Advances in Nutrition evaluations. Clinical integration from practitioner surveys (PMC). |

**Overall confidence:** HIGH

The research is grounded in official documentation (Context7 libraries, FDA guidance, GDPR/HIPAA requirements), 2026-dated market analyses from authoritative sources (Practice Better, professional software comparison sites), and peer-reviewed scientific literature (Frontiers in Nutrition, British Journal of Nutrition, MDPI, PMC studies). Stack recommendations are verified against current versions and best practices. Architecture patterns are established industry standards. Pitfall identification draws from recent scientific studies (2026) and regulatory updates (FDA Jan 2026, HIPAA Feb 2026).

### Gaps to Address

**During Phase 2 planning:**
- **Food database licensing costs**: USDA is free but incomplete. Nutritionix ($50-200/month) vs Edamam ($69-249/month) vs ESHA Research (enterprise pricing) comparison needed. Validate API rate limits, branded food coverage, update frequency. Decision impacts ongoing costs.

**During Phase 3 planning:**
- **Evidence-based guideline format**: Clinical practice guidelines (Academy of Nutrition and Dietetics, Dietary Guidelines 2025-2030) may be available as PDFs, databases, or APIs. Research optimal integration method. GRADE evidence levels need structured format for citation.

**During Phase 5 planning:**
- **Medical terminology translation validation**: Machine translation of nutrition/medical terms requires native-speaking dietitian review for accuracy. Budget for professional medical translation service vs in-house validation. Arabic RTL rendering may have library-specific quirks.

**Deferred to post-MVP:**
- **Body composition device APIs**: If integrating with BIA scales (InBody, Tanita) or DEXA scanners later, research device APIs and data formats. Most devices offer Bluetooth APIs or web platforms with REST APIs. Not needed for manual input MVP.
- **EHR integration**: If expanding to multi-client practice management, research HL7 FHIR standards and EHR vendor APIs (Epic, Cerner, Athenahealth). Not needed for personal use.
- **Real-time food tracking**: If adding client-facing features, research mobile app frameworks (React Native vs Flutter) and real-time sync (Firebase vs Supabase). Not in scope for dietitian-facing report generator.

## Sources

### Primary (HIGH confidence)

**Technology Stack:**
- Context7: /vercel/next.js — Next.js 15 features, App Router, Server Actions, async request APIs, Turbopack
- Context7: /hopding/pdf-lib — PDF creation and modification API, template support
- Context7: /websites/docx_js — Word document generation API
- Context7: /amannn/next-intl — Next.js internationalization with Server Component support
- Anthropic Official Documentation — Claude Sonnet 4.5 API, pricing ($3/M input, $15/M output), 200K context window
- Next.js Official Blog — [Next.js 15 Release](https://nextjs.org/blog/next-15)
- Vercel Documentation — Serverless functions, deployment configuration, free tier limits

**Market Research:**
- Practice Better — [6 Best Nutritionist Software Tools for 2026](https://practicebetter.io/blog/the-6-best-nutritionist-software-tools-for-2026)
- Capterra — [Best Nutritionist Software 2026](https://www.capterra.com/nutritionist-software/)
- GetApp — [Best Nutritionist Software 2026 - Reviews on 61+ Tools](https://www.getapp.com/healthcare-pharmaceuticals-software/nutritionist/)
- Research and Markets — [Nutrition Software Market - Global Forecast 2025-2030](https://www.researchandmarkets.com/reports/6144533/nutrition-software-market-global-forecast)

**Architecture Patterns:**
- Azure Architecture Center — [Generate Documents from Your Data](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/idea/generate-documents-from-your-data)
- Azure Architecture Center — [Backends for Frontends Pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends)
- Kislayverma — [Architecture Pattern: Orchestration via Workflows](https://kislayverma.com/software-architecture/architecture-pattern-orchestration-via-workflows/)
- ByteByteGo — [Stateless Architecture: The Key to Building Scalable and Resilient Systems](https://blog.bytebytego.com/p/stateless-architecture-the-key-to)

**Regulatory Compliance:**
- AHA News — [FDA Guidance: Wellness Products and CDS Software (Jan 2026)](https://www.aha.org/news/headline/2026-01-06-fda-issues-guidance-wellness-products-clinical-decision-support-software)
- FDA Law Blog — [Deregulation on the Menu: Big Changes for Wellness and CDS Technologies](https://www.fdalawblog.com/2026/01/articles/fda/deregulation-on-the-menu-big-changes-for-wellness-and-cds-technologies/)
- Cookie Script — [HIPAA Guide 2026](https://cookie-script.com/privacy-laws/hipaa-guide-2026)

### Secondary (MEDIUM confidence)

**AI Content Validation:**
- Frontiers in Nutrition — [AI Diet Plans Underestimate Nutrient Intake (2026 study)](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2026.1765598/abstract) — Energy undercalculated 36%, protein 28%, potassium 49%
- British Journal of Nutrition — [AI-based Dietary Assessment Accuracy](https://www.cambridge.org/core/journals/british-journal-of-nutrition/article/validity-and-accuracy-of-artificial-intelligencebased-dietary-intake-assessment-methods-a-systematic-review/6829E54E37F38BB07D09A97D5982C73D)
- PMC — [AI in Personalized Nutrition](https://pmc.ncbi.nlm.nih.gov/articles/PMC12193492/)

**Food Database Quality:**
- PMC — [Data Quality in Nutrient Databases](https://pmc.ncbi.nlm.nih.gov/articles/PMC10201679/)
- Advances in Nutrition — [Nutrient Database Evaluation](https://advances.nutrition.org/article/S2161-8313(23)00264-8/fulltext)
- PMC — [Food Data Citation Standard (CFDC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10751823/)

**Evidence-Based Practice:**
- British Journal of Nutrition — [Nature of Evidence Base for Nutrition Interventions](https://www.cambridge.org/core/journals/british-journal-of-nutrition/article/nature-of-the-evidence-base-and-approaches-to-guide-nutrition-interventions-for-individuals-a-position-paper-from-the-academy-of-nutrition-sciences/30E4D48042CD3A103DEBC56AB5F82F0B)
- PMC — [Philosophy of Evidence-Based Principles in Nutrition](https://pmc.ncbi.nlm.nih.gov/articles/PMC6543447/)
- Eat Right Pro — [Evidence-Based Nutrition Practice Guidelines](https://www.eatrightpro.org/practice/guidelines-and-positions/evidence-based-nutrition-practice-guidelines)

**Translation & Internationalization:**
- SimpleLocalize — [Best i18n libraries for React & Next.js](https://simplelocalize.io/blog/posts/the-most-popular-react-localization-libraries/)
- Crowdin — [React i18n Complete Tutorial](https://crowdin.com/blog/react-i18n)
- MDPI Nutrients — [Large Language Models in Nutrition](https://www.mdpi.com/2072-6643/18/1/23)

**PDF Processing:**
- GitHub — [unpdf Repository](https://github.com/unjs/unpdf) — Modern PDF text extraction
- Strapi — [7 Best JavaScript PDF Parsing Libraries for Node.js 2025](https://strapi.io/blog/7-best-javascript-pdf-parsing-libraries-nodejs-2025)
- AWS Architecture Blog — [Building a Scalable Document Pre-Processing Pipeline](https://aws.amazon.com/blogs/architecture/building-a-scalable-document-pre-processing-pipeline/)

**RAG Architecture:**
- Dev.to — [RAG in 2026: A Practical Blueprint for Retrieval-Augmented Generation](https://dev.to/suraj_khaitan_f893c243958/-rag-in-2026-a-practical-blueprint-for-retrieval-augmented-generation-16pp)
- Techment — [RAG in 2026: How Retrieval-Augmented Generation Works for Enterprise AI](https://www.techment.com/blogs/rag-in-2026-enterprise-ai/)
- AIMultiple — [Top 10+ Agentic Orchestration Frameworks & Tools in 2026](https://research.aimultiple.com/agentic-orchestration/)

### Tertiary (validation recommended)

**Cost Estimates:**
- Vercel pricing (free tier: 100 GB-Hrs serverless execution/month)
- Anthropic API pricing (Claude Sonnet 4.5: $3/M input, $15/M output)
- Tavily Search API (1000 free credits/month, $0.008/credit after)
- Commercial food database pricing (Nutritionix: $50-200/month, Edamam: $69-249/month) — needs direct vendor confirmation

**Device Integration:**
- InBody API documentation (Bluetooth and web platform)
- Tanita professional scale APIs
- SECA medical device integrations
- Needs validation during Phase 3 if device integration prioritized over manual input

---

*Research completed: 2026-02-06*
*Ready for roadmap: yes*
