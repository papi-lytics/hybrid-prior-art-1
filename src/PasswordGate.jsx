import { useState } from 'react'

const PASSWORD = 'chengu'

export default function PasswordGate({ children }) {
  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem('auth') === 'true'
  )
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)

  if (authenticated) return children

  function handleSubmit(e) {
    e.preventDefault()
    if (input === PASSWORD) {
      sessionStorage.setItem('auth', 'true')
      setAuthenticated(true)
    } else {
      setError(true)
      setInput('')
    }
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#f5f5f5',
      fontFamily: 'sans-serif',
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#fff',
        padding: '2.5rem',
        borderRadius: '12px',
        boxShadow: '0 2px 16px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minWidth: '300px',
      }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#111' }}>Enter Password</h2>
        <input
          type="password"
          value={input}
          onChange={e => { setInput(e.target.value); setError(false) }}
          placeholder="Password"
          autoFocus
          style={{
            padding: '0.6rem 0.8rem',
            fontSize: '1rem',
            border: error ? '1.5px solid #e53e3e' : '1.5px solid #ccc',
            borderRadius: '6px',
            outline: 'none',
          }}
        />
        {error && <p style={{ margin: 0, color: '#e53e3e', fontSize: '0.875rem' }}>Incorrect password</p>}
        <button type="submit" style={{
          padding: '0.6rem',
          background: '#111',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          fontSize: '1rem',
          cursor: 'pointer',
        }}>
          Enter
        </button>
      </form>
    </div>
  )
}
