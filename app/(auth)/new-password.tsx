import { YStack, Text } from 'tamagui';

// PRD #1 — S-06: Nueva contraseña
// Accedida desde el enlace del correo de recuperación.
// Permite definir y confirmar la nueva contraseña.
// Al guardar, invalida la sesión activa y redirige a login.
export default function NewPasswordScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Nueva contraseña</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 1</Text>
    </YStack>
  );
}
