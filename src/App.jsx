import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Simple React Counter</h1>
      <p>Count: {count}</p>
      {/* 2. Event handling to update state */}
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
    </>
  )
}

export default App
