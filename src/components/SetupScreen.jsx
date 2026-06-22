import GradientContainer from './GradientContainer'
import brainLogo from '../assets/brain.png'

function SetupScreen({ difficulty, setDifficulty, type, setType, gameStarted, setGameStarted, startGame }) {

  return (
    <GradientContainer>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-11 col-md-7 col-lg-5">
            <div className="card border-0 shadow-lg rounded-4">
              <div className="card-header bg-transparent border-0 px-3 pt-3 pb-0">
                <span className='d-inline-flex align-items-center text-primary fw-bold text-uppercase small'>
                  <img src={brainLogo} width="24" height="24" className='me-2' alt='' />
                  Memory Tester
                </span>
              </div>
              <div className="card-body px-4 px-md-5 pb-4 pb-md-5 pt-3">
                <div className='text-center mb-4'>
                  <h1 className='fw-bold mb-2'>Challenge Your Memory</h1>
                </div>

                <p className='fw-semibold mb-2'>Difficulty</p>
                <div className='btn-group w-100 mb-4' role='group'>
                  <button className={`btn ${difficulty === 'easy' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setDifficulty('easy')}>Easy</button>
                  <button className={`btn ${difficulty === 'medium' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setDifficulty('medium')}>Medium</button>
                  <button className={`btn ${difficulty === 'hard' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setDifficulty('hard')}>Hard</button>
                </div>

                <p className='fw-semibold mb-2'>Card Type</p>
                <div className='btn-group w-100 mb-4' role='group'>
                  <button className={`btn ${type === 'emoji' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setType('emoji')}>Emoji</button>
                  <button className={`btn ${type === 'weather' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setType('weather')}>Weather</button>
                  <button className={`btn ${type === 'nature' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setType('nature')}>Nature</button>
                </div>

                <div className='d-grid mt-2'>
                  <button
                    disabled={!difficulty || !type}
                    className='btn btn-primary btn-lg fw-semibold'
                    onClick={() => startGame()}>
                    Start 
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </GradientContainer>
  )
}

export default SetupScreen
