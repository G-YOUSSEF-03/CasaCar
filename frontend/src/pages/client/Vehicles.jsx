import {
  Car,
  CarFront,
  ChevronDown,
  Diamond,
  Search,
  SlidersHorizontal,
  Truck,
  Zap,
} from 'lucide-react'
import { useCallback, useState } from 'react'
import CarCard from '../../components/client/cars/CarCard'
import useApiResource from '../../hooks/useApiResource'
import useFavorites from '../../hooks/useFavorites'
import { carsApi } from '../../services/api'
import { normalizeCar } from '../../services/normalizers'

const categories = [
  { label: 'Tous', icon: Car },
  { label: 'Citadines', icon: CarFront },
  { label: 'SUV', icon: CarFront },
  { label: 'Berlines', icon: Car },
  { label: 'Luxe', icon: Diamond },
  { label: 'Utilitaires', icon: Truck },
  { label: 'Electriques', icon: Zap },
]

const pageSize = 12
const fetchPageSize = 100
const initialVehiclesData = {
  vehicles: [],
}

function normalizeText(value) {
  return String(value || '').trim().toLowerCase()
}

function getCategoryMatch(car, selectedCategory) {
  if (selectedCategory === 'Tous') {
    return true
  }

  const category = normalizeText(car.category)
  const fuel = normalizeText(car.fuel)
  const selected = normalizeText(selectedCategory)

  if (selected === 'electriques') {
    return fuel.includes('electrique') || fuel.includes('electric') || category.includes('electrique')
  }

  return category.includes(selected.replace(/s$/, ''))
}

function sortVehicles(vehicles, sortBy) {
  if (sortBy === 'Prix croissant') {
    return [...vehicles].sort((a, b) => a.pricePerDay - b.pricePerDay)
  }

  if (sortBy === 'Prix decroissant') {
    return [...vehicles].sort((a, b) => b.pricePerDay - a.pricePerDay)
  }

  return vehicles
}

