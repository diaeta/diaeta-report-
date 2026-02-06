# Phase 2: Data Input & Extraction - Research

**Researched:** 2026-02-06
**Domain:** PDF data extraction, AI-powered structured data extraction, file upload handling
**Confidence:** MEDIUM

## Summary

Phase 2 requires implementing PDF body composition data extraction, AI-powered text extraction for patient notes, file upload handling, and form validation patterns. The research covers three interconnected technical domains:

1. **PDF Data Extraction**: JavaScript libraries for extracting text and structured data from body composition PDFs
2. **AI-Powered Extraction**: OpenAI Structured Outputs for extracting structured patient data from free text notes with confidence indicators
3. **File Upload & Forms**: Next.js 15 server actions with FormData, react-hook-form + Zod validation, and shadcn/ui components

The existing codebase already has Zustand state management, Zod validation schemas, and type-first patterns in place. Phase 2 extends this foundation with file processing capabilities and AI integration.

**Primary recommendation:** Use `unpdf` for PDF text extraction, OpenAI Structured Outputs with `strict: true` for AI extraction, Next.js 15 server actions for file upload, and integrate with existing Zustand store patterns.

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| unpdf | ^0.13+ | PDF text extraction | Modern, TypeScript-first, works across runtimes, multiple extraction strategies |
| OpenAI API | latest | AI structured data extraction | Structured Outputs with 100% schema adherence, logprobs for confidence |
| react-hook-form | 7.54.2 (existing) | Form state management | Minimal re-renders, uncontrolled components, excellent TypeScript support |
| Zod | 3.24.1 (existing) | Runtime validation | Type inference, schema-based validation, integrates with react-hook-form |
| @hookform/resolvers | 3.9.1 (existing) | Form validation integration | Official resolver for Zod + react-hook-form integration |
| shadcn/ui | (existing) | UI components | WAI-ARIA compliant, accessible file upload, form components |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| react-dropzone | ^14.2+ | Drag-and-drop file upload | When building custom file upload UI beyond basic input |
| pdf.js-extract | ^0.2+ | PDF table extraction | If need structured table data with coordinates (alternative to unpdf) |
| vitest-fetch-mock | ^0.3+ | Mock fetch in tests | When testing file uploads and API calls |
| msw | ^2.0+ | API mocking | For testing OpenAI API integration |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| unpdf | pdf-parse | pdf-parse is simpler but lacks OCR support and TypeScript definitions |
| unpdf | pdf.js-extract | pdf.js-extract provides coordinates but more complex API |
| Server Actions | API Routes (Pages Router) | Server actions are modern Next.js 15 pattern with better type safety |
| OpenAI Structured Outputs | Function calling | Structured Outputs guarantee schema adherence (100% vs variable) |

**Installation:**
```bash
npm install unpdf openai
npm install -D msw vitest-fetch-mock
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── app/
│   └── api/
│       ├── extract-pdf/        # Server Action for PDF extraction
│       └── extract-notes/      # Server Action for AI extraction
├── lib/
│   ├── extraction/
│   │   ├── pdf.ts             # PDF extraction utilities
│   │   ├── ai.ts              # OpenAI integration
│   │   └── confidence.ts      # Confidence scoring logic
│   ├── validation/
│   │   └── schemas.ts         # Extended Zod schemas for Phase 2
│   └── store/
│       └── reportStore.ts     # Extended with extraction state
└── components/
    └── forms/
        ├── FileUploadField.tsx
        ├── ExtractedDataReview.tsx
        └── ConfidenceBadge.tsx
```

### Pattern 1: Server Action File Upload
**What:** Use Next.js 15 server actions with FormData for file uploads instead of API routes
**When to use:** All file upload operations in Phase 2
**Example:**
```typescript
// app/actions/upload.ts
'use server'

export async function uploadAndExtractPDF(formData: FormData) {
  const file = formData.get('file') as File;

  // Validate file
  if (!file || file.type !== 'application/pdf') {
    return { error: 'Invalid file type' };
  }

  // Convert to buffer
  const buffer = Buffer.from(await file.arrayBuffer());

  // Extract data
  const { extractText } = await import('unpdf');
  const { text } = await extractText(buffer);

  return { success: true, text };
}
```

