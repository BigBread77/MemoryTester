import Card from './Card'

function GameBoard({ cards, onFlip, moves }) {
  return (
    <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center p-3">
      <div className="text-center mb-3">
        <span className="badge bg-light text-dark fs-6 px-3 py-2">Moves: {moves}</span>
      </div>
      <div
        className="row g-2 g-md-3 justify-content-center w-100"
        style={{ maxWidth: 'min(90vw, 70vh)' }}
      >
        {cards.map((card) => (
          <div className="col-3" key={card.id}>
            <Card card={card} onFlip={onFlip} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default GameBoard
