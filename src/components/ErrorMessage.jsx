import './ErrorMessage.scss'

function ErrorMessage({ message }) {
  return (
    <div className="error-message" role="alert">
      <span className="error-message__icon">⚠️</span>
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage
