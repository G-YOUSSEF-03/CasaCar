import { Briefcase, Heart, Settings2, Users } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { getCarImageUrl, PLACEHOLDER_CAR_IMAGE } from '../../../services/api'

function VehicleCard({ car, isFavorite = false, onToggleFavorite, favoriteLoading = false }) {
  const navigate = useNavigate()

  function handleReserveClick() {
    navigate(`/reservations/${car.id}`)
  }

  return (
    <article className="relative overflow-hidden rounded-[10px] border border-slate-200 bg-white shadow-[0_7px_22px_rgba(15,23,42,0.07)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,23,42,0.1)]">
      <button
        type="button"
        className="absolute right-5 top-4 z-10 rounded-full p-1 text-slate-700 transition hover:bg-red-50 hover:text-[#ff101c]"
        aria-label={
          isFavorite ? `Retirer ${car.name} des favoris` : `Ajouter ${car.name} aux favoris`
        }
        aria-pressed={isFavorite}
        disabled={favoriteLoading}
        onClick={() => onToggleFavorite?.(car)}
      >
        <Heart
          size={21}
          fill={isFavorite ? 'currentColor' : 'none'}
          strokeWidth={1.7}
          aria-hidden="true"
          className={isFavorite ? 'text-[#ff101c]' : undefined}
        />
      </button>

      <Link to={`/vehicles/${car.id}`} className="block">
        <div className="px-4 pt-4">
          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium leading-none text-slate-700">
            {car.category}
          </span>
        </div>

        <div className="flex h-[128px] items-center justify-center px-7 pt-1">
          <img
            src={getCarImageUrl(car)}
            alt={`${car.brand || ''} ${car.model || car.name || ''}`.trim()}
            className="max-h-full w-full object-contain"
            onError={(event) => {
              event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
            }}
          />
        </div>

        <div className="flex items-end justify-between gap-3 px-4 pb-3 pt-2">
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-extrabold leading-5 text-slate-950">
              {car.name}
            </h3>
            <p className="mt-1 text-[13px] font-medium leading-5 text-slate-600">
              {car.year} • {car.fuel} • {car.transmission}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[15px] font-extrabold leading-5 text-slate-950">{car.price}</p>
            <p className="text-[13px] font-medium leading-5 text-slate-700">/ jour</p>
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-slate-100 px-4 py-3 text-[11px] font-medium text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <Users size={14} strokeWidth={1.8} aria-hidden="true" />
            {car.seats}
          </span>
          <span className="inline-flex items-center justify-center gap-1.5">
            <Briefcase size={14} strokeWidth={1.8} aria-hidden="true" />
            {car.bags}
          </span>
          <span className="inline-flex items-center justify-end gap-1.5">
            <Settings2 size={14} strokeWidth={1.8} aria-hidden="true" />
            {car.transmission}
          </span>
        </div>
      </Link>
      <div className="border-t border-slate-100 px-4 pb-4 pt-3">
        <button
          type="button"
          onClick={handleReserveClick}
          className="inline-flex h-10 w-full items-center justify-center rounded-[7px] bg-[#ff101c] px-4 text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.2)] transition hover:bg-[#df0611]"
        >
          Réserver
        </button>
      </div>
    </article>
  )
}

function HomeCarCard({ car, isFavorite = false, onToggleFavorite, favoriteLoading = false }) {
  return (
    <article className="relative overflow-hidden rounded-[10px] border border-slate-200 bg-white shadow-[0_7px_22px_rgba(15,23,42,0.08)]">
      <div className="flex items-start justify-between px-5 pt-4">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-700">
          {car.transmission}
        </span>
        <button
          type="button"
          className="-mr-1 rounded-full p-1 text-slate-700 transition hover:bg-red-50 hover:text-[#ff101c]"
          aria-label={
            isFavorite ? `Retirer ${car.name} des favoris` : `Ajouter ${car.name} aux favoris`
          }
          aria-pressed={isFavorite}
          disabled={favoriteLoading}
          onClick={() => onToggleFavorite?.(car)}
        >
          <Heart
            size={21}
            fill={isFavorite ? 'currentColor' : 'none'}
            strokeWidth={1.7}
            aria-hidden="true"
            className={isFavorite ? 'text-[#ff101c]' : undefined}
          />
        </button>
      </div>

      <div className="flex h-[138px] items-center justify-center px-5 pt-1">
        <img
          src={getCarImageUrl(car)}
          alt={`${car.brand || ''} ${car.model || car.name || ''}`.trim()}
          className="max-h-full w-full object-contain"
          onError={(event) => {
            event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
          }}
        />
      </div>

      <div className="flex items-end justify-between gap-3 px-5 pb-4 pt-3">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-extrabold leading-5 text-slate-950">
            {car.name}
          </h3>
          <p className="mt-1 text-[13px] font-medium leading-5 text-slate-600">
            {car.year} • {car.fuel} • {car.seats}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[15px] font-extrabold leading-5 text-slate-950">{car.price}</p>
          <p className="text-[13px] font-medium leading-5 text-slate-700">/ jour</p>
        </div>
      </div>
    </article>
  )
}

function CarCard({ car, variant = 'home', isFavorite, onToggleFavorite, favoriteLoading }) {
  if (variant === 'vehicle') {
    return (
      <VehicleCard
        car={car}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        favoriteLoading={favoriteLoading}
      />
    )
  }

  return (
    <HomeCarCard
      car={car}
      isFavorite={isFavorite}
      onToggleFavorite={onToggleFavorite}
      favoriteLoading={favoriteLoading}
    />
  )
}

export default CarCard
