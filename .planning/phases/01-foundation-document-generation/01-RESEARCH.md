# Phase 1: Foundation & Document Generation - Research

**Researched:** 2026-02-06
**Domain:** PDF generation with React, nutritional calculations, content validation workflows
**Confidence:** HIGH

## Summary

Phase 1 requires building a professional PDF report generation system with branded Diaeta templates, evidence-based nutritional calculations, and a content approval workflow. Research reveals that **@react-pdf/renderer** is the standard for React-based PDF generation with component-driven layouts, while evidence-based formulas (Mifflin-St Jeor, protein ratios) are well-established and validated.

The recommended architecture uses Next.js 15 App Router with server-side PDF generation via route handlers, @react-pdf/renderer for React component-based PDF layouts (avoiding manual positioning), Claude API with structured outputs for content generation, and Zustand for multi-step form state management. This approach leverages familiar React patterns while delivering professional PDFs with proper branding, typography, and layout.

**Primary recommendation:** Use @react-pdf/renderer with React components for PDF layout (not pdf-lib), implement calculations as pure TypeScript functions with Zod validation and comprehensive test coverage, and build a multi-step approval workflow using Zustand state management with shadcn/ui components.

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| @react-pdf/renderer | 4.3.2 | PDF generation with React components | Industry standard for React PDF generation - 860K+ weekly downloads, React-first approach with JSX/CSS-like syntax |
| Next.js | 15.x | Framework with App Router | Route handlers for streaming PDFs, server components for data fetching, built-in TypeScript support |
| TypeScript | 5.x | Type safety | Essential for calculation validation, schema definitions, compile-time safety |
| Zod | Latest | Schema validation | TypeScript-first validation library, runtime type safety for nutritional data and API inputs |
| Tailwind CSS | 3.x | UI styling | Standard CSS framework for shadcn/ui integration |
| shadcn/ui | Latest | UI components | Radix UI-based accessible components, perfect for approval workflow UI |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zustand | Latest | State management | Multi-step form state persistence across approval workflow |
| React Hook Form | Latest | Form validation | User input collection before PDF generation |
| Claude API | Latest | AI content generation | Generating personalized nutritional advice and recommendations |
| Lucide React | Latest | Icon library | Professional icons for medical/nutrition context (free, open source) |
| Vitest | Latest | Unit testing | Testing calculation formulas and validation logic |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| @react-pdf/renderer | pdf-lib | pdf-lib requires manual positioning (x/y coordinates) vs React component layout. Use pdf-lib only if modifying existing PDFs |
| @react-pdf/renderer | jsPDF | jsPDF lacks complex layout support, requires manual calculations. Less suitable for 10+ page documents |
| Zustand | React Context | Context causes re-renders, Zustand is more performant for multi-step forms |
| Mifflin-St Jeor | Harris-Benedict | Mifflin-St Jeor shown to be more accurate (introduced 1990, validated multiple times) |

**Installation:**
```bash
npm install @react-pdf/renderer zod zustand react-hook-form
npm install -D vitest @testing-library/react
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── app/
│   ├── api/
│   │   ├── pdf/
│   │   │   └── route.ts          # PDF generation endpoint (streaming)
│   │   └── ai/
│   │       └── route.ts          # Claude API content generation
│   └── report/
│       ├── page.tsx              # Main report workflow UI
│       └── components/           # Step components
├── lib/
│   ├── calculations/
│   │   ├── protein.ts            # Protein calculation with tests
│   │   ├── tdee.ts               # TDEE/BMR formulas with tests
│   │   ├── bodyComposition.ts   # Body comp ranges
│   │   └── index.test.ts         # Comprehensive test suite
│   ├── pdf/
│   │   ├── components/           # @react-pdf/renderer components
│   │   │   ├── Header.tsx
│   │   │   ├── Section.tsx
│   │   │   └── Footer.tsx
│   │   ├── templates/
│   │   │   └── DiaetaReport.tsx  # Main report template
│   │   └── styles.ts             # PDF StyleSheet definitions
│   ├── validation/
│   │   └── schemas.ts            # Zod schemas for all data
│   └── store/
│       └── reportStore.ts        # Zustand store for workflow state
└── types/
    └── report.ts                 # TypeScript interfaces
```

