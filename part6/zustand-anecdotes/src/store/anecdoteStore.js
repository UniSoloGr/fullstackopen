import { create } from 'zustand'
import anecdotes from '../services/anecdotes'
import anecdoteService from '../services/anecdotes'
import { useIndexStore } from './notificationStore'

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set, get) => ({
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
      useIndexStore.getState().actions.setNotificationText(
        `Voted '${anecdote.content}'`
      )
    },
    setFilter: value => set(() => ({ filter: value })),
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set((state) => ({ anecdotes: state.anecdotes.concat(newAnecdote)}))
      useIndexStore.getState().actions.setNotificationText(
        `New anecdote added '${content}'`
      )
    },
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    }
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  const filteredAnecdotes = anecdotes.filter(
    anecdote => (
      anecdote.content.toLowerCase().includes(filter.toLowerCase())
    )
  )
  if (filter === '') return anecdotes
  return filteredAnecdotes
}
export const useFilter = () => useAnecdoteStore((state) => state.filter)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
