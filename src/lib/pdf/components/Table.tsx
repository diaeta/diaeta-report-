import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { COLORS } from '../styles';

const tableStyles = StyleSheet.create({
  table: {
    marginVertical: 8,
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.secondary,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  headerCell: {
    fontSize: 8,
    fontWeight: 700,
    color: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.border,
  },
  rowAlt: {
    backgroundColor: '#f8f9fa',
  },
  cell: {
    fontSize: 8,
    color: COLORS.text,
    lineHeight: 1.3,
  },
});

interface TableColumn {
  header: string;
  width: string; // percentage like "25%"
  key: string;
}

interface TableProps {
  columns: TableColumn[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any>[];
  title?: string;
}

export function Table({ columns, data, title }: TableProps) {
  return (
    <View style={tableStyles.table}>
      {title && (
        <Text style={{ fontSize: 10, fontWeight: 700, color: COLORS.secondary, marginBottom: 6 }}>
          {title}
        </Text>
      )}
      <View style={tableStyles.headerRow}>
        {columns.map((col) => (
          <Text key={col.key} style={[tableStyles.headerCell, { width: col.width }]}>
            {col.header}
          </Text>
        ))}
      </View>
      {data.map((row, i) => (
        <View key={i} style={[tableStyles.row, i % 2 === 1 ? tableStyles.rowAlt : {}]}>
          {columns.map((col) => (
            <Text key={col.key} style={[tableStyles.cell, { width: col.width }]}>
              {String(row[col.key] ?? '')}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}