### Pattern 1: React Component-Based PDF Layout
**What:** Use @react-pdf/renderer's React components (Document, Page, View, Text, Image) instead of manual positioning
**When to use:** Any PDF generation from scratch (not modifying existing PDFs)
**Example:**
```typescript
// Source: https://react-pdf.org/
import { Document, Page, View, Text, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, backgroundColor: '#ffffff' },
  header: { marginBottom: 20, borderBottom: '2px solid #8cc63f' },
  logo: { width: 150, height: 50 },
  section: { marginBottom: 15 }
});

const DiaetaReport = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Image src="/logo.png" style={styles.logo} />
      </View>
      <View style={styles.section}>
        <Text>Patient: {data.name}</Text>
      </View>
    </Page>
  </Document>
);
```

### Pattern 2: Evidence-Based Calculation Functions
**What:** Pure TypeScript functions for nutritional calculations with Zod validation
**When to use:** All TDEE, protein, body composition calculations
**Example:**
```typescript
// Source: Evidence-based formulas from https://examine.com/guides/protein-intake/
import { z } from 'zod';

const TDEEInputSchema = z.object({
  weight: z.number().positive(),
  height: z.number().positive(),
  age: z.number().int().positive(),
  sex: z.enum(['male', 'female']),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active', 'very_active'])
});

// Mifflin-St Jeor formula (more accurate than Harris-Benedict)
export function calculateBMR(input: z.infer<typeof TDEEInputSchema>): number {
  const validated = TDEEInputSchema.parse(input);

  const base = (10 * validated.weight) + (6.25 * validated.height) - (5 * validated.age);
  return validated.sex === 'male' ? base + 5 : base - 161;
}

const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9
} as const;

export function calculateTDEE(input: z.infer<typeof TDEEInputSchema>): number {
  const bmr = calculateBMR(input);
  return bmr * ACTIVITY_MULTIPLIERS[input.activityLevel];
}
```

### Pattern 3: Multi-Step Approval Workflow
**What:** Zustand store managing workflow state with review/approval steps
**When to use:** User must review AI content before PDF generation
**Example:**
```typescript
// Source: https://github.com/orgs/react-hook-form/discussions/6382
import { create } from 'zustand';

interface ReportState {
  step: 'input' | 'generate' | 'review' | 'export';
  patientData: PatientData | null;
  generatedContent: string | null;
  approved: boolean;
  setStep: (step: ReportState['step']) => void;
  setPatientData: (data: PatientData) => void;
  setContent: (content: string) => void;
  approve: () => void;
}

export const useReportStore = create<ReportState>((set) => ({
  step: 'input',
  patientData: null,
  generatedContent: null,
  approved: false,
  setStep: (step) => set({ step }),
  setPatientData: (data) => set({ patientData: data }),
  setContent: (content) => set({ generatedContent: content }),
  approve: () => set({ approved: true })
}));
```

### Pattern 4: Next.js Route Handler for PDF Streaming
**What:** Server-side PDF generation with streaming response
**When to use:** PDF download endpoint that doesn't hit Vercel timeout limits
**Example:**
```typescript
// Source: https://www.ericburel.tech/blog/nextjs-stream-files
import { renderToStream } from '@react-pdf/renderer';
import { DiaetaReport } from '@/lib/pdf/templates/DiaetaReport';

export async function POST(request: Request) {
  const data = await request.json();

  const stream = await renderToStream(<DiaetaReport data={data} />);

  return new Response(stream as any, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="rapport-${data.patientName}.pdf"`
    }
  });
}
```

### Pattern 5: Claude API Structured Output
**What:** Use Claude API with structured output to generate validated nutritional content
**When to use:** Generating personalized advice, food recommendations, guidelines
**Example:**
```typescript
// Source: https://platform.claude.com/docs/en/build-with-claude/structured-outputs
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.CLAUDE_API_KEY });

