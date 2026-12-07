import { Check, Plus, Snowflake } from 'lucide-react'
import { FormCard } from './VehicleFormControls'

const defaultOptions = [
  { label: 'Climatisation', icon: Snowflake },
  { label: 'GPS' },
  { label: 'Caméra de recul' },
  { label: 'Bluetooth' },
  { label: 'Régulateur de vitesse' },
  { label: 'Vitres électriques' },
  { label: 'Sièges en cuir' },
  { label: 'USB' },
]

function VehicleOptions({ options = defaultOptions, selectedOptions = [], onToggle }) {
  return (
    <FormCard title="Équipements et options">
      <div className="mt-[23px] flex flex-wrap gap-[18px]">
        {options.map(({ label, icon: Icon }) => {
          const selected = selectedOptions.includes(label)

          return (
            <label
              key={label}
              className={`inline-flex h-[34px] cursor-pointer items-center gap-[12px] rounded-[5px] border px-[16px] text-[12px] font-black transition hover:border-slate-300 ${
                selected ? 'border-[#b7e7d8] bg-[#f0fbf7] text-[#111827]' : 'border-[#dbe1ea] bg-white text-[#111827]'
              }`}
            >
              <input
                type="checkbox"
                name="equipments"
                value={label}
                checked={selected}
                onChange={() => onToggle?.(label)}
                className="sr-only"
              />
              <span
                className={`grid h-[16px] w-[16px] place-items-center rounded-[3px] ${
                  selected ? 'bg-[#d5f4ea] text-[#0f9f6e]' : 'border border-[#94a3b8] text-transparent'
                }`}
              >
                {Icon ? (
                  <Icon size={12} strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                )}
              </span>
              {label}
            </label>
          )
        })}

        <button
          type="button"
          className="ml-auto inline-flex h-[34px] items-center gap-[12px] rounded-[5px] border border-[#dbe1ea] bg-white px-[16px] text-[12px] font-medium text-[#334155] transition hover:border-slate-300"
        >
          <Plus size={15} strokeWidth={2} aria-hidden="true" />
          Ajouter autre
        </button>
      </div>
    </FormCard>
  )
}

export default VehicleOptions
