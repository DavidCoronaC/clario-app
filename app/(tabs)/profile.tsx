import { YStack, Text } from 'tamagui';

// PRD #11 — Perfil y configuración
// Secciones: Mi cuenta, Preferencias (notificaciones + apariencia), Avanzado.
// Contiene la UI de configuración de notificaciones del PRD #8.
// Acciones destructivas requieren confirmación textual: "ELIMINAR" / "ELIMINAR MI CUENTA".
// Comportamiento adaptable: cuenta activa vs modo local (sin cuenta).
export default function ProfileScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Perfil</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 5</Text>
    </YStack>
  );
}
