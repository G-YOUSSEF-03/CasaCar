import { FormCard, FormField, TextInput } from './VehicleFormControls'

function VehiclePricingForm({ pricing, onChange }) {
  return (
    <FormCard title="Informations tarifaires">
      <div className="mt-[26px] grid gap-x-[26px] gap-y-[18px] md:grid-cols-2">
        <FormField label="Prix par jour (DH)" required>
          <TextInput name="price_per_day" type="number" placeholder="Entrez le prix par jour" suffix="DH" value={pricing.price_per_day} onChange={onChange} required />
        </FormField>
        <FormField label="Consommation">
          <TextInput name="consumption" placeholder="Ex: 5.8 L/100km" value={pricing.consumption} onChange={onChange} />
        </FormField>
      </div>

      <div className="mt-[19px]">
        <FormField label="Description">
          <div className="relative">
            <textarea
              name="description"
              className="min-h-[120px] w-full resize-none rounded-[5px] border border-[#dbe1ea] bg-white px-[13px] py-[12px] text-[12px] font-medium leading-5 text-[#111827] outline-none shadow-[0_1px_2px_rgba(15,23,42,0.02)] placeholder:text-[#7c8798] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
              maxLength={500}
              placeholder="Décrivez les caractéristiques et équipements du véhicule..."
              value={pricing.description}
              onChange={onChange}
            />
            <span className="absolute bottom-[12px] right-[12px] text-[12px] font-medium text-[#64748b]">
              {pricing.description.length}/500
            </span>
          </div>
        </FormField>
      </div>
    </FormCard>
  )
}

export default VehiclePricingForm
