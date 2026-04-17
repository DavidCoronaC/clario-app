// ─── Categorías de artículos y gastos (14 + other) — PRD #3, PRD #4 ──────────
export type CategoryId =
  | 'food'          // Comida
  | 'home'          // Casa
  | 'health'        // Salud
  | 'clothing'      // Ropa
  | 'restaurant'    // Restaurante
  | 'entertainment' // Entretenimiento
  | 'transport'     // Transporte
  | 'taxi'          // Taxi
  | 'communication' // Comunicación
  | 'bills'         // Facturas
  | 'sports'        // Deportes
  | 'pet'           // Mascota
  | 'gifts'         // Regalos
  | 'car'           // Carro
  | 'other';        // Otro

// ─── Categorías de lugares (8 + other) — PRD #6 ──────────────────────────────
export type PlaceCategory =
  | 'supermarket'    // Supermercado / Abarrotes
  | 'restaurant'     // Restaurante / Cafetería
  | 'pharmacy'       // Farmacia
  | 'clothing_store' // Tienda de ropa
  | 'entertainment'  // Entretenimiento
  | 'gas_station'    // Gasolinera
  | 'online_store'   // Tienda en línea (sin geolocalización, con URL)
  | 'other';         // Otro

// ─── Auth — PRD #1 ────────────────────────────────────────────────────────────
export type AuthProvider = 'email' | 'google' | 'apple';

export type Currency = 'MXN' | 'USD' | 'EUR';

export type User = {
  id: string;
  name: string;
  email: string;
  isEmailVerified: boolean;
  authProvider: AuthProvider;
  photo?: string;
  currency: Currency;
  country: string;
  createdAt: string; // ISO string
};

// ─── Lista de compras — PRD #3 ────────────────────────────────────────────────
export type ListStatus = 'active' | 'completed' | 'archived' | 'deleted' | 'template';

export type ItemUnit = 'pz' | 'kg' | 'g' | 'lt' | 'ml' | 'paq' | 'caja' | 'par' | 'rollo';

export type ShoppingList = {
  id: string;
  name: string;           // max 60 chars
  status: ListStatus;
  isTemplate: boolean;
  estimatedDate?: string; // ISO date string
  createdAt: string;
  updatedAt: string;
  userId?: string;        // null en modo local
};

export type ListItem = {
  id: string;
  listId: string;
  name: string;              // max 100 chars
  category: CategoryId;
  quantity: number;          // default 1, admite decimales
  unit: ItemUnit;            // default 'pz'
  estimatedPrice?: number;   // MXN — dispara registro en price_records si > 0
  suggestedPlaceId?: string;
  notes?: string;            // max 200 chars
  barcode?: string;
  photo?: string;
  productId?: string;        // FK al catálogo de productos (PRD #7)
  isChecked: boolean;
  recurrenceCount: number;   // veces que aparece en listas distintas
  order: number;
};

// ─── Gastos y Presupuesto — PRD #4 ───────────────────────────────────────────
export type PaymentMethod = 'cash' | 'debit' | 'credit' | 'transfer' | 'other';

export type Expense = {
  id: string;
  amount: number;            // MXN, positivo
  category: CategoryId;
  date: string;              // ISO date — determina el mes al que pertenece
  description?: string;      // max 150 chars
  placeId?: string;
  paymentMethod?: PaymentMethod;
  ticketPhoto?: string;
  listId?: string;           // vínculo opcional a lista de compras
  userId?: string;
  createdAt: string;
};

export type Budget = {
  id: string;
  month: string;             // 'YYYY-MM'
  globalAmount: number;
  categoryLimits: Partial<Record<CategoryId, number>>;
  userId?: string;
};

// ─── Lugares — PRD #6 ────────────────────────────────────────────────────────
export type Place = {
  id: string;
  name: string;              // max 80 chars, único por usuario
  category: PlaceCategory;
  address?: string;          // max 200 chars
  latitude?: number;         // null para online_store
  longitude?: number;        // null para online_store
  url?: string;              // solo para 'online_store'
  photo?: string;
  notes?: string;            // max 300 chars
  userId?: string;
  createdAt: string;
};

