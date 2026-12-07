import { useCallback, useEffect, useMemo, useState } from 'react'
import { favoritesApi, getApiError } from '../services/api'
import { getToken } from '../services/authService'
import { normalizeFavoriteCar } from '../services/normalizers'
import FavoriteStateContext from './favoriteStateContext'

function getCarId(carOrId) {
  return String(typeof carOrId === 'object' ? carOrId.id : carOrId)
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [updatingIds, setUpdatingIds] = useState([])

  const favoriteIds = useMemo(
    () => new Set(favorites.map((car) => String(car.id))),
    [favorites],
  )

  const loadFavorites = useCallback(async () => {
    if (!getToken()) {
      setFavorites([])
      setLoading(false)
      setError('')
      return []
    }

    setLoading(true)
    setError('')

    try {
      const items = await favoritesApi.list()
      const normalized = (Array.isArray(items) ? items : []).map((favorite) =>
        normalizeFavoriteCar(favorite),
      )

      setFavorites(normalized)
      return normalized
    } catch (fetchError) {
      setError(getApiError(fetchError))
      setFavorites([])
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  const setUpdating = useCallback((carId, isUpdating) => {
    setUpdatingIds((current) => {
      if (isUpdating) {
        return current.includes(carId) ? current : [...current, carId]
      }

      return current.filter((id) => id !== carId)
    })
  }, [])

  const addFavorite = useCallback(
    async (car) => {
      const carId = getCarId(car)
      const previousFavorites = favorites

      setError('')

      if (!getToken()) {
        setError('Connectez-vous pour gérer vos favoris.')
        return
      }

      setUpdating(carId, true)
      setFavorites((current) =>
        current.some((favorite) => String(favorite.id) === carId)
          ? current
          : [...current, car],
      )

      try {
        await favoritesApi.add(carId)
        await loadFavorites()
      } catch (addError) {
        setFavorites(previousFavorites)
        setError(getApiError(addError))
      } finally {
        setUpdating(carId, false)
      }
    },
    [favorites, loadFavorites, setUpdating],
  )

  const removeFavorite = useCallback(
    async (carOrId) => {
      const carId = getCarId(carOrId)
      const previousFavorites = favorites

      setError('')

      if (!getToken()) {
        setError('Connectez-vous pour gérer vos favoris.')
        return
      }

      setUpdating(carId, true)
      setFavorites((current) => current.filter((car) => String(car.id) !== carId))

      try {
        await favoritesApi.remove(carId)
      } catch (removeError) {
        setFavorites(previousFavorites)
        setError(getApiError(removeError))
      } finally {
        setUpdating(carId, false)
      }
    },
    [favorites, setUpdating],
  )

  const toggleFavorite = useCallback(
    async (car) => {
      const carId = getCarId(car)

      if (favoriteIds.has(carId)) {
        await removeFavorite(carId)
      } else {
        await addFavorite(car)
      }
    },
    [addFavorite, favoriteIds, removeFavorite],
  )

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      loadFavorites()
    }, 0)

    return () => window.clearTimeout(timeoutId)
  }, [loadFavorites])

  const value = useMemo(
    () => ({
      favorites,
      favoriteIds,
      loading,
      error,
      updatingIds,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      loadFavorites,
      isFavorite: (carId) => favoriteIds.has(String(carId)),
      isUpdating: (carId) => updatingIds.includes(String(carId)),
    }),
    [
      addFavorite,
      error,
      favoriteIds,
      favorites,
      loadFavorites,
      loading,
      removeFavorite,
      toggleFavorite,
      updatingIds,
    ],
  )

  return <FavoriteStateContext.Provider value={value}>{children}</FavoriteStateContext.Provider>
}
