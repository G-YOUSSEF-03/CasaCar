import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import ReservationsFilters from '../../components/admin/reservations/ReservationsFilters'
import ReservationsTable from '../../components/admin/reservations/ReservationsTable'
import ReservationsTabs from '../../components/admin/reservations/ReservationsTabs'
import useApiResource from '../../hooks/useApiResource'
import { adminApi } from '../../services/adminApi'

function buildReservationTabs(reservations) {
  const counts = reservations.reduce((items, reservation) => {
    items[reservation.status] = (items[reservation.status] || 0) + 1
    return items
  }, {})

  return [
    { label: 'Toutes', count: reservations.length },
    ...Object.entries(counts).map(([label, count]) => ({ label, count })),
  ]
}

function ReservationsPage() {
  const { data: reservations, loading, error } = useApiResource(adminApi.reservations)
  const tabs = buildReservationTabs(reservations)

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Toutes les réservations
          </h1>
          <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
            Gérez et consultez toutes les réservations effectuées par vos clients.
          </p>
        </div>

        <Link
          to="/admin/reservations/create"
          className="inline-flex h-[39px] shrink-0 items-center justify-center gap-[10px] rounded-[5px] bg-[#ff101c] px-[21px] text-[12px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] sm:mt-[3px]"
        >
          <Plus size={17} strokeWidth={2.3} aria-hidden="true" />
          Nouvelle réservation
        </Link>
      </header>

      <ReservationsFilters />
      {error ? <p className="mt-4 text-[13px] font-semibold text-[#ff101c]">{error}</p> : null}

      <section className="mt-[20px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
        <ReservationsTabs tabs={tabs} />
        <ReservationsTable reservations={loading ? [] : reservations} loading={loading} total={reservations.length} />
      </section>
    </div>
  )
}

export default ReservationsPage
