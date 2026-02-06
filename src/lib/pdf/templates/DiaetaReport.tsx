import { Document, Page, Text, View } from '@react-pdf/renderer';
import { ReportData } from '@/types/report';
import { styles, COLORS } from '../styles';
import {
  Header,
  Section,
  DataRow,
  Highlight,
  Footer,
  ListItem,
  Table,
  GoalCards,
  MealCard,
  ConditionBox,
  Checklist,
} from '../components';

interface DiaetaReportProps {
  data: ReportData;
  generatedDate?: Date;
}

export function DiaetaReport({ data, generatedDate = new Date() }: DiaetaReportProps) {
  const formattedDate = formatDate(generatedDate);
  const report = data.comprehensiveReport;
  const dietitianInfo = data.dietitianInfo;

  // If no comprehensive report, render legacy single-page version
  if (!report) {
    return (
      <Document
        title="Rapport Diététique - Diaeta"
        author="Diaeta - Custom Made Diet"
      >
        <Page size="A4" style={styles.page}>
          <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
          <Text style={styles.reportTitle}>Rapport d&apos;Analyse Diététique</Text>
          <Section title="Informations Patient">
            <DataRow label="Âge" value={`${data.patient.age} ans`} />
            <DataRow label="Sexe" value={translateSex(data.patient.sex)} />
            <DataRow label="Taille" value={`${data.patient.height} cm`} />
            <DataRow label="Poids" value={`${data.patient.weight} kg`} />
            <DataRow label="Niveau d'activité" value={translateActivityLevel(data.activityLevel)} />
            <DataRow label="Objectif" value={translateGoal(data.goal)} />
          </Section>
          <Section title="Composition Corporelle">
            <Highlight label="Pourcentage de Graisse Corporelle" value={data.bodyComposition.bodyFatPercentage.toFixed(1)} unit="%" />
            <DataRow label="Catégorie" value={`${translateBodyFatCategory(data.bodyFatAnalysis.category)} (${data.bodyFatAnalysis.displayRange})`} />
            <DataRow label="Masse musculaire" value={`${data.bodyComposition.muscleMass.toFixed(1)} kg`} />
          </Section>
          <Section title="Objectifs Nutritionnels">
            <Highlight label="Objectif Calorique" value={Math.round(data.targets.caloricTarget)} unit="kcal/jour" />
            <DataRow label="Protéines" value={`${data.targets.proteinGrams.toFixed(0)} g/jour`} />
          </Section>
          {data.generatedContent && (
            <Section title="Recommandations">
              {data.generatedContent.recommendations.map((rec, i) => (
                <ListItem key={i} text={rec} />
              ))}
            </Section>
          )}
          <Footer dietitianInfo={dietitianInfo} />
        </Page>
      </Document>
    );
  }

  // Full comprehensive report
  const conditionLabels = data.conditions.map(c => translateCondition(c));

  return (
    <Document
      title="Rapport Diététique Personnalisé - Diaeta"
      author={dietitianInfo?.name || 'Diaeta - Custom Made Diet'}
      subject="Plan Nutritionnel Evidence-Based"
      creator="Diaeta Report Generator"
    >
      {/* ====== PAGE 1: Cover / Patient Profile ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />

        <Text style={styles.reportTitle}>Plan Nutritionnel Personnalisé</Text>

        {/* Cover Summary */}
        <View style={{ backgroundColor: '#f0f9e8', padding: 12, borderRadius: 4, marginBottom: 15 }}>
          <Text style={{ fontSize: 9, color: COLORS.text, lineHeight: 1.5 }}>
            {report.coverSummary}
          </Text>
        </View>

        {/* Patient Information */}
        <Section title="Profil Biométrique">
          <View style={{ flexDirection: 'row', gap: 20 }}>
            <View style={{ flex: 1 }}>
              <DataRow label="Âge" value={`${data.patient.age} ans`} />
              <DataRow label="Sexe" value={translateSex(data.patient.sex)} />
              <DataRow label="Taille" value={`${data.patient.height} cm`} />
              <DataRow label="Poids" value={`${data.patient.weight} kg`} />
            </View>
            <View style={{ flex: 1 }}>
              <DataRow label="Masse grasse" value={`${data.bodyComposition.bodyFatPercentage.toFixed(1)}%`} />
              <DataRow label="Masse musculaire" value={`${data.bodyComposition.muscleMass.toFixed(1)} kg`} />
              <DataRow label="BMR" value={`${Math.round(data.bodyComposition.bmr)} kcal/j`} />
              <DataRow label="Activité" value={translateActivityLevel(data.activityLevel)} />
            </View>
          </View>
        </Section>

        {/* Conditions & Medications */}
        {(data.conditions.length > 0 || data.medications) && (
          <Section title="Contexte Médical">
            {data.conditions.length > 0 && (
              <DataRow label="Conditions" value={conditionLabels.join(', ')} />
            )}
            {data.medications && (
              <DataRow label="Médicaments" value={data.medications} />
            )}
          </Section>
        )}

        {/* Nutritional Targets */}
        <Section title="Objectifs Nutritionnels Calculés">
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Highlight label="Objectif Calorique" value={Math.round(data.targets.caloricTarget)} unit="kcal/jour" />
            </View>
            <View style={{ flex: 1 }}>
              <Highlight label="Protéines" value={Math.round(data.targets.proteinGrams)} unit="g/jour" />
            </View>
          </View>
          <DataRow label="TDEE" value={`${Math.round(data.targets.tdee)} kcal/jour`} />
          <DataRow label="Objectif" value={translateGoal(data.goal)} />
        </Section>

        {/* Dietitian info box */}
        {dietitianInfo?.name && (
          <View style={{ marginTop: 10, padding: 10, backgroundColor: '#f8f9fa', borderRadius: 4 }}>
            <Text style={{ fontSize: 8, color: COLORS.textLight }}>Votre diététicien(ne)</Text>
            <Text style={{ fontSize: 10, fontWeight: 700, color: COLORS.text }}>{dietitianInfo.name}</Text>
            {dietitianInfo.title && <Text style={{ fontSize: 8, color: COLORS.textLight }}>{dietitianInfo.title}</Text>}
            {dietitianInfo.inami && <Text style={{ fontSize: 8, color: COLORS.textLight }}>INAMI: {dietitianInfo.inami}</Text>}
          </View>
        )}

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      {/* ====== PAGE 2: Health Understanding ====== */}
      {report.healthUnderstanding.length > 0 && (
        <Page size="A4" style={styles.page}>
          <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
          <Text style={styles.reportTitle}>Comprendre Votre Santé</Text>

          {report.healthUnderstanding.map((section, i) => (
            <View key={i} style={{ marginBottom: 12, padding: 10, backgroundColor: '#f8f9fa', borderRadius: 4, borderLeftWidth: 3, borderLeftColor: COLORS.secondary }}>
              <Text style={{ fontSize: 11, fontWeight: 700, color: COLORS.secondary, marginBottom: 4 }}>
                {section.conditionName}
              </Text>
              <Text style={{ fontSize: 9, color: COLORS.text, lineHeight: 1.5, marginBottom: 4 }}>
                {section.explanation}
              </Text>
              <Text style={{ fontSize: 8, fontWeight: 600, color: COLORS.primary, marginBottom: 2 }}>
                Impact nutritionnel
              </Text>
              <Text style={{ fontSize: 9, color: COLORS.text, lineHeight: 1.5 }}>
                {section.nutritionalImpact}
              </Text>
            </View>
          ))}

          <Footer dietitianInfo={dietitianInfo} />
        </Page>
      )}

      {/* ====== PAGE 3: Daily Goals + IF Protocol ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Objectifs Quotidiens</Text>

        <GoalCards goals={report.dailyGoals} />

        {report.fastingProtocol && (
          <View style={{ marginTop: 15 }}>
            <Section title={`Jeûne Intermittent - Protocole ${report.fastingProtocol.method}`}>
              <DataRow label="Fenêtre alimentaire" value={report.fastingProtocol.eatingWindow} />
              <DataRow label="Période de jeûne" value={report.fastingProtocol.fastingWindow} />

              <Text style={{ fontSize: 9, fontWeight: 700, color: COLORS.secondary, marginTop: 8, marginBottom: 4 }}>
                Bénéfices
              </Text>
              {report.fastingProtocol.benefits.map((b, i) => (
                <ListItem key={i} text={b} />
              ))}

              <Text style={{ fontSize: 9, fontWeight: 700, color: COLORS.secondary, marginTop: 8, marginBottom: 4 }}>
                Planning des repas
              </Text>
              {report.fastingProtocol.mealTimings.map((mt, i) => (
                <DataRow key={i} label={mt.time} value={mt.meal} />
              ))}
            </Section>
          </View>
        )}

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      {/* ====== PAGES 4-5: Condition Management ====== */}
      {report.conditionManagement.length > 0 && (
        <Page size="A4" style={styles.page}>
          <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
          <Text style={styles.reportTitle}>Gestion Nutritionnelle des Conditions</Text>

          {report.conditionManagement.map((section, i) => (
            <ConditionBox
              key={i}
              title={section.title}
              explanation={section.explanation}
              recommendations={section.recommendations}
              foodsToFavor={section.foodsToFavor}
              foodsToLimit={section.foodsToLimit}
              tableData={section.tableData}
            />
          ))}

          <Footer dietitianInfo={dietitianInfo} />
        </Page>
      )}

      {/* ====== PAGE 6: Protein Sources ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Sources de Protéines</Text>

        <Text style={{ fontSize: 9, color: COLORS.textLight, marginBottom: 10 }}>
          Objectif: {Math.round(data.targets.proteinGrams)}g de protéines par jour, réparties sur les repas.
        </Text>

        <Table
          columns={[
            { header: 'Aliment', width: '30%', key: 'food' },
            { header: 'Portion', width: '20%', key: 'portion' },
            { header: 'Protéines', width: '15%', key: 'protein' },
            { header: 'Avantages', width: '35%', key: 'advantages' },
          ]}
          data={report.proteinSources}
        />

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      {/* ====== PAGES 7-8: Lunch + Dinner Ideas ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Idées Déjeuner</Text>

        {report.lunchIdeas.map((meal, i) => (
          <MealCard
            key={i}
            name={meal.name}
            calories={meal.calories}
            protein={meal.protein}
            advantages={meal.advantages}
            ingredients={meal.ingredients}
            preparation={meal.preparation}
          />
        ))}

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Idées Dîner</Text>

        {report.dinnerIdeas.map((meal, i) => (
          <MealCard
            key={i}
            name={meal.name}
            calories={meal.calories}
            protein={meal.protein}
            advantages={meal.advantages}
            ingredients={meal.ingredients}
            preparation={meal.preparation}
          />
        ))}

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      {/* ====== PAGE 9: Starch Alternatives + Special Recipes ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Alternatives aux Féculents & Recettes</Text>

        <Section title="Alternatives aux féculents du soir">
          <Table
            columns={[
              { header: 'Aliment', width: '25%', key: 'food' },
              { header: 'Portion', width: '20%', key: 'portion' },
              { header: 'Calories', width: '15%', key: 'calories' },
              { header: 'Bénéfices', width: '40%', key: 'benefits' },
            ]}
            data={report.starchAlternatives}
          />
        </Section>

        {report.recipes.map((recipe, i) => (
          <View key={i} style={{ marginBottom: 12, padding: 10, backgroundColor: '#f8f9fa', borderRadius: 4 }} wrap={false}>
            <Text style={{ fontSize: 11, fontWeight: 700, color: COLORS.secondary, marginBottom: 3 }}>
              {recipe.name}
            </Text>
            <Text style={{ fontSize: 8, color: COLORS.textLight, marginBottom: 6 }}>
              {recipe.description}
            </Text>

            <View style={{ flexDirection: 'row', gap: 15 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 8, fontWeight: 700, color: COLORS.primary, marginBottom: 3 }}>
                  Ingrédients
                </Text>
                {recipe.ingredients.map((ing, j) => (
                  <Text key={j} style={{ fontSize: 8, color: COLORS.text, marginBottom: 1 }}>• {ing}</Text>
                ))}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 8, fontWeight: 700, color: COLORS.primary, marginBottom: 3 }}>
                  Préparation
                </Text>
                {recipe.steps.map((step, j) => (
                  <Text key={j} style={{ fontSize: 8, color: COLORS.text, marginBottom: 2, lineHeight: 1.3 }}>
                    {j + 1}. {step}
                  </Text>
                ))}
              </View>
            </View>

            <Text style={{ fontSize: 7, color: COLORS.textLight, marginTop: 4 }}>
              {recipe.nutritionInfo}
            </Text>
          </View>
        ))}

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      {/* ====== PAGE 10: Functional Foods + Label Reading ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Aliments Fonctionnels & Lecture des Étiquettes</Text>

        <Section title="Aliments fonctionnels recommandés">
          {report.functionalFoods.map((food, i) => (
            <View key={i} style={{ marginBottom: 8, padding: 8, backgroundColor: '#f8f9fa', borderRadius: 4, borderLeftWidth: 2, borderLeftColor: COLORS.primary }} wrap={false}>
              <Text style={{ fontSize: 10, fontWeight: 700, color: COLORS.text, marginBottom: 2 }}>
                {food.name}
              </Text>
              <Text style={{ fontSize: 8, color: COLORS.text, lineHeight: 1.3, marginBottom: 2 }}>
                {food.benefits}
              </Text>
              <Text style={{ fontSize: 8, color: COLORS.primary, fontStyle: 'italic' }}>
                {food.howToUse}
              </Text>
            </View>
          ))}
        </Section>

        <Section title="Lire les étiquettes - 5 conseils clés">
          {report.labelReading.map((tip, i) => (
            <View key={i} style={{ flexDirection: 'row', marginBottom: 6, gap: 6 }}>
              <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: COLORS.secondary, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 9, color: '#fff', fontWeight: 700 }}>{i + 1}</Text>
              </View>
              <Text style={{ fontSize: 9, color: COLORS.text, flex: 1, lineHeight: 1.4 }}>
                {tip}
              </Text>
            </View>
          ))}
        </Section>

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      {/* ====== PAGE 11: Snacks + Day Summary ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Collations & Résumé de Journée</Text>

        <Section title="Idées de collations">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {report.snackIdeas.map((snack, i) => (
              <View key={i} style={{ width: '48%', padding: 8, backgroundColor: '#f8f9fa', borderRadius: 4, borderLeftWidth: 2, borderLeftColor: COLORS.primary }} wrap={false}>
                <Text style={{ fontSize: 9, fontWeight: 700, color: COLORS.text }}>{snack.name}</Text>
                <Text style={{ fontSize: 7, color: COLORS.secondary }}>{snack.calories} kcal | {snack.protein}g prot.</Text>
                <Text style={{ fontSize: 7, color: COLORS.textLight, marginTop: 2 }}>{snack.description}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Résumé d'une journée type">
          <Table
            columns={[
              { header: 'Heure', width: '12%', key: 'time' },
              { header: 'Repas', width: '18%', key: 'meal' },
              { header: 'Description', width: '40%', key: 'description' },
              { header: 'Kcal', width: '15%', key: 'calories' },
              { header: 'Prot.', width: '15%', key: 'protein' },
            ]}
            data={report.daySummary.map(row => ({
              ...row,
              calories: `${row.calories}`,
              protein: `${row.protein}g`,
            }))}
          />
        </Section>

        <Footer dietitianInfo={dietitianInfo} />
      </Page>

      {/* ====== PAGE 12: Checklist + Physical Activity + Contact ====== */}
      <Page size="A4" style={styles.page}>
        <Header date={formattedDate} dietitianName={dietitianInfo?.name} />
        <Text style={styles.reportTitle}>Checklist & Activité Physique</Text>

        <Section title="Checklist quotidienne">
          <Checklist items={report.dailyChecklist} />
        </Section>

        <Section title="Recommandations d'activité physique">
          {report.physicalActivity.map((rec, i) => (
            <ListItem key={i} text={rec} />
          ))}
        </Section>

        {/* Disclaimer */}
        <View style={{ marginTop: 15, paddingTop: 10, borderTopWidth: 1, borderTopColor: COLORS.border }}>
          <Text style={{ fontSize: 8, fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>
            Avertissement Important
          </Text>
          <Text style={{ fontSize: 7, color: COLORS.textLight, lineHeight: 1.4 }}>
            Ce rapport fournit des recommandations nutritionnelles personnalisées basées sur les données cliniques fournies
            et les dernières preuves scientifiques. Il ne remplace pas un avis médical. Consultez votre médecin avant tout
            changement alimentaire significatif, en particulier si vous prenez des médicaments ou avez des conditions médicales.
          </Text>
        </View>

        {/* Contact card */}
        {dietitianInfo?.name && (
          <View style={{ marginTop: 15, padding: 12, backgroundColor: '#f0f9e8', borderRadius: 4, flexDirection: 'row', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ fontSize: 10, fontWeight: 700, color: COLORS.text }}>{dietitianInfo.name}</Text>
              <Text style={{ fontSize: 8, color: COLORS.textLight }}>{dietitianInfo.title}</Text>
              {dietitianInfo.inami && <Text style={{ fontSize: 8, color: COLORS.textLight }}>INAMI: {dietitianInfo.inami}</Text>}
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              {dietitianInfo.email && <Text style={{ fontSize: 8, color: COLORS.secondary }}>{dietitianInfo.email}</Text>}
              {dietitianInfo.phone && <Text style={{ fontSize: 8, color: COLORS.text }}>{dietitianInfo.phone}</Text>}
              {dietitianInfo.website && <Text style={{ fontSize: 8, color: COLORS.secondary }}>{dietitianInfo.website}</Text>}
            </View>
          </View>
        )}

        <Footer dietitianInfo={dietitianInfo} />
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

function translateCondition(condition: string): string {
  const translations: Record<string, string> = {
    diabetes_t2: 'Diabète type 2',
    insulin_resistance: 'Résistance à l\'insuline',
    hypertension: 'HTA',
    pcos: 'SOPK',
    hypothyroidism: 'Hypothyroïdie',
    hypercholesterolemia: 'Hypercholestérolémie',
    obesity: 'Obésité',
    other: 'Autre',
  };
  return translations[condition] || condition;
}
