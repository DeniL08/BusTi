import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { KarticaLinije } from '../components/kartica-linije';
import { colors, spacing } from '../theme';

const LINIJE = [
  { id: '1', stevilka: '6', relacija: 'Črnuče – Dolgi most', prihodMinut: 4, zamudaMinut: 0, odpovedan: false },
  { id: '2', stevilka: '11', relacija: 'Ježica – Zalog', prihodMinut: 12, zamudaMinut: 7, odpovedan: false },
  { id: '3', stevilka: '20', relacija: 'Fužine – Nove Stožice', prihodMinut: 0, zamudaMinut: 0, odpovedan: true },
  { id: '4', stevilka: '1', relacija: 'Vižmarje – Mestni log', prihodMinut: 2, zamudaMinut: 0, odpovedan: false },
];

export default function ZacetniZaslon() {
  const router = useRouter();
  const [samoAktivni, setSamoAktivni] = useState(false);

  const prikazaneLinije = samoAktivni
    ? LINIJE.filter((linija) => !linija.odpovedan)
    : LINIJE;

  return (
    <ScrollView style={styles.zaslon} contentContainerStyle={styles.vsebina}>
      <Text style={styles.podnaslov}>Postajališče: Bavarski dvor</Text>

      <Pressable
        style={styles.filterGumb}
        onPress={() => setSamoAktivni(!samoAktivni)}
      >
        <Text style={styles.filterText}>
          {samoAktivni ? 'Prikaži vse vožnje' : 'Skrij odpovedane vožnje'}
        </Text>
      </Pressable>

      <View style={styles.seznam}>
        {prikazaneLinije.map((linija) => (
          <KarticaLinije
            key={linija.id}
            stevilka={linija.stevilka}
            relacija={linija.relacija}
            prihodMinut={linija.prihodMinut}
            zamudaMinut={linija.zamudaMinut}
            odpovedan={linija.odpovedan}
            onPress={() =>
              router.push({
                pathname: '/podrobnosti' as never,
                params: {
                  stevilka: linija.stevilka,
                  relacija: linija.relacija,
                  prihodMinut: String(linija.prihodMinut),
                  zamudaMinut: String(linija.zamudaMinut),
                  odpovedan: linija.odpovedan ? '1' : '0',
                },
              })
            }
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  zaslon: {
    flex: 1,
    backgroundColor: colors.background,
  },
  vsebina: {
    padding: spacing.md,
  },
  podnaslov: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.md,
  },
  filterGumb: {
    backgroundColor: colors.card,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primary,
    alignSelf: 'flex-start',
    marginBottom: spacing.md,
  },
  filterText: {
    color: colors.primary,
    fontWeight: '600',
  },
  seznam: {
    marginTop: 4,
  },
});