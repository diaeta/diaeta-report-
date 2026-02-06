import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { COLORS } from '../styles';

const condStyles = StyleSheet.create({
  box: {
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  titleBar: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  titleText: {
    fontSize: 10,
    fontWeight: 700,
    color: '#ffffff',
  },
  content: {
    padding: 10,
  },
  explanation: {
    fontSize: 8,
    color: COLORS.text,
    lineHeight: 1.4,
    marginBottom: 8,
  },
  subTitle: {
    fontSize: 8,
    fontWeight: 700,
    color: COLORS.secondary,
    marginBottom: 4,
    marginTop: 4,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  bullet: {
    fontSize: 8,
    color: COLORS.primary,
    width: 12,
  },
  listText: {
    fontSize: 8,
    color: COLORS.text,
    flex: 1,
    lineHeight: 1.3,
  },
  columns: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  column: {
    flex: 1,
  },
  favorLabel: {
    fontSize: 8,
    fontWeight: 700,
    color: COLORS.primary,
    marginBottom: 3,
  },
  limitLabel: {
    fontSize: 8,
    fontWeight: 700,
    color: '#dc3545',
    marginBottom: 3,
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  tableLabel: {
    fontSize: 8,
    color: COLORS.textLight,
  },
  tableValue: {
    fontSize: 8,
    fontWeight: 600,
    color: COLORS.text,
  },
});

interface ConditionBoxProps {
  title: string;
  explanation: string;
  recommendations: string[];
  foodsToFavor: string[];
  foodsToLimit: string[];
  tableData?: { label: string; value: string }[];
}

export function ConditionBox({
  title,
  explanation,
  recommendations,
  foodsToFavor,
  foodsToLimit,
  tableData,
}: ConditionBoxProps) {
  return (
    <View style={condStyles.box} wrap={false}>
      <View style={condStyles.titleBar}>
        <Text style={condStyles.titleText}>{title}</Text>
      </View>
      <View style={condStyles.content}>
        <Text style={condStyles.explanation}>{explanation}</Text>

        {recommendations.length > 0 && (
          <>
            <Text style={condStyles.subTitle}>Recommandations</Text>
            {recommendations.map((rec, i) => (
              <View key={i} style={condStyles.listItem}>
                <Text style={condStyles.bullet}>•</Text>
                <Text style={condStyles.listText}>{rec}</Text>
              </View>
            ))}
          </>
        )}

        <View style={condStyles.columns}>
          <View style={condStyles.column}>
            <Text style={condStyles.favorLabel}>A privilégier</Text>
            {foodsToFavor.map((food, i) => (
              <View key={i} style={condStyles.listItem}>
                <Text style={condStyles.bullet}>+</Text>
                <Text style={condStyles.listText}>{food}</Text>
              </View>
            ))}
          </View>
          <View style={condStyles.column}>
            <Text style={condStyles.limitLabel}>A limiter</Text>
            {foodsToLimit.map((food, i) => (
              <View key={i} style={condStyles.listItem}>
                <Text style={condStyles.bullet}>-</Text>
                <Text style={condStyles.listText}>{food}</Text>
              </View>
            ))}
          </View>
        </View>

        {tableData && tableData.length > 0 && (
          <View style={{ marginTop: 8 }}>
            <Text style={condStyles.subTitle}>Objectifs cibles</Text>
            {tableData.map((row, i) => (
              <View key={i} style={condStyles.tableRow}>
                <Text style={condStyles.tableLabel}>{row.label}</Text>
                <Text style={condStyles.tableValue}>{row.value}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}
