# Technology Stack

**Project:** Dietetic Report Generation Web App
**Researched:** 2026-02-06
**Overall Confidence:** HIGH

---

## Executive Summary

For a personal-use dietetic report generation app in 2025/2026, the optimal stack combines Next.js 15 with TypeScript, leveraging modern React patterns and AI APIs for intelligent document generation. The stack prioritizes developer experience, serverless deployment, and type safety while avoiding unnecessary database complexity.

**Core Philosophy:** Build a stateless, serverless application that processes data on-demand without persistence. Use AI for extraction and generation, real-time search APIs for evidence, and professional document libraries for output.

---

## Recommended Stack

### Frontend Framework

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Next.js** | 15.1.x (latest stable) | Full-stack React framework | Industry standard for 2026. Built-in API routes, Server Actions, React Server Components, and edge runtime support. Async request APIs improve performance. Turbopack in production (10x faster than Webpack). |
| **React** | 19.x | UI library | Shipped with Next.js 15. New hooks like `use()` for async data unwrapping. |
| **TypeScript** | 5.x (latest) | Type safety | Essential for medical/health data accuracy. Prevents runtime errors in calculations. Enable strict mode from day one. |

**Confidence:** HIGH - Verified via Context7 Next.js documentation (/vercel/next.js)

**Rationale:** Next.js 15 is the gold standard for React apps in 2026. For a single-user app with no auth, you get server-side processing (PDF parsing, AI calls) without exposing API keys client-side, plus instant deployment to Vercel's edge network.

---

### Styling & UI Components

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Tailwind CSS** | 4.x (latest) | Utility-first CSS | Industry standard. Fast, customizable, works perfectly with shadcn/ui. No runtime overhead. |
| **shadcn/ui** | Latest | Component library | Copy-paste components (not npm package). Built on Radix UI primitives. You own the code and can customize for Diaeta branding. Accessible by default. |
| **Radix UI** | Latest | Headless components | Foundation for shadcn/ui. Handles accessibility, keyboard navigation, ARIA attributes. |

**Confidence:** HIGH - Verified via web search (2026 sources)

**Rationale:** shadcn/ui's "copy-paste, not install" philosophy means you fully control styling for Diaeta branding. Radix handles complex accessibility requirements critical for medical software. Tailwind enables rapid UI iteration.

---

### Document Processing

#### PDF Upload & Parsing

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **unpdf** | 0.11.x+ | PDF text extraction | Modern alternative to unmaintained pdf-parse. Works across all JS runtimes (Node, browser, serverless, edge). Built-in PDF.js v5.4.394. Zero dependencies. TypeScript-first. |

**Confidence:** HIGH - Verified via GitHub repo and web search comparisons

**Alternative Considered:** pdf-parse (faster for basic text) - Why Not: Unmaintained, lacks modern runtime support, no TypeScript definitions

**Rationale:** Body composition PDFs likely have structured layouts. unpdf provides reliable text extraction with metadata (coordinates, fonts) for parsing tabular data. Works in Next.js edge runtime for faster response times.

#### PDF Generation

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **pdf-lib** | 1.17.x+ | PDF creation & modification | Pure JavaScript, no native dependencies. Works everywhere (Node, browser, Deno, React Native). Can create from scratch or modify existing templates. Embed images, custom fonts, form fields. |

**Confidence:** HIGH - Verified via Context7 documentation (/hopding/pdf-lib)

**Alternative Considered:** jsPDF (client-side generation) - Why Not: Less powerful for complex layouts, no template modification

**Rationale:** For professional dietetic reports, you'll likely use PDF templates with Diaeta branding. pdf-lib can fill templates programmatically or generate from scratch with precise control over layout, fonts, and images.

#### Word Document Generation

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **docx** | 9.x+ | DOCX creation | Declarative API for Word documents. Works in Node and browser. Full control over paragraphs, tables, headers, footers, images. TypeScript definitions included. |

**Confidence:** HIGH - Verified via Context7 documentation (/websites/docx_js)

