import { useState } from 'react'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [isGameOver, setIsGameOver] = useState(false)
  const [winningLine, setWinningLine] = useState(null)



  const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ]
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] }
    }
  }
  return null
}

  const handleClick = (index) => {
  if (board[index] || calculateWinner(board) || isGameOver) {
    return
  }
  
  const newBoard = [...board]
  newBoard[index] = isXNext ? 'X' : 'O'
  setBoard(newBoard)
  
  const result = calculateWinner(newBoard)
  if (result) {
    setWinningLine(result.line)   // this now works, since result.line actually exists
    setIsGameOver(true)
    const boardElement = document.querySelector('.gamescreen')
    if (boardElement) {
      boardElement.classList.add('shake')
      setTimeout(() => {
        boardElement.classList.remove('shake')
      }, 600)
    }
    return
  }
  
  if (isBoardFull(newBoard)) {
    setIsGameOver(true)
    return
  }
  
  setIsXNext(!isXNext)
}

  const isBoardFull = (squares) => {
    return squares.every(square => square !== null)
  }

  
  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setIsGameOver(false)
    setWinningLine(null)
  }

  const winner = calculateWinner(board)?.winner 
  const isFull = isBoardFull(board)
  const getStrikeLineStyle = () => {
    if (!winningLine) return {}
    const lineStyles = {
      '0,1,2': { top: '16.5%', left: '50%', transform: 'translateX(-50%) rotate(0deg)', width: '90%' },
      '3,4,5': { top: '50%', left: '50%', transform: 'translateX(-50%) rotate(0deg)', width: '90%' },
      '6,7,8': { top: '83.5%', left: '50%', transform: 'translateX(-50%) rotate(0deg)', width: '90%' },
      '0,3,6': { top: '50%', left: '16.5%', transform: 'translateY(-50%) rotate(90deg)', width: '90%' },
      '1,4,7': { top: '50%', left: '50%', transform: 'translateY(-50%) rotate(90deg)', width: '90%' },
      '2,5,8': { top: '50%', left: '83.5%', transform: 'translateY(-50%) rotate(90deg)', width: '90%' },
      '0,4,8': { top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(45deg)', width: '120%' },
      '2,4,6': { top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-45deg)', width: '120%' }
    }

    const key = winningLine.join(',')
    return lineStyles[key] || {}
  }

  let status = ''
  if (winner) {
    status = `You are the Winner: ${winner}!`
  } else if (isFull && !winner){
    status = 'Its a Draw!!'
  }else {
    status = `Next player: ${isXNext ? 'x' : 'o'}`
  }

  const strikeLineStyle = getStrikeLineStyle()
  const showResult = winner || (isFull && !winner)


  return (
    <div className="app">
      <h1>TicTacToe</h1>
      <div className="gameboard">
        <div className="gamescreen-container">
          <div className={`gamescreen ${showResult ? 'game-over' : ''}`}>
            {board.map((value, index) => (
              <div
                key={index}
                className={`tile ${value ? 'taken' : ''}`}
                onClick={() => handleClick(index)}
              >
                {value}
              </div>
            ))}
          </div>
          
          {winner && winningLine && (
            <div 
              className="strikeline" 
              style={strikeLineStyle}
            ></div>
          )}
        </div>

        <div className="strikeline-placeholder"></div>

        <div className={`resultscreen ${showResult ? 'visible' : ''}`}>
          {status}
        </div>

        <button className="resetbtn" onClick={resetGame}>
          {showResult ? 'Play Again' : 'Reset'}
        </button>
      </div>
    </div>
  )
}

export default App