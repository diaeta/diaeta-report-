import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { COLORS } from '../styles';

const mealStyles = StyleSheet.create({
  card: {
    backgroundColor: '#f8f9fa',
    borderRadius: 4,
    padding: 10,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 10,
    fontWeight: 700,
    color: COLORS.text,
    flex: 1,
  },
  macros: {
    flexDirection: 'row',
    gap: 8,
  },
  macro: {
    fontSize: 7,
    color: COLORS.secondary,
    fontWeight: 600,
  },
  advantages: {
    fontSize: 8,
    color: COLORS.textLight,
    marginBottom: 4,
    fontStyle: 'italic',
  },
  ingredientList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  ingredient: {
    fontSize: 7,
    color: COLORS.text,
    backgroundColor: '#e9ecef',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 2,
  },
  preparation: {
    fontSize: 7,
    color: COLORS.textLight,
    marginTop: 4,
    lineHeight: 1.3,
  },
});

interface MealCardProps {
  name: string;
  calories: number;
  protein: number;
  advantages: string;
  ingredients: string[];
  preparation?: string;
}

export function MealCard({ name, calories, protein, advantages, ingredients, preparation }: MealCardProps) {
  return (
    <View style={mealStyles.card} wrap={false}>
      <View style={mealStyles.header}>
        <Text style={mealStyles.name}>{name}</Text>
        <View style={mealStyles.macros}>
          <Text style={mealStyles.macro}>{calories} kcal</Text>
          <Text style={mealStyles.macro}>{protein}g prot.</Text>
        </View>
      </View>
      <Text style={mealStyles.advantages}>{advantages}</Text>
      <View style={mealStyles.ingredientList}>
        {ingredients.map((ing, i) => (
          <Text key={i} style={mealStyles.ingredient}>{ing}</Text>
        ))}
      </View>
      {preparation && (
        <Text style={mealStyles.preparation}>{preparation}</Text>
      )}
    </View>
  );
}