const nutritionSchema = {
  type: "object",
  properties: {
    recommendations: { type: "array", items: { type: "string" } },
    foodSuggestions: { type: "array", items: { type: "string" } },
    guidelines: { type: "array", items: { type: "string" } }
  },
  required: ["recommendations", "foodSuggestions", "guidelines"]
};

const response = await client.messages.create({
  model: "claude-sonnet-4-5-20250929",
  max_tokens: 1024,
  messages: [{
    role: "user",
    content: `Generate nutritional advice for: ${patientData}`
  }],
  output_format: {
    type: "json_schema",
    json_schema: { schema: nutritionSchema }
  }
});
```

### Anti-Patterns to Avoid
- **Manual PDF positioning with pdf-lib:** Use @react-pdf/renderer components instead - they handle layout automatically like React DOM
- **Client-side PDF generation:** Generate PDFs server-side to avoid bundle size and browser memory issues
- **Unvalidated calculations:** Always use Zod schemas to validate inputs before calculation - prevents runtime errors
- **Hardcoded activity multipliers:** Use research-backed constants with source citations
- **Skipping font embedding:** @react-pdf/renderer requires explicit font registration for custom fonts

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| PDF layout engine | Custom positioning logic with coordinates | @react-pdf/renderer components | Handles page breaks, text wrapping, responsive layouts automatically. 10+ page documents need automatic layout management |
| BMR/TDEE formulas | Custom math logic | Validated Mifflin-St Jeor implementation | Formula validated in multiple studies since 1990. Easy to get wrong (unit conversions, gender differences) |
| Input validation | Manual type checking | Zod schemas | Runtime validation + TypeScript inference. Prevents invalid data from breaking calculations |
| Multi-step form state | useState across components | Zustand | Prevents prop drilling, persists state across navigation, better performance |
| Body fat ranges | Arbitrary percentages | Evidence-based ranges by age/sex | Clinical accuracy matters - use ACE/InBody published ranges |
| PDF fonts | Browser default fonts | Embedded TTF fonts | Ensures consistent rendering across PDF viewers. Web fonts don't work in PDFs |
| Email with attachments | Custom SMTP logic | SendGrid/Resend SDK | Handle edge cases (attachment size, encoding, retries) |

**Key insight:** PDF generation, nutritional calculations, and data validation have well-established solutions. Hand-rolling these risks inaccuracy, bugs, and maintenance burden. Use proven libraries and evidence-based formulas.

## Common Pitfalls

### Pitfall 1: Font Embedding Mistakes
**What goes wrong:** Custom fonts don't render in PDF, text appears as garbled symbols or defaults to system fonts
**Why it happens:** @react-pdf/renderer requires explicit font registration. Web fonts (woff2) don't work - need TTF format. Each font weight is a separate registration
**How to avoid:**
- Use TTF font files (not woff/woff2)
- Register fonts before rendering: `Font.register({ family: 'Inter', src: '/fonts/Inter-Regular.ttf' })`
- Register each weight separately with unique family names: `Inter-Bold`, `Inter-Medium`
- OpenType Variable fonts are NOT supported (PDF 2.0 spec limitation)
**Warning signs:** PDF shows system fonts instead of brand fonts, missing characters, or garbled text

### Pitfall 2: Activity Level Overestimation
**What goes wrong:** TDEE calculations too high, leading to caloric surplus recommendations
**Why it happens:** Users/practitioners overestimate activity levels. "Moderate" sounds reasonable but represents 3-5 days/week of structured exercise
**How to avoid:**
- Provide clear activity level definitions with examples
- Default to "sedentary" (1.2x) for desk jobs
- Consider NEAT variability - add disclaimer that calculations are starting points
- Recommend reassessment every 4-6 weeks
**Warning signs:** Patients report weight gain despite following recommendations, TDEE seems unusually high

### Pitfall 3: Vercel Function Timeout with Large PDFs
**What goes wrong:** PDF generation times out on Vercel (60s limit on Hobby, up to 800s on Pro)
**Why it happens:** @react-pdf/renderer processes entire document in memory. 10+ pages with images can take 30-60+ seconds
**How to avoid:**
- Use streaming with `renderToStream()` (starts response immediately)
- Optimize images before embedding (compress, resize to needed dimensions)
- Consider edge runtime for faster cold starts
- Pro plan if PDFs consistently take >60s
- Alternative: Generate client-side with `PDFDownloadLink` (trades server time for client bundle size)
**Warning signs:** Function timeouts in production, slow local PDF generation (>10s)

### Pitfall 4: Missing Body Composition Range Context
**What goes wrong:** Displaying absolute body fat % value without explaining measurement variability leads to false precision
**Why it happens:** Body composition measurements have ±3-4% error even with DEXA. Calculations based on formulas have even more variability
**How to avoid:**
- Display ranges (e.g., "22-26%") not exact values
- Include disclaimer about measurement methods and accuracy
- Show healthy ranges for context (e.g., "Healthy range for women 21-33%")
- Cite measurement method used (bioelectrical impedance, formula-based, etc.)
**Warning signs:** Patients obsessing over 1% changes, comparing measurements across different methods

### Pitfall 5: CSS Property Limitations in @react-pdf/renderer
**What goes wrong:** CSS properties work in browser preview but break in final PDF or get ignored
**Why it happens:** @react-pdf/renderer supports subset of CSS. No flexbox gap, limited border-radius, no CSS Grid, no box-shadow
**How to avoid:**
- Use StyleSheet.create() for type safety (catches unsupported properties)
- Test actual PDF output, not just browser preview
- Use margins/padding instead of flexbox gap
- Refer to official supported CSS properties list: https://react-pdf.org/styling
- Use View components for layout (flex by default)
**Warning signs:** Spacing looks different in PDF vs preview, styles silently ignored

### Pitfall 6: Protein Calculation Based on Total Body Weight
**What goes wrong:** Protein recommendations too high for overweight individuals (based on total weight including fat mass)
**Why it happens:** Standard recommendation of 1.6-2.2 g/kg applies to lean body mass or adjusted body weight, not total weight
**How to avoid:**
- For overweight patients, calculate based on lean body mass or adjusted body weight
- Provide context: "1.6 g/kg based on lean body weight"
- Consider activity level and goals (muscle gain vs weight loss)
- Reference evidence: 1.6 g/kg for muscle gain (2018 meta-analysis), 0.8 g/kg RDA for general population
**Warning signs:** Protein targets >200g/day for sedentary individuals, unrealistic food volumes

### Pitfall 7: Hard-Coded Disclaimer Text (Compliance Risk)
**What goes wrong:** Wellness disclaimer becomes outdated, missing legal requirements, or doesn't match jurisdiction
**Why it happens:** Legal requirements vary by state/country and change over time
**How to avoid:**
- Store disclaimer as configuration (not hard-coded in PDF template)
- Include key elements: not medical advice, general wellness only, consult doctor before changes
- Example: "This report provides general wellness information and is not medical advice. Consult a healthcare provider before making dietary changes."
- Consider legal review for specific jurisdiction
- No medical diagnoses or treatment recommendations
**Warning signs:** Providing specific medical advice, diagnosis language, treatment protocols

## Code Examples

Verified patterns from official sources:

### Calculating Protein Requirements
```typescript
// Source: https://examine.com/guides/protein-intake/
import { z } from 'zod';

