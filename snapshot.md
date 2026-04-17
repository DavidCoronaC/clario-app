# clario-app — Snapshot del proyecto

> Documento de referencia para agentes. Contiene la arquitectura completa, módulos, tipos,
> esquema de base de datos y reglas de negocio críticas del proyecto.
> Fuente de verdad: PRD #0 al PRD #11 (Marzo 2026).

---

## 1. Identidad del proyecto

| Campo | Valor |
|---|---|
| Nombre | clario-app |
| Tipo | App móvil — React Native + Expo 52 |
| Plataformas | iOS y Android |
| Idioma | Español (único idioma, sin multiidioma) |
| Moneda por defecto | MXN (Peso mexicano) |
| Usuario inicial | Uso personal del autor (David Corona Cruz) |
| Estado | Estructura base generada — pantallas pendientes de implementar |

---

## 2. Stack tecnológico

### Dependencias principales

| Paquete | Versión | Propósito |
|---|---|---|
| expo | ~52.0.0 | Framework managed workflow |
| expo-router | ~4.0.0 | File-based routing |
| react-native | 0.76.3 | Runtime |
| @tanstack/react-query | ^5.40.0 | Estado del servidor |
| zustand | ^4.5.2 | Estado global |
| tamagui | ^1.100.0 | UI + temas claro/oscuro |
| formik + yup | ^2.4.6 / ^1.4.0 | Formularios + validación |
| expo-sqlite | ~15.0.0 | BD local offline-first |
| react-native-mmkv | ^3.0.0 | Key-value store rápido (token, prefs) |
| axios | ^1.7.2 | HTTP client con interceptores JWT |
| msw | ^2.3.1 | Mock Service Worker para tests |
| expo-notifications | ~0.29.0 | Push notifications (APNs + FCM) |
| expo-camera | ~16.0.0 | Cámara + escaneo de códigos de barras |
| expo-location | ~18.0.0 | GPS para catálogo de lugares |
| expo-image-picker | ~16.0.0 | Fotos de tickets, avatares, productos |
| expo-secure-store | ~14.0.0 | Keychain/Keystore para datos sensibles |
| victory-native | ^41.7.0 | Gráficas (barras, dona, línea) |
| dayjs | ^1.11.11 | Manipulación de fechas |
| react-native-svg | 15.9.0 | Soporte SVG (requerido por victory-native) |

> **Nota:** `expo-barcode-scanner` fue deprecado en Expo 52. Se usa `expo-camera` para escaneo.

---

## 3. Arquitectura de estado

Tres capas con responsabilidades separadas. **Ninguna invade el territorio de las otras.**

| Capa | Herramienta | Responsabilidad |
|---|---|---|
| Estado global | Zustand + MMKV persist | Sesión del usuario, tema visual, moneda, conectividad, mes actual, conteo de notificaciones |
| Estado del servidor | TanStack React Query | Listas, artículos, gastos, presupuesto, lugares, productos — todo lo que viene del API |
| Estado local de UI | useState / useReducer | Formularios, modales abiertos, tabs activos — no sale del componente |
| BD local | expo-sqlite | Espejo relacional del backend para modo offline |
| Storage rápido | react-native-mmkv | Token JWT, preferencias, cache ligero |

### Flujo de datos típico

```
Usuario toca "Agregar gasto"
  → Formik gestiona formulario local (useState)
  → Al submit: useMutation llama al API
  → En éxito: React Query invalida cache de expenses + budget
  → Zustand appStore actualiza currentMonth si cambió
  → SQLite guarda copia local para modo offline
```

---

## 4. Principios del producto

Estos principios son criterios de decisión. Cualquier implementación debe respetarlos.