### Pattern 2: OpenAI Structured Outputs with Confidence
**What:** Use Structured Outputs with `strict: true` and logprobs for confidence scoring
**When to use:** Extracting structured data from free text patient notes
**Example:**
```typescript
// lib/extraction/ai.ts
import OpenAI from 'openai';
import { z } from 'zod';
import { zodResponseFormat } from 'openai/helpers/zod';

const PatientNotesSchema = z.object({
  allergies: z.array(z.string()).describe('Food allergies'),
  preferences: z.array(z.string()).describe('Food preferences'),
  culturalBackground: z.string().optional().describe('Cultural dietary considerations'),
  healthConditions: z.array(z.string()).describe('Relevant health conditions'),
});

export async function extractPatientNotes(notes: string) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-2024-08-06',
    messages: [
      {
        role: 'system',
        content: 'Extract structured patient data from notes. Only include information explicitly mentioned.',
      },
      { role: 'user', content: notes },
    ],
    response_format: zodResponseFormat(PatientNotesSchema, 'patient_notes'),
    logprobs: true, // Enable for confidence scoring
  });

  const extracted = JSON.parse(completion.choices[0].message.content);

  // Calculate confidence from logprobs (if available)
  const logprobs = completion.choices[0].logprobs;
  const avgLogprob = logprobs?.content?.reduce((sum, token) =>
    sum + token.logprob, 0) / (logprobs?.content?.length || 1);

  // Convert logprob to confidence: high > -0.5, medium -0.5 to -2, low < -2
  const confidence = avgLogprob > -0.5 ? 'high' : avgLogprob > -2 ? 'medium' : 'low';

  return { extracted, confidence };
}
```

### Pattern 3: React Hook Form with File Upload
**What:** Integrate file input with react-hook-form using Controller and Zod validation
**When to use:** Building form fields for file uploads
**Example:**
```typescript
// components/forms/FileUploadField.tsx
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  pdfFile: z.instanceof(File)
    .refine(file => file.size <= 5_000_000, 'File must be less than 5MB')
    .refine(file => file.type === 'application/pdf', 'Must be a PDF file'),
});

export function FileUploadField() {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <Controller
      name="pdfFile"
      control={control}
      render={({ field, fieldState }) => (
        <>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => {
              const file = e.target.files?.[0];
              field.onChange(file);
            }}
          />
          {fieldState.error && <span>{fieldState.error.message}</span>}
        </>
      )}
    />
  );
}
```

### Pattern 4: Zustand Multi-Step Form State Extension
**What:** Extend existing Zustand store with extraction state and loading indicators
**When to use:** Managing state across multi-step form with async extraction operations
**Example:**
```typescript
// lib/store/reportStore.ts extension
interface ExtractionState {
  pdfFile: File | null;
  extractedBodyComposition: Partial<BodyComposition> | null;
  extractionConfidence: Record<string, 'high' | 'medium' | 'low'>;
  patientNotes: string;
  extractedNotes: ExtractedNotes | null;
  isExtracting: boolean;
  extractionError: string | null;
}

interface ReportStore extends ExtractionState {
  // ... existing store interface
  uploadPDF: (file: File) => Promise<void>;
  extractPDFData: () => Promise<void>;
  extractNotesData: () => Promise<void>;
  updateExtractedField: (field: string, value: any) => void;
}
```

### Pattern 5: Confidence Score UI Display
**What:** Visual indicators for AI extraction confidence levels
**When to use:** Showing confidence for each extracted field
**Example:**
```typescript
// components/ConfidenceBadge.tsx
type Confidence = 'high' | 'medium' | 'low';

const confidenceConfig = {
  high: { color: 'bg-green-100 text-green-800', label: 'High (95%+)', icon: '✓' },
  medium: { color: 'bg-orange-100 text-orange-800', label: 'Medium (70-95%)', icon: '⚠' },
  low: { color: 'bg-red-100 text-red-800', label: 'Low (<70%)', icon: '!' },
};

export function ConfidenceBadge({ level }: { level: Confidence }) {
  const config = confidenceConfig[level];
  return (
    <span className={`px-2 py-1 rounded text-xs ${config.color}`}>
      {config.icon} {config.label}
    </span>
  );
}
```

