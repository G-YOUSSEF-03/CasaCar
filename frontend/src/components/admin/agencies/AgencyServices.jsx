import { Baby, Car, Headphones, SquareParking, Wifi } from 'lucide-react'

const services = [
  { label: 'Navette gratuite', icon: Car, tone: 'text-[#111827]' },
  { label: 'Parking gratuit', icon: SquareParking, tone: 'text-[#111827]' },
  { label: 'Wi-Fi gratuit', icon: Wifi, tone: 'text-[#111827]' },
  { label: 'Sièges enfants', icon: Baby, tone: 'text-[#ff101c]' },
  { label: 'Assistance 24/7', icon: Headphones, tone: 'text-[#ff101c]' },
]

function AgencyServices() {
  return (
    <section className="h-full rounded-[7px] border border-[#e5e7eb] bg-white px-[27px] py-[23px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <h2 className="text-[16px] font-black leading-none text-[#111827]">Informations supplémentaires</h2>

      <div className="mt-[34px]">
        <h3 className="text-[13px] font-black leading-none text-[#111827]">Services disponibles</h3>
        <div className="mt-[23px] grid gap-x-[24px] gap-y-[22px] sm:grid-cols-2 xl:grid-cols-3">
          {services.map(({ label, icon: Icon, tone }) => (
            <label key={label} className="flex min-w-0 cursor-pointer items-center gap-[10px]">
              <input
                type="checkbox"
                className="h-[17px] w-[17px] shrink-0 rounded-[4px] border-[#cbd5e1] text-[#ff101c] focus:ring-[#ff101c]"
              />
              <Icon size={18} strokeWidth={2.2} className={`shrink-0 ${tone}`} aria-hidden="true" />
              <span className="truncate text-[13px] font-medium text-[#111827]">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mt-[27px]">
        <label className="text-[12px] font-black leading-none text-[#111827]">
          Description (optionnelle)
        </label>
        <div className="relative mt-[13px]">
          <textarea
            maxLength={500}
            placeholder="Décrivez brièvement votre agence..."
            className="h-[93px] w-full resize-none rounded-[5px] border border-[#d9e1ea] bg-white px-[15px] py-[14px] text-[13px] font-medium text-[#111827] outline-none transition placeholder:text-[#64748b] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
          />
          <span className="absolute bottom-[9px] right-[10px] text-[11px] font-medium text-[#64748b]">
            0/500
          </span>
        </div>
      </div>
    </section>
  )
}

export default AgencyServices
