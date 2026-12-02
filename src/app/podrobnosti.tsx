import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import { oblikujStatusZamude } from '../utils/izracun-prihoda';

export default function PodrobnostiZaslon() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    stevilka?: string;
    relacija?: string;
    prihodMinut?: string;
    zamudaMinut?: string;
    odpovedan?: string;
  }>();

  const [opozoriloVklopljeno, setOpozoriloVklopljeno] = useState(false);

  const stevilka = params.stevilka ?? '6';
  const relacija = params.relacija ?? 'Črnuče – Dolgi most';
  const prihodMinut = Number(params.prihodMinut ?? 4);
  const zamudaMinut = Number(params.zamudaMinut ?? 0);
  const odpovedan = params.odpovedan === '1';

  return (
    <View style={styles.zaslon}>
      <View style={styles.kartica}>
        <Text style={styles.linijaNaslov}>Linija {stevilka}</Text>
        <Text style={styles.relacija}>{relacija}</Text>

        <Text style={styles.info}>
          Status: {oblikujStatusZamude(zamudaMinut, odpovedan)}
        </Text>

        {!odpovedan && (
          <Text style={styles.info}>
            Predviden prihod na postajo čez: {prihodMinut} min
          </Text>
        )}

        {!odpovedan && (
          <Pressable
            style={[
              styles.opozoriloGumb,
              { backgroundColor: opozoriloVklopljeno ? colors.onTime : colors.primary },
            ]}
            onPress={() => setOpozoriloVklopljeno(!opozoriloVklopljeno)}
          >
            <Text style={styles.gumbText}>
              {opozoriloVklopljeno
                ? 'Opozorilo vklopljeno (3 min pred prihodom)'
                : 'Vklopi opozorilo pred prihodom'}
            </Text>
          </Pressable>
        )}
      </View>

      <Pressable style={styles.nazajGumb} onPress={() => router.back()}>
        <Text style={styles.nazajText}>Nazaj na seznam linij</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  zaslon: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
  },
  kartica: {
    backgroundColor: colors.card,
    padding: spacing.lg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  linijaNaslov: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  relacija: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  info: {
    fontSize: 15,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  opozoriloGumb: {
    marginTop: spacing.md,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    borderRadius: 10,
    alignItems: 'center',
  },
  gumbText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  nazajGumb: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  nazajText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
});