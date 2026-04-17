import type { CategoryId, PlaceCategory } from '@types/index';

// ─── Colores por categoría de artículo/gasto (14 + other) — PRD #3, PRD #4 ──
export const CATEGORY_COLORS: Record<CategoryId, string> = {
  food:          '#4CAF50', // verde
  home:          '#2196F3', // azul
  health:        '#E91E63', // rosa
  clothing:      '#9C27B0', // morado
  restaurant:    '#FF5722', // naranja oscuro
  entertainment: '#FF9800', // naranja
  transport:     '#607D8B', // gris azul
  taxi:          '#FFEB3B', // amarillo
  communication: '#00BCD4', // cyan
  bills:         '#795548', // café
  sports:        '#8BC34A', // verde lima
  pet:           '#FF80AB', // rosa claro
  gifts:         '#F44336', // rojo
  car:           '#3F51B5', // índigo
  other:         '#9E9E9E', // gris
};

// ─── Colores por categoría de lugar (8 + other) — PRD #6 ─────────────────────
export const PLACE_CATEGORY_COLORS: Record<PlaceCategory, string> = {
  supermarket:    '#4CAF50', // verde
  restaurant:     '#FF5722', // naranja oscuro
  pharmacy:       '#E91E63', // rosa
  clothing_store: '#9C27B0', // morado
  entertainment:  '#FF9800', // naranja
  gas_station:    '#607D8B', // gris azul
  online_store:   '#2196F3', // azul
  other:          '#9E9E9E', // gris
};

// ─── Colores de estado de presupuesto — PRD #2, PRD #4 ───────────────────────
export const BUDGET_STATE_COLORS = {
  good:     '#4CAF50', // 0–70%   verde
  warning:  '#FFC107', // 71–90%  amarillo
  danger:   '#FF9800', // 91–99%  naranja
  exceeded: '#F44336', // ≥100%   rojo
} as const;

// ─── Colores de estado de meta — PRD #10 ─────────────────────────────────────
export const GOAL_STATE_COLORS = {
  in_progress: '#2196F3', // azul
  at_risk:     '#FF9800', // naranja
  completed:   '#4CAF50', // verde
  failed:      '#F44336', // rojo
  archived:    '#9E9E9E', // gris
} as const;

// ─── Colores primarios de la app ──────────────────────────────────────────────
export const APP_COLORS = {
  primary:   '#2196F3',
  secondary: '#FF9800',
  success:   '#4CAF50',
  error:     '#F44336',
  warning:   '#FFC107',
  info:      '#00BCD4',
  gray: {
    50:  '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
} as const;
