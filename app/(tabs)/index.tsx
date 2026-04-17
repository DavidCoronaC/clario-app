import { YStack, Text } from 'tamagui';

// PRD #2 — Home
// Bloques: B-01 Encabezado, B-02 Resumen presupuesto, B-03 Estado vacío presupuesto,
// B-04 Lista activa, B-05 Últimas compras, B-06 Acciones rápidas.
// Saludo dinámico según hora. Datos solo del mes calendario actual.
// Funciona 100% offline mostrando último estado sincronizado.
export default function HomeScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Home</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 1</Text>
    </YStack>
  );
}
