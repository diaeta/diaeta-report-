import { View, Text, Image } from '@react-pdf/renderer';
import { styles, LOGO_PATH } from '../styles';

interface HeaderProps {
  date: string;
}

export function Header({ date }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image src={LOGO_PATH} style={styles.logo} />
        <View>
          <Text style={styles.headerText}>{date}</Text>
        </View>
      </View>
    </View>
  );
}
