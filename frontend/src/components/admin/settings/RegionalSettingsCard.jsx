import { ChevronDown, Globe2 } from 'lucide-react'

const fields = [
  { label: 'Langue', value: 'Français' },
  { label: 'Devise', value: 'MAD (Dirham marocain)' },
  { label: 'Format de date', value: 'DD/MM/YYYY' },
]

function RegionalSettingsCard() {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)] xl:col-span-5">
      <header className="flex items-center gap-[17px]">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffe1e4] text-[#ff101c]">
          <Globe2 size={18} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <h2 className="text-[16px] font-black text-[#111827]">Paramètres régionaux</h2>
      </header>

      <div className="mt-[29px] grid gap-[16px] md:grid-cols-3">
        {fields.map((field) => (
          <label key={field.label}>
            <span className="text-[11px] font-black leading-none text-[#111827]">{field.label}</span>
            <span className="relative mt-[9px] block">
              <select
                defaultValue={field.value}
                className="h-[36px] w-full appearance-none rounded-[5px] border border-[#d9e1ea] bg-white px-[12px] pr-8 text-[12px] font-medium text-[#0f172a] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
              >
                <option>{field.value}</option>
              </select>
              <ChevronDown size={14} strokeWidth={2.1} className="pointer-events-none absolute right-[10px] top-1/2 -translate-y-1/2" />
            </span>
          </label>
        ))}
      </div>
    </section>
  )
}

export default RegionalSettingsCard
