'use client';

import { useSettingsStore } from '@/lib/store/settingsStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useState } from 'react';

export default function SettingsPage() {
  const { dietitianInfo, setDietitianInfo } = useSettingsStore();
  const [form, setForm] = useState(dietitianInfo);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setDietitianInfo(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">
            <span className="text-[#8cc63f]">Paramètres</span>
          </h1>
          <Button asChild variant="outline">
            <Link href="/report">Retour au rapport</Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Profil du diététicien</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nom complet</label>
              <Input
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Dr. Marie Dupont"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Titre</label>
              <Input
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="Diététicien(ne) agréé(e)"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Numéro INAMI</label>
              <Input
                value={form.inami}
                onChange={(e) => updateField('inami', e.target.value)}
                placeholder="X-XXXXX-XX-XXX"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="contact@diaeta.be"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Téléphone</label>
                <Input
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+32 XXX XX XX XX"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Site web</label>
              <Input
                value={form.website}
                onChange={(e) => updateField('website', e.target.value)}
                placeholder="www.diaeta.be"
              />
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Button
                onClick={handleSave}
                className="bg-[#8cc63f] hover:bg-[#7ab32f] text-white"
              >
                Enregistrer
              </Button>
              {saved && (
                <span className="text-sm text-[#8cc63f] font-medium">
                  Enregistré !
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
