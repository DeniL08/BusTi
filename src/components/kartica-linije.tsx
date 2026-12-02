import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import { oblikujStatusZamude } from '../utils/izracun-prihoda';

type KarticaLinijeProps = {
  stevilka: string;
  relacija: string;
  prihodMinut: number;
  zamudaMinut: number;
  odpovedan?: boolean;
  onPress: () => void;
};

export function KarticaLinije({
  stevilka,
  relacija,
  prihodMinut,
  zamudaMinut,
  odpovedan = false,
  onPress,
}: KarticaLinijeProps) {
  const barvaStatusa = odpovedan
    ? colors.cancelled
    : zamudaMinut > 0
      ? colors.delayed
      : colors.onTime;

  return (
    <Pressable style={styles.kartica} onPress={onPress}>
      <View style={styles.oznakaLinije}>
        <Text style={styles.stevilkaText}>{stevilka}</Text>
      </View>

      <View style={styles.sredina}>
        <Text style={styles.relacijaText}>{relacija}</Text>
        <Text style={[styles.statusText, { color: barvaStatusa }]}>
          {oblikujStatusZamude(zamudaMinut, odpovedan)}
        </Text>
      </View>

      <View style={styles.desno}>
        <Text style={styles.casText}>
          {odpovedan ? '—' : `${prihodMinut} min`}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartica: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  oznakaLinije: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  stevilkaText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  sredina: {
    flex: 1,
  },
  relacijaText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '500',
  },
  desno: {
    marginLeft: spacing.sm,
  },
  casText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
});