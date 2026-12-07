import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Heart,
  Trash2,
  Users,
} from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import useFavorites from '../../hooks/useFavorites'
import { getCarImageUrl, PLACEHOLDER_CAR_IMAGE } from '../../services/api'
import { getToken } from '../../services/authService'

function FavoriteCard({ car, onRemove, favoriteLoading = false }) {
  const price = String(car.price).replace(/\s*DH\b/i, '')

  return (
    <article className="relative flex min-h-[340px] flex-col rounded-2xl border border-[#E5E7EB] bg-white px-[18px] pb-3.5 pt-[17px] shadow-[0_8px_26px_rgba(5,7,10,0.04)] transition duration-200 hover:shadow-[0_14px_34px_rgba(5,7,10,0.09)]">
      <button
        type="button"
        className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white text-[#E60012] shadow-[0_3px_12px_rgba(5,7,10,0.12)] transition hover:scale-105"
        aria-label={`Retirer ${car.name} des favoris`}
        disabled={favoriteLoading}
        onClick={() => onRemove(car)}
      >
        <Heart size={22} fill="currentColor" strokeWidth={1.7} aria-hidden="true" />
      </button>

      <div className="flex h-[150px] items-center justify-center px-7 pt-2">
        <img
          src={getCarImageUrl(car)}
          alt={`${car.brand || ''} ${car.model || car.name || ''}`.trim()}
          className="max-h-full w-full max-w-[350px] object-contain"
          onError={(event) => {
            event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
          }}
        />
      </div>

      <span className="mt-1 inline-flex w-fit items-center rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1 text-[12px] font-semibold leading-none text-[#374151]">
        {car.transmission}
      </span>

      <h2 className="mt-3 text-[17px] font-black leading-6 text-[#05070A]">{car.name}</h2>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px] font-medium text-[#374151]">
        <span className="inline-flex items-center gap-2">
          <CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" />
          {car.year}
        </span>
        <span className="inline-flex items-center gap-2">
          <Fuel size={15} strokeWidth={1.8} aria-hidden="true" />
          {car.fuel}
        </span>
        <span className="inline-flex items-center gap-2">
          <Users size={15} strokeWidth={1.8} aria-hidden="true" />
          {car.seats}
        </span>
      </div>

      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <p className="whitespace-nowrap text-[15px] font-extrabold text-[#05070A]">
          <span className="text-[25px] leading-none text-[#E60012]">{price}</span>{' '}
          <span className="text-[16px] text-[#E60012]">DH</span> / jour
        </p>

        <Link
          to={`/vehicles/${car.id}`}
          className="inline-flex h-[45px] min-w-[138px] items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-extrabold text-[#05070A] shadow-[0_2px_8px_rgba(5,7,10,0.02)] transition hover:border-[#9CA3AF] hover:shadow-[0_6px_18px_rgba(5,7,10,0.08)]"
        >
          Voir les détails
        </Link>
      </div>
    </article>
  )
}

function Favorites() {
  const location = useLocation()
  const {
    favorites,
    loading,
    error,
    isUpdating,
    loadFavorites,
    removeFavorite,
  } = useFavorites()
  const token = getToken()
  const total = favorites.length

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  function clearFavorites() {
    favorites.forEach((car) => removeFavorite(car))
  }

  return (
    <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-[#F9FAFB] pb-12 text-[#05070A]">
      <div className="mx-auto w-full max-w-[1450px] px-5 pb-2 pt-12 sm:px-8 lg:px-10">
        <section className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <h1 className="text-[34px] font-black leading-tight tracking-normal text-[#05070A] sm:text-[36px]">
                Mes favoris
              </h1>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-red-50 text-[#E60012]">
                <Heart size={25} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-4 max-w-[620px] text-[15px] font-medium leading-6 text-[#374151]">
              Retrouvez ici tous les véhicules que vous avez ajoutés à vos favoris.
            </p>
          </div>

          <button
            type="button"
            className="inline-flex h-[50px] w-fit items-center justify-center gap-3 rounded-lg border border-[#E5E7EB] bg-white px-6 text-[14px] font-extrabold text-[#E60012] shadow-[0_4px_14px_rgba(5,7,10,0.05)] transition hover:border-red-200 hover:shadow-[0_8px_20px_rgba(5,7,10,0.08)]"
            disabled={loading || total === 0}
            onClick={clearFavorites}
          >
            <Trash2 size={18} strokeWidth={2.2} aria-hidden="true" />
            Vider la liste
          </button>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-x-[22px] gap-y-5 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            <p className="text-[14px] font-medium text-[#374151]">Chargement des favoris...</p>
          ) : null}
          {!loading && error ? (
            <div className="space-y-3">
              <p className="text-[14px] font-medium text-[#E60012]">{error}</p>
              <button
                type="button"
                className="inline-flex h-[42px] items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-extrabold text-[#05070A] transition hover:border-[#9CA3AF]"
                onClick={loadFavorites}
              >
                Réessayer
              </button>
            </div>
          ) : null}
          {!loading && !error && total === 0 ? (
            <p className="text-[14px] font-medium text-[#374151]">
              Aucun véhicule favori pour le moment.
            </p>
          ) : null}
          {!loading && !error
            ? favorites.map((car) => (
                <FavoriteCard
                  key={car.id}
                  car={car}
                  onRemove={removeFavorite}
                  favoriteLoading={isUpdating(car.id)}
                />
              ))
            : null}
        </section>

        <section className="mt-10 flex flex-col gap-5 text-[15px] font-medium text-[#374151] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Affichage de {total ? 1 : 0} à {total} sur {total} véhicules
          </p>

          <nav className="flex items-center gap-3" aria-label="Pagination">
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-md border border-[#E5E7EB] bg-white text-[#6B7280] transition hover:border-[#9CA3AF] hover:text-[#05070A]"
              aria-label="Page précédente"
            >
              <ChevronLeft size={17} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-md border border-[#E60012] bg-[#E60012] text-[14px] font-bold text-white shadow-[0_8px_18px_rgba(230,0,18,0.24)]"
              aria-current="page"
            >
              1
            </button>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-md border border-[#E5E7EB] bg-white text-[#6B7280] transition hover:border-[#9CA3AF] hover:text-[#05070A]"
              aria-label="Page suivante"
            >
              <ChevronRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>
          </nav>
        </section>
      </div>
    </div>
  )
}

export default Favorites