const ProteinInputSchema = z.object({
  weight: z.number().positive(),
  goal: z.enum(['maintenance', 'muscle_gain', 'fat_loss']),
  activityLevel: z.enum(['sedentary', 'active', 'athlete'])
});

type ProteinInput = z.infer<typeof ProteinInputSchema>;

// Evidence-based protein ratios (g/kg body weight)
const PROTEIN_RATIOS = {
  maintenance: { sedentary: 0.8, active: 1.2, athlete: 1.6 },
  muscle_gain: { sedentary: 1.6, active: 1.8, athlete: 2.2 },
  fat_loss: { sedentary: 1.6, active: 2.0, athlete: 2.4 }
} as const;

export function calculateProteinRequirement(input: ProteinInput): {
  grams: number;
  range: { min: number; max: number };
  source: string;
} {
  const validated = ProteinInputSchema.parse(input);
  const ratio = PROTEIN_RATIOS[validated.goal][validated.activityLevel];
  const grams = validated.weight * ratio;

  return {
    grams: Math.round(grams),
    range: {
      min: Math.round(grams * 0.9),
      max: Math.round(grams * 1.1)
    },
    source: '2018 meta-analysis (Morton et al.)'
  };
}
```

### Body Composition Ranges with Context
```typescript
// Source: https://inbodyusa.com/blogs/inbodyblog/body-fat-percentage-chart/
interface BodyFatRange {
  essential: { min: number; max: number };
  athlete: { min: number; max: number };
  fitness: { min: number; max: number };
  average: { min: number; max: number };
  obese: { min: number };
}

