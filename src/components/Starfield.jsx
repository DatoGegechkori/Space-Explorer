import './Starfield.scss'

/**
 * Purely decorative animated starfield rendered with CSS box-shadow stars.
 * Generates randomized star positions once per mount.
 */
function generateStars(count, sizePx) {
  const shadows = []
  for (let i = 0; i < count; i += 1) {
    const x = Math.floor(Math.random() * 2000)
    const y = Math.floor(Math.random() * 2000)
    shadows.push(`${x}px ${y}px #fff`)
  }
  return { boxShadow: shadows.join(','), width: `${sizePx}px`, height: `${sizePx}px` }
}

function Starfield() {
  const small = generateStars(140, 1)
  const medium = generateStars(70, 2)
  const large = generateStars(30, 3)

  return (
    <div className="starfield" aria-hidden="true">
      <div className="starfield__layer starfield__layer--small" style={small} />
      <div className="starfield__layer starfield__layer--medium" style={medium} />
      <div className="starfield__layer starfield__layer--large" style={large} />
    </div>
  )
}

export default Starfield
