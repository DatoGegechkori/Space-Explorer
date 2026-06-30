import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useFavorites, useLanguage } from '../hooks/useAppContext'
import Modal from '../components/Modal'
import './Favorites.scss'

function Favorites() {
  const { favorites, removeFavorite, clearFavorites } = useFavorites()
  const { t } = useLanguage()
  const [selected, setSelected] = useState(null)

  if (favorites.length === 0) {
    return (
      <div className="favorites">
        <div className="page-header">
          <h1>{t('favorites.title')}</h1>
          <p>{t('favorites.subtitle')}</p>
        </div>
        <div className="favorites__empty">
          <p>{t('favorites.empty')}</p>
          <Link className="btn" to="/gallery">
            {t('favorites.goToGallery')}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="favorites">
      <div className="page-header favorites__header">
        <div>
          <h1>{t('favorites.title')}</h1>
          <p>{t('favorites.subtitle')}</p>
        </div>
        <button className="btn btn--danger" onClick={clearFavorites} type="button">
          {t('favorites.clearAll')}
        </button>
      </div>

      <div className="favorites__grid">
        {favorites.map((item, index) => (
          <article
            className="favorite-card"
            key={item.date}
            style={{ animationDelay: `${Math.min(index, 10) * 50}ms` }}
          >
            <button className="favorite-card__media" onClick={() => setSelected(item)} type="button">
              {item.media_type === 'video' ? (
                <div className="favorite-card__placeholder">🎬</div>
              ) : (
                <img src={item.url} alt={item.title} loading="lazy" />
              )}
            </button>
            <div className="favorite-card__body">
              <h3>{item.title}</h3>
              <p>{item.date}</p>
              <button className="favorite-card__remove" onClick={() => removeFavorite(item.date)} type="button">
                ✕ {t('gallery.removeFavorite')}
              </button>
            </div>
          </article>
        ))}
      </div>

      <Modal isOpen={Boolean(selected)} onClose={() => setSelected(null)} labelledBy="favorite-modal-title">
        {selected && (
          <div className="favorite-detail">
            {selected.media_type === 'video' ? (
              <iframe src={selected.url} title={selected.title} allowFullScreen />
            ) : (
              <img src={selected.url} alt={selected.title} />
            )}
            <h2 id="favorite-modal-title">{selected.title}</h2>
            <p>{selected.date}</p>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Favorites