### Anti-Patterns to Avoid
- **Using API routes for file uploads**: Server actions are the modern Next.js 15 pattern with better type safety
- **Processing PDFs client-side**: PDFs can be large; extract server-side to avoid memory issues
- **Ignoring confidence scores**: Always surface AI confidence to users for editing
- **Not validating file size**: Set max file size (5MB recommended) before processing
- **Storing files in public folder**: Use temp directories or cloud storage, clean up after processing
- **Manual ARIA attributes**: shadcn/ui handles accessibility automatically

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| PDF text extraction | Custom PDF parser with canvas/worker | unpdf or pdf-parse | PDF format is complex with encodings, fonts, compression - libraries handle edge cases |
| Structured AI extraction | Prompt engineering + JSON.parse | OpenAI Structured Outputs | Structured Outputs guarantees valid JSON (100% vs 80-90% with prompts) |
| File upload validation | Custom file type checking | Zod with z.instanceof(File) + refinements | Handles MIME types, size limits, multiple files with clear error messages |
| Drag and drop | Custom drag event handlers | react-dropzone | Handles browser quirks, mobile, accessibility, keyboard navigation |
| Confidence score calculation | Custom probability math | OpenAI logprobs to confidence mapping | Logprobs are calibrated probability estimates from the model |
| Form error handling | Manual error state | react-hook-form formState.errors | Automatic error tracking, touched state, validation timing |
| Retry logic for API calls | setTimeout loops | Exponential backoff pattern | Handles rate limits (429), network errors, circuit breaker pattern |

**Key insight:** PDF extraction and AI API integration have many edge cases (encoding issues, rate limits, parsing errors, confidence calibration) that mature libraries already solve. Custom solutions miss these cases and create maintenance burden.

## Common Pitfalls

### Pitfall 1: File Upload Size Limits Not Configured
**What goes wrong:** Default Next.js body size limit is 1MB, causing uploads to fail silently or with cryptic errors
**Why it happens:** Next.js 15 has conservative defaults for security
**How to avoid:**
- Configure `experimental.serverActionsBodySizeLimit` in next.config.ts
- Validate file size client-side before upload
- Show clear error messages for size violations
**Warning signs:** File uploads work for small files but fail for larger PDFs without clear error messages

### Pitfall 2: Logprobs Unavailable with Structured Outputs (Known Issue)
**What goes wrong:** Requesting logprobs with Structured Outputs (json_schema) returns empty logprobs array in GPT models
**Why it happens:** Known limitation in OpenAI API as of Feb 2026
**How to avoid:**
- Use structured-logprobs library (Python) or implement fallback confidence scoring
- Alternative: Use function calling with logprobs instead of json_schema
- Or: Use model's own confidence estimation via additional output field in schema
**Warning signs:** logprobs array is empty despite being requested in API call

### Pitfall 3: FormData File Objects in Vitest Tests
**What goes wrong:** Tests fail with "parameter is not of type 'Blob'" when testing FormData file uploads
**Why it happens:** Node 18+ has native Blob/FormData, Vitest doesn't override with JSDOM polyfills
**How to avoid:**
- Use vitest-fetch-mock or msw for mocking file uploads
- Mock File objects explicitly: `new File(['content'], 'test.pdf', { type: 'application/pdf' })`
- Configure test environment in vitest.config.ts to use jsdom
**Warning signs:** Tests pass locally but fail in CI, or vice versa

### Pitfall 4: PDF Extraction Without Text Content (Scanned PDFs)
**What goes wrong:** PDF extraction returns empty or garbled text from scanned/image-based PDFs
**Why it happens:** Scanned PDFs contain images, not text data; requires OCR
**How to avoid:**
- Use unpdf with OCR strategy for scanned documents
- Detect if PDF has extractable text vs. images
- Provide fallback: manual entry if extraction fails
- Show clear message: "This PDF appears to be scanned. OCR or manual entry required."
**Warning signs:** Some PDFs extract perfectly, others return empty strings

### Pitfall 5: Race Conditions in Multi-Step Form State
**What goes wrong:** User navigates to next step before extraction completes, or extraction overwrites manual edits
**Why it happens:** Async operations (file upload, AI extraction) don't block UI navigation
**How to avoid:**
- Use isExtracting loading state in Zustand store
- Disable "Next" button while extracting
- Show loading indicators during extraction
- Allow user to manually edit extracted data before submission
- Track which fields were manually edited to prevent overwriting
**Warning signs:** Extracted data sometimes missing, or manual edits get lost

### Pitfall 6: Not Handling OpenAI Rate Limits
**What goes wrong:** API calls fail with 429 errors during high usage or testing
**Why it happens:** OpenAI has rate limits per minute/day depending on tier
**How to avoid:**
- Implement exponential backoff with retry logic
- Catch 429 errors specifically and show user-friendly message
- Use libraries like tenacity (Python) or retry (Node.js)
- Consider queueing multiple extractions
**Warning signs:** Intermittent failures during batch processing or rapid testing

### Pitfall 7: Storing Sensitive Patient Data Unencrypted
**What goes wrong:** Patient notes with health information stored in plain text in state/localStorage
**Why it happens:** Zustand persist middleware saves to localStorage by default
**How to avoid:**
- Be aware Phase 2 stores data in client state only (not persisted)
- If adding persistence later, encrypt sensitive fields
- Consider HIPAA compliance requirements for production
- Clear sensitive data from state after PDF generation
**Warning signs:** Browser devtools show patient health information in plain text

