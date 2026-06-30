import axios from 'axios'

// Falls back to NASA's shared DEMO_KEY, which is heavily rate-limited
// (~30 requests/hour shared by everyone). Get your own free key in
// seconds at https://api.nasa.gov and put it in a .env file as
// VITE_NASA_API_KEY=your_key_here for reliable use.
const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY'

const nasaClient = axios.create({
  baseURL: 'https://api.nasa.gov/planetary',
  timeout: 15000,
})

const launchClient = axios.create({
  baseURL: 'https://ll.thespacedevs.com/2.2.0',
  timeout: 15000,
})

const RETRYABLE_STATUS = new Set([429, 502, 503, 504])

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Retries a request a couple of times with a short backoff when the failure
 * looks transient (rate limit or server hiccup) rather than a real client error.
 */
async function withRetry(requestFn, attempts = 3) {
  let lastError
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      return await requestFn()
    } catch (error) {
      lastError = error
      const status = error?.response?.status
      const isRetryable = !status || RETRYABLE_STATUS.has(status)
      const isLastAttempt = attempt === attempts - 1
      if (!isRetryable || isLastAttempt) throw error
      await wait(500 * 2 ** attempt) // 500ms, 1s, 2s...
    }
  }
  throw lastError
}

/**
 * Fetch a single Astronomy Picture of the Day.
 * If no date is given, NASA returns today's picture.
 */
export async function fetchApod(date) {
  const { data } = await withRetry(() =>
    nasaClient.get('/apod', {
      params: { api_key: NASA_API_KEY, date, thumbs: true },
    }),
  )
  return data
}

/**
 * Fetch a range of Astronomy Pictures of the Day between two dates (inclusive).
 */
export async function fetchApodRange(startDate, endDate) {
  const { data } = await withRetry(() =>
    nasaClient.get('/apod', {
      params: { api_key: NASA_API_KEY, start_date: startDate, end_date: endDate, thumbs: true },
    }),
  )
  // The API returns newest-last; show newest first.
  return [...data].reverse()
}

/**
 * Fetch a list of upcoming rocket launches.
 */
export async function fetchUpcomingLaunches(limit = 12) {
  const { data } = await withRetry(() =>
    launchClient.get('/launch/upcoming', {
      params: { limit, mode: 'normal' },
    }),
  )
  return data.results
}
