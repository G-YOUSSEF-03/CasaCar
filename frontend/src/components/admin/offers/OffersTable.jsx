import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronsUpDown,
  Filter,
  MoreVertical,
  Pencil,
  Search,
} from 'lucide-react'
import OfferStatusBadge from './OfferStatusBadge'
import OfferTypeBadge from './OfferTypeBadge'

const columns = ['Offre', 'Type', 'Réduction', 'Période', 'Statut', 'Utilisations', 'Actions']

function FilterSelect({ label }) {
  return (
    <button
      type="button"
      className="flex h-[46px] min-w-0 items-center justify-between gap-4 rounded-[5px] border border-[#e5e7eb] bg-white px-[17px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
    >
      <span className="truncate">{label}</span>
      <ChevronDown size={16} strokeWidth={2.2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
    </button>
  )
}

function OfferThumbnail({ offer }) {
  const visualClasses = {
    discountRed: 'bg-gradient-to-br from-[#fa1230] to-[#b50027]',
    weekend: 'bg-gradient-to-br from-[#0f172a] to-[#f43f5e]',
    welcome: 'bg-gradient-to-br from-[#ffd057] to-[#f4b323]',
    long: 'bg-gradient-to-br from-[#f8fafc] to-[#d7dce4]',
    flash: 'bg-gradient-to-br from-[#171717] to-[#050505]',
    birthday: 'bg-gradient-to-br from-[#f8fafc] to-[#ffe1e4]',
  }

  return (
    <div className={`relative h-[72px] w-[84px] shrink-0 overflow-hidden rounded-[5px] ${visualClasses[offer.visual]}`}>
      {offer.visual === 'discountRed' ? (
        <span className="absolute inset-0 grid place-items-center text-[31px] font-black leading-none text-white">
          -20%
        </span>
      ) : offer.visual === 'flash' ? (
        <span className="absolute inset-0 grid place-items-center px-2 text-center text-[20px] font-black leading-[19px] text-[#ffd226]">
          FLASH SALE
        </span>
      ) : offer.visual === 'welcome' ? (
        <span className="absolute inset-0 grid place-items-center text-[31px] font-black leading-none text-[#172033]">
          10%
        </span>
      ) : (
        <>
          <img src={offer.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/35 to-transparent" />
          {offer.visual === 'weekend' ? (
            <span className="absolute bottom-[8px] right-[4px] rounded-[2px] bg-[#ff101c] px-[5px] py-[2px] text-[7px] font-black text-white">
              WEEKEND
            </span>
          ) : null}
          {offer.visual === 'long' ? (
            <span className="absolute left-[5px] top-[6px] text-[12px] font-black leading-[12px] text-[#ff101c]">
              Long Term<br />-15%
            </span>
          ) : null}
        </>
      )}
    </div>
  )
}

function OfferName({ offer }) {
  return (
    <div className="flex min-w-0 items-center gap-[15px]">
      <OfferThumbnail offer={offer} />
      <div className="min-w-0">
        <p className="max-w-[260px] text-[13px] font-black leading-[24px] text-[#111827]">{offer.title}</p>
        <span className="mt-[6px] inline-flex rounded-[4px] bg-[#f1f5f9] px-[8px] py-[4px] text-[11px] font-medium leading-none text-[#0f2a4d]">
          Code : {offer.code}
        </span>
      </div>
    </div>
  )
}

function Period({ offer }) {
  return (
    <div className="grid gap-[5px] text-[12px] font-medium leading-5 text-[#0f2a4d]">
      <span className="inline-flex items-center gap-[10px]">
        <CalendarDays size={14} strokeWidth={1.9} className="shrink-0 text-[#0f2a4d]" aria-hidden="true" />
        {offer.startDate}
      </span>
      <span className="pl-[24px]">{offer.endDate}</span>
    </div>
  )
}

function ActionButtons({ title, compact = false }) {
  const size = compact ? 'h-[34px] w-[34px]' : 'h-[40px] w-[40px]'
  const iconSize = compact ? 15 : 16

  return (
    <div className="flex items-center justify-center gap-[12px]">
      <button
        type="button"
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Modifier ${title}`}
      >
        <Pencil size={iconSize} strokeWidth={2} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={`grid ${size} place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#0f172a] transition hover:border-slate-300 hover:bg-slate-50`}
        aria-label={`Actions ${title}`}
      >
        <MoreVertical size={iconSize + 1} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  )
}

function OfferRow({ offer }) {
  return (
    <tr className="border-b border-[#edf0f4] transition hover:bg-[#f8fafc] last:border-0">
      <td className="px-[22px] py-[16px] align-middle">
        <OfferName offer={offer} />
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <OfferTypeBadge type={offer.type} />
      </td>
      <td className="px-[18px] py-[16px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {offer.reduction}
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <Period offer={offer} />
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <OfferStatusBadge status={offer.status} />
      </td>
      <td className="px-[18px] py-[16px] align-middle text-[13px] font-medium text-[#0f2a4d]">
        {offer.usages}
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <ActionButtons title={offer.title} />
      </td>
    </tr>
  )
}

function OfferCard({ offer }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <OfferName offer={offer} />
        <OfferStatusBadge status={offer.status} />
      </div>
      <div className="mt-4 grid gap-2 text-[12px] font-medium text-[#0f2a4d] sm:grid-cols-2">
        <p><span className="font-black text-[#111827]">Type :</span> <OfferTypeBadge type={offer.type} /></p>
        <p><span className="font-black text-[#111827]">Réduction :</span> {offer.reduction}</p>
        <p><span className="font-black text-[#111827]">Utilisations :</span> {offer.usages}</p>
        <div><span className="font-black text-[#111827]">Période :</span> <div className="mt-1"><Period offer={offer} /></div></div>
      </div>
      <div className="mt-4 flex justify-end">
        <ActionButtons title={offer.title} compact />
      </div>
    </article>
  )
}

function OffersFilters() {
  return (
    <section className="mt-[33px] grid gap-[16px] lg:grid-cols-[minmax(310px,1fr)_220px_213px_116px]">
      <label className="flex h-[46px] min-w-0 items-center gap-[15px] rounded-[5px] border border-[#e5e7eb] bg-white px-[18px] shadow-[0_4px_14px_rgba(15,23,42,0.03)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50">
        <Search size={18} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
        <input
          className="min-w-0 flex-1 bg-transparent text-[13px] font-medium text-[#111827] outline-none placeholder:text-[#64748b]"
          placeholder="Rechercher par nom, code ou type..."
        />
      </label>
      <FilterSelect label="Type d'offre" />
      <FilterSelect label="Statut" />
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

function OffersTable({ offers, loading = false, total = offers.length }) {
  return (
    <>
      <OffersFilters />

      <section className="mt-[28px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
        <div className="hidden lg:block">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-[#e5e7eb]">
                {columns.map((column) => (
                  <th
                    key={column}
                    className={`h-[68px] px-[18px] text-[13px] font-black text-[#0f172a] ${
                      column === 'Offre' ? 'w-[28%] pl-[22px]' : ''
                    } ${column === 'Type' ? 'w-[13%]' : ''} ${
                      column === 'Réduction' ? 'w-[11%]' : ''
                    } ${column === 'Période' ? 'w-[15%]' : ''} ${
                      column === 'Statut' ? 'w-[11%]' : ''
                    } ${column === 'Utilisations' ? 'w-[13%]' : ''} ${
                      column === 'Actions' ? 'w-[10%] text-center' : ''
                    }`}
                  >
                    <span className={`inline-flex items-center gap-[8px] ${column === 'Actions' ? 'justify-center' : ''}`}>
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
              ) : offers.length ? offers.map((offer) => (
                <OfferRow key={offer.code} offer={offer} />
              )) : (
                <tr>
                  <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                    Aucune offre trouvee.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="grid gap-3 p-4 lg:hidden">
          {loading ? (
            <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
          ) : offers.length ? offers.map((offer) => (
            <OfferCard key={offer.code} offer={offer} />
          )) : (
            <p className="text-center text-[13px] font-medium text-[#334155]">Aucune offre trouvee.</p>
          )}
        </div>

        <footer className="flex flex-col gap-4 px-[22px] py-[25px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
          <p>Affichage de {total ? 1 : 0} à {offers.length} sur {total} offres</p>
          <nav className="flex items-center gap-[13px]" aria-label="Pagination des offres">
            <button
              type="button"
              className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
              aria-label="Page précédente"
            >
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="grid h-[36px] min-w-[36px] place-items-center rounded-[6px] bg-[#ff101c] px-[10px] text-[13px] font-bold text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]"
              aria-current="page"
            >
              1
            </button>
            <button
              type="button"
              className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
              aria-label="Page suivante"
            >
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </nav>
        </footer>
      </section>
    </>
  )
}

export default OffersTable
