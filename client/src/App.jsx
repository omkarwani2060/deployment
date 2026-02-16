import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'





function App() {

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:4000/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);

  return (
    <>
      <h1>this is Demo project </h1>
      <h2>info :  {message}</h2>
    </>
  )
}

export default App
