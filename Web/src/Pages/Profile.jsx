import { useState } from 'react'

export default function Profile() {
  const [showBio, setShowBio] = useState(false)

  return (
    <div>
      <h1>Profile</h1>
      <h2>Aryana Vecina</h2>
      <p>Course: Bachelor of Science in Computer Science</p>

      <button onClick={() => setShowBio(!showBio)}>
        {showBio ? 'Hide Extra Details' : 'Show Extra Details'}
      </button>

      {showBio && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: '#f4f4f4', borderRadius: '8px' }}>
          <p><strong>Age:</strong> 20</p>
          <p><strong>Bio:</strong> Hello! I am a student currently learning React and web development.</p>
        </div>
      )}
    </div>
  )
}