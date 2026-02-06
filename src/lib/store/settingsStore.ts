import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DietitianInfo } from '@/types/report';

interface SettingsStore {
  dietitianInfo: DietitianInfo;
  setDietitianInfo: (info: DietitianInfo) => void;
  updateDietitianField: <K extends keyof DietitianInfo>(field: K, value: DietitianInfo[K]) => void;
}

const DEFAULT_DIETITIAN: DietitianInfo = {
  name: '',
  title: 'Diététicien(ne) agréé(e)',
  inami: '',
  email: '',
  phone: '',
  website: '',
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      dietitianInfo: DEFAULT_DIETITIAN,
      setDietitianInfo: (info) => set({ dietitianInfo: info }),
      updateDietitianField: (field, value) =>
        set((state) => ({
          dietitianInfo: { ...state.dietitianInfo, [field]: value },
        })),
    }),
    {
      name: 'diaeta-settings',
    }
  )
);
