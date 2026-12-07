import { useMemo, useState } from 'react'
import VehicleFilters from '../../components/admin/vehicles/VehicleFilters'
import VehicleTable from '../../components/admin/vehicles/VehicleTable'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

const itemsPerPage = 10
const vehicleFetchLimit = 1000
const emptyFilters = {
  category: '',
  status: '',
  transmission: '',
  fuel: '',
}

function matchesSearch(vehicle, search) {
  if (!search.trim()) return true

  const query = search.trim().toLowerCase()
  return [
    vehicle.name,
    vehicle.brand,
    vehicle.model,
    vehicle.year,
    vehicle.category,
    vehicle.fuel,
    vehicle.transmission,
    vehicle.status,
  ]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(query))
}

function matchesFilters(vehicle, filters) {
  return Object.entries(filters).every(([key, value]) => {
    if (!value) return true

    return String(vehicle[key] || '').toLowerCase() === String(value).toLowerCase()
  })
}

function uniqueOptions(vehicles, key) {
  return [...new Set(vehicles.map((vehicle) => vehicle[key]).filter(Boolean))]
    .sort((a, b) => String(a).localeCompare(String(b), 'fr'))
}

function fetchVehiclesForAdminPage() {
  return adminApi.vehiclesPage({ page: 1, per_page: vehicleFetchLimit }).then((result) => result.data)
}

function VehiclesPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState(emptyFilters)
  const { data: vehicles, loading, error } = useApiResource(fetchVehiclesForAdminPage)
  const filterOptions = useMemo(
    () => ({
      category: uniqueOptions(vehicles, 'category'),
      status: uniqueOptions(vehicles, 'status'),
      transmission: uniqueOptions(vehicles, 'transmission'),
      fuel: uniqueOptions(vehicles, 'fuel'),
    }),
    [vehicles],
  )
  const filteredVehicles = useMemo(
    () => vehicles.filter((vehicle) => matchesSearch(vehicle, search) && matchesFilters(vehicle, filters)),
    [vehicles, search, filters],
  )
  const total = filteredVehicles.length
  const totalPages = Math.max(1, Math.ceil(total / itemsPerPage))
  const visibleVehicles = filteredVehicles.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
  const from = total ? (currentPage - 1) * itemsPerPage + 1 : 0
  const to = total ? Math.min(from + visibleVehicles.length - 1, total) : 0

  function handleSearchChange(value) {
    setSearch(value)
    setCurrentPage(1)
  }

  function handleFilterChange(key, value) {
    setFilters((current) => ({ ...current, [key]: value }))
    setCurrentPage(1)
  }

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex min-w-0 flex-col gap-4">
        <div>
          <h1 className="text-[26px] font-black leading-tight tracking-normal text-[#05070a]">
            Véhicules
          </h1>
          <p className="mt-[9px] text-[14px] font-medium leading-6 text-[#334155]">
            Gérez votre flotte de véhicules, ajoutez, modifiez ou supprimez des véhicules.
          </p>
        </div>
      </header>

      <VehicleFilters
        search={search}
        filters={filters}
        filterOptions={filterOptions}
        onSearchChange={handleSearchChange}
        onFilterChange={handleFilterChange}
      />
      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}
      <VehicleTable
        vehicles={loading ? [] : visibleVehicles}
        loading={loading}
        total={total}
        currentPage={currentPage}
        totalPages={totalPages}
        from={from}
        to={to}
        onPageChange={setCurrentPage}
      />
    </div>
  )
}

export default VehiclesPage
