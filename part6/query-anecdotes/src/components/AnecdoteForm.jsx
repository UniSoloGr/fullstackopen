import { useAnecdotes } from "../hooks/useAnecdotes"
import { useContext } from "react"
import NotificationContext from "./NotificationContext"

const AnecdoteForm = () => {
  const { addAnecdote: addAnecdoteToServer } = useAnecdotes()
  const { updateNotification } = useContext(NotificationContext)

  const onCreate = async (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.reset()
    try {
      await addAnecdoteToServer(content)
      updateNotification(`${content} created`)
    } catch (error) {
      console.log(error);
      updateNotification('error: too short anecdote, must have length 5 or more')
    }
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm