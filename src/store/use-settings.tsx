import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ArabicScript } from '@/lib/types';

interface SettingsStore {
  script: ArabicScript;
  fontSize: number;
  showTranslation: boolean;
  
  setScript: (script: ArabicScript) => void;
  setFontSize: (size: number) => void;
  toggleTranslation: () => void;
}

export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      script: 'uthmani',
      fontSize: 28,
      showTranslation: true,

      setScript: (script) => set({ script }),
      setFontSize: (size) => set({ fontSize: size }),
      toggleTranslation: () => set((state) => ({ showTranslation: !state.showTranslation })),
    }),
    { name: 'quran-settings' }
  )
);