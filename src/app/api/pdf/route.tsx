import { NextRequest, NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import { DiaetaReport } from '@/lib/pdf';
import type { ReportData } from '@/types/report';

export async function POST(request: NextRequest) {
  try {
    const data: ReportData = await request.json();

    // Validate required fields
    if (!data.patient || !data.targets || !data.bodyFatAnalysis) {
      return NextResponse.json(
        { error: 'Missing required report data' },
        { status: 400 }
      );
    }

    // Generate PDF stream
    const stream = await renderToStream(<DiaetaReport data={data} />);

    // Create safe filename from patient name
    const safeFilename = data.patient.name
      .replace(/[^a-zA-Z0-9]/g, '_')
      .toLowerCase();
    const filename = `rapport_diaeta_${safeFilename}_${new Date().toISOString().split('T')[0]}.pdf`;

    // Return streaming response
    return new NextResponse(stream as unknown as ReadableStream, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}
