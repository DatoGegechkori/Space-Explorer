import { useEffect, useState, useCallback } from 'react'
import { fetchApodRange } from '../services/spaceApi'
import { useLanguage } from '../hooks/useAppContext'
import ApodCard from '../components/ApodCard'
import ApodDetail from '../components/ApodDetail'
import Modal from '../components/Modal'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import './Gallery.scss'

const SESSION_KEY = 'space-explorer-gallery-range'

function isoDate(date) {
  return date.toISOString().slice(0, 10)
}

function getDefaultRange() {
  const today = new Date()
  const weekAgo = new Date()
  weekAgo.setDate(today.getDate() - 7)
  return { start: isoDate(weekAgo), end: isoDate(today) }
}

function getInitialRange() {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // ignore malformed session data
  }
  return getDefaultRange()
}

function Gallery() {
  const { t } = useLanguage()
  const [range, setRange] = useState(getInitialRange)
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('idle')
  const [selected, setSelected] = useState(null)

  const loadRange = useCallback(async (start, end) => {
    setStatus('loading')
    try {
      const data = await fetchApodRange(start, end)
      setItems(Array.isArray(data) ? data.filter((item) => item && item.date) : [])
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    loadRange(range.start, range.end)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(range))
  }, [range])

  function handleSubmit(event) {
    event.preventDefault()
    loadRange(range.start, range.end)
  }

  return (
    <div className="gallery">
      <div className="page-header">
        <h1>{t('gallery.title')}</h1>
        <p>{t('gallery.subtitle')}</p>
      </div>

      <form className="gallery__filters" onSubmit={handleSubmit}>
        <label>
          {t('gallery.from')}
          <input
            type="date"
            value={range.start}
            max={range.end}
            onChange={(event) => setRange((prev) => ({ ...prev, start: event.target.value }))}
          />
        </label>
        <label>
          {t('gallery.to')}
          <input
            type="date"
            value={range.end}
            min={range.start}
            max={isoDate(new Date())}
            onChange={(event) => setRange((prev) => ({ ...prev, end: event.target.value }))}
          />
        </label>
        <button className="btn" type="submit" disabled={status === 'loading'}>
          {t('gallery.search')}
        </button>
      </form>

      {status === 'loading' && <Loader label={t('gallery.loading')} />}
      {status === 'error' && <ErrorMessage message={t('gallery.error')} />}
      {status === 'success' && items.length === 0 && <p className="state-message">{t('gallery.noResults')}</p>}

      {status === 'success' && items.length > 0 && (
        <div className="gallery__grid">
          {items.map((apod, index) => (
            <ApodCard key={apod.date} apod={apod} index={index} onSelect={setSelected} />
          ))}
        </div>
      )}

      <Modal isOpen={Boolean(selected)} onClose={() => setSelected(null)} labelledBy="apod-modal-title">
        {selected && <ApodDetail apod={selected} />}
      </Modal>
    </div>
  )
}

export default Gallery
