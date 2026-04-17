import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { storage } from '@utils/storage';
import dayjs from 'dayjs';
import type { AppTheme, Currency, NotificationSettings, NotificationType } from '@types/index';

const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  masterEnabled: true,
  types: {
    restock:        true,
    monthly_report: true,
    category_limit: true,
    pending_list:   true,
    weekly_summary: true,
  },
  deliveryWindow: 'morning',
  silentDays: [],
};

interface AppState {
  theme: AppTheme;
  currency: Currency;
  country: string;
  isOffline: boolean;
  currentMonth: string; // 'YYYY-MM'
  unreadNotificationsCount: number;
  notificationSettings: NotificationSettings;

  setTheme: (theme: AppTheme) => void;
  setCurrency: (currency: Currency) => void;
  setOffline: (value: boolean) => void;
  setCurrentMonth: (month: string) => void;
  incrementUnreadNotifications: () => void;
  resetUnreadNotifications: () => void;
  updateNotificationSetting: (
    type: NotificationType,
    enabled: boolean
  ) => void;
  setNotificationSettings: (settings: Partial<NotificationSettings>) => void;
}

const mmkvStorage = {
  getItem: (key: string) => storage.get<string>(key),
  setItem: (key: string, value: string) => storage.set(key, value),
  removeItem: (key: string) => storage.delete(key),
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'system',
      currency: 'MXN',
      country: 'MX',
      isOffline: false,
      currentMonth: dayjs().format('YYYY-MM'),
      unreadNotificationsCount: 0,
      notificationSettings: DEFAULT_NOTIFICATION_SETTINGS,

      setTheme: (theme) => set({ theme }),
      setCurrency: (currency) => set({ currency }),

      setOffline: (value) => set({ isOffline: value }),

      setCurrentMonth: (month) => set({ currentMonth: month }),

      incrementUnreadNotifications: () =>
        set((s) => ({ unreadNotificationsCount: s.unreadNotificationsCount + 1 })),

      resetUnreadNotifications: () => set({ unreadNotificationsCount: 0 }),

      updateNotificationSetting: (type, enabled) =>
        set((s) => ({
          notificationSettings: {
            ...s.notificationSettings,
            types: { ...s.notificationSettings.types, [type]: enabled },
          },
        })),

      setNotificationSettings: (settings) =>
        set((s) => ({
          notificationSettings: { ...s.notificationSettings, ...settings },
        })),
    }),
    {
      name: 'app-store',
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
