import { FileText } from 'lucide-react'
import { FormCard } from './ClientReservationForm'

const topRows = [
  'Véhicule',
  'Prix par jour',
  'Date de début',
  'Heure de début',
  'Date de fin',
  'Heure de fin',
]

const bottomRows = ['Durée', 'Sous-total', 'Caution']

function SummaryRow({ label }) {
  return (
    <div className="flex items-center justify-between gap-4 py-[9px]">
      <span className="text-[12px] font-black text-[#0f172a]">{label}</span>
      <span className="text-[13px] font-black text-[#0f2a4d]">-</span>
    </div>
  )
}

function ReservationSummary() {
  return (
    <FormCard icon={FileText} title="Résumé de la réservation" className="min-h-[522px]">
      <div className="mt-[19px] border-t border-[#e5e7eb] pt-[15px]">
        {topRows.map((row) => (
          <SummaryRow key={row} label={row} />
        ))}
      </div>

      <div className="mt-[12px] border-t border-[#e5e7eb] pt-[14px]">
        {bottomRows.map((row) => (
          <SummaryRow key={row} label={row} />
        ))}
      </div>

      <div className="mt-[17px] flex h-[49px] items-center justify-between rounded-[5px] bg-[#ffe6e8] px-[13px] text-[#ff101c]">
        <span className="text-[14px] font-black">Total à payer</span>
        <span className="text-[14px] font-black">-</span>
      </div>
    </FormCard>
  )
}

export default ReservationSummary
