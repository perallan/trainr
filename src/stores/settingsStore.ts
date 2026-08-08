import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type SettingsState = {
  ftp: number
  maxHeartRate: number

  setFtp: (ftp: number) => void
  setMaxHeartRate: (maxHeartRate: number) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ftp: 300,
      maxHeartRate: 180,

      setFtp: (ftp) => {
        set({ ftp })
      },

      setMaxHeartRate: (maxHeartRate) => {
        set({ maxHeartRate })
      },
    }),
    {
      name: 'trainr-settings',
    },
  )
)
