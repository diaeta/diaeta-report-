# Architecture Patterns

**Domain:** Dietetic Report Generation Web App
**Researched:** 2026-02-06
**Confidence:** HIGH

## Recommended Architecture

Given the project requirements (single user, stateless, PDF processing, AI-powered text extraction, research integration, multi-language document generation), a **modular monolith with clear service boundaries** is recommended over microservices.

**Rationale:** For a single-user application, a monolith provides faster development, simpler testing, easier deployment, and avoids the operational overhead of distributed systems while still maintaining clear component boundaries for future extraction if needed.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (SPA)                          │
│  ┌──────────────┐  ┌───────────────┐  ┌──────────────────────┐ │
│  │  PDF Upload  │  │  Form Inputs  │  │  Report Preview      │ │
│  │  Interface   │  │  & Editor     │  │  & Download          │ │
│  └──────────────┘  └───────────────┘  └──────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↓ HTTP/REST API
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Modular Monolith)                   │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              API LAYER (Express/FastAPI)                  │  │
│  │  - Request validation                                     │  │
│  │  - File upload handling                                   │  │
│  │  - Response formatting                                    │  │
│  │  - Error handling                                         │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           ORCHESTRATION LAYER (Workflow Engine)           │  │
│  │  - Coordinates data flow between services                │  │
│  │  - Manages task dependencies                             │  │
│  │  - Handles parallel execution (PDF + AI + Research)      │  │
│  │  - Aggregates results for report generation              │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              ↓                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────────────┐   │
│  │   PDF       │  │    AI       │  │    Research          │   │
│  │  Processor  │  │  Service    │  │    Service           │   │
│  │             │  │             │  │                      │   │
│  │ • Extract   │  │ • Text      │  │ • Web search         │   │
│  │   data      │  │   parsing   │  │ • Evidence           │   │
│  │ • OCR       │  │ • Structure │  │   retrieval          │   │
│  │ • Validate  │  │   extract   │  │ • RAG pipeline       │   │
│  └─────────────┘  └─────────────┘  └──────────────────────┘   │
│                              ↓                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────────────┐   │
│  │ Calculation │  │    Meal     │  │    Document          │   │
│  │   Engine    │  │  Generator  │  │    Generator         │   │
│  │             │  │             │  │                      │   │
│  │ • Protein   │  │ • Culture   │  │ • Template engine    │   │
│  │   needs     │  │   matching  │  │ • Multi-language     │   │
│  │ • BMR/TDEE  │  │ • Med diet  │  │ • PDF rendering      │   │
│  │ • IF window │  │   align     │  │ • Branding           │   │
│  └─────────────┘  └─────────────┘  └──────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                     EXTERNAL SERVICES                           │
│  • AI/LLM API (OpenAI, Anthropic, etc.)                         │
│  • Web Search API (for evidence-based research)                 │
│  • File storage (temporary, session-based only)                 │
└─────────────────────────────────────────────────────────────────┘
```

## Component Boundaries

| Component | Responsibility | Input | Output | Communicates With |
|-----------|---------------|-------|--------|-------------------|
| **Frontend (SPA)** | User interface, file uploads, form inputs, report preview | User actions, file uploads | HTTP requests, display data | API Layer only |
| **API Layer** | Request/response handling, validation, routing | HTTP requests, files | JSON responses, PDFs | Orchestration Layer |
| **Orchestration Layer** | Workflow coordination, parallel task management | Structured requests | Aggregated results | All service components |
| **PDF Processor** | Extract body composition data from uploaded PDFs | PDF file (binary) | Structured data (JSON) | Orchestration Layer |
| **AI Service** | Parse free text, extract structured info | Text blobs | Structured JSON | Orchestration Layer |
| **Research Service** | Search web for evidence, RAG pipeline | Search queries, context | Relevant research findings | Orchestration Layer |
| **Calculation Engine** | Compute nutritional requirements | Body metrics, preferences | Calculated values | Orchestration Layer |
| **Meal Generator** | Create culturally-appropriate meal suggestions | Culture, preferences, diet type | Meal examples | Orchestration Layer |
| **Document Generator** | Produce final multi-language PDF reports | All aggregated data, language | PDF document | Orchestration Layer |

## Data Flow

The system follows a **pipeline architecture** with parallel processing:

```
1. USER INPUT STAGE
   ├─ Upload PDF → [PDF Processor]
   ├─ Enter free text → [Store temporarily]
   └─ Set preferences → [Store temporarily]
                ↓
