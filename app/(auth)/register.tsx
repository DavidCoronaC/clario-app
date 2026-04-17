import { YStack, Text } from 'tamagui';

// PRD #1 — S-02: Registro de cuenta
// Formulario para crear cuenta con nombre, email y contraseña.
// Incluye acceso a registro con Google y Apple.
// Validaciones en tiempo real + PasswordStrengthBar.
export default function RegisterScreen() {
  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6">
      <Text fontSize="$6" fontWeight="bold">Crear cuenta</Text>
      <Text color="$gray10" marginTop="$2">// TODO: Implementar en Fase 1</Text>
    </YStack>
  );
}
