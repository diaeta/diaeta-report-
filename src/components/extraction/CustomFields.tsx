'use client';

import { useReportStore } from '@/lib/store/reportStore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function CustomFields() {
  const {
    fastingWindow,
    setFastingWindow,
    customProteinRatio,
    setCustomProteinRatio,
  } = useReportStore();

  const handleStartTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFastingWindow({
      ...fastingWindow,
      eatingStartTime: e.target.value,
    });
  };

  const handleEndTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFastingWindow({
      ...fastingWindow,
      eatingEndTime: e.target.value,
    });
  };

  const handleProteinRatioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? null : parseFloat(e.target.value);
    setCustomProteinRatio(value);
  };

  // Calculate fasting duration
  const calculateFastingDuration = () => {
    const [startHour, startMin] = fastingWindow.eatingStartTime.split(':').map(Number);
    const [endHour, endMin] = fastingWindow.eatingEndTime.split(':').map(Number);

    const startMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;

    let eatingMinutes = endMinutes - startMinutes;
    if (eatingMinutes < 0) {
      eatingMinutes += 24 * 60; // Handle overnight period
    }

    const fastingMinutes = 24 * 60 - eatingMinutes;

    const eatingHours = Math.floor(eatingMinutes / 60);
    const fastingHours = Math.floor(fastingMinutes / 60);

    return { eatingHours, fastingHours };
  };

  const { eatingHours, fastingHours } = calculateFastingDuration();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Parametres personnalises</CardTitle>
        <CardDescription>
          Configurez le jeune intermittent et le ratio proteines personnalise
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Fasting Window Section */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Fenetre de jeune intermittent</Label>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="eating-start" className="text-sm">
                Debut du repas
              </Label>
              <Input
                id="eating-start"
                type="time"
                value={fastingWindow.eatingStartTime}
                onChange={handleStartTimeChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="eating-end" className="text-sm">
                Fin du repas
              </Label>
              <Input
                id="eating-end"
                type="time"
                value={fastingWindow.eatingEndTime}
                onChange={handleEndTimeChange}
              />
            </div>
          </div>

          <div className="p-3 bg-gray-50 rounded-md border border-gray-200">
            <p className="text-sm text-gray-700">
              <span className="font-medium">Jeune:</span> {fastingHours}h
              <span className="mx-2">•</span>
              <span className="font-medium">Alimentation:</span> {eatingHours}h
            </p>
          </div>
        </div>

        {/* Custom Protein Ratio Section */}
        <div className="space-y-3">
          <Label htmlFor="protein-ratio" className="text-base font-semibold">
            Ratio proteines personnalise (g/kg)
          </Label>

          <Input
            id="protein-ratio"
            type="number"
            step="0.1"
            min="0.5"
            max="3.5"
            value={customProteinRatio === null ? '' : customProteinRatio}
            onChange={handleProteinRatioChange}
            placeholder="Laisser vide pour ratio calcule automatiquement"
          />

          <p className="text-xs text-gray-500">
            Ratio standard: 0.8-2.4 g/kg selon objectif et activite
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