function Vehicles() {
  const [page, setPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [sortBy, setSortBy] = useState('Popularite')
  const { isFavorite, isUpdating, toggleFavorite, error: favoritesError } = useFavorites()
  const loadVehicles = useCallback(async () => {
    let currentPage = 1
    const vehicles = []

    while (true) {
      const result = await carsApi.listPaginated({ page: currentPage, per_page: fetchPageSize })
      vehicles.push(...result.data.map((car) => normalizeCar(car)))

      if (currentPage >= (result.meta.lastPage || 1)) {
        break
      }

      currentPage += 1
    }

    return {
      vehicles,
    }
  }, [])
  const { data, loading, error } = useApiResource(loadVehicles, initialVehiclesData)
  const vehicles = data.vehicles
  const normalizedSearch = normalizeText(searchTerm)
  const filteredVehicles = sortVehicles(
    vehicles.filter((car) => {
      const matchesSearch = normalizedSearch
        ? [car.name, car.brand, car.model, car.category, car.fuel, car.transmission]
            .some((value) => normalizeText(value).includes(normalizedSearch))
        : true

      return matchesSearch && getCategoryMatch(car, selectedCategory)
    }),
    sortBy,
  )
  const total = filteredVehicles.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const showPagination = totalPages > 1
  const pageStart = (page - 1) * pageSize
  const paginatedVehicles = filteredVehicles.slice(pageStart, pageStart + pageSize)

  return (
    <div className="relative left-1/2 -mb-10 -mt-10 w-screen -translate-x-1/2 overflow-x-hidden bg-white pb-10 text-slate-950">
      <div className="mx-auto w-full max-w-[1414px] px-5 py-7 sm:px-8 lg:px-10">
        <section className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-[32px] font-black leading-tight tracking-normal text-slate-950">
              Nos vehicules
            </h1>
            <p className="mt-2 max-w-[390px] text-[15px] font-medium leading-6 text-slate-700">
              Decouvrez notre large selection de vehicules
              <br />
              et trouvez celui qui vous convient.
            </p>
          </div>

          <div className="flex w-full flex-col gap-4 sm:flex-row lg:w-auto">
            <label className="relative block w-full lg:w-[444px]">
              <Search
                size={20}
                strokeWidth={1.9}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-700"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Rechercher un vehicule, une marque..."
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value)
                  setPage(1)
                }}
                className="h-[46px] w-full rounded-md border border-slate-300 bg-white pl-12 pr-4 text-[14px] font-medium text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
              />
            </label>

            <button
              type="button"
              className="inline-flex h-[46px] shrink-0 items-center justify-center gap-3 rounded-md border border-slate-300 bg-white px-6 text-[14px] font-extrabold text-slate-950 transition hover:border-red-200 hover:text-[#ff101c]"
            >
              <SlidersHorizontal size={18} strokeWidth={2} aria-hidden="true" />
              Filtres
            </button>
          </div>
        </section>

        <section className="mt-5 overflow-x-auto pb-1">
          <div className="flex min-w-max gap-4 xl:min-w-0">
            {categories.map(({ label, icon: Icon }) => {
              const active = selectedCategory === label

              return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setSelectedCategory(label)
                  setPage(1)
                }}
                className={`flex h-[78px] min-w-[162px] flex-1 flex-col items-center justify-center gap-2 rounded-[8px] border bg-white text-[13px] font-extrabold shadow-[0_5px_18px_rgba(15,23,42,0.04)] transition hover:border-red-200 ${
                  active ? 'border-[#ff2b35] text-[#ff101c]' : 'border-slate-200 text-slate-950'
                }`}
                aria-pressed={active ? 'true' : 'false'}
              >
                <Icon size={25} strokeWidth={1.9} aria-hidden="true" />
                {label}
              </button>
              )
            })}
          </div>
        </section>

        <section className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] font-medium text-slate-700">
            {loading ? 'Chargement des vehicules...' : `${total} véhicules trouvés`}
          </p>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-[14px] font-medium text-slate-700">Trier par :</span>
            <label className="relative">
              <select
                className="h-10 w-[168px] appearance-none rounded-md border border-slate-300 bg-white pl-3 pr-10 text-[14px] font-medium text-slate-950 outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value)
                  setPage(1)
                }}
              >
                <option>Popularite</option>
                <option>Prix croissant</option>
                <option>Prix decroissant</option>
              </select>
              <ChevronDown
                size={18}
                strokeWidth={2}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-950"
                aria-hidden="true"
              />
            </label>
          </div>
        </section>

        <section className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {!loading && error ? <p className="text-[14px] font-medium text-[#ff101c]">{error}</p> : null}
          {!loading && !error && favoritesError ? (
            <p className="text-[14px] font-medium text-[#ff101c]">{favoritesError}</p>
          ) : null}
          {!loading && !error && total === 0 ? (
            <p className="col-span-full py-8 text-center text-[14px] font-medium text-slate-600">
              Aucun vehicule disponible pour le moment.
            </p>
          ) : null}
          {!loading && !error
            ? paginatedVehicles.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  variant="vehicle"
                  isFavorite={isFavorite(car.id)}
                  favoriteLoading={isUpdating(car.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))
            : null}
        </section>

        {showPagination ? (
          <nav className="mt-7 flex items-center justify-center gap-1.5" aria-label="Pagination">
            <button
              type="button"
              onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
              className="h-9 rounded-md border border-slate-200 bg-white px-3 text-[14px] font-bold text-slate-950 transition hover:border-red-200 hover:text-[#ff101c] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-slate-200 disabled:hover:text-slate-950"
              disabled={page === 1}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`grid h-9 w-9 place-items-center rounded-md border bg-white text-[14px] font-bold transition ${
                  pageNumber === page
                    ? 'border-[#ff2b35] text-[#ff101c]'
                    : 'border-slate-200 text-slate-950 hover:border-red-200 hover:text-[#ff101c]'
                }`}
                aria-current={pageNumber === page ? 'page' : undefined}
                disabled={pageNumber === page}
              >
                {pageNumber}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPage((currentPage) => Math.min(totalPages, currentPage + 1))}
              className="h-9 rounded-md border border-slate-200 bg-white px-3 text-[14px] font-bold text-slate-950 transition hover:border-red-200 hover:text-[#ff101c] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-slate-200 disabled:hover:text-slate-950"
              disabled={page === totalPages}
            >
              Next
            </button>
          </nav>
        ) : null}
      </div>
    </div>
  )
}

export default Vehicles
