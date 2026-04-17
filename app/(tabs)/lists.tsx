import { YStack, Text } from 'tamagui';

// PRD #3 — Lista de compras
// Pantallas: P-01 Mis listas, P-02 Crear/editar lista, P-03 Detalle de lista,
// P-04 Modo de compra activa, P-05 Detalle de artículo, P-06 Historial de listas cerradas.
// Funciona 100% offline. Artículos agrupados por categoría.
// Modo de compra activa: fondo oscuro, elementos grandes, 1 toque para tachar.
export default function ListsScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Listas</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 1</Text>
    </YStack>
  );
}
