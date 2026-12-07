import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronsUpDown,
  Eye,
  Filter,
  MoreVertical,
  Search,
} from 'lucide-react'
import ReviewStars from './ReviewStars'
import ReviewStatusBadge from './ReviewStatusBadge'

const columns = ['Client', 'Agence', 'Véhicule', 'Note', 'Commentaire', 'Date', 'Statut', 'Actions']

const avatarStyles = {
  blue: 'bg-[#dbeafe] text-[#0068ff]',
  green: 'bg-[#dff4d8] text-[#18a000]',
  purple: 'bg-[#eadcff] text-[#7c3aed]',
  orange: 'bg-[#ffe8cf] text-[#f97316]',
  rose: 'bg-[#ffe1ea] text-[#ff101c]',
  cyan: 'bg-[#d9f2ff] text-[#0b7bff]',
}

function FilterSelect({ label }) {
  return (
    <button
      type="button"
      className="flex h-[46px] min-w-0 items-center justify-between gap-4 rounded-[5px] border border-[#e5e7eb] bg-white px-[17px] text-[13px] font-medium text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
    >
      <span className="truncate">{label}</span>
      <ChevronDown size={16} strokeWidth={2.2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
    </button>
  )
}

function ReviewsFilters() {
  return (
    <section className="mt-[30px] grid gap-[16px] lg:grid-cols-[minmax(320px,1fr)_244px_269px_130px]">
      <label className="flex h-[46px] min-w-0 items-center gap-[15px] rounded-[5px] border border-[#e5e7eb] bg-white px-[18px] shadow-[0_4px_14px_rgba(15,23,42,0.03)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50">
        <Search size={18} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
        <input
          className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#111827] outline-none placeholder:text-[#64748b]"
          placeholder="Rechercher par client, agence ou véhicule..."
        />
      </label>
      <FilterSelect label="Toutes les agences" />
      <FilterSelect label="Toutes les notes" />
      <button
        type="button"
        className="inline-flex h-[46px] items-center justify-center gap-[12px] rounded-[5px] border border-[#e5e7eb] bg-white px-[20px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50"
      >
        <Filter size={17} strokeWidth={2.2} aria-hidden="true" />
        Filtres
      </button>
    </section>
  )
}

function ClientCell({ review }) {
  return (
    <div className="flex min-w-0 items-center gap-[15px]">
      <span
        className={`grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full text-[13px] font-black ${
          avatarStyles[review.avatarTone] || avatarStyles.blue
        }`}
      >
        {review.initials}
      </span>
      <div className="min-w-0">
        <p className="truncate text-[12px] font-black leading-5 text-[#111827]">{review.client}</p>
        <p className="truncate text-[11px] font-medium text-[#0f2a4d]">{review.email}</p>
      </div>
    </div>
  )
}

function AgencyCell({ review }) {
  return (
    <div className="flex min-w-0 items-center gap-[12px]">
      <img src={review.agencyImage} alt="" className="h-[39px] w-[39px] shrink-0 rounded-[4px] object-cover" />
      <p className="text-[12px] font-medium leading-[20px] text-[#0f2a4d]">{review.agency}</p>
    </div>
  )
}

function ActionButtons({ name, compact = false }) {
  const size = compact ? 'h-[34px] w-[34px]' : 'h-[38px] w-[38px]'
  const iconSize = compact ? 15 : 16

  return (
    <div className="flex items-center justify-center gap-[10px]">
      <button
        type="button"
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Voir l'avis de ${name}`}
      >
        <Eye size={iconSize} strokeWidth={2} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Actions ${name}`}
      >
        <MoreVertical size={iconSize + 1} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  )
}

function ReviewRow({ review }) {
  const [date, time = ''] = review.date.split(' à ')

  return (
    <tr className="border-b border-[#edf0f4] transition hover:bg-[#f8fafc] last:border-0">
      <td className="px-[20px] py-[15px] align-middle">
        <ClientCell review={review} />
      </td>
      <td className="px-[15px] py-[15px] align-middle">
        <AgencyCell review={review} />
      </td>
      <td className="px-[15px] py-[15px] align-middle text-[12px] font-medium leading-[22px] text-[#0f2a4d]">
        {review.vehicle}<br />({review.transmission})
      </td>
      <td className="px-[15px] py-[15px] align-middle">
        <ReviewStars rating={review.rating} size={13} />
      </td>
      <td className="px-[15px] py-[15px] align-middle">
        <p className="text-[12px] font-medium leading-[22px] text-[#0f2a4d]">{review.comment}</p>
      </td>
      <td className="px-[15px] py-[15px] align-middle text-[12px] font-medium leading-[22px] text-[#0f2a4d]">
        {date}
        {time ? <><br />à {time}</> : null}
      </td>
      <td className="px-[15px] py-[15px] align-middle">
        <ReviewStatusBadge status={review.status} />
      </td>
      <td className="px-[15px] py-[15px] align-middle">
        <ActionButtons name={review.client} />
      </td>
    </tr>
  )
}

function ReviewCard({ review }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <ClientCell review={review} />
        <ReviewStatusBadge status={review.status} />
      </div>
      <div className="mt-4 grid gap-2 text-[12px] font-medium text-[#0f2a4d] sm:grid-cols-2">
        <div><span className="font-black text-[#111827]">Agence :</span> <div className="mt-1"><AgencyCell review={review} /></div></div>
        <p><span className="font-black text-[#111827]">Véhicule :</span> {review.vehicle} ({review.transmission})</p>
        <p><span className="font-black text-[#111827]">Note :</span> <ReviewStars rating={review.rating} size={13} /></p>
        <p><span className="font-black text-[#111827]">Date :</span> {review.date}</p>
        <p className="sm:col-span-2"><span className="font-black text-[#111827]">Commentaire :</span> {review.comment}</p>
      </div>
      <div className="mt-4 flex justify-end">
        <ActionButtons name={review.client} compact />
      </div>
    </article>
  )
}

function ReviewsTable({ reviews, loading = false, total = reviews.length }) {
  const reviewKey = (review) => review.id || `${review.email}-${review.vehicle}-${review.date}`

  return (
    <section className="mt-[17px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
        <div className="hidden xl:block">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-[#e5e7eb]">
                {columns.map((column) => (
                  <th
                    key={column}
                    className={`h-[56px] px-[15px] text-[12px] font-black text-[#0f172a] ${
                      column === 'Client' ? 'w-[18%] pl-[20px]' : ''
                    } ${column === 'Agence' ? 'w-[15%]' : ''} ${
                      column === 'Véhicule' ? 'w-[13%]' : ''
                    } ${column === 'Note' ? 'w-[10%]' : ''} ${
                      column === 'Commentaire' ? 'w-[16%]' : ''
                    } ${column === 'Date' ? 'w-[11%]' : ''} ${
                      column === 'Statut' ? 'w-[10%]' : ''
                    } ${column === 'Actions' ? 'w-[9%] text-center' : ''}`}
                  >
                    <span className={`inline-flex items-center gap-[8px] ${column === 'Actions' ? 'justify-center' : ''}`}>
                      {column}
                      {!['Commentaire', 'Statut', 'Actions'].includes(column) ? (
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
              ) : reviews.length ? reviews.map((review) => (
                <ReviewRow key={reviewKey(review)} review={review} />
              )) : (
                <tr>
                  <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                    Aucun avis trouve.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="grid gap-3 p-4 xl:hidden">
          {loading ? (
            <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
          ) : reviews.length ? reviews.map((review) => (
            <ReviewCard key={reviewKey(review)} review={review} />
          )) : (
            <p className="text-center text-[13px] font-medium text-[#334155]">Aucun avis trouve.</p>
          )}
        </div>

        <footer className="flex flex-col gap-4 px-[20px] py-[16px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
          <p>Affichage de {total ? 1 : 0} à {reviews.length} sur {total} avis</p>
          <nav className="flex flex-wrap items-center gap-[10px]" aria-label="Pagination des avis">
            <button type="button" className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50" aria-label="Page précédente">
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            </button>
            {['1', '2', '3', '...', '22'].map((page) => (
              <button
                key={page}
                type="button"
                className={`grid h-[34px] min-w-[34px] place-items-center rounded-[6px] px-[10px] text-[13px] font-bold transition ${
                  page === '1'
                    ? 'bg-[#ff101c] text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]'
                    : 'border border-[#e5e7eb] bg-white text-[#0f172a] hover:bg-slate-50'
                }`}
                aria-current={page === '1' ? 'page' : undefined}
              >
                {page}
              </button>
            ))}
            <button type="button" className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50" aria-label="Page suivante">
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </nav>
        </footer>
    </section>
  )
}

export { ReviewsFilters }
export default ReviewsTable
