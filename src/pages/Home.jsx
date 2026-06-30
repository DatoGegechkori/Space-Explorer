import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchApod } from '../services/spaceApi'
import { useLanguage } from '../hooks/useAppContext'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import './Home.scss'

function Home() {
  const { t } = useLanguage()
  const [apod, setApod] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      try {
        const data = await fetchApod()
        if (!cancelled) {
          setApod(data)
          setStatus('success')
        }
      } catch {
        if (!cancelled) setStatus('error')
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__text">
          <h1>{t('home.title')}</h1>
          <p>{t('home.subtitle')}</p>
          <div className="hero__actions">
            <Link className="btn" to="/gallery">
              {t('home.cta')}
            </Link>
            <Link className="btn btn--ghost" to="/launches">
              {t('home.viewLaunches')}
            </Link>
          </div>
        </div>
        <div className="hero__orb" aria-hidden="true">
          <div className="hero__planet" />
          <div className="hero__ring" />
        </div>
      </section>

      <section className="apod-spotlight">
        <h2>{t('home.apodTitle')}</h2>

        {status === 'loading' && <Loader label={t('home.loading')} />}
        {status === 'error' && <ErrorMessage message={t('home.error')} />}

        {status === 'success' && apod && (
          <div className="apod-spotlight__card">
            <div className="apod-spotlight__media">
              {apod.media_type === 'video' ? (
                <iframe src={apod.url} title={apod.title} allowFullScreen />
              ) : (
                <img src={apod.url} alt={apod.title} />
              )}
            </div>
            <div className="apod-spotlight__body">
              <p className="apod-spotlight__date">{apod.date}</p>
              <h3>{apod.title}</h3>
              <p className="apod-spotlight__explanation">{apod.explanation}</p>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
