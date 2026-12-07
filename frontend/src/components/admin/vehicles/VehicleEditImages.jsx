import { useRef } from 'react'
import { Plus } from 'lucide-react'
import { PLACEHOLDER_CAR_IMAGE } from '../../../services/api'
import { FormCard } from './VehicleFormControls'

function VehicleEditImages({ image, selectedFile, preview, onChange }) {
  const fileInputRef = useRef(null)
  const displayImage = preview || image || PLACEHOLDER_CAR_IMAGE

  function openFilePicker() {
    fileInputRef.current?.click()
  }

  return (
    <FormCard title="Images du véhicule" className="h-full">
      <button
        type="button"
        className="mt-[20px] block w-full overflow-hidden rounded-[5px] bg-[#f8fafc] transition hover:ring-2 hover:ring-[#ff101c]/30 focus:outline-none focus:ring-4 focus:ring-red-50"
        onClick={openFilePicker}
        aria-label="Sélectionner une image du véhicule"
      >
        <img
          src={displayImage}
          alt=""
          className="h-[218px] w-full object-contain px-8 py-3 sm:h-[220px] lg:h-[224px]"
          onError={(event) => {
            event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
          }}
        />
      </button>

      <input
        ref={fileInputRef}
        type="file"
        name="image"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        className="sr-only"
        onChange={onChange}
      />

      <div className="mt-[21px] grid grid-cols-3 gap-[12px] sm:grid-cols-5">
        <button
          type="button"
          className="flex h-[67px] flex-col items-center justify-center gap-[7px] rounded-[6px] border border-[#dbe1ea] bg-white text-[12px] font-medium text-[#334155] transition hover:border-slate-300"
          onClick={openFilePicker}
        >
          <Plus size={18} strokeWidth={2} aria-hidden="true" />
          Ajouter
        </button>
      </div>

      <p className="mt-[18px] text-[12px] font-medium text-[#475569]">
        {selectedFile ? selectedFile.name : "Vous pouvez ajouter jusqu'à 10 images"}
      </p>
    </FormCard>
  )
}

export default VehicleEditImages