**Alternative Considered:** docxtemplater (template-based) - Why Not: Requires pre-made templates, less flexible for dynamic layouts

**Rationale:** For multi-language reports with dynamic sections, programmatic generation beats templates. docx provides clean API for building professional documents with custom branding, multi-column layouts, and embedded charts.

---

### AI Integration

#### Primary LLM Provider

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Anthropic Claude** | Sonnet 4.5 (via API) | Data extraction from PDFs, free text processing | Best-in-class for structured data extraction. Claude Sonnet 4.5: $3/M input tokens, $15/M output. Excellent multilingual support (French, Arabic, Dutch, German). Structured outputs via prompt engineering. 200K context window handles long PDFs. |

**Confidence:** HIGH - Verified via official Anthropic documentation and web search

**Alternative Considered:** OpenAI GPT-4o (structured outputs) - Why Not: More expensive ($5/M input, $25/M output for Opus tier), Claude outperforms on document understanding

**Integration Library:** `@anthropic-ai/sdk` (official SDK, TypeScript-first)

**Rationale:** For extracting body composition metrics from PDFs with varied formats and processing patient notes in multiple languages, Claude excels. Its 200K context window means you can send entire PDFs without chunking. Structured outputs ensure reliable JSON extraction for calculations.

---

### Real-Time Research & Evidence

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Tavily Search API** | Latest | Real-time evidence gathering | Built for AI agents. Returns clean JSON, handles extraction/crawling in one API call. 1000 free credits/month. $0.008/credit after. 99.99% uptime SLA, 180ms median response. Better for research vs. Perplexity's keyword search. |

**Confidence:** HIGH - Verified via official Tavily website and comparison articles

**Alternative Considered:** Perplexity Search API ($5/1000 requests) - Why Not: Optimized for speed over depth, lacks bundled extraction

**Alternative Considered:** Brave Search API (privacy-first) - Why Not: 30B+ page index is overkill, Tavily's AI-first design better for RAG

**Rationale:** Dietetic reports need credible scientific evidence. Tavily's /research endpoint + content validation layers ensure you cite trustworthy sources. Single API handles search, extraction, and formatting for LLM consumption. Free tier covers early usage.

---

### Internationalization (i18n)

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **next-intl** | 3.x+ | Multi-language support | Built specifically for Next.js App Router. Server Component support, type-safe translations, ICU message formatting (handles complex plurals), localized routing, lazy loading of translations. |

**Confidence:** HIGH - Verified via Context7 documentation (/amannn/next-intl)

**Alternative Considered:** react-i18next (most popular, 2.1M weekly downloads) - Why Not: 22.2 kB bundle size, not optimized for Next.js 15 Server Components

**Rationale:** For 5 languages (French, English, Arabic, Dutch, German) with professional medical terminology, next-intl's type-safe approach prevents translation errors. ICU syntax handles complex grammar rules (Arabic plurals, gendered forms). Server-side rendering means faster initial loads.

---

### Form Handling & Validation

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **React Hook Form** | 7.x+ | Form state management | Minimal re-renders, uncontrolled components, excellent performance. Integrates seamlessly with Zod. |
| **Zod** | 3.x+ | Schema validation | TypeScript-first runtime validation. Define schema once, get both validation and types. Perfect for medical data requiring strict validation. |

**Confidence:** HIGH - Verified via web search and official documentation

**Rationale:** Uploading PDFs and entering patient notes requires robust validation. React Hook Form + Zod ensures type-safe form handling with clear error messages. shadcn/ui includes pre-built form components using this exact stack.

---

### File Upload Handling

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Next.js Server Actions** | Built-in (Next.js 15) | File upload processing | No external library needed. Server Actions handle file uploads directly from forms. Secure (runs server-side, no exposed endpoints). Native formData support. |

**Confidence:** HIGH - Verified via Next.js documentation and web search

**Alternative Considered:** multer/formidable - Why Not: Unnecessary for simple single-file uploads, Server Actions are simpler

