import './Gradient.css'

function GradientContainer({ children }) {
  return (
    <div className="flex-grow-1 d-flex align-items-center py-4">
      {children}
    </div>
  )
}

export default GradientContainer
