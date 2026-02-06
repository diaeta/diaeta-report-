import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { COLORS } from '../styles';

const goalStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 8,
  },
  card: {
    width: '31%',
    backgroundColor: '#f8f9fa',
    borderRadius: 4,
    padding: 10,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  icon: {
    fontSize: 14,
    marginBottom: 4,
  },
  label: {
    fontSize: 7,
    color: COLORS.textLight,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  value: {
    fontSize: 11,
    fontWeight: 700,
    color: COLORS.text,
  },
});

interface GoalCardProps {
  goals: { label: string; value: string; icon: string }[];
}

export function GoalCards({ goals }: GoalCardProps) {
  return (
    <View style={goalStyles.container}>
      {goals.map((goal, i) => (
        <View key={i} style={goalStyles.card}>
          <Text style={goalStyles.icon}>{goal.icon}</Text>
          <Text style={goalStyles.label}>{goal.label}</Text>
          <Text style={goalStyles.value}>{goal.value}</Text>
        </View>
      ))}
    </View>
  );
}