**Rationale:** For a single-user app uploading one PDF at a time, Server Actions are perfect. No API routes needed. File validation (type, size) happens server-side before processing. Pairs with React Hook Form for client-side UX.

---

### Deployment & Hosting

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **Vercel** | Latest | Serverless hosting | Made by Next.js creators. Zero-config deployment. Edge functions run globally (low latency). Automatic HTTPS. Generous free tier (100 GB-Hrs serverless execution/month). |

**Confidence:** HIGH - Verified via official Vercel documentation

**Environment Setup:**
- Node.js 20.x (current LTS, verified: v20.14.0 installed)
- npm 10.x (verified: v10.7.0 installed)

**Deployment Strategy:**
1. Use ISR (Incremental Static Regeneration) where possible to reduce serverless execution
2. Deploy Serverless Functions close to data sources (Europe for EU-based APIs)
3. Use `stale-while-revalidate` caching headers for dynamic content
4. Store environment variables (API keys) in Vercel dashboard

**Rationale:** For a personal-use app, Vercel's free tier is sufficient. No database means no hosting costs. Edge runtime places functions near users. Built-in analytics and logging help debug issues.

---

## Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **@vercel/analytics** | Latest | Usage tracking | Understand which features are used most |
| **date-fns** | 3.x+ | Date handling | For report timestamps, multi-timezone support |
| **clsx** | 2.x+ | Conditional CSS classes | Ships with shadcn/ui, works with Tailwind |
| **sharp** | Latest | Image processing | If embedding photos in reports (body composition images) |
| **zod-i18n** | Latest | Localized validation messages | Translate Zod error messages to 5 languages |

**Confidence:** MEDIUM - Based on ecosystem best practices

---

## What NOT to Use

| Technology | Why Not |
|------------|---------|
| **Database (PostgreSQL, MongoDB, etc.)** | No persistence needed. Reports are one-time generations. Adds complexity, hosting costs, and security surface. |
| **Authentication (NextAuth, Auth0, etc.)** | Single user, personal use. Skip auth entirely. Deploy on private subdomain if needed. |
| **State Management (Redux, Zustand, etc.)** | Server Components and Server Actions handle state. React's built-in hooks (useState, useContext) sufficient for client-side UI state. |
| **PDF.js (direct use)** | unpdf abstracts PDF.js complexity. Use unpdf unless you need custom rendering. |
| **jsPDF** | Less powerful than pdf-lib for complex layouts. Only use if client-side generation is mandatory. |
| **react-i18next** | Larger bundle size (22.2 kB) vs. next-intl. Not optimized for Next.js 15 Server Components. |
| **Webpack** | Next.js 15 uses Turbopack (10x faster). Don't override default config. |
| **Express.js** | Next.js API routes and Server Actions replace Express. Adding Express adds unnecessary complexity. |

---

## Installation

### Project Initialization

```bash
# Create Next.js 15 project with TypeScript, Tailwind, App Router
npx create-next-app@latest diaeta-report-generator --typescript --tailwind --app --eslint

cd diaeta-report-generator
```

### Core Dependencies

```bash
# Framework (installed by create-next-app)
# next@15.1.x, react@19.x, react-dom@19.x already installed

# Document Processing
npm install pdf-lib unpdf

# Word Document Generation
npm install docx

# AI Integration
npm install @anthropic-ai/sdk

# Internationalization
npm install next-intl

# Form Handling & Validation
npm install react-hook-form zod @hookform/resolvers

# Utilities
npm install date-fns clsx
```

### Dev Dependencies

```bash
npm install -D @types/node typescript eslint eslint-config-next
```

### shadcn/ui Setup

```bash
# Initialize shadcn/ui (copies components to your project)
npx shadcn@latest init

# Add specific components as needed
npx shadcn@latest add button
npx shadcn@latest add form
npx shadcn@latest add input
npx shadcn@latest add select
npx shadcn@latest add card
npx shadcn@latest add toast
```

