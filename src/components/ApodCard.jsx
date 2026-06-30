import { useLanguage, useFavorites } from '../hooks/useAppContext'
import './ApodCard.scss'

function ApodCard({ apod, onSelect, index = 0 }) {
  const { t } = useLanguage()
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(apod.date)
  const thumbnail = apod.media_type === 'video' ? apod.thumbnail_url ?? null : apod.url

  return (
    <article className="apod-card" style={{ animationDelay: `${Math.min(index, 10) * 60}ms` }}>
      <button className="apod-card__media" onClick={() => onSelect(apod)} type="button">
        {thumbnail ? (
          <img src={thumbnail} alt={apod.title} loading="lazy" />
        ) : (
          <div className="apod-card__placeholder">🎬</div>
        )}
        <span className="apod-card__overlay">{t('gallery.viewDetails')}</span>
      </button>

      <div className="apod-card__body">
        <h3>{apod.title}</h3>
        <p className="apod-card__date">{apod.date}</p>
        <button
          className={`apod-card__fav ${favorite ? 'is-active' : ''}`}
          onClick={() =>
            toggleFavorite({
              date: apod.date,
              title: apod.title,
              url: apod.url,
              media_type: apod.media_type,
            })
          }
          type="button"
        >
          {favorite ? '★' : '☆'} {favorite ? t('gallery.removeFavorite') : t('gallery.addFavorite')}
        </button>
      </div>
    </article>
  )
}

export default ApodCard
