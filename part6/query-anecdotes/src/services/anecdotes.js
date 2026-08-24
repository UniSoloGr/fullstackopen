const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const res = await fetch(baseUrl)

  if (!res.ok) {
    throw new Error('Failed to fetch anecdotes')
  }

  return res.json()
}

const createNew = async (content) => {
  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, votes: 0})
  }

  const res = await fetch(baseUrl, options)

  if (!res.ok) {
    throw new Error('Failed to create new anecdote')
  }

  return await res.json()
}

const update = async (anecdote) => {
  const options = {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(anecdote)
  }

  const res = await fetch(`${baseUrl}/${anecdote.id}`, options)

  if (!res.ok) {
    throw new Error('Failed to create an anecdote')
  }

  return await res.json()
}

const remove = async (id) => {
  const options = {
    method: 'DELETE'
  }

  const res = await fetch(`${baseUrl}/${id}`, options)

  if (!res.ok) {
    throw new Error('Failed to remove an anecdote')
  }

  return await res.json()
}

export default {
  getAll,
  createNew,
  update,
  remove
}