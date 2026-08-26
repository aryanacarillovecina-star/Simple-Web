import { useState } from 'react'

export default function Home() {
  const [message, setMessage] = useState('Welcome to my website!')
  const [likes, setLikes] = useState(0)

  return (
    <div>
      <h1>Home</h1>
      <p>{message}</p>

      <button onClick={() => setMessage('Thanks for visiting my portfolio!')}>
        Change Message
      </button>

      <hr style={{ margin: '1.5rem 0' }} />

      <h3>Interactive State Counter</h3>
      <p>Likes: <strong>{likes}</strong></p>
      <button onClick={() => setLikes(likes + 1)}>
        Like Page
      </button>
    </div>
  )
}