2. PARALLEL PROCESSING STAGE (non-blocking)
   ├─ [PDF Processor] → Extract body composition data
   ├─ [AI Service] → Parse free text notes → Extract structure
   └─ [Research Service] → Search for evidence → RAG retrieval
                ↓
3. AGGREGATION STAGE
   └─ [Orchestration Layer] → Collect all results
                ↓
4. COMPUTATION STAGE
   ├─ [Calculation Engine] → Compute nutritional requirements
   └─ [Meal Generator] → Generate meal suggestions
                ↓
5. GENERATION STAGE
   └─ [Document Generator] → Create multi-language PDF
                ↓
6. DELIVERY STAGE
   └─ [API Layer] → Return PDF to frontend
                ↓
7. CLEANUP STAGE
   └─ Delete temporary data (stateless requirement)
```

### Critical Data Flow Details

**PDF Processing Pipeline:**
```
PDF Upload → Chunking (page-by-page) → OCR/Text Extraction →
Pattern Matching (age, height, weight, body fat, muscle mass) →
Validation → Structured JSON
```

**AI Text Processing Pipeline:**
```
Free Text → Prompt Assembly → LLM API Call →
Response Parsing → Structure Validation → JSON Schema
```

**Research Pipeline (RAG):**
```
Patient Context → Query Generation → Web Search →
Document Retrieval → Semantic Ranking → Context Assembly →
LLM Summarization → Evidence Citations
```

**Document Generation Pipeline:**
```
Template Selection (by language) → Content Assembly →
Variable Substitution → i18n Translation →
Layout Rendering → Branding Application → PDF Generation
```

## Patterns to Follow

### Pattern 1: Backend-for-Frontend (BFF)

**What:** API layer customized specifically for the SPA frontend needs, handling all backend complexity.

**When:** All API endpoints should follow this pattern since there's only one frontend client.

**Benefits:**
- Simplified frontend logic
- Single round-trip for complex operations
- Frontend-specific data shaping

**Example:**
```typescript
// BFF endpoint that aggregates multiple backend operations
POST /api/reports/generate
{
  pdfFile: File,
  patientNotes: string,
  preferences: {
    fastingWindow: { start: "20:00", end: "12:00" },
    proteinRatio: 1.6,
    language: "fr"
  }
}

// Returns complete report, not intermediate results
Response: {
  reportUrl: string,
  preview: { ... },
  metadata: { ... }
}
```

### Pattern 2: Orchestration via Workflows

**What:** Central orchestrator coordinates service calls with dependency management.

**When:** For the main report generation flow that requires multiple services.

**Benefits:**
- Clear execution order
- Parallel execution where possible
- Easy to visualize and debug
- Handles failures gracefully

**Example:**
```typescript
// Workflow definition (pseudo-code)
const reportWorkflow = {
  stages: [
    {
      name: "Input Processing",
      parallel: [
        { task: "extractPDF", service: "pdfProcessor" },
        { task: "parseNotes", service: "aiService" },
        { task: "searchResearch", service: "researchService" }
      ]
    },
    {
      name: "Computation",
      sequential: [
        { task: "calculate", service: "calculationEngine",
          dependsOn: ["extractPDF", "parseNotes"] },
        { task: "generateMeals", service: "mealGenerator",
          dependsOn: ["calculate", "parseNotes"] }
      ]
    },
    {
      name: "Generation",
      sequential: [
        { task: "generateDocument", service: "documentGenerator",
          dependsOn: ["calculate", "generateMeals", "searchResearch"] }
      ]
    }
  ]
}
```

### Pattern 3: Stateless Sessions with JWT

**What:** All session state encoded in JWT tokens, no server-side storage.

**When:** For the entire application since it's single-user and stateless.

**Benefits:**
- No database needed
- Easy horizontal scaling (if needed later)
- Natural cleanup (token expiry)
- GDPR-friendly (no data retention)

**Example:**
```typescript
// JWT contains all context for request
{
  sessionId: "uuid",
  preferences: { fastingWindow, proteinRatio, language },
  expiresAt: timestamp // Auto-cleanup after 24 hours
}