const BODY_FAT_RANGES: Record<'male' | 'female', BodyFatRange> = {
  male: {
    essential: { min: 2, max: 5 },
    athlete: { min: 6, max: 13 },
    fitness: { min: 14, max: 17 },
    average: { min: 18, max: 24 },
    obese: { min: 25 }
  },
  female: {
    essential: { min: 10, max: 13 },
    athlete: { min: 14, max: 20 },
    fitness: { min: 21, max: 24 },
    average: { min: 25, max: 31 },
    obese: { min: 32 }
  }
};

export function getBodyFatCategory(
  percentage: number,
  sex: 'male' | 'female'
): string {
  const ranges = BODY_FAT_RANGES[sex];

  if (percentage <= ranges.essential.max) return 'Essential';
  if (percentage <= ranges.athlete.max) return 'Athlete';
  if (percentage <= ranges.fitness.max) return 'Fitness';
  if (percentage <= ranges.average.max) return 'Average';
  return 'Obese';
}

// Display as range accounting for ±3% measurement error
export function formatBodyFatWithError(
  measured: number,
  error: number = 3
): string {
  const min = Math.max(0, measured - error);
  const max = measured + error;
  return `${min.toFixed(1)}-${max.toFixed(1)}%`;
}
```

### PDF Report with Branding
```typescript
// Source: https://react-pdf.org/
import { Document, Page, View, Text, Image, StyleSheet, Font } from '@react-pdf/renderer';

// Register brand fonts
Font.register({
  family: 'Inter',
  fonts: [
    { src: '/fonts/Inter-Regular.ttf', fontWeight: 400 },
    { src: '/fonts/Inter-SemiBold.ttf', fontWeight: 600 },
    { src: '/fonts/Inter-Bold.ttf', fontWeight: 700 }
  ]
});

// Diaeta brand colors
const COLORS = {
  primary: '#8cc63f',
  secondary: '#0096c9',
  text: '#333333',
  lightGray: '#f5f5f5'
};

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Inter',
    fontSize: 10,
    color: COLORS.text
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 15,
    borderBottom: `3px solid ${COLORS.primary}`
  },
  logo: {
    width: 120,
    height: 40
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    color: COLORS.primary,
    marginBottom: 10
  },
  section: {
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: COLORS.secondary,
    marginBottom: 8,
    textTransform: 'uppercase'
  },
  disclaimer: {
    fontSize: 8,
    color: '#666',
    marginTop: 30,
    padding: 10,
    backgroundColor: COLORS.lightGray,
    borderLeft: `3px solid ${COLORS.secondary}`
  }
});

