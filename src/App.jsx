import { useState } from 'react'
import './App.css'

function App() {
  const [inputVal, setInputVal] = useState('')
  const [result, setResult] = useState(null)

  const calculateSum = () => {
    const n = parseInt(inputVal)
    if (isNaN(n) || n < 0) {
      setResult('Please enter a valid non-negative number')
      return
    }

    // Calculate sum of digits
    const sum = String(n)
      .split('')
      .reduce((acc, curr) => acc + parseInt(curr), 0)

    setResult(sum)
  }

  return (
    <div className="container">
      <h1>Sum of Digits</h1>
      <div>
        <label>Enter a number: </label>
        <input
          type="number"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
        />
      </div>
      <button onClick={calculateSum}>Calculate</button>

      {result !== null && (
        <div className="result">
          Result: {result}
        </div>
      )}
    </div>
  )
}

export default App
