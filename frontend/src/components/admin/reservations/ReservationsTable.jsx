import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronsUpDown,
  Clock3,
  Eye,
  MoreVertical,
  X,
} from 'lucide-react'

const columns = [
  'Référence',
  'Client',
  'Véhicule',
  'Période',
  'Statut',
  'Paiement',
  'Montant',
  'Actions',
]

const categoryStyles = {
  Berline: 'bg-[#eaf2ff] text-[#2563eb]',
  SUV: 'bg-[#d8f6e3] text-[#009f4d]',
  Citadine: 'bg-[#efe4ff] text-[#7c3aed]',
}

const statusStyles = {
  Confirmée: 'bg-[#d8f6e3] text-[#009f4d]',
  'En cours': 'bg-[#fff1df] text-[#f97316]',
  'En attente': 'bg-[#e6f1ff] text-[#0b7bff]',
  Annulée: 'bg-[#ffe1e4] text-[#ff101c]',
}

const paymentStyles = {
  Payé: 'bg-[#d8f6e3] text-[#009f4d]',
  'En attente': 'bg-[#fff1df] text-[#f97316]',
  Remboursé: 'bg-[#ffe1e4] text-[#ff101c]',
}

function PaymentIcon({ payment }) {
  if (payment === 'Payé') {
    return <Check size={12} strokeWidth={2.5} aria-hidden="true" />
  }

  if (payment === 'Remboursé') {
    return <X size={12} strokeWidth={2.5} aria-hidden="true" />
  }

  return <Clock3 size={12} strokeWidth={2.2} aria-hidden="true" />
}

function ReservationRow({ reservation }) {
  return (
    <tr className="border-b border-[#e5e7eb] last:border-0">
      <td className="px-[18px] py-[15px] align-middle">
        <p className="text-[12px] font-black leading-5 text-[#111827]">{reservation.reference}</p>
        <p className="mt-[3px] text-[12px] font-medium leading-5 text-[#0f2a4d]">{reservation.createdAt}</p>
      </td>
      <td className="px-[18px] py-[15px] align-middle">
        <p className="text-[12px] font-black leading-5 text-[#111827]">{reservation.client}</p>
        <p className="mt-[2px] text-[12px] font-medium leading-5 text-[#0f2a4d]">{reservation.email}</p>
        <p className="mt-[2px] text-[12px] font-medium leading-5 text-[#0f2a4d]">{reservation.phone}</p>
      </td>
      <td className="px-[18px] py-[15px] align-middle">
        <div className="flex min-w-0 items-center gap-[16px]">
          <img
            src={reservation.image}
            alt=""
            className="h-[48px] w-[78px] shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-black leading-5 text-[#111827]">
              {reservation.vehicle}
            </p>
            <p className="mt-[2px] text-[12px] font-medium leading-5 text-[#0f2a4d]">
              {reservation.transmission} <span className="px-[4px]">•</span> {reservation.fuel}
            </p>
            <span className={`mt-[4px] inline-flex rounded-[4px] px-[7px] py-[3px] text-[10px] font-black leading-none ${categoryStyles[reservation.category]}`}>
              {reservation.category}
            </span>
          </div>
        </div>
      </td>
      <td className="px-[18px] py-[15px] align-middle">
        <div className="grid gap-[5px] text-[12px] font-medium leading-5 text-[#0f2a4d]">
          <span className="inline-flex items-center gap-[9px]">
            <CalendarDays size={14} strokeWidth={1.8} className="text-[#0f2a4d]" aria-hidden="true" />
            {reservation.startDate}
          </span>
          <span className="pl-[23px]">→ {reservation.endDate}</span>
          <span className="pl-[23px]">{reservation.duration}</span>
        </div>
      </td>
      <td className="px-[18px] py-[15px] align-middle">
        <span className={`inline-flex rounded-[5px] px-[10px] py-[6px] text-[11px] font-black leading-none ${statusStyles[reservation.status]}`}>
          {reservation.status}
        </span>
      </td>
      <td className="px-[18px] py-[15px] align-middle">
        <span className={`inline-flex items-center gap-[7px] rounded-[5px] px-[10px] py-[6px] text-[11px] font-black leading-none ${paymentStyles[reservation.payment]}`}>
          <PaymentIcon payment={reservation.payment} />
          {reservation.payment}
        </span>
      </td>
      <td className="px-[18px] py-[15px] align-middle text-[13px] font-black text-[#111827]">
        {reservation.amount}
      </td>
      <td className="px-[18px] py-[15px] align-middle">
        <div className="flex items-center justify-end gap-[10px]">
          <button
            type="button"
            className="grid h-[38px] w-[38px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50"
            aria-label={`Voir ${reservation.reference}`}
          >
            <Eye size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="grid h-[38px] w-[38px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50"
            aria-label={`Actions ${reservation.reference}`}
          >
            <MoreVertical size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>
  )
}

