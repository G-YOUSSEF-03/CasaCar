import { ChevronDown, Palette } from 'lucide-react'

function SelectField({ label, value }) {
  return (
    <label>
      <span className="text-[11px] font-black leading-none text-[#111827]">{label}</span>
      <span className="relative mt-[9px] block">
        <select
          defaultValue={value}
          className="h-[36px] w-full appearance-none rounded-[5px] border border-[#d9e1ea] bg-white px-[12px] pr-9 text-[12px] font-medium text-[#0f172a] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
        >
          <option>{value}</option>
        </select>
        <ChevronDown size={15} strokeWidth={2.1} className="pointer-events-none absolute right-[11px] top-1/2 -translate-y-1/2" />
      </span>
    </label>
  )
}

function ColorField({ label, value, color }) {
  return (
    <label>
      <span className="text-[11px] font-black leading-none text-[#111827]">{label}</span>
      <span className="mt-[9px] flex h-[40px] items-center gap-[12px] rounded-[5px] border border-[#d9e1ea] bg-white px-[12px]">
        <span className="h-[20px] w-[20px] rounded-[4px]" style={{ backgroundColor: color }} />
        <span className="text-[12px] font-medium text-[#0f172a]">{value}</span>
      </span>
    </label>
  )
}

function AppearanceSettingsCard() {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)] xl:col-span-4">
      <header className="flex items-center gap-[17px]">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffe1e4] text-[#ff101c]">
          <Palette size={18} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <h2 className="text-[16px] font-black text-[#111827]">Apparence</h2>
      </header>

      <div className="mt-[29px]">
        <SelectField label="Thème" value="Clair" />
        <div className="mt-[17px] grid gap-[15px] sm:grid-cols-2">
          <ColorField label="Couleur principale" value="#E30613" color="#E30613" />
          <ColorField label="Couleur secondaire" value="#1A1A1A" color="#1A1A1A" />
        </div>
        <div className="mt-[21px] border-t border-[#e5e7eb] pt-[21px]">
          <button
            type="button"
            className="inline-flex h-[34px] items-center justify-center rounded-[5px] bg-[#ff101c] px-[17px] text-[12px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611]"
          >
            Enregistrer les modifications
          </button>
        </div>
      </div>
    </section>
  )
}

export default AppearanceSettingsCard
