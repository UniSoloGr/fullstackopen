import { create } from 'zustand'
import anecdoteService from '../services/anecdotes'
import { useNotificationStore } from './notificationStore'
import { devtools } from 'zustand/middleware'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create(devtools((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    vote: async (id) => {
      const anecdote = get().anecdotes.find(a => a.id === id)
      const updated = await anecdoteService.update(
        id, { ...anecdote, votes: anecdote.votes + 1 }
      )
      set(state => ({
        anecdotes: state.anecdotes.map(a => a.id === id ? updated : a)
      }))
      useNotificationStore.getState().actions.setNotificationText(
        `Voted '${anecdote.content}'`
      )
    },
    setFilter: value => set(() => ({ filter: value })),
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set((state) => ({ anecdotes: state.anecdotes.concat(newAnecdote)}))
      useNotificationStore.getState().actions.setNotificationText(
        `New anecdote added '${content}'`
      )
    },
    remove: async (id) => {
      const removedAnecdote = await anecdoteService.remove(id)
      set((state) => ({ anecdotes: state.anecdotes.filter(
        anecdote => anecdote.id !== id
      )}))
      useNotificationStore.getState().actions.setNotificationText(
        `Anecdote removed '${removedAnecdote.content}'`
      )
    },
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    }
  },
})))

export default useAnecdoteStore

export const useAnecdotes = () => {
  const anecdotes = [...useAnecdoteStore((state) => state.anecdotes)].sort((a, b) => b.votes - a.votes)
  const filter = useAnecdoteStore((state) => state.filter)
  const filteredAnecdotes = anecdotes.filter(
    anecdote => (
      anecdote.content.toLowerCase().includes(filter.toLowerCase())
    )
  )
  return filteredAnecdotes
}
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)