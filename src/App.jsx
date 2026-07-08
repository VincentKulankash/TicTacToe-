import { useState } from 'react'
import './App.css'

function App() {
  return <div className="app">
    <h1>TicTacToe</h1>
    <div className="gameboard">
      <div className='gamescreen'>
        <div className='tile'> </div>
        <div className='tile'> </div>
        <div className='tile'> </div>
        <div className='tile'> </div>
        <div className='tile'> </div>
        <div className='tile'> </div>
        <div className='tile'> </div>
        <div className='tile'> </div>
        <div className='tile'> </div>
      </div>
      <div className='strikeline'></div>

      <div className='resultscreen'></div>
      <button className='resetbtn'>Reset</button>

    </div>
  </div>
}

export default App
