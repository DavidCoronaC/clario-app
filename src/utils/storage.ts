import { MMKV } from 'react-native-mmkv';

const mmkv = new MMKV({ id: 'clario-app' });

const KEYS = {
  TOKEN:    'auth.token',
  USER:     'auth.user',
  THEME:    'app.theme',
  CURRENCY: 'app.currency',
  COUNTRY:  'app.country',
} as const;

export const storage = {
  // Token JWT
  getToken: (): string | undefined => mmkv.getString(KEYS.TOKEN),
  setToken: (token: string): void   => mmkv.set(KEYS.TOKEN, token),
  removeToken: (): void             => mmkv.delete(KEYS.TOKEN),

  // Usuario serializado
  getUser: <T>(): T | null => {
    const raw = mmkv.getString(KEYS.USER);
    return raw ? (JSON.parse(raw) as T) : null;
  },
  setUser: <T>(user: T): void => mmkv.set(KEYS.USER, JSON.stringify(user)),
  removeUser: (): void        => mmkv.delete(KEYS.USER),

  // Preferencias
  getTheme: (): string | undefined    => mmkv.getString(KEYS.THEME),
  setTheme: (theme: string): void     => mmkv.set(KEYS.THEME, theme),
  getCurrency: (): string | undefined => mmkv.getString(KEYS.CURRENCY),
  setCurrency: (c: string): void      => mmkv.set(KEYS.CURRENCY, c),

  // Genérico tipado
  get: <T>(key: string): T | null => {
    const raw = mmkv.getString(key);
    return raw ? (JSON.parse(raw) as T) : null;
  },
  set: <T>(key: string, value: T): void => mmkv.set(key, JSON.stringify(value)),
  delete: (key: string): void           => mmkv.delete(key),
  clear: (): void                       => mmkv.clearAll(),
};
