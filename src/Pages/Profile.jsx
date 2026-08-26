import { useState, useEffect } from 'react'

export default function Profile() {
  const [showBio, setShowBio] = useState(false)

  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchContacts() {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3')
        if (!res.ok) throw new Error('Could not retrieve contact directory.')
        
        const data = await res.json()
        setContacts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchContacts()
  }, [])

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '1rem' }}>
      <h1>Profile</h1>
      <h2>Aryana Vecina</h2>
      <p>Course: Bachelor of Science in Computer Science</p>

      <button onClick={() => setShowBio(!showBio)}>
        {showBio ? 'Hide Extra Details' : 'Show Extra Details'}
      </button>

      {showBio && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: '#f4f4f4', borderRadius: '8px', color: '#333' }}>
          <p><strong>Age:</strong> 20</p>
          <p><strong>Bio:</strong> Hello! I am a student currently learning React and Web Development.</p>
        </div>
      )}

      <hr style={{ margin: '1.5rem 0' }} />

      <h3>Friends Contacts</h3>

      {loading && <p>Loading contacts...</p>}
      
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {contacts.map((user) => (
            <li 
              key={user.id} 
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '1rem',
                marginBottom: '1rem',
                backgroundColor: '#fafafa',
                color: '#333'
              }}
            >
              <h4 style={{ margin: '0 0 0.5rem 0' }}>{user.name}</h4>
              <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>
                <strong>Email:</strong> {user.email}
              </p>
              <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>
                <strong>Company:</strong> {user.company.name}
              </p>
              <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>
                <strong>City:</strong> {user.address.city}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}