| Principio | Descripción |
|---|---|
| **Offline-first** | La app funciona completamente sin conexión. Sincronización en segundo plano al recuperar red. |
| **Registro rápido** | Agregar un gasto o artículo: menos de 10 segundos. El formulario de gasto abre con cursor en el campo de monto. |
| **Datos propios** | El usuario puede exportar o eliminar sus datos en cualquier momento (PRD #11). |
| **Cuenta opcional** | La app funciona sin cuenta. La cuenta agrega sincronización y respaldo, no es una barrera. |
| **Claridad sobre densidad** | Home = contexto inmediato. Dashboard = profundidad histórica. No mezclar. |

---

## 5. Mapa de módulos

### Fase 1 — Núcleo

#### PRD #1 — Autenticación
- **Pantallas:** `(auth)/welcome`, `login`, `register`, `verify-email`, `forgot-password`, `new-password`
- **Métodos:** Email+contraseña, Google OAuth, Apple Sign In
- **Cuenta es opcional** — "Continuar sin cuenta" lleva directo al Home
- **Token:** almacenado en `expo-secure-store` (Keychain iOS / Keystore Android)
- **Componente especial:** `PasswordStrengthBar` (débil/media/fuerte) — bloquea submit si no es Fuerte
- **Seguridad:** 5 intentos fallidos antes de bloqueo temporal. Recovery flow no revela si el email existe.

#### PRD #2 — Home
- **Tab:** `(tabs)/index`
- **Bloques:** B-01 Encabezado con saludo dinámico, B-02 Resumen presupuesto, B-03 Estado vacío, B-04 Lista activa, B-05 Últimas 5 compras, B-06 Acciones rápidas
- **Saludo:** Buenos días (0-11:59) / Buenas tardes (12-17:59) / Buenas noches (18-23:59)
- **Datos:** Solo del mes calendario actual (día 1 al día de hoy). Nunca mezcla meses.
- **CTA contextual:** "Nueva lista" | "Ver lista activa" | "Ver mis listas" — depende del estado de listas
- **Gasto rápido:** Bottom sheet con monto, categoría, descripción opcional
- **Offline:** Banner sutil si hay cuenta pero sin conexión. Sin banner si es modo local.

#### PRD #3 — Lista de compras
- **Tab:** `(tabs)/lists`
- **Pantallas:** P-01 Mis listas, P-02 Crear/editar, P-03 Detalle, P-04 Modo compra activa, P-05 Detalle artículo, P-06 Historial
- **Estados de lista:** `active | completed | archived | deleted | template`
- **Modo compra activa:** Pantalla especializada, fondo oscuro, elementos grandes (56×56pts min), 1 toque para tachar
- **Al completar lista:** Diálogo obligatorio — Archivar | Eliminar (con confirmación extra) | Seguir editando
- **Plantillas:** El usuario puede guardar listas como plantilla para reutilizar
- **Recurrencia:** Artículo recurrente = aparece en 2+ listas distintas → badge + sugerencias + re-surtido (PRD #8)
- **Listas largas (30+):** Usar `FlashList` (Shopify) para virtualización

### Fase 2 — Finanzas

#### PRD #4 — Gestión de gastos y presupuesto
- **Tab:** `(tabs)/expenses`
- **Pantallas:** P-01 Vista general, P-02 Formulario, P-03 Detalle, P-04 Presupuesto, P-05 Estado de cuenta
- **Obligatorios:** Solo `monto` y `categoría`. El resto es opcional para no crear fricción.
- **Regla crítica:** Un gasto pertenece al mes de su **fecha**, no al mes de su registro.
- **Presupuesto:** Global + límites opcionales por categoría. La suma de límites puede superar el global (solo advierte).
- **Inicio de mes:** Diálogo el día 1 — copiar presupuesto del mes anterior | crear nuevo | recordar después
- **Colores de barra:** Verde 0-70% | Amarillo 71-90% | Naranja 91-99% | Rojo ≥100%

#### PRD #5 — Dashboard y reportes
- **Tab:** `(tabs)/dashboard`
- **6 tabs internos:** Resumen, Evolución (barras), Categorías (dona), Lugares, Frecuencia, Reportes
- **Selector de período:** Mes actual | Mes anterior | 3 meses | 6 meses | Personalizado (máx 12 meses)
- **KPIs históricos** (promedio mensual, mes mayor gasto) = todo el historial, ignoran el selector de período
- **KPIs del período** (total, categoría frecuente) = responden al selector
- **Gráficas:** `victory-native` — barras (evolución), dona (categorías), línea (precios)
- **Reportes:** PDF + CSV usando `expo-print` + `expo-sharing`. Se generan en segundo plano sin bloquear UI.
- **Solo lectura** — el Dashboard no modifica gastos ni listas

### Fase 3 — Inteligencia

#### PRD #6 — Catálogo de lugares
- **Sin tab propio** — acceso desde Lista de compras y Gestión de gastos
- **Pantallas:** P-01 Mis lugares, P-02 Mapa interactivo, P-03 Detalle, P-04 Formulario, P-05 Historial de visitas
- **8 categorías:** `supermarket | restaurant | pharmacy | clothing_store | entertainment | gas_station | online_store | other`
- **Comportamiento especial:** `online_store` → oculta geolocalización/dirección, muestra URL
- **Mapa:** `react-native-maps` (Apple Maps en iOS, Google Maps en Android)
- **Eliminar lugar:** Rompe FK en gastos y artículos (`ON DELETE SET NULL`). Los gastos NO se eliminan.
- **Entidad transversal:** Consumida por PRD #3, #4, #5 y #8

#### PRD #7 — Escáner y registro de productos
- **Sin tab propio** — acceso desde el botón `+` de listas y desde el catálogo
- **Pantallas:** P-01 Escáner, P-02 Resultado, P-03 Búsqueda por nombre, P-04 Catálogo, P-05 Detalle, P-06 Formulario
- **Flujo de resolución:** Catálogo local (< 200ms) → Open Food Facts API (máx 5s) → Registro manual
- **API:** `GET https://world.openfoodfacts.org/api/v2/product/{barcode}` — solo envía el código, nunca datos del usuario
- **Librería:** `expo-camera` (EAN-13, EAN-8, UPC-A, UPC-E, QR)
- **Inmutabilidad:** Datos de la API siempre son editables antes de guardar. Nunca guardar sin confirmación.

#### PRD #8 — Notificaciones y compras recurrentes
- **Sin tab propio** — acceso desde ícono de campana en Home (badge con conteo)
- **5 tipos:** N-01 Re-surtido | N-02 Reporte mensual | N-03 Límite categoría (80%) | N-04 Lista pendiente | N-05 Resumen semanal
- **Motor de re-surtido (N-01):** Umbral = 2+ apariciones. Frecuencia = promedio de intervalos entre apariciones. Disparo al 90% de la frecuencia.
- **Límite diario:** Máximo 3 push por día. Prioridad: N-03 → N-01 → N-04 → N-05 → N-02
- **Centro de notificaciones:** Historial de 30 días. Funciona independiente del permiso push.
- **Configuración:** En PRD #11 (Perfil) — toggle por tipo, horario, días de silencio.
- **Cálculo 100% local** — el motor de re-surtido nunca envía datos a servidores.

### Fase 4 — Análisis

#### PRD #9 — Precios e historial
- **Sin tab propio** — acceso contextual desde PRD #3 (P-05) y PRD #7 (P-05)
- **Pantallas:** P-01 Productos con historial, P-02 Historial de un artículo, P-03 Comparador por lugar
- **Registro automático:** Cada artículo agregado a lista con `estimatedPrice > 0` genera un `PriceRecord` automáticamente.
- **Registros son inmutables** — log histórico no editable ni eliminable individualmente
- **Siempre etiquetar como "Precio estimado"** en toda la UI — no son precios reales verificados
- **Gráfica de línea:** último segmento en rojo si subió, verde si bajó

#### PRD #10 — Metas y ahorro
- **Sin tab propio** — acceso desde Dashboard (T-01)
- **Pantallas:** P-01 Mis metas, P-02 Detalle, P-03 Crear/editar, P-04 Historial
- **4 tipos:** M-01 Reducir categoría | M-02 Ahorrar monto fijo | M-03 N meses consecutivos | M-04 Gastar menos que anterior
- **Solo 1 meta activa por tipo por mes**
- **Estado "En riesgo":** Se evalúa en cada mutation de gasto
- **Al cumplir:** Modal de celebración (solo una vez — `celebrationShown` flag) + opción "Repetir mes siguiente"
- **Cierre automático:** Día 1 de cada mes, las metas del mes anterior se evalúan y archivan

### Fase 5 — Pulido

#### PRD #11 — Perfil y configuración
- **Tab:** `(tabs)/profile`
- **Pantallas:** P-01 Vista principal, P-02 Editar datos, P-03 Cambiar contraseña, P-04 Notificaciones, P-05 Apariencia, P-06 Gestión de cuenta, P-07 Acerca de
- **Cambio de contraseña:** Solo para `authProvider === 'email'`. Google/Apple gestiona en su proveedor.
- **Moneda:** Cambia el símbolo en toda la app. **No convierte valores históricos.**
- **Acciones destructivas:** Flujo de 4 pasos + campo de texto "ELIMINAR" / "ELIMINAR MI CUENTA"
- **Tema:** `light | dark | system`. Cambio instantáneo sin reiniciar la app.
- **Adaptación:** Las secciones varían según cuenta activa vs modo local (sin cuenta)

---

## 6. Modelo de datos

### Entidades centrales y relaciones

```
User
  ├── ShoppingList (1:N)
  │     └── ListItem (1:N)
  │           ├── → Place (suggestedPlaceId, FK nullable)
  │           └── → Product (productId, FK nullable)
  ├── Expense (1:N)
  │     └── → Place (placeId, FK nullable)
  ├── Budget (1:N, unique por month+user)
  ├── Place (1:N)
  ├── Product (1:N)
  ├── PriceRecord (1:N) ← generado automáticamente desde ListItem
  ├── AppNotification (1:N)
  ├── Goal (1:N, unique por type+month+user)
  └── ItemRestockConfig (1:N)
```

**Entidad central: `Compra` (PRD #0)**
La compra es el nodo que conecta `Artículo + Lugar + Precio + Fecha`.
De ella se alimentan: historial de precios, gestor de gastos, dashboard y motor de notificaciones.

### Tipos TypeScript — resumen

Todos los tipos están en `src/types/index.ts`. Los principales:

```typescript
// Categorías de artículos/gastos (14 + other)
type CategoryId = 'food' | 'home' | 'health' | 'clothing' | 'restaurant' |
  'entertainment' | 'transport' | 'taxi' | 'communication' | 'bills' |
  'sports' | 'pet' | 'gifts' | 'car' | 'other'

// Categorías de lugares (8)
type PlaceCategory = 'supermarket' | 'restaurant' | 'pharmacy' | 'clothing_store' |
  'entertainment' | 'gas_station' | 'online_store' | 'other'

// Entidades principales
type User, ShoppingList, ListItem, Expense, Budget, Place, Product
type PriceRecord, AppNotification, Goal
type NotificationSettings, UserProfile

// Enums
type ListStatus = 'active' | 'completed' | 'archived' | 'deleted' | 'template'
type ItemUnit = 'pz' | 'kg' | 'g' | 'lt' | 'ml' | 'paq' | 'caja' | 'par' | 'rollo'
type PaymentMethod = 'cash' | 'debit' | 'credit' | 'transfer' | 'other'
type GoalType = 'reduce_category' | 'save_fixed' | 'n_months_budget' | 'spend_less_than_previous'
type GoalStatus = 'in_progress' | 'at_risk' | 'completed' | 'failed' | 'archived'
type NotificationType = 'restock' | 'monthly_report' | 'category_limit' | 'pending_list' | 'weekly_summary'
type AppTheme = 'light' | 'dark' | 'system'
type Currency = 'MXN' | 'USD' | 'EUR'
type DashboardPeriod = 'current_month' | 'last_month' | 'last_3' | 'last_6' | 'custom'
```

---

## 7. Esquema de base de datos (SQLite)

Tablas definidas en `src/db/database.ts`:

| Tabla | PRD | Propósito |
|---|---|---|
| `shopping_lists` | #3 | Listas de compras con status y plantillas |
| `list_items` | #3 | Artículos de listas con todos sus campos |
| `expenses` | #4 | Gastos — indexado por `date` |
| `budgets` | #4 | Presupuesto mensual, UNIQUE(month, user_id) |
| `places` | #6 | Catálogo de lugares con coordenadas |
| `products` | #7 | Catálogo de productos, UNIQUE(barcode, user_id) |
| `price_records` | #9 | Registros inmutables de precios estimados |
| `notifications` | #8 | Historial de 30 días de notificaciones |
| `goals` | #10 | Metas mensuales |
| `item_restock_config` | #8 | Frecuencia manual de re-surtido por artículo |

**Integridad referencial:**
- `ON DELETE CASCADE`: `list_items` al borrar su `shopping_list`
- `ON DELETE SET NULL`: `place_id` en `expenses` y `list_items` al borrar un `place`
- `ON DELETE SET NULL`: `product_id` en `list_items` al borrar un `product`

---

## 8. Reglas de negocio críticas

Estas reglas son no obvias y deben respetarse en toda implementación:

1. **Gasto pertenece a la fecha, no al registro** — un gasto con fecha del mes anterior afecta el presupuesto de ese mes.
2. **PriceRecord se crea automáticamente** — al insertar/actualizar un `ListItem` con `estimatedPrice > 0`. No se crea manualmente.
3. **PriceRecord es inmutable** — no se edita ni elimina individualmente. Al borrar un artículo de una lista, su PriceRecord permanece.
4. **Eliminar un Place no elimina sus gastos** — solo rompe el FK (`place_id = NULL`).
5. **Artículo recurrente = 2+ apariciones en listas distintas** — no en la misma lista dos veces.
6. **Motor de re-surtido es 100% local** — ningún cálculo de frecuencia sale del dispositivo.
7. **Solo 1 meta activa por tipo por mes** — intentar crear duplicado muestra la existente.
8. **Modal de celebración solo se muestra una vez** — flag `celebrationShown` en `Goal`.
9. **Máximo 3 notificaciones push por día** — prioridad: N-03 → N-01 → N-04 → N-05 → N-02.
10. **Cambio de moneda no convierte valores** — solo cambia el símbolo mostrado.
11. **Acciones destructivas requieren texto "ELIMINAR"** — no son un simple OK/Cancelar.
12. **El Home solo muestra datos del mes calendario actual** — nunca mezcla períodos.
13. **Las gráficas del Dashboard usan los mismos colores de categoría** que `src/constants/colors.ts`.
14. **Todos los precios en PRD #9 llevan etiqueta "Precio estimado"** — no son precios reales.

---

## 9. Path aliases

Configurados en `tsconfig.json` y `babel.config.js`:

| Alias | Ruta real |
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

---

## 10. Mocking con MSW

Los tests usan MSW 2 para interceptar requests HTTP reales a nivel de red.
Handlers disponibles en `src/mocks/handlers/`:

| Archivo | Endpoints cubiertos |
|---|---|
| `auth.handlers.ts` | POST /auth/login, /register, /logout, /forgot-password |
| `lists.handlers.ts` | GET/POST /lists, GET /lists/:id, PATCH /lists/:id/archive, DELETE /lists/:id, GET /lists/:id/items |
| `expenses.handlers.ts` | GET/POST /expenses, GET /expenses/:id, DELETE /expenses/:id |
| `budgets.handlers.ts` | GET /budgets/current, GET/POST /budgets/:month, PUT /budgets/:id, DELETE /budgets/:id |

Para sobreescribir un handler en un test específico:

```typescript
import { server } from '@mocks/server';
import { http, HttpResponse } from 'msw';

it('maneja error de red', async () => {
  server.use(
    http.get('/lists', () => HttpResponse.error())
  );
  // ...
});
```

---

## 11. Componentes pendientes de crear

Los siguientes componentes son reutilizables y necesarios para múltiples pantallas:

| Componente | PRDs | Notas |
|---|---|---|
| `ProgressBar` | #2, #4, #10 | 4 colores (verde/amarillo/naranja/rojo) |
| `BottomSheet` | #2, #4 | Para gasto rápido desde Home |
| `EmptyState` | Todos | Genérico con ícono, mensaje y CTA |
| `PasswordStrengthBar` | #1 | 3 niveles, bloquea submit si no es Fuerte |
| `MonthSelector` | #4, #5 | Flechas ←/→ con formato "Marzo 2026" |
| `SwipeableCard` | #3, #6, #7 | Deslizar izquierda → Editar/Archivar/Eliminar |
| `CategoryGroupHeader` | #3, #4 | Encabezado colapsable con conteo |
| `OfflineBanner` | #2 | Banner sutil "Sin conexión — mostrando datos locales" |
| `DestructiveConfirmation` | #11 | Flujo 4 pasos + campo "ELIMINAR" |
| `RecurrenceBadge` | #3 | "Comprado X veces" |

---

## 12. Configuraciones externas requeridas

Antes del primer deploy o uso de funcionalidades avanzadas:

| Servicio | PRD | Propósito | Dónde configurar |
|---|---|---|---|
| Google OAuth | #1 | Login con Google | Google Cloud Console → OAuth 2.0 |
| Apple Sign In | #1 | Login con Apple (obligatorio en App Store) | Apple Developer → Identifiers |
| APNs | #8 | Notificaciones push iOS | Apple Developer → Certificates |
| Firebase FCM | #8 | Notificaciones push Android | Firebase Console → Project settings |
| EAS Build | — | Builds sin Xcode/Android Studio | `eas.json` + `npx eas login` |

---

## 13. Historial del snapshot

| Versión | Fecha | Descripción |
|---|---|---|
| v1.0 | Abril 2026 | Snapshot inicial generado desde PRD #0–#11 |
