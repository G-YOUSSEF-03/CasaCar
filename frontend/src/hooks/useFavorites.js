import { useContext } from 'react'
import FavoriteStateContext from '../context/favoriteStateContext'

function useFavorites() {
  const context = useContext(FavoriteStateContext)

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }

  return context
}

export default useFavorites
