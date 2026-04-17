import { YStack, Text, Button } from 'tamagui';
import { useRouter } from 'expo-router';

// PRD #1 — S-01: Bienvenida / Onboarding
// Primera pantalla al instalar la app.
// Opciones: Registrarse | Iniciar sesión | Continuar sin cuenta
export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <YStack flex={1} alignItems="center" justifyContent="center" padding="$6" gap="$4">
      <Text fontSize="$8" fontWeight="bold">clario</Text>
      <Text fontSize="$4" color="$gray10" textAlign="center">
        Controla tus gastos y organiza tus compras
      </Text>

      <YStack width="100%" gap="$3" marginTop="$6">
        <Button theme="blue" onPress={() => router.push('/(auth)/register')}>
          Registrarse
        </Button>
        <Button variant="outlined" onPress={() => router.push('/(auth)/login')}>
          Iniciar sesión
        </Button>
        <Button chromeless onPress={() => router.replace('/(tabs)')}>
          Continuar sin cuenta
        </Button>
      </YStack>
    </YStack>
  );
}
