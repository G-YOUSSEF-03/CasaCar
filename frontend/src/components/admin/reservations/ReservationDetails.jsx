import { CalendarDays, Clock3, Info } from 'lucide-react'
import { FieldLabel, FormCard } from './ClientReservationForm'

function IconInput({ placeholder, icon: Icon }) {
  return (
    <button
      type="button"
      className="flex h-[34px] w-full items-center justify-between gap-3 rounded-[5px] border border-[#dbe1ea] bg-white px-[13px] text-left text-[12px] font-medium text-[#64748b] shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition hover:border-slate-300 focus:border-[#ff101c] focus:outline-none focus:ring-4 focus:ring-red-50"
    >
      <span className="truncate">{placeholder}</span>
      <Icon size={15} strokeWidth={2} className="shrink-0 text-[#0f2a4d]" aria-hidden="true" />
    </button>
  )
}

function ReservationDetails() {
  return (
    <FormCard icon={CalendarDays} title="Détails de la réservation" className="min-h-[522px]">
      <div className="mt-[29px] grid gap-[18px]">
        <div>
          <FieldLabel required>Date de début</FieldLabel>
          <IconInput placeholder="Sélectionnez la date" icon={CalendarDays} />
        </div>
        <div>
          <FieldLabel required>Heure de début</FieldLabel>
          <IconInput placeholder="Sélectionnez l'heure" icon={Clock3} />
        </div>
        <div>
          <FieldLabel required>Date de fin</FieldLabel>
          <IconInput placeholder="Sélectionnez la date" icon={CalendarDays} />
        </div>
        <div>
          <FieldLabel required>Heure de fin</FieldLabel>
          <IconInput placeholder="Sélectionnez l'heure" icon={Clock3} />
        </div>
      </div>

      <div className="mt-[34px] flex items-start gap-[12px] rounded-[5px] bg-[#eaf4ff] px-[13px] py-[15px]">
        <Info size={16} strokeWidth={2.2} className="mt-[1px] shrink-0 text-[#1177ff]" aria-hidden="true" />
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[12px] font-black text-[#111827]">Durée de location</p>
            <span className="text-[13px] font-black text-[#0f172a]">-</span>
          </div>
          <p className="mt-[10px] text-[11px] font-medium leading-5 text-[#111827]">
            La durée sera calculée automatiquement.
          </p>
        </div>
      </div>
    </FormCard>
  )
}

export default ReservationDetails