## Code Examples

Verified patterns from official sources:

### PDF Extraction with unpdf
```typescript
// lib/extraction/pdf.ts
import { extractText, getDocumentProxy } from 'unpdf';

export async function extractBodyCompositionFromPDF(pdfBuffer: Buffer) {
  try {
    // Extract all text
    const { text, totalPages } = await extractText(pdfBuffer);

    // Parse body composition values using regex patterns
    const bodyFatMatch = text.match(/body\s*fat[:\s]*(\d+\.?\d*)%?/i);
    const muscleMassMatch = text.match(/muscle\s*mass[:\s]*(\d+\.?\d*)\s*kg/i);
    const bmrMatch = text.match(/bmr[:\s]*(\d+)\s*kcal/i);

    return {
      bodyFatPercentage: bodyFatMatch ? parseFloat(bodyFatMatch[1]) : null,
      muscleMass: muscleMassMatch ? parseFloat(muscleMassMatch[1]) : null,
      bmr: bmrMatch ? parseInt(bmrMatch[1]) : null,
      confidence: {
        bodyFatPercentage: bodyFatMatch ? 'high' : 'low',
        muscleMass: muscleMassMatch ? 'high' : 'low',
        bmr: bmrMatch ? 'high' : 'low',
      },
    };
  } catch (error) {
    console.error('PDF extraction failed:', error);
    throw new Error('Failed to extract data from PDF');
  }
}
```

### OpenAI Structured Extraction with Error Handling
```typescript
// lib/extraction/ai.ts
import OpenAI from 'openai';

export async function extractWithRetry<T>(
  extractFn: () => Promise<T>,
  maxRetries = 3
): Promise<T> {
  let lastError: Error;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await extractFn();
    } catch (error: any) {
      lastError = error;

      // Handle rate limit errors with exponential backoff
      if (error.status === 429) {
        const delay = Math.pow(2, attempt) * 1000; // 1s, 2s, 4s
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      // Don't retry client errors (400, 401, etc.)
      if (error.status && error.status >= 400 && error.status < 500) {
        throw error;
      }

      // Retry server errors (500+)
      if (error.status && error.status >= 500) {
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }

      throw error;
    }
  }

  throw lastError!;
}
```

### Server Action with Validation
```typescript
// app/actions/extract.ts
'use server'

import { z } from 'zod';

const FileUploadSchema = z.object({
  file: z.instanceof(File)
    .refine(file => file.size <= 5_000_000, 'File must be less than 5MB')
    .refine(file => file.type === 'application/pdf', 'Must be a PDF'),
});

export async function extractPDFAction(formData: FormData) {
  // Validate input
  const result = FileUploadSchema.safeParse({
    file: formData.get('file'),
  });

  if (!result.success) {
    return {
      error: result.error.errors[0].message,
      data: null,
    };
  }

  const { file } = result.data;
  const buffer = Buffer.from(await file.arrayBuffer());

  // Extract data
  const extracted = await extractBodyCompositionFromPDF(buffer);

  return {
    error: null,
    data: extracted,
  };
}
```