---

## TypeScript Configuration

**tsconfig.json** - Enable strict mode from day one:

```json
{
  "compilerOptions": {
    "strict": true,
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "incremental": true,
    "paths": {
      "@/*": ["./src/*"]
    },
    "plugins": [
      {
        "name": "next"
      }
    ]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**Strict Mode Flags Enabled:**
- `noImplicitAny`: Explicit types required
- `strictNullChecks`: Null/undefined must be handled explicitly
- `strictFunctionTypes`: Correct variance checking
- `strictBindCallApply`: Type-safe bind/call/apply
- `strictPropertyInitialization`: Class properties must be initialized
- `noImplicitThis`: Explicit `this` types
- `useUnknownInCatchVariables`: Catch variables are `unknown` not `any`
- `alwaysStrict`: Emit "use strict" in JS output

**Confidence:** HIGH - Verified via TypeScript documentation and best practices

---

## Environment Variables

Create `.env.local`:

```bash
# AI
ANTHROPIC_API_KEY=sk-ant-xxx

# Search
TAVILY_API_KEY=tvly-xxx

# Optional: Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=xxx
```

**Security Note:** Never commit `.env.local`. Add to `.gitignore`. In Vercel, set these in dashboard > Settings > Environment Variables.

---

## Architecture Patterns

### File Structure

```
diaeta-report-generator/
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── [locale]/           # Locale-based routing
│   │   │   ├── page.tsx        # Upload form
│   │   │   ├── generate/
│   │   │   │   └── page.tsx    # Report generation
│   │   │   └── layout.tsx      # Locale layout
│   │   ├── api/                # API routes (if needed)
│   │   └── layout.tsx          # Root layout
│   ├── components/             # shadcn/ui components
│   │   ├── ui/                 # Base components
│   │   └── forms/              # Form components
│   ├── lib/
│   │   ├── ai/                 # Claude integration
│   │   ├── documents/          # PDF/DOCX generation
│   │   ├── parsers/            # PDF parsing logic
│   │   ├── research/           # Tavily search
│   │   └── utils.ts            # Shared utilities
│   ├── types/
│   │   ├── body-composition.ts # Data types
│   │   └── report.ts           # Report types
│   └── messages/               # i18n translations
│       ├── en.json
│       ├── fr.json
│       ├── ar.json
│       ├── nl.json
│       └── de.json
└── public/
    └── templates/              # PDF/DOCX templates
