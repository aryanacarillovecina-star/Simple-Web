import { Routes, Route, Link } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Profile from './Pages/Profile.jsx'
import Contact from './Pages/Contact.jsx'

export default function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      {}
      <nav style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', borderBottom: '2px solid #ddd', paddingBottom: '1rem' }}>
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      {}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}