// Server validates and uses token data, never stores
```

### Pattern 4: Template-Based Document Generation with i18n

**What:** Separate content from presentation, use translation files for multi-language support.

**When:** For all document generation to support French, English, Arabic, Dutch, German, etc.

**Benefits:**
- Easy to add new languages
- Consistent formatting across languages
- RTL support (Arabic) handled systematically
- Content updates don't require code changes

**Example:**
```typescript
// Template structure
templates/
  ├── base.html (structure, layout)
  ├── styles/
  │   └── diaeta-branding.css
  └── i18n/
      ├── fr.json
      ├── en.json
      ├── ar.json (with RTL metadata)
      ├── nl.json
      └── de.json

// Translation file (fr.json)
{
  "report.title": "Programme Nutritionnel Personnalisé",
  "fasting.protocol": "Protocole de Jeûne Intermittent",
  "fasting.window": "Fenêtre alimentaire : {{start}} - {{end}}",
  ...
}

// Usage
const content = translate('fasting.window', {
  start: preferences.fastingWindow.start,
  end: preferences.fastingWindow.end
}, language);
```

### Pattern 5: Retrieval-Augmented Generation (RAG) for Research

**What:** Retrieve relevant research articles, then use LLM to synthesize findings specific to patient context.

**When:** For evidence-based research integration in reports.

**Benefits:**
- Current information (not just LLM training data)
- Cited sources (credibility)
- Context-aware recommendations
- Avoids hallucinations

**Example:**
```typescript
// RAG pipeline
async function getEvidenceBasedRecommendations(patientContext) {
  // 1. Generate search queries from patient context
  const queries = await generateSearchQueries(patientContext);

  // 2. Retrieve relevant documents
  const documents = await webSearch(queries);

  // 3. Rank by relevance (hybrid: keyword + semantic)
  const rankedDocs = await rankDocuments(documents, patientContext);

  // 4. Create context for LLM
  const context = await assembleContext(rankedDocs.slice(0, 5));

  // 5. Generate recommendations with citations
  const recommendations = await llm.generate({
    prompt: `Based on the following research: ${context}
             Patient context: ${patientContext}
             Provide evidence-based recommendations with citations.`
  });

  return { recommendations, sources: rankedDocs };
}
```

### Pattern 6: Chunked PDF Processing

**What:** Process PDFs page-by-page rather than as whole documents.

**When:** For PDF extraction to enable granular error handling.

**Benefits:**
- Precise error localization (specific page)
- Better handling of varied PDF formats
- Parallel processing of pages
- Memory efficient

**Example:**
```typescript
async function processPDF(pdfFile) {
  // 1. Split into pages
  const pages = await chunkPDF(pdfFile);

  // 2. Process each page in parallel
  const results = await Promise.all(
    pages.map(async (page, index) => {
      try {
        const text = await extractText(page);
        const data = await parseBodyComposition(text);
        return { pageNumber: index, data, error: null };
      } catch (error) {
        return { pageNumber: index, data: null, error: error.message };
      }
    })
  );

  // 3. Aggregate results
  const extracted = results
    .filter(r => r.data !== null)
    .reduce((acc, r) => ({ ...acc, ...r.data }), {});

  return { extracted, errors: results.filter(r => r.error) };
}
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Direct LLM Calls from Frontend

**What:** Calling AI/LLM APIs directly from browser JavaScript.

**Why bad:**
- Exposes API keys in client code
- No rate limiting control
- Can't implement retry logic server-side
- Billing vulnerabilities

**Instead:**
- All LLM calls go through backend API
- Backend handles authentication, rate limiting, cost guards
- Frontend receives structured results only