### Form with File Upload and Extracted Data Review
```typescript
// components/forms/BodyCompositionUpload.tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { extractPDFAction } from '@/app/actions/extract';

export function BodyCompositionUpload() {
  const [extracted, setExtracted] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);

  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(BodyCompositionSchema),
  });

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsExtracting(true);
    const formData = new FormData();
    formData.append('file', file);

    const result = await extractPDFAction(formData);
    setIsExtracting(false);

    if (result.error) {
      // Show error
      return;
    }

    setExtracted(result.data);
  };

  return (
    <div>
      <input
        type="file"
        accept="application/pdf"
        onChange={onUpload}
        disabled={isExtracting}
      />

      {isExtracting && <p>Extracting data...</p>}

      {extracted && (
        <div>
          <h3>Extracted Data (Review and Edit)</h3>
          {/* Show extracted values with confidence indicators */}
          {/* Allow manual editing */}
        </div>
      )}
    </div>
  );
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| API routes for uploads | Server Actions with FormData | Next.js 13-15 | Better type safety, automatic serialization, less boilerplate |
| Function calling for JSON | Structured Outputs with strict: true | Aug 2024 (GPT-4o) | 100% schema adherence vs 80-90% with function calling |
| Prompt engineering for structure | JSON Schema with zodResponseFormat | OpenAI SDK v4.20+ | Type-safe schemas, automatic validation |
| pdf-parse library | unpdf | 2023-2024 | Modern ESM, TypeScript support, multiple strategies (OCR) |
| Manual confidence scoring | Logprobs-based confidence | Always available but underused | Calibrated probability estimates from model |
| React Context for forms | Zustand with persist | Ongoing trend | Simpler API, better performance, optional persistence |

**Deprecated/outdated:**
- **Pages Router API routes for file uploads**: Use App Router server actions instead (better DX, type safety)
- **Custom PDF parsers**: Modern libraries like unpdf handle all edge cases
- **Manual JSON parsing of LLM output**: Structured Outputs guarantee valid JSON

## Open Questions

Things that couldn't be fully resolved:

1. **Logprobs availability with Structured Outputs**
   - What we know: OpenAI API has known issue where logprobs return empty with json_schema response format (as of Feb 2026)
   - What's unclear: Timeline for fix, whether this is intentional limitation
   - Recommendation: Use alternative confidence approach (separate confidence field in schema, or function calling instead of json_schema)

2. **Body composition PDF format standardization**
   - What we know: Different devices (bioimpedance, DEXA) produce different PDF formats
   - What's unclear: Whether there's a standard format, or if we need device-specific parsers
   - Recommendation: Start with simple text extraction + regex patterns, add device-specific logic as needed

3. **OCR necessity for body composition PDFs**
   - What we know: unpdf supports OCR via Tesseract, but adds complexity
   - What's unclear: What percentage of body composition PDFs are scanned vs. digital
   - Recommendation: Implement text extraction first, add OCR only if scanned PDFs are common

4. **HIPAA compliance for patient data**
   - What we know: Phase 2 stores patient notes with health conditions in client state
   - What's unclear: Whether app needs HIPAA compliance (depends on deployment)
   - Recommendation: Document compliance requirements, implement encryption if needed for production

## Sources

### Primary (HIGH confidence)
- Next.js 15 Documentation - [Server Actions](https://nextjs.org/docs/app/guides/forms)
- OpenAI Documentation - [Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs)
- react-hook-form Documentation - [useForm API](https://react-hook-form.com/docs/useform)
- Zod Documentation - [Type Inference](https://zod.dev/)
- shadcn/ui Documentation - [Form Components](https://ui.shadcn.com/docs/forms/react-hook-form)

### Secondary (MEDIUM confidence)
- [7 PDF Parsing Libraries for Extracting Data in Node.js](https://strapi.io/blog/7-best-javascript-pdf-parsing-libraries-nodejs-2025) - Library comparison
- [Next.js 15 Tutorial Part 5: File Upload with Server Actions](https://strapi.io/blog/epic-next-js-15-tutorial-part-5-file-upload-using-server-actions) - Server action patterns
- [React Hook Form with Zod: Complete Guide for 2026](https://dev.to/marufrahmanlive/react-hook-form-with-zod-complete-guide-for-2026-1em1) - Integration patterns
- [Zustand Architecture Patterns at Scale](https://brainhub.eu/library/zustand-architecture-patterns-at-scale) - State management patterns
- [Confidence Visualization UI Patterns](https://agentic-design.ai/patterns/ui-ux-patterns/confidence-visualization-patterns) - UI patterns
- [How to Create Accessible Forms Using ShadCN UI](https://blog.openreplay.com/create-accessible-forms-shadcn-ui/) - Accessibility patterns

### Tertiary (LOW confidence - marked for validation)
- [OpenAI API logprobs with structured outputs issue](https://community.openai.com/t/gpt-5-1-5-2-message-output-text-logprobs-is-empty-when-structured-outputs-json-schema-is-enabled-in-responses-api/1371927) - Known limitation
- [vitest FormData file upload issues](https://github.com/vitest-dev/vitest/issues/2276) - Testing considerations
- [structured-logprobs library](https://github.com/arena-ai/structured-logprobs) - Workaround for logprobs issue

## Metadata

**Confidence breakdown:**
- Standard stack: MEDIUM - Libraries verified via web search and community adoption, not direct Context7 verification
- Architecture: HIGH - Next.js 15 and React patterns are well-established and verified via official docs
- Pitfalls: MEDIUM - Based on community reports and GitHub issues, some edge cases may exist
- AI extraction patterns: MEDIUM - OpenAI Structured Outputs are new (Aug 2024), logprobs limitation documented but may change

**Research date:** 2026-02-06
**Valid until:** 2026-03-06 (30 days) - AI APIs and libraries evolving rapidly, especially OpenAI features
