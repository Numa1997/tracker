import { create } from 'zustand'

const useStore = create((set) => ({
  // Current screen: 'passcode' -> 'who' -> 'main'
  screen: 'passcode',

  // The selected person name (e.g. "Numa" or "Friend"), null until chosen
  person: null,

  // Array of daily_counts rows for today, fetched from Supabase
  rows: [],

  // Timestamp of last successful sync, null if never synced
  lastSync: null,

  // True while an upsert or fetch is in-flight
  busy: false,

  // Actions
  setScreen: (screen) => set({ screen }),
  setPerson: (person) => set({ person }),
  setRows: (rows) => set({ rows }),
  setLastSync: (lastSync) => set({ lastSync }),
  setBusy: (busy) => set({ busy }),
}))

export default useStore
