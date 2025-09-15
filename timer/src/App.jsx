import React, { useEffect, useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)
  const [isRunning, setIsRunning] = useState(true) // control start/stop

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setCount((prev) => prev + 1)
      }, 1000)
    }
    return () => { clearInterval(interval) }
  }, [isRunning])

  return (
    <div>
    <h2>Timer is {count}</h2>
      
      <button onClick={() => setIsRunning(false)}>Stop</button>
      <button onClick={() => setIsRunning(true)}>Resume</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
export default App
