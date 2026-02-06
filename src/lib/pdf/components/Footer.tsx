import { View, Text } from '@react-pdf/renderer';
import { styles } from '../styles';
import type { DietitianInfo } from '@/types/report';

interface FooterProps {
  dietitianInfo?: DietitianInfo | null;
}

export function Footer({ dietitianInfo }: FooterProps) {
  return (
    <View style={styles.footer} fixed>
      <View>
        {dietitianInfo?.name ? (
          <>
            <Text style={styles.footerText}>
              {dietitianInfo.name}{dietitianInfo.inami ? ` - INAMI: ${dietitianInfo.inami}` : ''}
            </Text>
            <Text style={styles.footerWebsite}>
              {dietitianInfo.email || dietitianInfo.website || 'www.diaeta.be'}
              {dietitianInfo.phone ? ` | ${dietitianInfo.phone}` : ''}
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.footerText}>Diaeta - Custom Made Diet</Text>
            <Text style={styles.footerWebsite}>www.diaeta.be</Text>
          </>
        )}
      </View>
      <Text
        style={styles.pageNumber}
        render={({ pageNumber, totalPages }) => `Page ${pageNumber} / ${totalPages}`}
      />
    </View>
  );
}