export const DiaetaReport = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Branded Header */}
      <View style={styles.header}>
        <Image src="/logo-diaeta.png" style={styles.logo} />
        <Text style={{ color: COLORS.secondary }}>
          {new Date().toLocaleDateString('fr-FR')}
        </Text>
      </View>

      <Text style={styles.title}>Rapport Nutritionnel</Text>

      {/* Content sections */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Composition Corporelle</Text>
        <Text>Masse grasse: {data.bodyFat}</Text>
      </View>

      {/* Wellness Disclaimer */}
      <View style={styles.disclaimer}>
        <Text>
          Ce rapport fournit des informations de bien-être général et ne constitue pas un avis médical.
          Consultez un professionnel de santé avant de modifier votre alimentation.
        </Text>
      </View>
    </Page>
  </Document>
);
```

### Multi-Step Workflow Component
```typescript
// Source: Zustand + shadcn/ui patterns
'use client';

import { useReportStore } from '@/lib/store/reportStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function ReportWorkflow() {
  const { step, setStep, generatedContent, approve } = useReportStore();

  const handleApprove = async () => {
    approve();
    setStep('export');
  };

  if (step === 'review') {
    return (
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">
          Réviser le Contenu Généré
        </h2>

        {/* Preview generated content - use structured data, not raw HTML */}
        <div className="prose max-w-none mb-6">
          <ContentPreview content={generatedContent} />
        </div>

        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={() => setStep('generate')}
          >
            Regénérer
          </Button>
          <Button
            onClick={handleApprove}
            className="bg-[#8cc63f] hover:bg-[#7ab52f]"
          >
            Approuver et Continuer
          </Button>
        </div>
      </Card>
    );
  }

  // Other steps...
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| pdf-lib with manual positioning | @react-pdf/renderer with React components | 2020-present | Component-based layout much easier for complex documents. pdf-lib still valid for modifying existing PDFs |
| Harris-Benedict equation | Mifflin-St Jeor equation | 1990 | Mifflin-St Jeor proven more accurate in validation studies |
| Client-side PDF generation | Server-side with streaming | Next.js 13+ (2022) | Smaller client bundles, faster generation, better for large documents |
| Protein based on total weight | Protein based on lean/adjusted weight | 2018+ meta-analyses | More accurate for overweight individuals |
| JavaScript validation | Zod with TypeScript inference | 2020+ | Runtime + compile-time safety, better DX |
| Context API for forms | Zustand | 2019+ | Better performance, less boilerplate, persistence |

**Deprecated/outdated:**
- **pdf-lib for layout from scratch:** Use @react-pdf/renderer instead. pdf-lib is for modifying existing PDFs
- **react-pdf for generation:** Confusing naming - react-pdf (wojtekmaj) is for *viewing* PDFs, @react-pdf/renderer (diegomura) is for *generating*
- **Harris-Benedict BMR formula:** Use Mifflin-St Jeor (more accurate, validated since 1990)
- **Pages Router API routes:** Use App Router route handlers for better streaming support in Next.js 15

## Open Questions

Things that couldn't be fully resolved:

1. **Claude API rate limits for production**
   - What we know: Structured outputs available, generally available as of Nov 2025
   - What's unclear: Production rate limits, cost optimization strategies for nutritional content generation at scale
   - Recommendation: Start with conservative usage, implement caching for common content patterns, monitor costs during Phase 1

2. **@react-pdf/renderer performance with 15+ page documents**
   - What we know: Can handle 10+ pages, streaming helps avoid timeouts
   - What's unclear: Exact performance characteristics with many images and complex layouts on Vercel
   - Recommendation: Implement early, test with realistic content volume, measure generation time, optimize images aggressively

