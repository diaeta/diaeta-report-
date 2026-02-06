'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useReportStore } from '@/lib/store/reportStore';
import { useSettingsStore } from '@/lib/store/settingsStore';
import { generateReportAction } from '@/app/actions/generate-report';
import type { GenerationRequest } from '@/types/report';

const CONDITION_LABELS: Record<string, string> = {
  diabetes_t2: 'Diabète de type 2',
  insulin_resistance: 'Résistance à l\'insuline',
  hypertension: 'Hypertension artérielle',
  pcos: 'SOPK',
  hypothyroidism: 'Hypothyroïdie',
  hypercholesterolemia: 'Hypercholestérolémie',
  obesity: 'Obésité',
  other: 'Autre',
};

export function ReviewStep() {
  const store = useReportStore();
  const { dietitianInfo } = useSettingsStore();
  const {
    patient,
    bodyComposition,
    bodyFatAnalysis,
    targets,
    activityLevel,
    goal,
    fastingWindow,
    customProteinRatio,
    extractedNotes,
    conditions,
    medications,
    patientNotes,
    isGeneratingReport,
    generationError,
  } = store;

  if (!patient || !bodyComposition || !bodyFatAnalysis || !targets) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-red-500">Données manquantes. Veuillez retourner à la saisie.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleGenerate = async () => {
    store.setIsGeneratingReport(true);
    store.setGenerationError(null);

    const request: GenerationRequest = {
      patient,
      bodyComposition,
      targets,
      bodyFatAnalysis,
      activityLevel: activityLevel!,
      goal: goal!,
      conditions,
      medications,
      extractedNotes,
      patientNotes,
      fastingWindow,
      customProteinRatio,
      dietitianInfo: dietitianInfo.name ? dietitianInfo : null,
    };

    const result = await generateReportAction(request);

    if (result.success) {
      store.setComprehensiveReport(result.report);
      store.approve();
      store.setStep('export');
    } else {
      store.setGenerationError(result.error);
    }

    store.setIsGeneratingReport(false);
  };

  const handleQuickExport = () => {
    // Legacy: skip AI generation and export with simple content
    store.setGeneratedContent({
      recommendations: [
        'Maintenir une hydratation adéquate tout au long de la journée',
        'Répartir les apports protéiques sur 3-4 repas',
        'Privilégier les aliments complets et non transformés',
      ],
      guidelines: [
        'Consommer des protéines de qualité à chaque repas',
        'Inclure des légumes variés quotidiennement',
        'Adapter les portions selon les sensations de faim et satiété',
      ],
      disclaimer:
        'Ce rapport est fourni à titre informatif uniquement et ne remplace pas un avis médical professionnel.',
      generatedAt: new Date(),
    });
    store.approve();
    store.setStep('export');
  };

  const handleBack = () => {
    store.setStep('input');
  };

  // Activity level labels
  const activityLabels: Record<string, string> = {
    sedentary: 'Sédentaire',
    light: 'Légèrement actif',
    moderate: 'Modérément actif',
    active: 'Très actif',
    very_active: 'Extrêmement actif',
  };

  // Goal labels
  const goalLabels: Record<string, string> = {
    maintenance: 'Maintien',
    muscle_gain: 'Prise de masse musculaire',
    fat_loss: 'Perte de gras',
  };

  // Body fat category labels
  const categoryLabels: Record<string, string> = {
    essential: 'Essentiel',
    athlete: 'Athlète',
    fitness: 'Fitness',
    average: 'Moyenne',
    obese: 'Élevé',
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Patient Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Résumé Patient</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Âge</p>
              <p className="font-medium">{patient.age} ans</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Sexe</p>
              <p className="font-medium">{patient.sex === 'male' ? 'Homme' : 'Femme'}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Taille</p>
              <p className="font-medium">{patient.height} cm</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Poids</p>
              <p className="font-medium">{patient.weight} kg</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Medical Context */}
      {(conditions.length > 0 || medications) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Contexte Médical</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {conditions.length > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Conditions</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {conditions.map((c) => (
                    <span key={c} className="px-2 py-1 bg-[#0096c9]/10 text-[#0096c9] text-sm rounded-md">
                      {CONDITION_LABELS[c] || c}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {medications && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Médicaments</p>
                <p className="text-sm mt-1">{medications}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Body Composition */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Composition Corporelle</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Masse grasse</p>
              <p className="font-medium text-[#0096c9]">{bodyFatAnalysis.displayRange}</p>
              <p className="text-xs text-muted-foreground">
                Catégorie: {categoryLabels[bodyFatAnalysis.category]}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Masse musculaire</p>
              <p className="font-medium">{bodyComposition.muscleMass.toFixed(1)} kg</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Méthode de mesure</p>
              <p className="font-medium capitalize">{bodyComposition.measurementMethod}</p>
            </div>
          </div>
          <div className="bg-slate-50 p-3 rounded-md">
            <p className="text-sm text-muted-foreground">Fourchette santé</p>
            <p className="font-medium">
              {bodyFatAnalysis.healthyRange.min.toFixed(1)}% - {bodyFatAnalysis.healthyRange.max.toFixed(1)}%
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Calculated Targets */}
      <Card className="border-[#8cc63f] border-2">
        <CardHeader>
          <CardTitle className="text-xl text-[#8cc63f]">Objectifs Calculés</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-md">
              <p className="text-sm text-muted-foreground">Métabolisme de base (BMR)</p>
              <p className="text-2xl font-bold">{Math.round(targets.bmr)} kcal/jour</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-md">
              <p className="text-sm text-muted-foreground">Dépense énergétique totale (TDEE)</p>
              <p className="text-2xl font-bold">{Math.round(targets.tdee)} kcal/jour</p>
            </div>

            <div className="bg-[#8cc63f] bg-opacity-10 p-4 rounded-md border-2 border-[#8cc63f]">
              <p className="text-sm text-muted-foreground">Objectif calorique</p>
              <p className="text-2xl font-bold text-[#8cc63f]">
                {Math.round(targets.caloricTarget)} kcal/jour
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Pour: {goalLabels[goal!]}
              </p>
            </div>

            <div className="bg-[#0096c9] bg-opacity-10 p-4 rounded-md border-2 border-[#0096c9]">
              <p className="text-sm text-muted-foreground">Apport protéique recommandé</p>
              <p className="text-2xl font-bold text-[#0096c9]">
                {customProteinRatio !== null
                  ? Math.round(customProteinRatio * patient.weight)
                  : Math.round(targets.proteinGrams)}{' '}
                g/jour
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Fourchette: {Math.round(targets.proteinRange.min)}-
                {Math.round(targets.proteinRange.max)} g
              </p>
              <p className="text-xs text-muted-foreground">
                Ratio: {customProteinRatio !== null
                  ? customProteinRatio.toFixed(1)
                  : targets.proteinRatioUsed.toFixed(1)}{' '}
                g/kg
                {customProteinRatio !== null && (
                  <span className="text-[#8cc63f] font-medium"> (personnalisé)</span>
                )}
              </p>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-md">
            <p className="text-sm text-muted-foreground">Niveau d&apos;activité</p>
            <p className="font-medium">{activityLabels[activityLevel!]}</p>
          </div>
        </CardContent>
      </Card>

      {/* Custom Parameters */}
      {(fastingWindow.eatingStartTime !== '12:00' ||
        fastingWindow.eatingEndTime !== '20:00' ||
        customProteinRatio !== null) && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Paramètres personnalisés</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(fastingWindow.eatingStartTime !== '12:00' ||
              fastingWindow.eatingEndTime !== '20:00') && (
              <div className="bg-slate-50 p-3 rounded-md">
                <p className="text-sm text-muted-foreground">Fenêtre alimentaire</p>
                <p className="font-medium">
                  {fastingWindow.eatingStartTime} - {fastingWindow.eatingEndTime}
                </p>
              </div>
            )}
            {customProteinRatio !== null && (
              <div className="bg-slate-50 p-3 rounded-md">
                <p className="text-sm text-muted-foreground">Ratio protéines personnalisé</p>
                <p className="font-medium">
                  {customProteinRatio.toFixed(1)} g/kg
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Extracted Notes Summary */}
      {extractedNotes && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Notes patient</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {extractedNotes.allergies.length > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Allergies</p>
                <p className="text-sm">{extractedNotes.allergies.join(', ')}</p>
              </div>
            )}
            {extractedNotes.foodPreferences.length > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Préférences alimentaires</p>
                <p className="text-sm">{extractedNotes.foodPreferences.join(', ')}</p>
              </div>
            )}
            {extractedNotes.foodDislikes.length > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Aversions alimentaires</p>
                <p className="text-sm">{extractedNotes.foodDislikes.join(', ')}</p>
              </div>
            )}
            {extractedNotes.culturalBackground && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Contexte culturel</p>
                <p className="text-sm">{extractedNotes.culturalBackground}</p>
              </div>
            )}
            {extractedNotes.healthConditions.length > 0 && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Conditions de santé</p>
                <p className="text-sm">{extractedNotes.healthConditions.join(', ')}</p>
              </div>
            )}
            {extractedNotes.otherNotes && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Autres notes</p>
                <p className="text-sm">{extractedNotes.otherNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Generation Error */}
      {generationError && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-sm text-red-600 font-medium">Erreur de génération</p>
          <p className="text-sm text-red-500 mt-1">{generationError}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={handleBack}
          variant="outline"
          className="flex-1"
          disabled={isGeneratingReport}
        >
          Modifier
        </Button>
        <Button
          onClick={handleGenerate}
          className="flex-1 bg-[#8cc63f] hover:bg-[#7ab32f] text-white"
          disabled={isGeneratingReport}
        >
          {isGeneratingReport ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Génération en cours...
            </span>
          ) : (
            'Générer le rapport complet'
          )}
        </Button>
      </div>

      {/* Quick export option */}
      <div className="text-center">
        <button
          onClick={handleQuickExport}
          className="text-sm text-muted-foreground underline hover:text-[#0096c9] transition-colors"
          disabled={isGeneratingReport}
        >
          Export rapide (sans IA, 1 page)
        </button>
      </div>
    </div>
  );
}
