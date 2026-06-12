import { SpeedInsights } from '@vercel/speed-insights/react'
import './App.css'

function App() {
  return (
    <>
      <div className="app">
        <h1>PHANTOM CODE OS</h1>
        <p>
          Welcome to PHANTOM CODE OS - A modern web application powered by Vite and React.
        </p>
        <div className="card">
          <p>
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>
      </div>
      <SpeedInsights />
    </>
  )
}

export default App
