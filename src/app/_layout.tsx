import { Stack } from 'expo-router';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'BusTi – Prihodi v živo' }} />
      <Stack.Screen name="podrobnosti" options={{ title: 'Podrobnosti linije' }} />
    </Stack>
  );
}
