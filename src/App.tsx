import { useState } from 'react'

function App() {
  const [score, setScore] = useState(0)

  return (
    <div>
      <h1>Simple Click Game</h1>

      <p>Poäng: {score}</p>

      <button onClick={() => setScore(score + 1)}>
        Klicka här
      </button>
    </div>
  )
}

export default App