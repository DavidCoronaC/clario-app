import { YStack, Text } from 'tamagui';

// PRD #4 — Gestión de gastos y presupuesto
// Pantallas: P-01 Vista general, P-02 Agregar/editar gasto, P-03 Detalle gasto,
// P-04 Gestión de presupuesto mensual, P-05 Estado de cuenta por mes.
// Solo monto y categoría son obligatorios. Cursor en monto al abrir formulario.
// Gasto pertenece al mes de su FECHA, no al mes de registro.
export default function ExpensesScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Gastos</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 2</Text>
    </YStack>
  );
}
