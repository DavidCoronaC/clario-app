import { YStack, Text } from 'tamagui';

// PRD #5 — Dashboard y reportes
// 6 tabs: Resumen, Evolución (barras), Categorías (dona), Lugares, Frecuencia, Reportes.
// Selector de período global: mes actual, mes anterior, 3 meses, 6 meses, personalizado.
// Descarga de reportes en PDF y CSV (expo-print + expo-sharing).
// Solo lectura — no modifica gastos ni listas.
export default function DashboardScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Dashboard</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 2</Text>
    </YStack>
  );
}
