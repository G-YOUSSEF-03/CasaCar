import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  ChevronsUpDown,
  CreditCard,
  Eye,
  Landmark,
} from 'lucide-react'
import PaymentStatusBadge from './PaymentStatusBadge'

const columns = [
  'Référence',
  'Réservation',
  'Client',
  'Montant',
  'Méthode',
  'Statut',
  'Date',
  'Actions',
]

const avatarStyles = {
  blue: 'bg-[#e8f2ff] text-[#0b7bff]',
  green: 'bg-[#dcf8e7] text-[#00a94f]',
  violet: 'bg-[#efe6ff] text-[#7c3aed]',
  amber: 'bg-[#fff1d6] text-[#f59e0b]',
  sky: 'bg-[#e0f2ff] text-[#0b7bff]',
  rose: 'bg-[#ffe6ea] text-[#ff101c]',
  mint: 'bg-[#dcf8e7] text-[#00a94f]',
  purple: 'bg-[#eadcff] text-[#6d28d9]',
  yellow: 'bg-[#fff4d8] text-[#f59e0b]',
}

const methodIcons = {
  'Carte bancaire': CreditCard,
  Espèces: Banknote,
  'Virement bancaire': Landmark,
}

function PaymentMethod({ method }) {
  const Icon = methodIcons[method] || CreditCard

  return (
    <span className="inline-flex min-w-0 items-center gap-[10px] text-[12px] font-medium text-[#111827]">
      <Icon size={15} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
      <span className="truncate">{method}</span>
    </span>
  )
}

function ClientAvatar({ initials, tone }) {
  return (
    <span
      className={`grid h-[36px] w-[36px] shrink-0 place-items-center rounded-full text-[12px] font-black ${
        avatarStyles[tone] || avatarStyles.blue
      }`}
    >
      {initials}
    </span>
  )
}

function PaymentRow({ payment }) {
  return (
    <tr className="border-b border-[#edf0f4] transition hover:bg-[#f8fafc] last:border-0">
      <td className="px-[25px] py-[16px] align-middle text-[12px] font-black text-[#111827]">
        {payment.reference}
      </td>
      <td className="px-[18px] py-[16px] align-middle text-[12px] font-black text-[#111827]">
        {payment.reservation}
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <div className="flex min-w-0 items-center gap-[16px]">
          <ClientAvatar initials={payment.initials} tone={payment.avatarTone} />
          <span className="truncate text-[12px] font-black text-[#111827]">{payment.client}</span>
        </div>
      </td>
      <td className="px-[18px] py-[16px] align-middle text-[12px] font-black text-[#111827]">
        {payment.amount}
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <PaymentMethod method={payment.method} />
      </td>
      <td className="px-[18px] py-[16px] align-middle">
        <PaymentStatusBadge status={payment.status} />
      </td>
      <td className="px-[18px] py-[16px] align-middle text-[12px] font-medium text-[#0f2a4d]">
        {payment.date}
      </td>
      <td className="px-[22px] py-[16px] align-middle">
        <div className="flex items-center justify-center">
          <button
            type="button"
            className="grid h-[38px] w-[38px] place-items-center rounded-[6px] border border-[#e5e7eb] bg-white text-[#05070a] transition hover:border-slate-300 hover:bg-slate-50"
            aria-label={`Voir le paiement ${payment.reference}`}
          >
            <Eye size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>
  )
}

function PaymentCard({ payment }) {
  return (
    <article className="rounded-[7px] border border-[#e5e7eb] bg-white p-4 shadow-[0_6px_16px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-black text-[#111827]">{payment.reference}</p>
          <p className="mt-1 text-[12px] font-medium text-[#0f2a4d]">{payment.reservation}</p>
        </div>
        <PaymentStatusBadge status={payment.status} />
      </div>

      <div className="mt-4 flex min-w-0 items-center gap-3">
        <ClientAvatar initials={payment.initials} tone={payment.avatarTone} />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-black text-[#111827]">{payment.client}</p>
          <p className="mt-1 text-[12px] font-medium text-[#0f2a4d]">{payment.date}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 text-[12px] font-medium text-[#0f2a4d] sm:grid-cols-2">
        <p><span className="font-black text-[#111827]">Montant :</span> {payment.amount}</p>
        <p className="inline-flex items-center gap-2">
          <span className="font-black text-[#111827]">Méthode :</span>
          <PaymentMethod method={payment.method} />
        </p>
      </div>
    </article>
  )
}

function PaymentsTable({ payments, loading = false, total = payments.length }) {
  return (
    <section className="mt-[18px] overflow-hidden rounded-[7px] border border-[#e5e7eb] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <div className="hidden lg:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-[#e5e7eb]">
              {columns.map((column) => (
                <th
                  key={column}
                  className={`h-[67px] px-[18px] text-[12px] font-black text-[#0f172a] ${
                    column === 'Référence' ? 'w-[12%] pl-[25px]' : ''
                  } ${column === 'Réservation' ? 'w-[13%]' : ''} ${
                    column === 'Client' ? 'w-[20%]' : ''
                  } ${column === 'Montant' ? 'w-[11%]' : ''} ${
                    column === 'Méthode' ? 'w-[15%]' : ''
                  } ${column === 'Statut' ? 'w-[11%]' : ''} ${
                    column === 'Date' ? 'w-[14%]' : ''
                  } ${column === 'Actions' ? 'w-[9%] text-center' : ''}`}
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
            ) : payments.length ? payments.map((payment) => (
              <PaymentRow key={payment.reference} payment={payment} />
            )) : (
              <tr>
                <td colSpan={columns.length} className="px-[18px] py-8 text-center text-[13px] font-medium text-[#334155]">
                  Aucun paiement trouve.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 lg:hidden">
        {loading ? (
          <p className="text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
        ) : payments.length ? payments.map((payment) => (
          <PaymentCard key={payment.reference} payment={payment} />
        )) : (
          <p className="text-center text-[13px] font-medium text-[#334155]">Aucun paiement trouve.</p>
        )}
      </div>

      <footer className="flex flex-col gap-4 px-[22px] py-[27px] text-[13px] font-medium text-[#334155] sm:flex-row sm:items-center sm:justify-between">
        <p>Affichage de {total ? 1 : 0} à {payments.length} sur {total} paiements</p>
        <nav className="flex flex-wrap items-center gap-[10px]" aria-label="Pagination des paiements">
          <button
            type="button"
            className="grid h-[32px] w-[34px] place-items-center rounded-[6px] bg-white text-[#0f172a] transition hover:bg-slate-50"
            aria-label="Page précédente"
          >
            <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
          </button>
          {['1', '2', '3', '4', '5', '...', '9'].map((page) => (
            <button
              key={page}
              type="button"
              className={`grid h-[32px] min-w-[34px] place-items-center rounded-[6px] px-[10px] text-[13px] font-bold transition ${
                page === '1'
                  ? 'bg-[#ff101c] text-white shadow-[0_8px_16px_rgba(255,16,28,0.24)]'
                  : 'bg-white text-[#0f172a] hover:bg-slate-50'
              }`}
              aria-current={page === '1' ? 'page' : undefined}
            >
              {page}
            </button>
          ))}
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
  )
}

export default PaymentsTable