// ─── Productos — PRD #7 ──────────────────────────────────────────────────────
export type ProductSource = 'manual' | 'openfoodfacts' | 'scan';

export type Product = {
  id: string;
  barcode?: string;
  name: string;              // max 100 chars
  brand?: string;            // max 60 chars
  category: CategoryId;
  photo?: string;
  presentation?: string;     // max 40 chars — "750ml", "1 kg"
  notes?: string;            // max 200 chars
  source: ProductSource;
  userId?: string;
  createdAt: string;
};

// ─── Historial de precios — PRD #9 ───────────────────────────────────────────
export type PriceRecord = {
  id: string;
  itemName: string;
  productId?: string;
  price: number;             // MXN, > 0
  recordedAt: string;        // fecha de creación del artículo en la lista
  placeId?: string;
  listId: string;
  priceType: 'estimated';    // siempre 'estimated' en v1
};

export type PriceIndicators = {
  last: number;
  min: number;
  max: number;
  cheapestPlace?: { placeId: string; avgPrice: number };
  variation?: number;        // % vs precio anterior — undefined si < 2 registros
};

// ─── Notificaciones — PRD #8 ─────────────────────────────────────────────────
export type NotificationType =
  | 'restock'          // N-01: Re-surtido de artículo
  | 'monthly_report'   // N-02: Reporte mensual
  | 'category_limit'   // N-03: Límite de categoría próximo (80%)
  | 'pending_list'     // N-04: Lista con 3+ días sin actividad
  | 'weekly_summary';  // N-05: Resumen semanal (lunes)

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  actionRoute?: string;
  metadata?: Record<string, unknown>;
};

export type NotificationSettings = {
  masterEnabled: boolean;
  types: Record<NotificationType, boolean>;
  deliveryWindow: 'morning' | 'afternoon' | 'evening'; // 7-12 | 12-18 | 18-22
  silentDays: number[];  // 0=domingo, 1=lunes ... 6=sábado
};

// ─── Metas y ahorro — PRD #10 ────────────────────────────────────────────────
export type GoalType =
  | 'reduce_category'          // M-01: Gastar menos de $X en una categoría
  | 'save_fixed'               // M-02: Ahorrar monto fijo vs presupuesto
  | 'n_months_budget'          // M-03: Cumplir presupuesto N meses consecutivos
  | 'spend_less_than_previous'; // M-04: Gastar menos que el mes anterior

export type GoalStatus = 'in_progress' | 'at_risk' | 'completed' | 'failed' | 'archived';

export type Goal = {
  id: string;
  type: GoalType;
  name?: string;           // max 60 chars, auto-generado si vacío
  month: string;           // 'YYYY-MM'
  status: GoalStatus;
  category?: CategoryId;   // M-01
  limitAmount?: number;    // M-01, M-02
  targetMonths?: number;   // M-03 (mín 2, máx 12)
  repeatNextMonth: boolean;
  celebrationShown: boolean; // evita mostrar modal más de una vez
  userId?: string;
  createdAt: string;
};

// ─── Dashboard — PRD #5 ──────────────────────────────────────────────────────
export type DashboardPeriod =
  | 'current_month'
  | 'last_month'
  | 'last_3'
  | 'last_6'
  | 'custom';

export type CustomPeriod = {
  from: string; // ISO date
  to: string;   // ISO date
};

export type DashboardKPIs = {
  monthlyAverage: number;
  highestSpendMonth: { month: string; amount: number };
  mostFrequentCategory: CategoryId;
  totalInPeriod: number;
  budgetComplianceRate?: number; // solo meses con presupuesto definido
};

// ─── Perfil y configuración — PRD #11 ────────────────────────────────────────
export type AppTheme = 'light' | 'dark' | 'system';

export type UserProfile = {
  name: string;
  email: string;
  photo?: string;
  authProvider: AuthProvider;
  currency: Currency;
  country: string;
};
