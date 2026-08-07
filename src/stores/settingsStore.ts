import { create } from 'zustand';

type SettingsState = {
  ftp: number
  setFtp: (ftp: number) => void
}

export const useSettingsStore = create<SettingsState>((set) => ({
  ftp: 300,

  setFtp: (ftp) => {
    set({ ftp })
  },
}))
