import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/message").then((res) => {
      res.json().then((data) => {
        setMessage(data.message)
      })
    })
  })

  return (
    <div>
      <h1>hello from frontend</h1>
      <h1>server message: {message}</h1>
    </div>
  )
}

export default App
