import { useLanguage, useFavorites } from '../hooks/useAppContext'
import './ApodDetail.scss'

function ApodDetail({ apod }) {
  const { t } = useLanguage()
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(apod.date)

  return (
    <div className="apod-detail">
      <div className="apod-detail__media">
        {apod.media_type === 'video' ? (
          <iframe src={apod.url} title={apod.title} allowFullScreen />
        ) : (
          <img src={apod.hdurl || apod.url} alt={apod.title} />
        )}
      </div>

      <div className="apod-detail__body">
        <h2 id="apod-modal-title">{apod.title}</h2>
        <dl className="apod-detail__meta">
          <div>
            <dt>{t('modal.date')}</dt>
            <dd>{apod.date}</dd>
          </div>
          {apod.copyright ? (
            <div>
              <dt>{t('modal.copyright')}</dt>
              <dd>{apod.copyright}</dd>
            </div>
          ) : null}
        </dl>

        <h3>{t('home.explanation')}</h3>
        <p>{apod.explanation}</p>

        <button
          className={`btn ${favorite ? 'btn--ghost' : ''}`}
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
          {favorite ? `★ ${t('gallery.removeFavorite')}` : `☆ ${t('gallery.addFavorite')}`}
        </button>
      </div>
    </div>
  )
}

export default ApodDetail