3. **Font licensing for commercial PDF reports**
   - What we know: TTF fonts required for embedding
   - What's unclear: Whether current Diaeta brand fonts have commercial embedding licenses
   - Recommendation: Verify font licenses before embedding. Google Fonts (Inter, Roboto) are safe alternatives with open licenses

4. **Body composition calculation method**
   - What we know: Many methods exist (DEXA, bioelectrical impedance, circumference-based formulas)
   - What's unclear: Which input method the practitioner uses (affects accuracy and error ranges)
   - Recommendation: Support multiple input methods, display measurement method used, include appropriate error ranges (±3-4%)

5. **Locale and i18n for reports**
   - What we know: French market (Diaeta branding suggests French-speaking region)
   - What's unclear: Need for multi-language support, date/number formatting preferences
   - Recommendation: Assume French-only for Phase 1, structure code for i18n later if needed (use template strings, separate content from layout)

## Sources

### Primary (HIGH confidence)
- [@react-pdf/renderer documentation](https://react-pdf.org/) - Component API, styling, fonts
- [Claude API Structured Outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) - JSON schema validation
- [Mifflin-St Jeor Calculator Reference](https://reference.medscape.com/calculator/846/mifflin-st-jeor-equation) - TDEE formula
- [Examine.com Protein Guide](https://examine.com/guides/protein-intake/) - Evidence-based protein recommendations
- [InBody Body Fat Chart](https://inbodyusa.com/blogs/inbodyblog/body-fat-percentage-chart/) - Body composition ranges by age/sex
- [Zod Documentation](https://zod.dev/) - TypeScript schema validation
- [Next.js Route Handlers](https://nextjs.org/docs/app/api-reference/file-conventions/route) - Streaming responses

### Secondary (MEDIUM confidence)
- [Next.js 15 @react-pdf/renderer compatibility](https://react-pdf.org/compatibility) - Verified working with Next.js 14.1.1+, App Router compatible
- [Vercel Function Limits](https://vercel.com/docs/functions/limitations) - Timeout and size constraints
- [React PDF Libraries Comparison 2026](https://dev.to/tayyabcodes/react-pdf-libraries-free-paid-tools-comparison-developer-guide-hcp) - @react-pdf/renderer vs alternatives
- [Zustand Multi-Step Forms](https://github.com/orgs/react-hook-form/discussions/6382) - State management pattern
- [PDF Font Embedding Issues](https://react-pdf.org/fonts) - TTF requirements, common pitfalls

### Tertiary (LOW confidence)
- [Activity level overestimation research](https://tdeecalculator.net/faq.php) - WebSearch only, needs clinical validation
- [Professional typography best practices](https://www.designyourway.net/blog/best-fonts-for-professional-documents/) - General design advice, not PDF-specific
- [Health disclaimer examples](https://www.fitlegally.com/blogs/news/disclaimers-and-best-practices-for-nutrition-and-exercise-advice) - Legal guidance, not jurisdiction-specific

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - @react-pdf/renderer, Next.js, Zod are industry standard with strong documentation
- Architecture: HIGH - Patterns verified with official docs, proven in production use cases
- Nutritional formulas: HIGH - Mifflin-St Jeor and protein ratios validated in multiple peer-reviewed studies
- Pitfalls: MEDIUM - Based on GitHub issues, community discussions, and documentation warnings

**Research date:** 2026-02-06
**Valid until:** 2026-03-06 (30 days - stable ecosystem)

**Notes:**
- All nutritional formulas cited with evidence sources (meta-analyses, RDA guidelines)
- @react-pdf/renderer actively maintained (v4.3.2 released recently, compatible with React 19)
- Next.js 15 compatibility verified for App Router + server components
- Claude API structured outputs in general availability (not beta)
