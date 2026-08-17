import { create } from "zustand";

const useNotificationStore = create((set) => ({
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

export const useNotificationText = () => useNotificationStore((state) => state.notificationText)
export const useNotificationActions = () => useNotificationStore((state) => state.actions)
export { useNotificationStore }