function ReservationCard({ reservation }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-black text-[#111827]">{reservation.reference}</p>
          <p className="mt-1 text-[12px] font-medium text-[#0f2a4d]">{reservation.createdAt}</p>
        </div>
        <span className={`rounded-[5px] px-[10px] py-[6px] text-[11px] font-black leading-none ${statusStyles[reservation.status]}`}>
          {reservation.status}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <img src={reservation.image} alt="" className="h-[54px] w-[90px] object-contain" />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-black text-[#111827]">{reservation.vehicle}</p>
          <p className="mt-1 text-[12px] font-medium text-[#0f2a4d]">
            {reservation.transmission} • {reservation.fuel}
          </p>
        </div>
      </div>
      <div className="mt-4 grid gap-2 text-[12px] font-medium text-[#0f2a4d]">
        <p><span className="font-black text-[#111827]">Client :</span> {reservation.client}</p>
        <p>{reservation.email} · {reservation.phone}</p>
        <p><span className="font-black text-[#111827]">Période :</span> {reservation.startDate} → {reservation.endDate}</p>
        <p><span className="font-black text-[#111827]">Montant :</span> {reservation.amount}</p>
      </div>
    </article>
  )
}

function ReservationsTable({ reservations, loading = false, total = reservations.length }) {
  return (
    <>
      <div className="hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e7eb]">
              {columns.map((column) => (
                <th
                  key={column}
                  className={`h-[54px] px-[18px] text-[11px] font-black text-[#0f172a] ${
                    column === 'Référence' ? 'w-[13%]' : ''
                  } ${column === 'Client' ? 'w-[15%]' : ''} ${column === 'Véhicule' ? 'w-[23%]' : ''} ${
                    column === 'Période' ? 'w-[14%]' : ''
                  } ${column === 'Actions' ? 'w-[9%] text-right' : ''}`}
                >
                  <span className={`inline-flex items-center gap-[7px] ${column === 'Actions' ? 'justify-end' : ''}`}>
                    {column}
                    {column !== 'Actions' ? (
                      <ChevronsUpDown size={12} strokeWidth={2.1} className="text-[#0f2a4d]" aria-hidden="true" />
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
            ) : reservations.length ? reservations.map((reservation) => (
              <ReservationRow key={reservation.reference} reservation={reservation} />
            )) : (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Aucune reservation trouvee.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 lg:hidden">
        {loading ? (
          <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
        ) : reservations.length ? reservations.map((reservation) => (
          <ReservationCard key={reservation.reference} reservation={reservation} />
        )) : (
          <p className="text-center text-[13px] font-medium text-[#334155]">Aucune reservation trouvee.</p>
        )}
      </div>

      <footer className="flex flex-col gap-4 px-[16px] py-[8px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
        <p>Affichage de {total ? 1 : 0} à {reservations.length} sur {total} réservations</p>
        <nav className="flex items-center gap-[10px]" aria-label="Pagination des réservations">
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#334155] transition hover:border-slate-300"
            aria-label="Page précédente"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          {['1', '2', '3', '...', '35'].map((page) => (
            <button
              key={page}
              type="button"
              className={`grid h-[32px] min-w-[34px] place-items-center rounded-[6px] border px-[10px] text-[13px] font-bold transition ${
                page === '1'
                  ? 'border-[#ff101c] bg-[#ff101c] text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]'
                  : 'border-[#e5e7eb] bg-white text-[#0f172a] hover:border-slate-300'
              }`}
              aria-current={page === '1' ? 'page' : undefined}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#334155] transition hover:border-slate-300"
            aria-label="Page suivante"
          >
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </nav>
      </footer>
    </>
  )
}

export default ReservationsTable
