'use client';

import { useReportStore } from '@/lib/store/reportStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ConfidenceBadge } from './ConfidenceBadge';
import type { ConfidenceLevel } from '@/types/report';

interface ExtractedField {
  key: string;
  label: string;
  placeholder: string;
  unit: string;
}

const FIELDS: ExtractedField[] = [
  { key: 'bodyFatPercentage', label: 'Masse grasse', placeholder: 'Non detecte', unit: '%' },
  { key: 'muscleMass', label: 'Masse musculaire', placeholder: 'Non detecte', unit: 'kg' },
  { key: 'bmr', label: 'Metabolisme de base', placeholder: 'Non detecte', unit: 'kcal/jour' },
  { key: 'weight', label: 'Poids', placeholder: 'Non detecte', unit: 'kg' },
  { key: 'height', label: 'Taille', placeholder: 'Non detecte', unit: 'cm' },
  { key: 'age', label: 'Age', placeholder: 'Non detecte', unit: 'ans' },
];

export function ExtractedDataReview() {
  const {
    extractedBodyComposition,
    updateExtractedField,
    applyExtractedToBodyComposition,
  } = useReportStore();

  if (!extractedBodyComposition) {
    return null;
  }

  const handleFieldChange = (fieldKey: string, value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    updateExtractedField(fieldKey, numValue);
  };

  const handleApply = () => {
    applyExtractedToBodyComposition();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Donnees extraites</CardTitle>
        <CardDescription>
          Verifiez et modifiez les valeurs extraites du PDF avant de les appliquer
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {FIELDS.map((field) => {
          const value = extractedBodyComposition[field.key as keyof typeof extractedBodyComposition];
          const confidence = extractedBodyComposition.confidence[field.key] as ConfidenceLevel | undefined;
          const displayValue = value !== null && typeof value === 'number' ? value.toString() : '';
          const confidenceLevel = value === null ? 'low' : (confidence || 'low');

          return (
            <div key={field.key} className="grid grid-cols-12 gap-3 items-center">
              <Label htmlFor={field.key} className="col-span-4 text-sm font-medium">
                {field.label}
              </Label>
              <div className="col-span-5 relative">
                <Input
                  id={field.key}
                  type="number"
                  step="0.1"
                  value={displayValue}
                  onChange={(e) => handleFieldChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="pr-16"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                  {field.unit}
                </span>
              </div>
              <div className="col-span-3 flex justify-end">
                <ConfidenceBadge level={confidenceLevel} />
              </div>
            </div>
          );
        })}

        <div className="pt-4 flex justify-end">
          <Button onClick={handleApply} className="bg-[#0096c9] hover:bg-[#0096c9]/90">
            Appliquer les valeurs
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
