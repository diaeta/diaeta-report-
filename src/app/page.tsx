import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#8cc63f] flex items-center justify-center">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-xl font-semibold">Diaeta</span>
          </div>
          <Link href="/settings" className="text-sm text-muted-foreground hover:text-[#0096c9] transition-colors">
            Paramètres
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold tracking-tight">
            Générateur de Rapports Diététiques
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Créez des rapports diététiques personnalisés avec des calculs validés scientifiquement et une présentation professionnelle.
          </p>
          <div className="pt-4">
            <Button asChild size="lg" className="bg-[#8cc63f] hover:bg-[#7ab52f]">
              <Link href="/report">Créer un Rapport</Link>
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-20">
          <div className="border rounded-lg p-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#8cc63f]/10 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-[#8cc63f]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Calculs Validés</h3>
            <p className="text-muted-foreground">
              Formules scientifiques éprouvées (Mifflin-St Jeor, Morton et al. 2018) pour des recommandations précises.
            </p>
          </div>

          <div className="border rounded-lg p-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#0096c9]/10 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-[#0096c9]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Révision Avant Export</h3>
            <p className="text-muted-foreground">
              Vérifiez toutes les données et calculs avant de générer le PDF final.
            </p>
          </div>

          <div className="border rounded-lg p-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#8cc63f]/10 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-[#8cc63f]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">PDF Professionnel</h3>
            <p className="text-muted-foreground">
              Documents avec branding Diaeta, mise en page soignée, et disclaimer de bien-être.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-6">
          <p className="text-sm text-muted-foreground text-center">
            Ce générateur fournit des informations à titre informatif dans un contexte de bien-être.
            Il ne constitue pas un avis médical. Consultez un professionnel de santé qualifié pour des conseils personnalisés.
          </p>
        </div>
      </footer>
    </div>
  );
}
