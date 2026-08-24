import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import anecdoteService from '../services/anecdotes'

export const useAnecdotes = () => {
  const queryClient = useQueryClient()
 
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: anecdoteService.getAll,
    refetchOnWindowFocus: false,
    retry: 3
    }
  )

  const newAnecdoteMutation = useMutation({
    mutationFn: anecdoteService.createNew,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
      return newAnecdote
    },
  })

  const updateAnecdoteMutation = useMutation({
    mutationFn: anecdoteService.update,
    onSuccess: (updatedAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.map(anecdote => 
        anecdote.id === updatedAnecdote.id ? updatedAnecdote : anecdote
      ))
    }})

  return {
    anecdotes: result.data,
    status: result.status,
    addAnecdote: (content) => newAnecdoteMutation.mutateAsync(content),
    vote: (anecdote) => updateAnecdoteMutation.mutate(
      { ...anecdote, votes: anecdote.votes + 1 }
    )
  }
}