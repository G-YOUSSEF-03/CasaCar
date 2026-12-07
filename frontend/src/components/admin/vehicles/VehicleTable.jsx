import { ArrowLeft, ArrowRight, Pencil, Trash2, ChevronsUpDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCarImageUrl, PLACEHOLDER_CAR_IMAGE } from '../../../services/api'

const categoryStyles = {
  Berline: 'bg-[#eaf2ff] text-[#2563eb]',
  SUV: 'bg-[#e8f9ee] text-[#00a63e]',
  Citadine: 'bg-[#f1e8ff] text-[#7c3aed]',
}

const statusStyles = {
  Disponible: 'bg-[#e8f9ee] text-[#00a63e]',
  Maintenance: 'bg-[#fff1df] text-[#f97316]',
}

const columns = [
  { label: 'Véhicule', className: 'min-w-[315px]' },
  { label: 'Catégorie', className: 'min-w-[140px]' },
  { label: 'Carburant', className: 'min-w-[140px]' },
  { label: 'Transmission', className: 'min-w-[160px]' },
  { label: 'Prix / jour', className: 'min-w-[130px]' },
  { label: 'Statut', className: 'min-w-[140px]' },
  { label: 'Actions', className: 'min-w-[108px] text-center' },
]

function VehicleTable({
  vehicles,
  loading = false,
  total = vehicles.length,
  currentPage = 1,
  totalPages = 1,
  from = 0,
  to = vehicles.length,
  onPageChange,
}) {
  const showPagination = totalPages > 1 && total > 0

  return (
    <>
      <section className="mt-[22px] overflow-hidden rounded-[8px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#e5e7eb]">
                {columns.map((column) => (
                  <th
                    key={column.label}
                    className={`h-[56px] px-[18px] text-[11px] font-black text-[#0f172a] ${column.className}`}
                  >
                    <span className={`inline-flex items-center gap-[8px] ${column.label === 'Actions' ? 'justify-center' : ''}`}>
                      {column.label}
                      {column.label !== 'Actions' ? (
                        <ChevronsUpDown size={13} strokeWidth={2.1} className="text-[#94a3b8]" />
                      ) : null}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                    Chargement...
                  </td>
                </tr>
              ) : vehicles.length ? vehicles.map((vehicle) => (
                <tr key={vehicle.id || vehicle.name} className="border-b border-[#e5e7eb] last:border-0">
                  <td className="px-[18px] py-[13px]">
                    <div className="flex min-w-0 items-center gap-[18px]">
                      <img
                        src={getCarImageUrl(vehicle)}
                        alt={`${vehicle.brand || ''} ${vehicle.model || vehicle.name || ''}`.trim()}
                        className="h-[70px] w-[110px] shrink-0 rounded-[7px] bg-slate-100 object-cover"
                        onError={(event) => {
                          event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
                        }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-black leading-5 text-[#0f172a]">
                          {vehicle.name}
                        </p>
                        <p className="mt-[3px] text-[13px] font-medium leading-5 text-[#475569]">
                          {vehicle.year}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-[18px] py-[13px]">
                    <span className={`rounded-[7px] px-[11px] py-[6px] text-[12px] font-semibold ${categoryStyles[vehicle.category] || categoryStyles.Berline}`}>
                      {vehicle.category}
                    </span>
                  </td>
                  <td className="px-[18px] py-[13px] text-[13px] font-medium text-[#334155]">
                    {vehicle.fuel}
                  </td>
                  <td className="px-[18px] py-[13px] text-[13px] font-medium text-[#334155]">
                    {vehicle.transmission}
                  </td>
                  <td className="px-[18px] py-[13px] text-[15px] font-black text-[#ff101c]">
                    {vehicle.price}
                  </td>
                  <td className="px-[18px] py-[13px]">
                    <span className={`rounded-[7px] px-[11px] py-[6px] text-[12px] font-semibold ${statusStyles[vehicle.status] || statusStyles.Disponible}`}>
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-[18px] py-[13px]">
                    <div className="flex items-center justify-center gap-[11px]">
                      <Link
                        to={`/admin/vehicles/edit/${vehicle.id || 1}`}
                        className="grid h-[38px] w-[40px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50"
                        aria-label={`Modifier ${vehicle.name}`}
                      >
                        <Pencil size={17} strokeWidth={2.1} aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        className="grid h-[38px] w-[40px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#ff101c] transition hover:border-red-200 hover:bg-red-50"
                        aria-label={`Supprimer ${vehicle.name}`}
                      >
                        <Trash2 size={17} strokeWidth={2.1} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={columns.length} className="h-[180px] px-[18px] py-8 text-center align-middle text-[13px] font-medium text-[#334155]">
                    Aucun véhicule trouvé.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="mt-[16px] flex flex-col gap-4 text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
        <p>Affichage de {total ? from : 0} à {total ? to : 0} sur {total} véhicules</p>
        {showPagination ? (
          <nav className="flex items-center gap-[10px]" aria-label="Pagination des véhicules">
            <button
              type="button"
              className="grid h-[32px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#334155] transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Page précédente"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`grid h-[32px] min-w-[34px] place-items-center rounded-[6px] border px-[10px] text-[13px] font-bold transition ${
                  page === currentPage
                    ? 'border-[#ff101c] bg-[#ff101c] text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]'
                    : 'border-[#e5e7eb] bg-white text-[#0f172a] hover:border-slate-300'
                }`}
                aria-current={page === currentPage ? 'page' : undefined}
                disabled={page === currentPage}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              className="grid h-[32px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#334155] transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Page suivante"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
            >
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </nav>
        ) : null}
      </footer>
    </>
  )
}

export default VehicleTable