### Anti-Pattern 2: Storing Patient Data "Just in Case"

**What:** Saving uploaded PDFs, notes, or generated reports "for convenience."

**Why bad:**
- Violates stated privacy requirement
- GDPR compliance burden
- Security risks
- Database maintenance overhead

**Instead:**
- Stateless processing only
- Delete all data after report delivery
- If user wants history, they save PDFs locally
- Session expiry enforced (e.g., 24 hours max)

### Anti-Pattern 3: Synchronous Sequential Processing

**What:** Processing PDF, then AI, then research sequentially in a blocking chain.

**Why bad:**
- Slow user experience (3-5 second PDF + 2-3 second AI + 5-10 second research = 10-18 seconds total)
- Wasted CPU time
- Poor resource utilization

**Instead:**
- Parallel execution: PDF, AI, and research run simultaneously
- Total time = max(PDF, AI, Research) = ~10 seconds instead of 18
- Orchestration layer manages dependencies

### Anti-Pattern 4: Format-Specific Document Processors

**What:** Separate code paths for each PDF format, each body composition device brand.

**Why bad:**
- Maintenance nightmare
- Hard to add new formats
- Code duplication
- Brittle pattern matching

**Instead:**
- Universal normalization: Convert all PDFs to a common JSON schema
- Pattern library: Configurable patterns for different formats
- Fallback to OCR + AI if patterns don't match
- All downstream code works with normalized data only

### Anti-Pattern 5: Inline Translation Strings

**What:** Hardcoding translated text in code or templates.

**Why bad:**
- Can't add new languages without code changes
- No translator collaboration (they need JSON files, not code)
- Inconsistent translations
- Hard to maintain

**Instead:**
- Externalized translation files (JSON)
- Translation keys in templates
- Runtime language switching
- Professional translators work with JSON only

### Anti-Pattern 6: Monolithic Document Templates

**What:** One massive template file with all languages and all content embedded.

**Why bad:**
- Hard to maintain
- Can't test individual sections
- RTL languages (Arabic) conflict with LTR languages
- Version control nightmares with multiple people editing

**Instead:**
- Component-based templates (header, section, footer)
- Language-specific template variations where needed (especially RTL)
- Composable sections
- Template inheritance

## Build Order and Dependencies

Based on component dependencies, here's the recommended build sequence:

### Phase 1: Foundation (No dependencies)
**Build first — everything else depends on these**

1. **API Layer** - Basic Express/FastAPI server with request validation
   - Serves as integration point for all other components
   - Can stub out responses during development

2. **Document Generator** - Template engine with i18n support
   - Can develop templates with mock data
   - Critical for seeing end-to-end output early
   - Branding (colors, logo) applied here

3. **Calculation Engine** - Pure functions, no external dependencies
   - Protein calculation (g/kg)
   - BMR/TDEE formulas
   - IF window logic
   - Easy to unit test

**Why this order:** These three have no external dependencies and can be developed in parallel. Getting document generation working early allows visual validation of the entire pipeline even with mock data.

### Phase 2: Data Input (Depends on API Layer)
**Build second — these feed data into the system**

4. **PDF Processor** - Extract body composition data
   - Depends on: API Layer (for file upload handling)
   - Can use test PDFs for development
   - Start with simple pattern matching, add OCR later if needed

5. **AI Service** - Text parsing and structure extraction
   - Depends on: API Layer
   - Use LLM API (OpenAI, Anthropic)
   - Build prompt templates
   - Add validation for extracted structure

**Why this order:** Both components need the API layer for integration, but are otherwise independent. Can be developed in parallel.

### Phase 3: Enhancement Services (Depends on Phases 1 & 2)
**Build third — these enhance the report**

6. **Research Service** - Web search + RAG pipeline
   - Depends on: AI Service (for query generation and summarization)
   - Can initially return mock results
   - Add real web search later
   - RAG vector storage if needed

7. **Meal Generator** - Culturally-appropriate meal suggestions
   - Depends on: Calculation Engine (for nutritional targets), AI Service (for cultural extraction)
   - Mediterranean diet knowledge base
   - Cultural food databases

