import { YStack, Text } from 'tamagui';

// PRD #1 — S-05: Recuperación de contraseña
// Formulario donde el usuario ingresa su email para recibir enlace de restablecimiento.
// No revela si el email está registrado o no (seguridad).
export default function ForgotPasswordScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Recuperar contraseña</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 1</Text>
    </YStack>
  );
}
