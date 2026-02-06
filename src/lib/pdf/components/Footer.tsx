import { View, Text } from '@react-pdf/renderer';
import { styles } from '../styles';

interface FooterProps {
  pageNumber: number;
  totalPages: number;
}

export function Footer({ pageNumber, totalPages }: FooterProps) {
  return (
    <View style={styles.footer} fixed>
      <View>
        <Text style={styles.footerText}>Diaeta - Custom Made Diet</Text>
        <Text style={styles.footerWebsite}>www.diaeta.be</Text>
      </View>
      <Text style={styles.pageNumber}>
        Page {pageNumber} / {totalPages}
      </Text>
    </View>
  );
}
