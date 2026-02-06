'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useReportStore } from '@/lib/store/reportStore';

export function ReviewStep() {
  const store = useReportStore();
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

  const handleApprove = () => {
    // Set placeholder content (in phase 3 this will be AI-generated)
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
              <p className="text-sm text-muted-foreground">Nom</p>
              <p className="font-medium">{patient.name}</p>
            </div>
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
                <p className="text-xs text-muted-foreground mt-1">
                  {(() => {
                    const [startHour, startMin] = fastingWindow.eatingStartTime
                      .split(':')
                      .map(Number);
                    const [endHour, endMin] = fastingWindow.eatingEndTime.split(':').map(Number);
                    const startMinutes = startHour * 60 + startMin;
                    const endMinutes = endHour * 60 + endMin;
                    const eatingWindowMinutes =
                      endMinutes > startMinutes
                        ? endMinutes - startMinutes
                        : 1440 - startMinutes + endMinutes;
                    const fastingWindowMinutes = 1440 - eatingWindowMinutes;
                    const eatingHours = Math.floor(eatingWindowMinutes / 60);
                    const fastingHours = Math.floor(fastingWindowMinutes / 60);
                    return `${fastingHours}h de jeûne / ${eatingHours}h d'alimentation`;
                  })()}
                </p>
              </div>
            )}
            {customProteinRatio !== null && (
              <div className="bg-slate-50 p-3 rounded-md">
                <p className="text-sm text-muted-foreground">Ratio protéines personnalisé</p>
                <p className="font-medium">
                  {customProteinRatio.toFixed(1)} g/kg
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Au lieu du ratio calculé de {targets.proteinRatioUsed.toFixed(1)} g/kg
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
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground">
                Confiance de l&apos;extraction:{' '}
                <span className="font-medium capitalize">{extractedNotes.confidence}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={handleBack}
          variant="outline"
          className="flex-1"
        >
          Modifier
        </Button>
        <Button
          onClick={handleApprove}
          className="flex-1 bg-[#8cc63f] hover:bg-[#7ab32f] text-white"
        >
          Approuver et Générer PDF
        </Button>
      </div>
    </div>
  );
}
