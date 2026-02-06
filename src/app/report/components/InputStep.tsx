'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';
import {
  PatientDataSchema,
  BodyCompositionSchema,
  ActivityLevelSchema,
  NutritionGoalSchema,
} from '@/lib/validation/schemas';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useReportStore } from '@/lib/store/reportStore';
import {
  PdfUpload,
  ExtractedDataReview,
  PatientNotesInput,
  CustomFields,
} from '@/components/extraction';

// Combined form schema - body composition fields are now optional since they can be filled from extraction
const FormSchema = z.object({
  // Patient data
  name: PatientDataSchema.shape.name,
  age: z.coerce.number().int().min(18).max(120),
  sex: PatientDataSchema.shape.sex,
  height: z.coerce.number().min(100).max(250),
  weight: z.coerce.number().min(30).max(300),

  // Body composition (will be validated before submit)
  bodyFatPercentage: z.coerce.number().min(2).max(60),
  muscleMass: z.coerce.number().min(10).max(100),
  bmr: z.coerce.number().min(800).max(4000),
  measurementMethod: BodyCompositionSchema.shape.measurementMethod,

  // Objectives
  activityLevel: ActivityLevelSchema,
  goal: NutritionGoalSchema,
});

type FormData = z.infer<typeof FormSchema>;

export function InputStep() {
  const store = useReportStore();

  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: store.patient?.name || '',
      age: store.patient?.age || 30,
      sex: store.patient?.sex || 'male',
      height: store.patient?.height || 170,
      weight: store.patient?.weight || 70,
      bodyFatPercentage: store.bodyComposition?.bodyFatPercentage || 20,
      muscleMass: store.bodyComposition?.muscleMass || 30,
      bmr: store.bodyComposition?.bmr || 1500,
      measurementMethod: store.bodyComposition?.measurementMethod || 'bioimpedance',
      activityLevel: store.activityLevel || 'moderate',
      goal: store.goal || 'maintenance',
    },
  });

  // Watch for extracted data being applied — update form fields directly
  useEffect(() => {
    const extracted = store.extractedBodyComposition;
    const bodyComp = store.bodyComposition;
    if (!bodyComp) return;

    // Body composition fields from extraction
    form.setValue('bodyFatPercentage', bodyComp.bodyFatPercentage);
    form.setValue('muscleMass', bodyComp.muscleMass);
    form.setValue('bmr', bodyComp.bmr);
    form.setValue('measurementMethod', bodyComp.measurementMethod);

    // Patient fields from extracted data (height, weight, age)
    if (extracted) {
      if (extracted.height !== null) form.setValue('height', extracted.height);
      if (extracted.weight !== null) form.setValue('weight', extracted.weight);
      if (extracted.age !== null) form.setValue('age', extracted.age);
    }
  }, [store.bodyComposition, store.extractedBodyComposition, form]);

  const onSubmit = (data: FormData) => {
    // Set patient data
    store.setPatient({
      name: data.name,
      age: data.age,
      sex: data.sex,
      height: data.height,
      weight: data.weight,
    });

    // Set body composition
    store.setBodyComposition({
      bodyFatPercentage: data.bodyFatPercentage,
      muscleMass: data.muscleMass,
      bmr: data.bmr,
      measurementMethod: data.measurementMethod,
      measurementError: 3, // Default 3% error
    });

    // Set activity level and goal
    store.setActivityLevel(data.activityLevel);
    store.setGoal(data.goal);

    // Calculate targets
    store.calculateTargets();

    // Move to review step
    store.setStep('review');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Section 1: PDF Upload */}
      <PdfUpload />

      {/* Section 1b: Extracted Data Review */}
      <ExtractedDataReview />

      {/* Section 2-6: Main Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Saisie des données</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Section 2: Patient Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Informations Patient</h3>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom complet</FormLabel>
                      <FormControl>
                        <Input placeholder="Jean Dupont" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Âge (ans)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="sex"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sexe</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionner" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="male">Homme</SelectItem>
                            <SelectItem value="female">Femme</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="height"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Taille (cm)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Poids (kg)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Section 3: Body Composition */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Composition Corporelle</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="bodyFatPercentage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Masse grasse (%)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="muscleMass"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Masse musculaire (kg)</FormLabel>
                        <FormControl>
                          <Input type="number" step="0.1" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="bmr"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Métabolisme de base (kcal/jour)</FormLabel>
                        <FormControl>
                          <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="measurementMethod"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Méthode de mesure</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionner" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="bioimpedance">
                              Bioimpédance
                            </SelectItem>
                            <SelectItem value="dexa">DEXA</SelectItem>
                            <SelectItem value="formula">Formule</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* Section 4: Patient Notes */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Notes Patient</h3>
                <PatientNotesInput />
              </div>

              {/* Section 5: Custom Parameters */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Paramètres personnalisés</h3>
                <CustomFields />
              </div>

              {/* Section 6: Objectives */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Objectifs</h3>

                <FormField
                  control={form.control}
                  name="activityLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Niveau d&apos;activité</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="sedentary">
                            Sédentaire (peu ou pas d&apos;exercice)
                          </SelectItem>
                          <SelectItem value="light">
                            Légèrement actif (1-3 jours/semaine)
                          </SelectItem>
                          <SelectItem value="moderate">
                            Modérément actif (3-5 jours/semaine)
                          </SelectItem>
                          <SelectItem value="active">
                            Très actif (6-7 jours/semaine)
                          </SelectItem>
                          <SelectItem value="very_active">
                            Extrêmement actif (2x/jour)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="goal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Objectif nutritionnel</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="maintenance">Maintien</SelectItem>
                          <SelectItem value="muscle_gain">
                            Prise de masse musculaire
                          </SelectItem>
                          <SelectItem value="fat_loss">Perte de gras</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#8cc63f] hover:bg-[#7ab32f] text-white"
              >
                Calculer et Continuer
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
