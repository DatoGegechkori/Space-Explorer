import './Loader.scss'

function Loader({ label }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__orbit">
        <span className="loader__planet" />
      </span>
      {label ? <p>{label}</p> : null}
    </div>
  )
}

export default Loader
