import { View, Text } from '@react-pdf/renderer';
import { styles } from '../styles';

export function Disclaimer() {
  return (
    <View style={styles.disclaimer}>
      <Text style={styles.disclaimerTitle}>Avertissement Important</Text>
      <Text style={styles.disclaimerText}>
        Ce rapport fournit des informations de bien-être général basées sur des calculs
        standardisés et des recommandations nutritionnelles générales. Il ne constitue pas
        un avis médical, un diagnostic ou un plan de traitement. Les informations contenues
        dans ce document sont à titre informatif uniquement et ne doivent pas remplacer les
        conseils d&apos;un professionnel de santé qualifié.
      </Text>
      <Text style={styles.disclaimerText}>
        Consultez toujours votre médecin ou un diététicien agréé avant de commencer tout
        nouveau régime alimentaire ou programme d&apos;exercice, en particulier si vous avez des
        conditions médicales préexistantes, des allergies alimentaires ou si vous prenez des
        médicaments.
      </Text>
    </View>
  );
}
