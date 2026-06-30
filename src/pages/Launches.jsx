import { useEffect, useState } from 'react'
import { fetchUpcomingLaunches } from '../services/spaceApi'
import { useLanguage } from '../hooks/useAppContext'
import LaunchCard from '../components/LaunchCard'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import './Launches.scss'

const SESSION_KEY = 'space-explorer-launch-filter'

function Launches() {
  const { t } = useLanguage()
  const [launches, setLaunches] = useState([])
  const [status, setStatus] = useState('loading')
  const [filter, setFilter] = useState(() => sessionStorage.getItem(SESSION_KEY) || 'all')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      try {
        const data = await fetchUpcomingLaunches(15)
        if (!cancelled) {
          setLaunches(data)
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

  useEffect(() => {
    sessionStorage.setItem(SESSION_KEY, filter)
  }, [filter])

  const visibleLaunches =
    filter === 'all'
      ? launches
      : launches.filter((launch) => launch.status?.abbrev?.toLowerCase().includes('go'))

  return (
    <div className="launches">
      <div className="page-header">
        <h1>{t('launches.title')}</h1>
        <p>{t('launches.subtitle')}</p>
      </div>

      <div className="launches__filter-bar">
        <button
          className={`btn btn--ghost ${filter === 'all' ? 'is-active' : ''}`}
          onClick={() => setFilter('all')}
          type="button"
        >
          {t('launches.filterAll')}
        </button>
        <button
          className={`btn btn--ghost ${filter === 'upcoming' ? 'is-active' : ''}`}
          onClick={() => setFilter('upcoming')}
          type="button"
        >
          {t('launches.filterUpcoming')}
        </button>
      </div>

      {status === 'loading' && <Loader label={t('launches.loading')} />}
      {status === 'error' && <ErrorMessage message={t('launches.error')} />}
      {status === 'success' && visibleLaunches.length === 0 && (
        <p className="state-message">{t('launches.noResults')}</p>
      )}

      {status === 'success' && visibleLaunches.length > 0 && (
        <div className="launches__grid">
          {visibleLaunches.map((launch, index) => (
            <LaunchCard key={launch.id} launch={launch} index={index} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Launches
