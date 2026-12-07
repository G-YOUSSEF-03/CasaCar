import { Car, Info } from 'lucide-react'
import useApiResource from '../../../hooks/useApiResource'
import { getCarImageUrl, PLACEHOLDER_CAR_IMAGE } from '../../../services/api'
import { adminApi } from '../../../services/adminApi'
import { FieldLabel, FormCard, SelectButton } from './ClientReservationForm'

function VehicleSelection() {
  const { data: vehicles, loading } = useApiResource(adminApi.vehicles)
  const vehicle = vehicles[0]

  return (
    <FormCard icon={Car} title="Sélection du véhicule" className="min-h-[522px]">
      <div className="mt-[29px] grid gap-[18px]">
        <div>
          <FieldLabel>Catégorie</FieldLabel>
          <SelectButton placeholder="Toutes les catégories" />
        </div>
        <div>
          <FieldLabel required>Véhicule</FieldLabel>
          <SelectButton placeholder="Sélectionnez un véhicule" />
        </div>
      </div>

      <div className="mt-[24px] rounded-[6px] border border-[#e5e7eb] bg-white p-[14px]">
        {loading ? (
          <p className="py-8 text-center text-[13px] font-medium text-[#334155]">Chargement...</p>
        ) : vehicle ? (
          <div className="flex items-center gap-[17px]">
            <img
              src={getCarImageUrl(vehicle)}
              alt={`${vehicle.brand || ''} ${vehicle.model || vehicle.name || ''}`.trim()}
              className="h-[83px] w-[96px] shrink-0 object-contain"
              onError={(event) => {
                event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
              }}
            />
            <div className="min-w-0">
              <p className="text-[13px] font-black leading-5 text-[#111827]">{vehicle.name}</p>
              <span className="mt-[8px] inline-flex rounded-[4px] bg-[#eaf2ff] px-[7px] py-[4px] text-[10px] font-black leading-none text-[#2563eb]">
                {vehicle.category}
              </span>
              <p className="mt-[9px] text-[12px] font-medium leading-5 text-[#0f2a4d]">
                {vehicle.transmission} <span className="px-[4px]">•</span> {vehicle.fuel}{' '}
                <span className="px-[4px]">•</span> {vehicle.seats || '-'}
              </p>
              <p className="mt-[5px] text-[13px] font-black text-[#ff101c]">{vehicle.price}</p>
            </div>
          </div>
        ) : (
          <p className="py-8 text-center text-[13px] font-medium text-[#334155]">Aucun vehicule disponible.</p>
        )}
      </div>

      <div className="mt-[28px] flex items-start gap-[12px] rounded-[5px] bg-[#eaf4ff] px-[12px] py-[15px]">
        <Info size={16} strokeWidth={2.2} className="mt-[1px] shrink-0 text-[#1177ff]" aria-hidden="true" />
        <p className="text-[11px] font-medium leading-5 text-[#111827]">
          Le prix peut varier selon la période et les options sélectionnées.
        </p>
      </div>
    </FormCard>
  )
}

export default VehicleSelection
