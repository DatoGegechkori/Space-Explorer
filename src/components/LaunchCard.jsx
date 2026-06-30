import { useLanguage } from '../hooks/useAppContext'
import './LaunchCard.scss'

function formatDate(iso, locale) {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString(locale === 'ka' ? 'ka-GE' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  } catch {
    return iso
  }
}

function LaunchCard({ launch, index = 0 }) {
  const { t, language } = useLanguage()
  const image = launch.image || launch.rocket?.configuration?.image_url

  return (
    <article className="launch-card" style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}>
      <div className="launch-card__media">
        {image ? <img src={image} alt={launch.name} loading="lazy" /> : <div className="launch-card__placeholder">🚀</div>}
        <span className={`launch-card__status status--${launch.status?.abbrev?.toLowerCase() || 'tbd'}`}>
          {launch.status?.name || t('launches.status')}
        </span>
      </div>
      <div className="launch-card__body">
        <h3>{launch.name}</h3>
        <ul className="launch-card__meta">
          <li>
            <span>{t('launches.provider')}</span>
            <strong>{launch.launch_service_provider?.name || '—'}</strong>
          </li>
          <li>
            <span>{t('launches.rocket')}</span>
            <strong>{launch.rocket?.configuration?.name || '—'}</strong>
          </li>
          <li>
            <span>{t('launches.pad')}</span>
            <strong>{launch.pad?.name || '—'}</strong>
          </li>
          <li>
            <span>{t('launches.window')}</span>
            <strong>{formatDate(launch.net, language)}</strong>
          </li>
        </ul>
      </div>
    </article>
  )
}

export default LaunchCard
