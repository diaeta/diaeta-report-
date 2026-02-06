'use client';

import { useState } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { useReportStore } from '@/lib/store/reportStore';
import { extractNotesFromText } from '@/app/actions/extract-notes';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ConfidenceBadge } from './ConfidenceBadge';

export function PatientNotesInput() {
  const {
    patientNotes,
    setPatientNotes,
    extractedNotes,
    setExtractedNotes,
    isExtractingNotes,
    setIsExtractingNotes,
    extractionError,
    setExtractionError,
  } = useReportStore();

  const handleExtract = async () => {
    if (patientNotes.length < 10) {
      return;
    }

    setIsExtractingNotes(true);
    setExtractionError(null);

    try {
      const result = await extractNotesFromText(patientNotes);

      if (result.error) {
        setExtractionError(result.error);
        setIsExtractingNotes(false);
      } else {
        setExtractedNotes(result.data);
        setIsExtractingNotes(false);
      }
    } catch (error) {
      setExtractionError(
        `Erreur inattendue: ${error instanceof Error ? error.message : 'Erreur inconnue'}`
      );
      setIsExtractingNotes(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notes Patient</CardTitle>
        <CardDescription>
          Entrez les notes du patient pour extraction automatique des informations cles
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <textarea
            value={patientNotes}
            onChange={(e) => setPatientNotes(e.target.value)}
            placeholder="Entrez les notes du patient: antecedents, allergies, preferences alimentaires, contexte culturel, conditions de sante..."
            className="w-full min-h-[120px] px-3 py-2 text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0096c9] focus:border-transparent resize-y"
            disabled={isExtractingNotes}
          />
        </div>

        <Button
          onClick={handleExtract}
          disabled={isExtractingNotes || patientNotes.length < 10}
          className="bg-[#0096c9] hover:bg-[#0096c9]/90 disabled:opacity-50"
        >
          {isExtractingNotes ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Extraction en cours...
            </>
          ) : (
            'Extraire avec IA'
          )}
        </Button>

        {extractionError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md flex items-start gap-2">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">Erreur</p>
              <p className="text-sm text-red-700 mt-1">{extractionError}</p>
            </div>
          </div>
        )}

        {extractedNotes && (
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-gray-900">
                Informations extraites
              </h4>
              <ConfidenceBadge level={extractedNotes.confidence} />
            </div>

            <div className="space-y-2">
              <div>
                <p className="text-xs font-medium text-gray-700">Allergies:</p>
                <p className="text-sm text-gray-900 mt-0.5">
                  {extractedNotes.allergies.length > 0
                    ? extractedNotes.allergies.join(', ')
                    : 'Aucune detectee'}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-700">Preferences alimentaires:</p>
                <p className="text-sm text-gray-900 mt-0.5">
                  {extractedNotes.foodPreferences.length > 0
                    ? extractedNotes.foodPreferences.join(', ')
                    : 'Aucune detectee'}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-700">Aliments a eviter:</p>
                <p className="text-sm text-gray-900 mt-0.5">
                  {extractedNotes.foodDislikes.length > 0
                    ? extractedNotes.foodDislikes.join(', ')
                    : 'Aucun detecte'}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-700">Contexte culturel:</p>
                <p className="text-sm text-gray-900 mt-0.5">
                  {extractedNotes.culturalBackground || 'Non precise'}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-700">Conditions de sante:</p>
                <p className="text-sm text-gray-900 mt-0.5">
                  {extractedNotes.healthConditions.length > 0
                    ? extractedNotes.healthConditions.join(', ')
                    : 'Aucune detectee'}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-gray-700">Autres notes:</p>
                <p className="text-sm text-gray-900 mt-0.5">
                  {extractedNotes.otherNotes || 'Aucune'}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
