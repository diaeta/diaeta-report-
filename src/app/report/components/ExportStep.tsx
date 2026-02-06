'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useReportStore } from '@/lib/store/reportStore';
import { useSettingsStore } from '@/lib/store/settingsStore';

export function ExportStep() {
  const store = useReportStore();
  const { dietitianInfo } = useSettingsStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  // Generate PDF preview on mount
  useEffect(() => {
    let cancelled = false;

    async function generatePreview() {
      setIsGenerating(true);
      setError(null);

      try {
        const reportData = store.getReportData();
        if (!reportData) {
          throw new Error('Données de rapport manquantes');
        }

        // Inject dietitian info from settings store
        reportData.dietitianInfo = dietitianInfo.name ? dietitianInfo : null;

        const response = await fetch('/api/pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reportData),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ error: 'Erreur inconnue' }));
          throw new Error(errorData.error || 'Échec de la génération du PDF');
        }

        const blob = await response.blob();
        if (!cancelled) {
          const url = window.URL.createObjectURL(blob);
          setPdfUrl(url);
        }
      } catch (err) {
        if (!cancelled) {
          console.error('PDF generation error:', err);
          setError(err instanceof Error ? err.message : 'Erreur lors de la génération du PDF');
        }
      } finally {
        if (!cancelled) {
          setIsGenerating(false);
        }
      }
    }

    generatePreview();

    return () => {
      cancelled = true;
      if (pdfUrl) window.URL.revokeObjectURL(pdfUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDownload = () => {
    if (!pdfUrl) return;
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = `rapport_diaeta_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleBack = () => {
    if (pdfUrl) window.URL.revokeObjectURL(pdfUrl);
    store.setStep('review');
  };

  const handleNewReport = () => {
    if (pdfUrl) window.URL.revokeObjectURL(pdfUrl);
    store.reset();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* PDF Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Aperçu du Rapport</CardTitle>
          {store.comprehensiveReport && (
            <p className="text-sm text-muted-foreground">
              Rapport complet généré par IA - {store.comprehensiveReport.generatedAt ? new Date(store.comprehensiveReport.generatedAt).toLocaleString('fr-BE') : ''}
            </p>
          )}
        </CardHeader>
        <CardContent>
          {isGenerating && (
            <div className="flex flex-col items-center justify-center h-[600px] gap-3">
              <svg
                className="animate-spin h-8 w-8 text-[#8cc63f]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-sm text-muted-foreground">Génération de l&apos;aperçu PDF...</p>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center h-[600px] gap-4">
              <div className="bg-red-50 border border-red-200 rounded-md p-4 max-w-md">
                <p className="text-sm text-red-600">{error}</p>
              </div>
              <Button onClick={() => window.location.reload()} variant="outline" size="sm">
                Réessayer
              </Button>
            </div>
          )}

          {pdfUrl && (
            <iframe
              src={pdfUrl}
              className="w-full h-[700px] border rounded-md"
              title="Aperçu du rapport PDF"
            />
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={handleBack} variant="outline" className="flex-1">
          Retour
        </Button>
        <Button
          onClick={handleDownload}
          disabled={!pdfUrl}
          className="flex-1 bg-[#8cc63f] hover:bg-[#7ab32f] text-white"
          size="lg"
        >
          Télécharger le PDF
        </Button>
        <Button onClick={handleNewReport} variant="outline" className="flex-1">
          Nouveau Rapport
        </Button>
      </div>
    </div>
  );
}
