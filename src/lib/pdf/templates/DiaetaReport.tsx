import { Document, Page, Text, View } from '@react-pdf/renderer';
import { ReportData } from '@/types/report';
import { styles } from '../styles';
import { Header, Section, DataRow, Highlight, Footer, Disclaimer, ListItem } from '../components';

interface DiaetaReportProps {
  data: ReportData;
  generatedDate?: Date;
}

export function DiaetaReport({ data, generatedDate = new Date() }: DiaetaReportProps) {
  const formattedDate = formatDate(generatedDate);

  return (
    <Document
      title={`Rapport Diététique - ${data.patient.name}`}
      author="Diaeta - Custom Made Diet"
      subject="Analyse de Composition Corporelle et Objectifs Nutritionnels"
      creator="Diaeta Report Generator"
    >
      <Page size="A4" style={styles.page}>
        <Header patientName={data.patient.name} date={formattedDate} />

        <Text style={styles.reportTitle}>Rapport d&apos;Analyse Diététique</Text>

        {/* Patient Information Section */}
        <Section title="Informations Patient">
          <DataRow label="Nom" value={data.patient.name} />
          <DataRow label="Âge" value={`${data.patient.age} ans`} />
          <DataRow label="Sexe" value={translateSex(data.patient.sex)} />
          <DataRow label="Taille" value={`${data.patient.height} cm`} />
          <DataRow label="Poids" value={`${data.patient.weight} kg`} />
          <DataRow label="Niveau d'activité" value={translateActivityLevel(data.activityLevel)} />
          <DataRow label="Objectif" value={translateGoal(data.goal)} />
        </Section>

        {/* Body Composition Section */}
        <Section title="Composition Corporelle">
          <Highlight
            label="Pourcentage de Graisse Corporelle"
            value={data.bodyComposition.bodyFatPercentage.toFixed(1)}
            unit="%"
          />
          <DataRow
            label="Catégorie"
            value={`${translateBodyFatCategory(data.bodyFatAnalysis.category)} (${data.bodyFatAnalysis.displayRange})`}
          />
          <DataRow
            label="Masse musculaire"
            value={`${data.bodyComposition.muscleMass.toFixed(1)} kg`}
          />
          <DataRow
            label="Méthode de mesure"
            value={translateMeasurementMethod(data.bodyComposition.measurementMethod)}
          />
          <DataRow
            label="Marge d'erreur"
            value={`±${data.bodyComposition.measurementError}%`}
          />
        </Section>

        {/* Nutritional Targets Section */}
        <Section title="Objectifs Nutritionnels">
          <Highlight
            label="Métabolisme de Base (BMR)"
            value={Math.round(data.targets.bmr)}
            unit="kcal/jour"
          />
          <Highlight
            label="Dépense Énergétique Totale (TDEE)"
            value={Math.round(data.targets.tdee)}
            unit="kcal/jour"
          />
          <Highlight
            label="Objectif Calorique"
            value={Math.round(data.targets.caloricTarget)}
            unit="kcal/jour"
          />

          <View style={{ marginTop: 10 }}>
            <DataRow
              label="Protéines (recommandé)"
              value={`${data.targets.proteinGrams.toFixed(0)} g/jour (${data.targets.proteinRatioUsed.toFixed(1)} g/kg)`}
            />
            <DataRow
              label="Fourchette protéique"
              value={`${data.targets.proteinRange.min.toFixed(0)} - ${data.targets.proteinRange.max.toFixed(0)} g/jour`}
            />
          </View>
        </Section>

        {/* Recommendations Section (only if approved) */}
        {data.approved && data.generatedContent && (
          <Section title="Recommandations Personnalisées">
            {data.generatedContent.recommendations.map((rec, index) => (
              <ListItem key={index} text={rec} />
            ))}
          </Section>
        )}

        {/* Guidelines Section (only if approved) */}
        {data.approved && data.generatedContent && (
          <Section title="Conseils Généraux">
            {data.generatedContent.guidelines.map((guideline, index) => (
              <ListItem key={index} text={guideline} />
            ))}
          </Section>
        )}

        <Disclaimer />

        <Footer pageNumber={1} totalPages={1} />
      </Page>
    </Document>
  );
}

// Helper functions for French translations

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('fr-BE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function translateSex(sex: 'male' | 'female'): string {
  return sex === 'male' ? 'Homme' : 'Femme';
}

function translateActivityLevel(level: string): string {
  const translations: Record<string, string> = {
    sedentary: 'Sédentaire',
    light: 'Légèrement actif',
    moderate: 'Modérément actif',
    active: 'Actif',
    very_active: 'Très actif',
  };
  return translations[level] || level;
}

function translateGoal(goal: string): string {
  const translations: Record<string, string> = {
    maintenance: 'Maintien',
    muscle_gain: 'Prise de muscle',
    fat_loss: 'Perte de graisse',
  };
  return translations[goal] || goal;
}

function translateBodyFatCategory(category: string): string {
  const translations: Record<string, string> = {
    essential: 'Essentiel',
    athlete: 'Athlète',
    fitness: 'Fitness',
    average: 'Moyenne',
    obese: 'Obésité',
  };
  return translations[category] || category;
}

function translateMeasurementMethod(method: string): string {
  const translations: Record<string, string> = {
    bioimpedance: 'Bio-impédance',
    dexa: 'DEXA',
    formula: 'Formule (estimation)',
    other: 'Autre',
  };
  return translations[method] || method;
}
