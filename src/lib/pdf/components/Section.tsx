import { View, Text } from '@react-pdf/renderer';
import { styles } from '../styles';
import { ReactNode } from 'react';

interface SectionProps {
  title: string;
  children: ReactNode;
}

export function Section({ title, children }: SectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );
}

// DataRow component for label: value pairs
interface DataRowProps {
  label: string;
  value: string | number;
}

export function DataRow({ label, value }: DataRowProps) {
  return (
    <View style={styles.dataRow}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={styles.dataValue}>{value}</Text>
    </View>
  );
}

// Highlight component for important metrics
interface HighlightProps {
  label: string;
  value: string | number;
  unit?: string;
}

export function Highlight({ label, value, unit }: HighlightProps) {
  return (
    <View style={styles.highlightBox}>
      <Text style={styles.highlightLabel}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
        <Text style={styles.highlightValue}>{value}</Text>
        {unit && <Text style={styles.highlightUnit}>{unit}</Text>}
      </View>
    </View>
  );
}

// ListItem component for bullet points
interface ListItemProps {
  text: string;
}

export function ListItem({ text }: ListItemProps) {
  return (
    <View style={styles.listItem}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.listItemText}>{text}</Text>
    </View>
  );
}
