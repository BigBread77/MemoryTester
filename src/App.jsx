import { useState, useEffect } from 'react'

import './App.css'
import SetupScreen from './components/SetupScreen'
import GameBoard from './components/GameBoard'
import WinModal from './components/WinModal'
import { generateCards } from './utils/generateCards'

function App() {
  const [difficulty, setDifficulty] = useState('easy');
  const [type, setType] = useState('emoji');
  const [flipped, setFlipped] = useState([]);
  const [cards, setCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  function startGame(){
    setCards(generateCards(difficulty, type))
    setGameStarted(true)

  }

  function endGame(){
    setCards([])
    setMoves(0)
    setFlipped([])
    setGameWon(false)
    setGameStarted(false)
    setDifficulty('easy')
    setType('emoji')

  }

  function handleFlip(card){
    if (card.isMatched) return
    if (card.isFlipped) return
    if (flipped.length === 2) return
    setCards((prev) => prev.map((item) => item.id === card.id ? { ...item, isFlipped: true}: item ))
    setFlipped( (prev) => [...prev, card])


  }

  useEffect(() => {
    if (flipped.length !== 2) return
    setMoves(m => m + 1)
    const [first, second] = flipped
    if (first.value === second.value) {
      setCards((prev) => prev.map((item) => item.value === first.value ? {...item, isMatched: true}: item))
      setFlipped([])
    } else {
      setTimeout(() => {
        setCards((prev) => prev.map((item) => item.value === first.value ? {...item, isFlipped: false}: item))
        setCards((prev) => prev.map((item) => item.value === second.value ? {...item, isFlipped: false}: item))
        setFlipped([])
      }, 1000)
    }
  }, [flipped])

  useEffect(() => {
    if (cards.length === 0) return 
    if(cards.every(card => card.isMatched)){
      setGameWon(true)
    }
  }, [cards])

  return (
    <div className="vh-100 d-flex flex-column overflow-hidden">
      {gameStarted ? (
        <>
          <GameBoard
            cards={cards}
            onFlip={handleFlip}
            moves={moves}
          />
          {gameWon ? <WinModal moves={moves} pairs={cards.length / 2} onReset={endGame} /> : null}
        </>
      ) : (
        <SetupScreen
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          type={type}
          setType={setType}
          gameStarted={gameStarted}
          setGameStarted={setGameStarted}
          startGame={startGame}
        />
      )}
    </div>
  )
}


export default App