**Why this order:** Both need results from earlier phases but are otherwise independent. Can be developed in parallel.

### Phase 4: Orchestration (Depends on all above)
**Build fourth — coordinates everything**

8. **Orchestration Layer** - Workflow engine
   - Depends on: ALL service components
   - Defines task dependencies
   - Manages parallel execution
   - Handles errors and retries
   - Aggregates results

**Why this order:** Requires all services to exist (even if stubbed). Build last to avoid constant refactoring as services are added.

### Phase 5: Frontend (Depends on API Layer + Orchestration)
**Build last — user interface**

9. **Frontend (SPA)** - React/Vue/Svelte application
   - Depends on: API Layer (needs endpoints to call), Orchestration Layer (needs complete workflow)
   - File upload interface
   - Form inputs
   - Report preview
   - Download functionality

**Why this order:** Frontend should be built after backend API contracts are stable. Allows development with real data instead of mocks.

### Dependency Graph

```
┌─────────────┐  ┌──────────────┐  ┌─────────────┐
│  API Layer  │  │  Document    │  │ Calculation │
│  (Phase 1)  │  │  Generator   │  │  Engine     │
└─────────────┘  │  (Phase 1)   │  │  (Phase 1)  │
       ↓         └──────────────┘  └─────────────┘
       │                ↓                  ↓
┌─────────────┐  ┌──────────────┐         ↓
│     PDF     │  │  AI Service  │         ↓
│  Processor  │  │  (Phase 2)   │         ↓
│  (Phase 2)  │  └──────────────┘         ↓
└─────────────┘         ↓                 ↓
       ↓                ↓                 ↓
       ↓         ┌──────────────┐  ┌─────────────┐
       ↓         │  Research    │  │    Meal     │
       ↓         │  Service     │  │  Generator  │
       ↓         │  (Phase 3)   │  │  (Phase 3)  │
       ↓         └──────────────┘  └─────────────┘
       ↓                ↓                 ↓
       └────────────────┼─────────────────┘
                        ↓
              ┌──────────────────┐
              │  Orchestration   │
              │     Layer        │
              │    (Phase 4)     │
              └──────────────────┘
                        ↓
              ┌──────────────────┐
              │   Frontend SPA   │
              │    (Phase 5)     │
              └──────────────────┘
```

### Integration Strategy

**Incremental Integration:**
1. **Phase 1 complete** → Can generate a document with hardcoded data
2. **Phase 2 complete** → Can generate a document with real PDF + text input
3. **Phase 3 complete** → Can generate a document with enhanced research + meals
4. **Phase 4 complete** → Can generate a document with optimized parallel processing
5. **Phase 5 complete** → Full user-facing application

**Testing Strategy:**
- Each phase should be fully testable independently
- Use dependency injection for service components
- Mock external APIs (LLM, web search) during testing
- Integration tests after each phase completes

## Scalability Considerations

| Concern | Single User (Current) | 10 Users | 100+ Users |
|---------|----------------------|----------|------------|
| **Architecture** | Modular monolith | Same monolith | Consider service extraction |
| **Deployment** | Single server (e.g., Railway, Render) | Same server, add caching | Load balancer + multiple instances |
| **Storage** | No storage (stateless) | No storage (stateless) | Consider optional storage for templates |
| **AI Calls** | Direct API calls | Add rate limiting | Queue system (Bull/RabbitMQ) |
| **PDF Processing** | Synchronous | Add queue for parallel jobs | Worker pool |
| **Caching** | None needed | Redis for research results | Redis + CDN for static assets |
| **Database** | None | None | Optional: user preferences, template library |

**Current recommendation:** Start with modular monolith, no database, stateless. This architecture allows extraction of services later if needed without requiring a rewrite.

## Technology Alignment

Based on this architecture, the following technologies align well:

**Backend:**
- **Node.js + Express** or **Python + FastAPI** for API Layer
- **TypeScript** for type safety in orchestration logic
- **Bull** (Node.js) or **Celery** (Python) if queue needed later

