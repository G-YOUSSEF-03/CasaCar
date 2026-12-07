import { Armchair, Bookmark, CheckSquare, Plus, ShieldCheck, Square, Wifi } from 'lucide-react'
import { FormCard } from './ClientReservationForm'

const options = [
  { label: 'Siège bébé', price: '50 DH / jour', icon: Square },
  { label: 'GPS', price: '30 DH / jour', icon: Square },
  { label: 'Conducteur', price: '200 DH / jour', icon: Square },
  { label: 'Assurance complète', price: '100 DH / jour', icon: ShieldCheck },
  { label: 'Chaines neige', price: '20 DH / jour', icon: Square },
  { label: 'Wifi portable', price: '40 DH / jour', icon: Wifi },
  { label: 'Siège rehausseur', price: '30 DH / jour', icon: Armchair },
]

function ReservationOptions() {
  return (
    <FormCard icon={Bookmark} title="Options et services additionnels (optionnel)" className="h-full">
      <div className="mt-[20px] grid gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
        {options.map(({ label, price, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="flex h-[42px] items-center justify-between gap-4 rounded-[5px] border border-[#dbe1ea] bg-white px-[12px] text-left transition hover:border-slate-300 hover:bg-slate-50"
          >
            <span className="inline-flex min-w-0 items-center gap-[13px]">
              <Icon size={16} strokeWidth={2} className="shrink-0 text-[#0f2a4d]" aria-hidden="true" />
              <span className="truncate text-[11px] font-black text-[#111827]">{label}</span>
            </span>
            <span className="shrink-0 text-[10px] font-black text-[#009f4d]">{price}</span>
          </button>
        ))}

        <button
          type="button"
          className="flex h-[42px] items-center justify-center gap-[13px] rounded-[5px] border border-[#dbe1ea] bg-white px-[12px] text-[12px] font-medium text-[#111827] transition hover:border-slate-300 hover:bg-slate-50"
        >
          <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
          Ajouter autre option
        </button>
      </div>

      <span className="sr-only">
        <CheckSquare size={1} aria-hidden="true" />
      </span>
    </FormCard>
  )
}

export default ReservationOptions
