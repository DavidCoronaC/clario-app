import { YStack, Text } from 'tamagui';

// PRD #1 — S-03: Verificación de email
// Informa al usuario que se envió correo de verificación.
// Permite reenviar el email. El enlace expira en 24 horas.
export default function VerifyEmailScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Verifica tu correo</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 1</Text>
    </YStack>
  );
}
