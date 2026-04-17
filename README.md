# clario-app

Aplicación móvil de gestión de gastos y listas de compras.
React Native + Expo 52 · TypeScript · iOS & Android

---

## Stack

| Capa | Tecnología |
|---|---|
| Framework | React Native + Expo 52 (managed) |
| Routing | Expo Router 4 (file-based) |
| Estado global | Zustand 4 + MMKV |
| Estado servidor | TanStack React Query 5 |
| UI | Tamagui 1.x |
| Testing | Jest + React Testing Library + MSW 2 |
| BD local | expo-sqlite 15 |
| Almacenamiento rápido | react-native-mmkv 3 |

---

## Setup

### 1. Prerequisitos

```bash
# Node 20+
node -v

# Expo CLI
npm install -g expo-cli eas-cli
```

### 2. Instalar dependencias

```bash
npm install
cp .env.example .env
```

### 3. Configurar variables de entorno

Edita `.env` con la URL de tu API backend:

```
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

### 4. Configuraciones externas requeridas

Antes de usar autenticación social o notificaciones push, configura:

- **Google OAuth** — Google Cloud Console → credenciales OAuth 2.0 → agregar `EXPO_PUBLIC_GOOGLE_CLIENT_ID` en `.env`
- **Apple Sign In** — Apple Developer Account → Identifiers → Sign In with Apple
- **Notificaciones push** — APNs (iOS) en Apple Developer + FCM (Android) en Firebase Console

### 5. Iniciar en desarrollo

```bash
npx expo start
# Escanear QR con la app Expo Go en iOS o Android
```

### 6. Tests

```bash
npm test              # modo watch
npm run test:coverage # cobertura
```

### 7. Verificar tipos

```bash
npm run type-check
```

### 8. Build con EAS

```bash
# Build de desarrollo (sin Xcode/Android Studio)
eas build --profile development --platform ios
eas build --profile development --platform android
```

---

## Estructura del proyecto

```
clario-app/
├── app/                        # Expo Router — rutas y pantallas
│   ├── _layout.tsx             # Root layout (providers)
│   ├── (auth)/                 # Rutas sin tab bar
│   │   ├── _layout.tsx
│   │   ├── welcome.tsx         # PRD #1 — S-01 Bienvenida
│   │   ├── login.tsx           # PRD #1 — S-04
│   │   ├── register.tsx        # PRD #1 — S-02
│   │   ├── verify-email.tsx    # PRD #1 — S-03
│   │   ├── forgot-password.tsx # PRD #1 — S-05
│   │   └── new-password.tsx    # PRD #1 — S-06
│   └── (tabs)/                 # Rutas con tab bar
│       ├── _layout.tsx         # Tab bar 5 tabs
│       ├── index.tsx           # Home — PRD #2
│       ├── lists.tsx           # Listas — PRD #3
│       ├── expenses.tsx        # Gastos — PRD #4
│       ├── dashboard.tsx       # Dashboard — PRD #5
│       └── profile.tsx         # Perfil — PRD #11
├── src/
│   ├── components/             # Componentes reutilizables
│   ├── constants/
│   │   ├── tamagui.config.ts   # Configuración de Tamagui
│   │   └── colors.ts           # Colores por categoría y estado
│   ├── db/
│   │   └── database.ts         # SQLite — init + schema completo
│   ├── hooks/
│   │   ├── useQueryConfig.ts   # QueryClient global
│   │   └── useLists.ts         # Hooks de React Query para listas
│   ├── mocks/
│   │   ├── server.ts           # Servidor MSW
│   │   ├── setup.ts            # Setup de Jest
│   │   └── handlers/
│   │       ├── auth.handlers.ts
│   │       ├── lists.handlers.ts
│   │       ├── expenses.handlers.ts
│   │       └── budgets.handlers.ts
│   ├── screens/                # Pantallas por módulo (a implementar)
│   ├── services/
│   │   └── api.ts              # Axios client con interceptores JWT
│   ├── stores/
│   │   ├── authStore.ts        # Zustand — sesión
│   │   └── appStore.ts         # Zustand — tema, moneda, notificaciones
│   ├── types/
│   │   └── index.ts            # Tipos TypeScript de todos los módulos
│   └── utils/
│       └── storage.ts          # Wrapper MMKV tipado
├── app.json
├── babel.config.js
├── jest.config.js
├── package.json
├── tsconfig.json
└── snapshot.md                 # Referencia completa para agentes
```

---

## Roadmap de implementación

| Fase | PRDs | Módulos |
|---|---|---|
| Fase 1 — Núcleo | 1, 2, 3 | Autenticación, Home, Lista de compras |
| Fase 2 — Finanzas | 4, 5 | Gestión de gastos, Dashboard |
| Fase 3 — Inteligencia | 6, 7, 8 | Lugares, Escáner, Notificaciones |
| Fase 4 — Análisis | 9, 10 | Historial de precios, Metas |
| Fase 5 — Pulido | 11 | Perfil y configuración |

---

## Path aliases

| Alias | Ruta |
|---|---|
| `@components/*` | `src/components/*` |
| `@constants/*` | `src/constants/*` |
| `@db/*` | `src/db/*` |
| `@hooks/*` | `src/hooks/*` |
| `@mocks/*` | `src/mocks/*` |
| `@screens/*` | `src/screens/*` |
| `@services/*` | `src/services/*` |
| `@stores/*` | `src/stores/*` |
| `@types/*` | `src/types/*` |
| `@utils/*` | `src/utils/*` |
