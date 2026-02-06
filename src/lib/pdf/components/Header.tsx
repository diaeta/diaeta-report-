import { View, Text, Image } from '@react-pdf/renderer';
import { styles } from '../styles';

interface HeaderProps {
  patientName: string;
  date: string;
}

export function Header({ patientName, date }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image src="/logo-diaeta.png" style={styles.logo} />
        <View>
          <Text style={styles.headerText}>{patientName}</Text>
          <Text style={styles.headerText}>{date}</Text>
        </View>
      </View>
    </View>
  );
}
