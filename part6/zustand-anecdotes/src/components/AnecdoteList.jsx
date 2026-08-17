import { useAnecdotes, useAnecdoteActions } from '../store/anecdoteStore'
import { useNotificationText, useNotificationActions } from '../store/notificationStore'
import Notification from '../components/Notification'

const AnecdoteList = () => {
  const anecdotes = useAnecdotes().toSorted((a, b) => b.votes- a.votes)
  const { vote, remove } = useAnecdoteActions()
  const notificationText = useNotificationText()

  return (
    <div>
      <h2>Anecdotes</h2>
      {notificationText && <Notification content={notificationText}/>}
      {anecdotes.map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
            {anecdote.votes === 0 && <button onClick={() => remove(anecdote.id)}>remove</button>}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList