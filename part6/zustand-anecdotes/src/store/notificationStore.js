import { create } from "zustand";

const useIndexStore = create((set) => ({
  notificationText: null,

  actions: {
    setNotificationText: (value) => {
      set({ notificationText: value })

      setTimeout(() => {
        set({ notificationText: null })
      }, 5000)
    }
  }
}))

export const useNotificationText = () => useIndexStore((state) => state.notificationText)
export const useIndexActions = () => useIndexStore((state) => state.actions)
export { useIndexStore }