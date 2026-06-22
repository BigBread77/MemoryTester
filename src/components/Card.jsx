function Card({ card, onFlip }) {
  const revealed = card.isFlipped || card.isMatched

  return (
    <div className="ratio ratio-1x1" role="button" onClick={() => onFlip(card)}>
      <div className={`card d-flex align-items-center justify-content-center shadow-sm ${card.isMatched ? 'border-success border-2' : 'border-0'}`}>
        {revealed ? (
          <i className={`bi bi-${card.value} fs-1 ${card.isMatched ? 'text-success' : 'text-primary'}`}></i>
        ) : (
          <i className="bi bi-question-lg fs-1 text-secondary"></i>
        )}
      </div>
    </div>
  )
}

export default Card
