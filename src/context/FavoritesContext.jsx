import { createContext, useState, useEffect, useMemo, useCallback } from 'react'

const STORAGE_KEY = 'space-explorer-favorites'

export const FavoritesContext = createContext(null)

function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavorites)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const isFavorite = useCallback(
    (date) => favorites.some((item) => item.date === date),
    [favorites],
  )

  const addFavorite = useCallback((item) => {
    setFavorites((prev) => (prev.some((f) => f.date === item.date) ? prev : [...prev, item]))
  }, [])

  const removeFavorite = useCallback((date) => {
    setFavorites((prev) => prev.filter((item) => item.date !== date))
  }, [])

  const toggleFavorite = useCallback(
    (item) => {
      if (isFavorite(item.date)) {
        removeFavorite(item.date)
      } else {
        addFavorite(item)
      }
    },
    [isFavorite, addFavorite, removeFavorite],
  )

  const clearFavorites = useCallback(() => setFavorites([]), [])

  const value = useMemo(
    () => ({ favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite, clearFavorites }),
    [favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite, clearFavorites],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
