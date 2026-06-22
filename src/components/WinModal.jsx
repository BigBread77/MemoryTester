function WinModal({ moves, pairs, onReset }) {
 
  function getRank(moves, pairs) {
    const ratio = moves / pairs         
    if (ratio <= 1.2) return 'Top 1%'
    if (ratio <= 1.5) return 'Top 10%'
    if (ratio <= 2.0) return 'Top 50%'
    return 'Keep Training'
  }

  const percentile = getRank(moves, pairs)

  return (
    <>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg rounded-4 text-center">
            <div className="modal-body p-4 p-md-5">
              <i className="bi bi-trophy-fill text-warning display-4 mb-3"></i>
              <p className="text-primary fw-bold text-uppercase small mb-1">{percentile}</p>
              <h2 className="fw-bold mb-2">You Won!</h2>
              <p className="text-muted mb-4">Completed in {moves} moves</p>

              <div className="d-grid">
                <button className="btn btn-primary btn-lg fw-semibold" onClick={() => onReset()}>
                  Play Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show"></div>
    </>
  )
}

export default WinModal
