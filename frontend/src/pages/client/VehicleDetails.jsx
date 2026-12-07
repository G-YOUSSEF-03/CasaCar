import {
  ArrowLeft,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  DoorOpen,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Share2,
  Star,
  Users,
  Zap,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useFavorites from '../../hooks/useFavorites'
import api, { API_ASSET_URL, getApiError, PLACEHOLDER_CAR_IMAGE } from '../../services/api'

const featureIcons = {
  seats: Users,
  bags: Briefcase,
  consumption: Gauge,
  fuel: Fuel,
  doors: DoorOpen,
  power: Zap,
  year: CalendarDays,
}

function SpecCard({ icon: Icon, label, value }) {
  return (
    <div className="flex min-h-[86px] items-center gap-3 rounded-[8px] border border-slate-200 bg-white px-4 shadow-[0_6px_18px_rgba(15,23,42,0.04)]">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-red-50 text-[#ff101c]">
        <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[12px] font-semibold text-slate-500">{label}</span>
        <span className="mt-0.5 block truncate text-[15px] font-extrabold text-slate-950">
          {value}
        </span>
      </span>
    </div>
  )
}

function firstValue(...values) {
  return values.find((item) => item !== undefined && item !== null && item !== '') ?? ''
}

function text(input) {
  const resolved = firstValue(input?.name, input?.title, input?.label, input)
  return typeof resolved === 'object' ? '' : String(resolved || '')
}

function money(input) {
  const amount = firstValue(input)
  return amount === '' ? '' : `${Number(amount).toLocaleString('fr-FR')} DH`
}

function carImageUrl(car = {}) {
  const image = firstValue(car.image_url, car.image)

  if (!image) return null

  if (/^(https?:|data:|blob:|\/assets\/|\/src\/)/i.test(String(image))) return image

  const cleanPath = String(image).replace(/^\/+/, '')
  return cleanPath.startsWith('storage/')
    ? `${API_ASSET_URL}/${cleanPath}`
    : `${API_ASSET_URL}/storage/${cleanPath}`
}

function numberValue(...values) {
  const resolved = firstValue(...values)
  const numeric = Number(resolved)

  return Number.isFinite(numeric) ? numeric : 0
}

function getUserReview(car) {
  if (!car) return null

  const directReview = firstValue(car.user_review, car.my_review, car.current_user_review)

  if (directReview) {
    return directReview
  }

  if (Array.isArray(car.reviews)) {
    return car.reviews.find((review) => review?.is_current_user || review?.is_mine || review?.user_review) || null
  }

  return null
}

function getSelectedRating(car) {
  const directUserRating = firstValue(car?.user_rating, car?.my_rating, car?.current_user_rating)

  if (directUserRating !== '') {
    return numberValue(directUserRating?.rating, directUserRating?.note, directUserRating)
  }

  const userReview = getUserReview(car)
  return numberValue(userReview?.rating, userReview?.note)
}

function getAverageRating(car) {
  return numberValue(car?.average_rating, car?.rating)
}

async function fetchCarById(id) {
  const response = await api.get(`/cars/${id}`)
  return response.data?.data || response.data
}

function VehicleDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isFavorite, isUpdating, toggleFavorite, error: favoritesError } = useFavorites()
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reviewSaving, setReviewSaving] = useState(false)
  const [reviewError, setReviewError] = useState('')
  const [reservationError, setReservationError] = useState('')
  const [selectedRating, setSelectedRating] = useState(0)

  useEffect(() => {
    let active = true

    async function loadCar() {
      try {
        const carData = await fetchCarById(id)

        if (active) {
          setCar(carData || null)
          setSelectedRating(getSelectedRating(carData))
          setError('')
        }
      } catch (fetchError) {
        if (active) {
          setCar(null)
          setSelectedRating(0)
          setError(getApiError(fetchError))
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadCar()

    return () => {
      active = false
    }
  }, [id])

  async function handleRatingClick(nextRating) {
    if (!car?.id || reviewSaving) return

    const previousRating = selectedRating
    setReviewSaving(true)
    setReviewError('')

    try {
      if (nextRating === selectedRating) {
        await api.delete(`/reviews/${car.id}`)
        setSelectedRating(0)
      } else {
        await api.post('/reviews', {
          car_id: car.id,
          rating: nextRating,
          comment: '',
        })
        setSelectedRating(nextRating)
      }

      const carData = await fetchCarById(id)
      setCar(carData || null)
      setSelectedRating(getSelectedRating(carData))
    } catch (submitError) {
      setSelectedRating(previousRating)
      setReviewError(getApiError(submitError))
    } finally {
      setReviewSaving(false)
    }
  }

  function handleReservationClick() {
    const agencyId = firstValue(car.agency_id, car.agency?.id)

    setReservationError('')

    if (!car.id) {
      setReservationError('Véhicule introuvable.')
      return
    }

    if (!agencyId) {
      setReservationError("Agence du véhicule introuvable.")
      return
    }

    navigate(`/reservations/${car.id}`, {
      state: {
        car_id: car.id,
        pickup_agency_id: agencyId,
        return_agency_id: agencyId,
      },
    })
  }

  if (loading || error || !car) {
    return (
      <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-white pb-10 text-slate-950">
        <div className="mx-auto w-full max-w-[1414px] px-4 py-6 sm:px-8 lg:px-10">
          <Link
            to="/vehicles"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-slate-700 transition hover:text-[#ff101c]"
          >
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            Retour aux véhicules
          </Link>
          <p className={`mt-5 text-[14px] font-medium ${error ? 'text-[#ff101c]' : 'text-slate-600'}`}>
            {loading ? 'Chargement du véhicule...' : 'Véhicule introuvable'}
          </p>
        </div>
      </div>
    )
  }

  const title = [car.brand, car.model].filter(Boolean).join(' ')
  const category = text(firstValue(car.category?.name, car.category_name, car.category))
  const price = money(car.price_per_day)
  const fuel = text(firstValue(car.fuel, car.carburant, car.fuel_type))
  const transmission = text(car.transmission)
  const mainImage = carImageUrl(car)
  const agencyName = text(car.agency?.name)
  const agencyAddress = text(car.agency?.address)
  const agencyCity = text(car.agency?.city)
  const status = text(car.status)
  const averageRating = getAverageRating(car)
  const averageRatingText = averageRating ? `${Number(averageRating).toFixed(2).replace(/\.?0+$/, '')}/5` : ''
  const hasLocation = Boolean(agencyName || agencyAddress || agencyCity)
  const specs = [
    ['year', 'Année', text(car.year)],
    ['seats', 'Places', text(car.seats)],
    ['bags', 'Bagages', text(firstValue(car.luggage, car.bags, car.bagages))],
    ['consumption', 'Consommation', text(car.consumption)],
    ['fuel', 'Carburant', fuel],
    ['doors', 'Portes', text(car.doors)],
    ['power', 'Puissance', text(car.power)],
  ].filter(([, , value]) => value)
  const detailsIsFavorite = isFavorite(car.id)
  const locationItems = [
    { label: 'Agence', value: agencyName },
    { label: 'Adresse', value: agencyAddress },
    { label: 'Ville', value: agencyCity },
  ].filter((item) => item.value)

  return (
    <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-white pb-10 text-slate-950">
      <div className="mx-auto w-full max-w-[1414px] px-4 py-6 sm:px-8 lg:px-10">
        <Link
          to="/vehicles"
          className="inline-flex items-center gap-2 text-[14px] font-bold text-slate-700 transition hover:text-[#ff101c]"
        >
          <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          Retour aux véhicules
        </Link>

        <section className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_392px]">
          <div className="min-w-0">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  {category ? (
                    <span className="rounded-full bg-red-50 px-3 py-1 text-[12px] font-extrabold text-[#ff101c]">
                      {category}
                    </span>
                  ) : null}
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-slate-700">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const filled = star <= selectedRating

                      return (
                        <button
                          key={star}
                          type="button"
                          className="grid h-6 w-6 place-items-center rounded-full transition hover:bg-amber-50"
                          aria-label={`Noter ${star} sur 5`}
                          disabled={reviewSaving}
                          onClick={() => handleRatingClick(star)}
                        >
                          <Star
                            size={18}
                            className={filled ? 'fill-[#ffb703] text-[#ffb703]' : 'text-slate-300'}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </button>
                      )
                    })}
                    {averageRatingText ? <span className="font-black text-slate-700">{averageRatingText}</span> : null}
                  </span>
                </div>
                {reviewError ? <p className="mt-2 text-[13px] font-semibold text-[#ff101c]">{reviewError}</p> : null}
                {title ? (
                  <h1 className="mt-3 text-[32px] font-black leading-tight text-slate-950 sm:text-[40px]">
                    {title}
                  </h1>
                ) : null}
                {car.description ? (
                  <p className="mt-2 max-w-2xl text-[15px] font-medium leading-6 text-slate-600">
                    {car.description}
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-red-200 hover:text-[#ff101c]"
                  aria-label="Partager le véhicule"
                >
                  <Share2 size={19} strokeWidth={1.9} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-red-200 hover:text-[#ff101c]"
                  aria-label={detailsIsFavorite ? 'Retirer le véhicule des favoris' : 'Ajouter le véhicule aux favoris'}
                  aria-pressed={detailsIsFavorite}
                  disabled={isUpdating(car.id)}
                  onClick={() => toggleFavorite({ ...car, id: car.id, name: title, price, image: mainImage })}
                >
                  <Heart
                    size={20}
                    fill={detailsIsFavorite ? 'currentColor' : 'none'}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={detailsIsFavorite ? 'text-[#ff101c]' : undefined}
                  />
                </button>
              </div>
            </div>

            {favoritesError ? <p className="mt-3 text-[14px] font-medium text-[#ff101c]">{favoritesError}</p> : null}

            <div className="mt-6 overflow-hidden rounded-[10px] border border-slate-200 bg-slate-100">
              <img
                src={mainImage || PLACEHOLDER_CAR_IMAGE}
                alt={title}
                className="block aspect-[16/9] w-full object-contain bg-white"
                onError={(event) => {
                  event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
                }}
              />
            </div>

            {specs.length ? (
            <section className="mt-7">
              <h2 className="text-[22px] font-black leading-tight text-slate-950">Caractéristiques</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {specs.map(([key, label, value]) => (
                  <SpecCard key={key} icon={featureIcons[key]} label={label} value={value} />
                ))}
              </div>
            </section>
            ) : null}

            {hasLocation ? (
            <section className="mt-7 rounded-[10px] border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h2 className="text-[22px] font-black leading-tight text-slate-950">Informations de localisation</h2>
                </div>
                {status ? <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[12px] font-extrabold text-emerald-700">
                  <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
                  {status}
                </span> : null}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_285px]">
                <div className="grid gap-3 sm:grid-cols-3">
                  {locationItems.map((item) => (
                    <div key={item.label} className="rounded-[8px] bg-slate-50 p-4">
                      <p className="text-[12px] font-bold uppercase text-slate-500">{item.label}</p>
                      <p className="mt-2 text-[14px] font-extrabold leading-5 text-slate-950">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex min-h-[150px] items-center gap-3 rounded-[8px] border border-slate-200 bg-[linear-gradient(135deg,#f8fafc_0%,#eef2f7_100%)] p-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#ff101c] shadow-[0_6px_18px_rgba(15,23,42,0.08)]">
                    <MapPin size={23} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    {agencyCity ? <p className="text-[15px] font-black text-slate-950">{agencyCity}</p> : null}
                    {(agencyAddress || agencyName) ? (
                      <p className="mt-1 text-[13px] font-medium leading-5 text-slate-600">
                        {agencyAddress || agencyName}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </section>
            ) : null}
          </div>

          <aside className="min-w-0">
            <div className="rounded-[10px] border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)] lg:sticky lg:top-6">
              <div className="flex items-end justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[13px] font-bold text-slate-500">À partir de</p>
                  {price ? <p className="mt-1 text-[32px] font-black leading-none text-slate-950">{price}</p> : null}
                  {price ? <p className="mt-1 text-[13px] font-medium text-slate-600">par jour</p> : null}
                </div>
                {transmission ? <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-extrabold text-slate-700">
                  {transmission}
                </span> : null}
              </div>

              {price ? <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center justify-between gap-3 text-[14px]">
                  <span className="font-medium text-slate-600">Prix journalier</span>
                  <span className="font-extrabold text-slate-950">{price}</span>
                </div>
              </div> : null}

              {reservationError ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{reservationError}</p> : null}

              <button
                type="button"
                className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#ff101c] px-5 text-[15px] font-black text-white shadow-[0_10px_22px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611]"
                onClick={handleReservationClick}
              >
                Réserver maintenant
              </button>
            </div>
          </aside>
        </section>
      </div>
    </div>
  )
}

export default VehicleDetails