**Document Generation:**
- **Puppeteer** (HTML → PDF) for flexible templates with CSS
- **i18next** or **react-intl** for internationalization
- **Handlebars** or **EJS** for template engine

**PDF Processing:**
- **pdf-parse** or **PyPDF2** for text extraction
- **Tesseract** (via **node-tesseract-ocr** or **pytesseract**) for OCR if needed

**AI Integration:**
- **OpenAI SDK** or **Anthropic SDK** for LLM calls
- **LangChain** for RAG pipeline orchestration

**Frontend:**
- **React** or **Vue 3** for SPA
- **TanStack Query** (React Query) for API state management
- **Tailwind CSS** for styling (can apply Diaeta branding)

**Deployment:**
- **Railway**, **Render**, or **Vercel** for simple single-server hosting
- **Docker** for containerization (optional but recommended)

## Sources

**Architecture Patterns:**
- [Building a Production-Grade AI Web App in 2026: Architecture, Trade-offs, and Hard-Won Lessons](https://dev.to/art_light/building-a-production-grade-ai-web-app-in-2026-architecture-trade-offs-and-hard-won-lessons-4llg)
- [Generate Documents from Your Data - Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/idea/generate-documents-from-your-data)
- [Modern Web Application Architecture in 2026: A Practical Guide](https://quokkalabs.com/blog/modern-web-application-architecture/)

**PDF Processing:**
- [Building a Scalable Document Pre-Processing Pipeline](https://aws.amazon.com/blogs/architecture/building-a-scalable-document-pre-processing-pipeline/)
- [Building an On-Premise Intelligent Document Processing Pipeline for Regulated Industries](https://medium.com/@Samir.D/building-an-on-premise-intelligent-document-processing-pipeline-for-regulated-industries-9ca8a1e69070)
- [LLMs for Structured Data Extraction from PDFs in 2026](https://unstract.com/blog/comparing-approaches-for-using-llms-for-structured-data-extraction-from-pdfs/)

**Stateless Architecture:**
- [Stateless Architecture: The Key to Building Scalable and Resilient Systems](https://blog.bytebytego.com/p/stateless-architecture-the-key-to)
- [Stateful vs. Stateless Web App Design](https://blog.dreamfactory.com/stateful-vs-stateless-web-app-design)

**Monolith vs Microservices:**
- [Microservices vs Monoliths in 2026: When Each Architecture Wins](https://www.javacodegeeks.com/2025/12/microservices-vs-monoliths-in-2026-when-each-architecture-wins.html)
- [Monolithic vs Microservices: Differences, Pros, & Cons in 2026](https://www.superblocks.com/blog/monolithic-vs-microservices)

**Frontend-Backend Separation:**
- [The Complete Guide to Frontend Architecture Patterns in 2026](https://dev.to/sizan_mahmud0_e7c3fd0cb68/the-complete-guide-to-frontend-architecture-patterns-in-2026-3ioo)
- [Backends for Frontends Pattern - Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/backends-for-frontends)

**Multi-Language Document Generation:**
- [Create Multilingual Documentation: Steps, Benefits and Best Practices](https://document360.com/blog/multilingual-documentation/)
- [Internationalization Testing: Best Practices Guide for 2026](https://aqua-cloud.io/internationalization-testing/)

**RAG Architecture:**
- [RAG in 2026: A Practical Blueprint for Retrieval-Augmented Generation](https://dev.to/suraj_khaitan_f893c243958/-rag-in-2026-a-practical-blueprint-for-retrieval-augmented-generation-16pp)
- [RAG in 2026: How Retrieval-Augmented Generation Works for Enterprise AI](https://www.techment.com/blogs/rag-in-2026-enterprise-ai/)

**Workflow Orchestration:**
- [Top 10+ Agentic Orchestration Frameworks & Tools in 2026](https://research.aimultiple.com/agentic-orchestration/)
- [Architecture Pattern: Orchestration via Workflows](https://kislayverma.com/software-architecture/architecture-pattern-orchestration-via-workflows/)
