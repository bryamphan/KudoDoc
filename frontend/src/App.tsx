import { useEffect, useState } from 'react'

function App() {
  // The text shown on the page. It starts as "Loading..."
  const [message, setMessage] = useState('Loading...')

  // Runs when the page loads
  useEffect(() => {
    fetch('http://localhost:5228/weatherforecast/health') // ask the backend
      .then((response) => response.text())                // read the reply as text
      .then((text) => setMessage(text))                   // show it on the page
      .catch(() => setMessage('Could not read the reply from the backend'))
  }, [])

  return (
    <main>
      <h1>Local AI Knowledge Assistant</h1>
      <p>{message}</p>
    </main>
  )
}

export default App