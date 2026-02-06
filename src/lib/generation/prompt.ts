import type { GenerationRequest } from '@/types/report';

const CONDITION_LABELS: Record<string, string> = {
  diabetes_t2: 'Diabète de type 2',
  insulin_resistance: 'Résistance à l\'insuline',
  hypertension: 'Hypertension artérielle (HTA)',
  pcos: 'Syndrome des ovaires polykystiques (SOPK)',
  hypothyroidism: 'Hypothyroïdie',
  hypercholesterolemia: 'Hypercholestérolémie',
  obesity: 'Obésité',
  other: 'Autre condition',
};

const GOAL_LABELS: Record<string, string> = {
  maintenance: 'Maintien du poids',
  muscle_gain: 'Prise de masse musculaire',
  fat_loss: 'Perte de masse grasse',
};

const ACTIVITY_LABELS: Record<string, string> = {
  sedentary: 'Sédentaire',
  light: 'Légèrement actif',
  moderate: 'Modérément actif',
  active: 'Très actif',
  very_active: 'Extrêmement actif',
};

export function buildReportPrompt(request: GenerationRequest): string {
  const {
    patient,
    bodyComposition,
    targets,
    bodyFatAnalysis,
    activityLevel,
    goal,
    conditions,
    medications,
    extractedNotes,
    patientNotes,
    fastingWindow,
    customProteinRatio,
  } = request;

  const conditionsList = conditions.map(c => CONDITION_LABELS[c] || c).join(', ');
  const hasFasting = fastingWindow.eatingStartTime !== '12:00' || fastingWindow.eatingEndTime !== '20:00';

  const proteinTarget = customProteinRatio
    ? Math.round(customProteinRatio * patient.weight)
    : Math.round(targets.proteinGrams);

  let patientContext = `
PROFIL PATIENT:
- Sexe: ${patient.sex === 'male' ? 'Homme' : 'Femme'}
- Âge: ${patient.age} ans
- Taille: ${patient.height} cm
- Poids: ${patient.weight} kg
- Masse grasse: ${bodyComposition.bodyFatPercentage.toFixed(1)}% (catégorie: ${bodyFatAnalysis.category})
- Masse musculaire: ${bodyComposition.muscleMass.toFixed(1)} kg
- Métabolisme de base: ${Math.round(bodyComposition.bmr)} kcal/jour
- Niveau d'activité: ${ACTIVITY_LABELS[activityLevel]}
- Objectif: ${GOAL_LABELS[goal]}

OBJECTIFS NUTRITIONNELS CALCULÉS:
- TDEE: ${Math.round(targets.tdee)} kcal/jour
- Objectif calorique: ${Math.round(targets.caloricTarget)} kcal/jour
- Protéines: ${proteinTarget} g/jour (ratio: ${customProteinRatio?.toFixed(1) || targets.proteinRatioUsed.toFixed(1)} g/kg)
- Fourchette protéines: ${Math.round(targets.proteinRange.min)}-${Math.round(targets.proteinRange.max)} g/jour`;

  if (conditions.length > 0) {
    patientContext += `\n\nCONDITIONS MÉDICALES: ${conditionsList}`;
  }

  if (medications.trim()) {
    patientContext += `\nMÉDICAMENTS: ${medications.trim()}`;
  }

  if (extractedNotes) {
    if (extractedNotes.allergies.length > 0) {
      patientContext += `\nALLERGIES: ${extractedNotes.allergies.join(', ')}`;
    }
    if (extractedNotes.foodPreferences.length > 0) {
      patientContext += `\nPRÉFÉRENCES ALIMENTAIRES: ${extractedNotes.foodPreferences.join(', ')}`;
    }
    if (extractedNotes.foodDislikes.length > 0) {
      patientContext += `\nAVERSIONS: ${extractedNotes.foodDislikes.join(', ')}`;
    }
    if (extractedNotes.culturalBackground) {
      patientContext += `\nCONTEXTE CULTUREL: ${extractedNotes.culturalBackground}`;
    }
    if (extractedNotes.healthConditions.length > 0) {
      patientContext += `\nCONDITIONS EXTRAITES: ${extractedNotes.healthConditions.join(', ')}`;
    }
    if (extractedNotes.otherNotes) {
      patientContext += `\nNOTES ADDITIONNELLES: ${extractedNotes.otherNotes}`;
    }
  }

  if (patientNotes.trim()) {
    patientContext += `\nNOTES DU PRATICIEN: ${patientNotes.trim()}`;
  }

  if (hasFasting) {
    patientContext += `\nFENÊTRE ALIMENTAIRE: ${fastingWindow.eatingStartTime} - ${fastingWindow.eatingEndTime}`;
  }

  return `Tu es un diététicien agréé belge expert en nutrition clinique basée sur les preuves scientifiques.
Tu génères un rapport nutritionnel complet et personnalisé en français pour le patient suivant.

${patientContext}

INSTRUCTIONS IMPORTANTES:
1. Tout le contenu doit être en FRANÇAIS
2. Les recommandations doivent être basées sur des preuves scientifiques
3. Les repas doivent respecter les objectifs caloriques et protéiques calculés
4. Adapter les recommandations aux conditions médicales du patient
5. Les recettes doivent être pratiques, accessibles et culturellement adaptées (cuisine belge/européenne)
6. ${hasFasting ? `Respecter la fenêtre alimentaire de jeûne intermittent (${fastingWindow.eatingStartTime}-${fastingWindow.eatingEndTime})` : 'Proposer un protocole de jeûne intermittent adapté si pertinent'}
7. Les quantités nutritionnelles des repas doivent être réalistes et totaliser environ ${Math.round(targets.caloricTarget)} kcal/jour

Tu dois retourner un objet JSON valide (sans commentaires, sans markdown) correspondant exactement au schéma suivant:

{
  "coverSummary": "Résumé de 2-3 phrases du profil de santé du patient et des objectifs principaux du plan",
  "healthUnderstanding": [
    {
      "conditionName": "Nom de la condition",
      "explanation": "Explication claire de la condition en langage accessible (2-3 phrases)",
      "nutritionalImpact": "Impact sur la nutrition et comment l'alimentation aide (2-3 phrases)"
    }
  ],
  "dailyGoals": [
    { "label": "Nom de l'objectif", "value": "Valeur cible", "icon": "emoji descriptif" }
  ],
  "fastingProtocol": ${hasFasting ? `{
    "method": "Nom du protocole (ex: 16/8)",
    "eatingWindow": "${fastingWindow.eatingStartTime} - ${fastingWindow.eatingEndTime}",
    "fastingWindow": "période de jeûne",
    "benefits": ["bénéfice 1", "bénéfice 2", "bénéfice 3"],
    "mealTimings": [
      { "time": "HH:MM", "meal": "Nom du repas" }
    ]
  }` : 'null'},
  "conditionManagement": [
    {
      "conditionName": "nom_condition",
      "title": "Titre de la section",
      "explanation": "Explication détaillée de la gestion nutritionnelle (3-5 phrases)",
      "recommendations": ["recommandation 1", "recommandation 2", "..."],
      "foodsToFavor": ["aliment 1", "aliment 2", "..."],
      "foodsToLimit": ["aliment 1", "aliment 2", "..."],
      "tableData": [{"label": "Paramètre", "value": "Valeur cible"}]
    }
  ],
  "proteinSources": [
    { "food": "Nom aliment", "portion": "quantité", "protein": "Xg", "advantages": "avantages spécifiques" }
  ],
  "lunchIdeas": [
    {
      "name": "Nom du plat",
      "calories": 450,
      "protein": 35,
      "advantages": "Avantages pour la santé",
      "ingredients": ["ingrédient 1", "ingrédient 2", "..."],
      "preparation": "Instructions courtes de préparation"
    }
  ],
  "dinnerIdeas": [
    {
      "name": "Nom du plat",
      "calories": 400,
      "protein": 30,
      "advantages": "Avantages pour la santé",
      "ingredients": ["ingrédient 1", "ingrédient 2", "..."],
      "preparation": "Instructions courtes de préparation"
    }
  ],
  "snackIdeas": [
    { "name": "Nom du snack", "calories": 150, "protein": 10, "description": "Description et bénéfices" }
  ],
  "starchAlternatives": [
    { "food": "Alternative", "portion": "quantité", "calories": "Xcal", "benefits": "bénéfices" }
  ],
  "recipes": [
    {
      "name": "Nom de la recette",
      "description": "Description courte",
      "ingredients": ["ingrédient 1", "..."],
      "steps": ["étape 1", "étape 2", "..."],
      "nutritionInfo": "Informations nutritionnelles par portion"
    }
  ],
  "functionalFoods": [
    { "name": "Aliment fonctionnel", "benefits": "Bénéfices prouvés", "howToUse": "Comment l'intégrer" }
  ],
  "labelReading": ["conseil 1 pour lire les étiquettes", "conseil 2", "..."],
  "daySummary": [
    { "time": "HH:MM", "meal": "Nom du repas", "description": "Description courte", "calories": 300, "protein": 25 }
  ],
  "dailyChecklist": ["action quotidienne 1", "action 2", "..."],
  "physicalActivity": ["recommandation activité 1", "recommandation 2", "..."],
  "generatedAt": "${new Date().toISOString()}"
}

CONTRAINTES DE CONTENU:
- healthUnderstanding: 1 entrée par condition médicale du patient (${conditions.length > 0 ? conditionsList : 'aucune condition spécifique, donner des conseils généraux de santé'})
- dailyGoals: 5-7 objectifs (calories, protéines, hydratation, fibres, etc.)
- conditionManagement: 1 section détaillée par condition médicale (avec tableaux de valeurs cibles si pertinent)
- proteinSources: 8-10 sources de protéines variées
- lunchIdeas: 5 idées de déjeuner
- dinnerIdeas: 5 idées de dîner
- snackIdeas: 6 idées de collations
- starchAlternatives: 6 alternatives aux féculents du soir
- recipes: 2 recettes spéciales (ex: pain protéiné, pancakes healthy)
- functionalFoods: 4-5 aliments fonctionnels
- labelReading: 5 conseils pour lire les étiquettes
- daySummary: journée complète heure par heure (5-7 lignes)
- dailyChecklist: 8-10 items
- physicalActivity: 4-5 recommandations

Retourne UNIQUEMENT le JSON valide, sans texte avant ou après.`;
}
