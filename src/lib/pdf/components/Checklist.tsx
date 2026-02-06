import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { COLORS } from '../styles';

const checkStyles = StyleSheet.create({
  container: {
    marginVertical: 6,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
    gap: 6,
  },
  checkbox: {
    width: 12,
    height: 12,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 2,
    marginTop: 1,
  },
  text: {
    fontSize: 9,
    color: COLORS.text,
    flex: 1,
    lineHeight: 1.4,
  },
});

interface ChecklistProps {
  items: string[];
}

export function Checklist({ items }: ChecklistProps) {
  return (
    <View style={checkStyles.container}>
      {items.map((item, i) => (
        <View key={i} style={checkStyles.item}>
          <View style={checkStyles.checkbox} />
          <Text style={checkStyles.text}>{item}</Text>
        </View>
      ))}
    </View>
  );
}
