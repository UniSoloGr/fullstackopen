import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import anecdoteService from '../services/anecdotes'

export const useAnecdotes = () => {
  const queryClient = useQueryClient()
 
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: anecdoteService.getAll,
    retry: 3
    }
  )

  const newAnecdoteMutation = useMutation({
    mutationFn: anecdoteService.createNew,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
    }
  })

  return {
    anecdotes: result.data,
    status: result.status,
    addAnecdote: (content) => newAnecdoteMutation.mutate(content)
  }
}