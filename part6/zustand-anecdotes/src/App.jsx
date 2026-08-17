import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'

import { useAnecdoteActions } from './store/anecdoteStore'
import Filter from './components/Filter'
import { useEffect } from 'react'


const App = () => {
  const { initialize } = useAnecdoteActions()

  useEffect(() => {
    initialize() 
  }, [initialize])

  return (
    <div>
      <Filter/>
      <AnecdoteList/>
      <AnecdoteForm/>
    </div>
  )
}

export default App