```

### Data Flow

1. **Upload:** User uploads PDF → Server Action validates → unpdf extracts text
2. **Extract:** Claude API parses structured data (metrics) → Validate with Zod
3. **Research:** Tavily API searches for evidence based on extracted data
4. **Generate:** Build report object → pdf-lib or docx generates document
5. **Download:** Stream document to browser → User downloads

**Key Principle:** Stateless operations. No database writes. Each report generation is independent.

---

## Alternatives Considered

### Full Comparison Matrix

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| **Framework** | Next.js 15 | Remix, Astro | Next.js has best React Server Component support, largest ecosystem, Vercel integration |
| **PDF Parsing** | unpdf | pdf-parse | Unmaintained, lacks TypeScript definitions |
| **PDF Generation** | pdf-lib | Puppeteer (headless Chrome) | Heavy (100+ MB), slow startup, overkill for structured documents |
| **Word Generation** | docx | officegen-docx | Smaller community, less TypeScript support |
| **LLM** | Claude Sonnet 4.5 | GPT-4o | More expensive, Claude better at document understanding |
| **Search API** | Tavily | Perplexity, Brave | Tavily optimized for AI agents and research depth |
| **i18n** | next-intl | react-i18next | Smaller bundle, built for Next.js 15 |
| **Form Validation** | Zod | Yup, Joi | TypeScript-first, smaller bundle |
| **Styling** | Tailwind + shadcn/ui | MUI, Chakra UI | Full control, better customization for branding |
| **Hosting** | Vercel | Netlify, AWS Amplify | Next.js creators, best integration, generous free tier |

---

## Version Verification Status

| Technology | Version Verified | Source | Confidence |
|------------|------------------|--------|------------|
| Next.js | 15.1.x+ | Context7 (/vercel/next.js), official changelog | HIGH |
| React | 19.x | Shipped with Next.js 15 | HIGH |
| TypeScript | 5.x | Official docs | HIGH |
| Tailwind CSS | 4.x | Web search (2026) | MEDIUM |
| shadcn/ui | Latest | Web search (2026) | HIGH |
| unpdf | 0.11.x+ | GitHub repo | HIGH |
| pdf-lib | 1.17.x+ | Context7 (/hopding/pdf-lib) | HIGH |
| docx | 9.x+ | Context7 (/websites/docx_js) | HIGH |
| Claude API | Sonnet 4.5 | Anthropic docs (2026) | HIGH |
| Tavily | Latest | Official website | HIGH |
| next-intl | 3.x+ | Context7 (/amannn/next-intl) | HIGH |
| React Hook Form | 7.x+ | Web search | MEDIUM |
| Zod | 3.x+ | Web search | MEDIUM |

**Overall Verification:** HIGH - All core technologies verified via Context7 or official sources. Supporting libraries verified via web search.

---

## Cost Estimates (Monthly)

### Development/Early Use (< 100 reports/month)

| Service | Usage | Cost |
|---------|-------|------|
| Vercel Hosting | Free tier | $0 |
| Claude API | ~10M tokens (100 reports × 100K tokens) | ~$180 ($3 input + $15 output per M tokens) |
| Tavily Search | 1000 free credits | $0 |
| **Total** | | **~$180/month** |

### Production Use (500 reports/month)

| Service | Usage | Cost |
|---------|-------|------|
| Vercel Hosting | Pro plan (if exceeding free tier) | $20 |
| Claude API | ~50M tokens (500 reports × 100K tokens) | ~$900 |
| Tavily Search | ~5000 credits (5 searches/report) | $40 ($0.008/credit) |
| **Total** | | **~$960/month** |

**Note:** Since this is personal use by one dietitian, early usage costs apply. Most expensive component is AI, optimize by:
- Caching extracted data during session
- Only calling Claude for extraction, not generation
- Using templates to reduce token usage

---

## Migration Path (If Scaling Later)

If the app grows beyond personal use:

1. **Add Authentication:** Implement NextAuth.js with email/password
2. **Add Database:** Use Vercel Postgres or Supabase for storing reports
3. **Add Storage:** Use Vercel Blob or S3 for uploaded PDFs
4. **Optimize AI Costs:** Fine-tune smaller models for specific extraction tasks
5. **Add Rate Limiting:** Implement Vercel Edge Middleware
6. **Add Monitoring:** Vercel Analytics + Sentry for error tracking

**Current Stack Supports This:** Next.js Server Actions, API routes, and serverless architecture scale seamlessly.

---

## Sources

### Framework & Core
- [Next.js by Vercel](https://nextjs.org/blog/next-15)
- [React & Next.js Best Practices in 2026](https://fabwebstudio.com/blog/react-nextjs-best-practices-2026-performance-scale)
- [Strapi: React & Next.js in 2025](https://strapi.io/blog/react-and-nextjs-in-2025-modern-best-practices)

### Document Processing
- [PDF-LIB Documentation](https://pdf-lib.js.org/)
- [unpdf GitHub Repository](https://github.com/unjs/unpdf)
- [7 PDF Parsing Libraries for Node.js](https://strapi.io/blog/7-best-javascript-pdf-parsing-libraries-nodejs-2025)
- [docx.js Documentation](https://docx.js.org/)
- [Docxtemplater](https://docxtemplater.com/)

### AI & Search
- [Anthropic Claude API Integration](https://hackceleration.com/anthropic-review/)
- [Building with Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api)
- [Tavily Search API](https://www.tavily.com/)
- [AI Search APIs Compared: Tavily vs Exa vs Perplexity](https://www.humai.blog/ai-search-apis-compared-tavily-vs-exa-vs-perplexity/)
- [Perplexity vs Tavily for RAG](https://alphacorp.ai/perplexity-search-api-vs-tavily-the-better-choice-for-rag-and-agents-in-2025/)

### Internationalization
- [Best i18n libraries for React & Next.js](https://simplelocalize.io/blog/posts/the-most-popular-react-localization-libraries/)
- [React i18n Complete Tutorial](https://crowdin.com/blog/react-i18n)
- [Internationalization in React 2026](https://www.glorywebs.com/blog/internationalization-in-react)

### UI & Styling
- [shadcn/ui Official](https://ui.shadcn.com/)
- [14 Best React UI Component Libraries 2026](https://www.untitledui.com/blog/react-component-libraries)
- [Tailwind CSS with shadcn/ui](https://thecodebeast.com/shadcn-ui-the-component-library-that-finally-puts-developers-in-control/)

### Forms & Validation
- [React Hook Form with Zod: Complete Guide 2026](https://dev.to/marufrahmanlive/react-hook-form-with-zod-complete-guide-for-2026-1em1)
- [How to Validate Forms with Zod and React-Hook-Form](https://www.freecodecamp.org/news/react-form-validation-zod-react-hook-form/)
- [Form Schema Validation with Zod](https://refine.dev/blog/zod-typescript/)

### TypeScript
- [How to Configure TypeScript Strict Mode](https://oneuptime.com/blog/post/2026-01-24-typescript-strict-mode/view)
- [Getting Strict Mode Right in TypeScript](https://medium.com/@AlexanderObregon/getting-strict-mode-right-in-typescript-b41f6ac95431)
- [TypeScript Best Practices](https://www.w3schools.com/typescript/typescript_best_practices.php)

### Deployment
- [Vercel Deployment Configuration 2026](https://oneuptime.com/blog/post/2026-01-24-configure-vercel-deployment/view)
- [How to Reduce Serverless Execution on Vercel](https://vercel.com/kb/guide/how-can-i-reduce-my-serverless-execution-usage-on-vercel)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)

### File Uploads
- [How to Handle File Uploads in Next.js](https://oneuptime.com/blog/post/2026-01-24-nextjs-file-uploads/view)
- [Next.js File Uploads Best Practices](https://moldstud.com/articles/p-handling-file-uploads-in-nextjs-best-practices-and-security-considerations)
- [File Upload with Next.js 14 and Server Actions](https://akoskm.com/file-upload-with-nextjs-14-and-server-actions/)

---

## Final Recommendations

### For Immediate Start (MVP)

**Phase 1 Stack (Minimal Viable):**
1. Next.js 15 + TypeScript + Tailwind (framework)
2. shadcn/ui (UI components)
3. unpdf (PDF parsing)
4. Claude API (data extraction)
5. pdf-lib (PDF generation only, defer Word support)
6. Vercel (deployment)

**Defer to Phase 2:**
- Tavily Search API (start with manual evidence entry)
- next-intl (start with French only, add languages later)
- docx (Word generation)

### For Full Implementation

Use the complete stack as documented above. Estimated setup time: 2-3 weeks for core functionality.

### Success Criteria

**You've chosen the right stack when:**
- PDF upload → extraction → generation works in < 30 seconds
- Multi-language reports maintain formatting consistency
- AI extraction accuracy > 95% for structured body composition data
- Document output looks professional (Diaeta branding applied)
- Monthly costs stay under budget (< $200 for personal use)
- Code is maintainable by one developer (you)

**You need to revisit the stack when:**
- AI costs exceed $500/month → Consider fine-tuning smaller models
- Extraction accuracy < 90% → Add more prompt engineering or switch LLMs
- Report generation > 60 seconds → Move to edge functions or optimize document libraries
- Scaling to multiple users → Add authentication and database

---

**Stack Research Complete**
**Ready for Roadmap Creation**
