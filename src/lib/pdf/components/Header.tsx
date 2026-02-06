import { View, Text, Image } from '@react-pdf/renderer';
import { styles, LOGO_PATH } from '../styles';

interface HeaderProps {
  date: string;
  dietitianName?: string;
}

export function Header({ date, dietitianName }: HeaderProps) {
  return (
    <View style={styles.header} fixed>
      <View style={styles.headerContent}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image src={LOGO_PATH} style={styles.logo} />
        <View>
          {dietitianName && (
            <Text style={styles.headerText}>{dietitianName}</Text>
          )}
          <Text style={styles.headerText}>{date}</Text>
        </View>
      </View>
    </View>
  );
}
