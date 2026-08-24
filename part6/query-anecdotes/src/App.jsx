import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useAnecdotes } from './hooks/useAnecdotes' 
import { useState } from 'react'
import NotificationContext from './components/NotificationContext'

const App = () => {
  const { anecdotes, status, vote } = useAnecdotes()
  const [ notification, setNotification ] = useState(null)

  const updateNotification = (content) => {
    setNotification(content)
    setTimeout(() => setNotification(null), 5000)
  } 

  const handleVote = (anecdote) => {
    vote(anecdote)
    updateNotification(`Voted: ${anecdote.content}`)
  }

  if (status === "error") {
    return <div>loading data...</div>
  } else if (status === "pending") {
    return <div>anecdote service not available due to problems in server</div>
  }

  return (
    <NotificationContext.Provider value={{ notification, updateNotification }}>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </NotificationContext.Provider>
  )
}

export default App