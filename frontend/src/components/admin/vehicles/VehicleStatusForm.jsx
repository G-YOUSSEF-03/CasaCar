import { FieldLabel, FormCard, SelectInput } from './VehicleFormControls'

const options = [
  {
    label: 'Disponible',
    value: 'available',
    description: 'Le véhicule est disponible à la réservation',
  },
  {
    label: 'Maintenance',
    value: 'maintenance',
    description: 'Le véhicule est en maintenance',
  },
  {
    label: 'Réservé',
    value: 'reserved',
    description: "Le véhicule n'est pas disponible",
  },
]

function VehicleStatusForm({ status = 'available', onChange, sideContent }) {
  return (
    <FormCard title="Statut et disponibilité" className="h-full">
      <div className={sideContent ? 'mt-[27px] grid gap-[20px] lg:grid-cols-[minmax(0,1fr)_280px]' : 'mt-[27px]'}>
        <div className="min-w-0">
          <FieldLabel required>Statut</FieldLabel>
          <SelectInput name="status" value={status} options={options} onChange={onChange} required />

          <div className="mt-[18px]">
            <p className="text-[12px] font-black text-[#111827]">Disponibilité</p>
            <div className="mt-[14px] grid gap-[13px]">
              {options.map((option) => {
                const active = option.value === status

                return (
                  <label key={option.value} className="flex cursor-pointer items-start gap-[9px]">
                    <input
                      type="radio"
                      name="status"
                      value={option.value}
                      checked={active}
                      onChange={onChange}
                      className="sr-only"
                    />
                    <span
                      className={`mt-[2px] grid h-[13px] w-[13px] shrink-0 place-items-center rounded-full border ${
                        active ? 'border-[#ff101c]' : 'border-[#0f172a]'
                      }`}
                    >
                      {active ? <span className="h-[7px] w-[7px] rounded-full bg-[#ff101c]" /> : null}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] font-black leading-none text-[#111827]">
                        {option.label}
                      </span>
                      <span className="mt-[6px] block text-[11px] font-medium leading-none text-[#475569]">
                        {option.description}
                      </span>
                    </span>
                  </label>
                )
              })}
            </div>
          </div>
        </div>

        {sideContent}
      </div>
    </FormCard>
  )
}

export default VehicleStatusForm
