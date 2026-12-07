import { Image, X } from 'lucide-react'
import { FormCard } from './VehicleFormControls'

function VehicleImageUpload({ file, preview, onChange, onClear }) {
  return (
    <FormCard title="Images du véhicule" className="h-full">
      <label className="mt-[20px] flex min-h-[192px] cursor-pointer flex-col items-center justify-center rounded-[6px] border border-dashed border-[#cfd6e2] bg-white px-5 text-center transition hover:border-[#ff101c]">
        <Image size={21} strokeWidth={1.7} className="text-[#64748b]" aria-hidden="true" />
        <p className="mt-[21px] text-[12px] font-medium text-[#475569]">
          Cliquez pour télécharger ou glissez-déposez
        </p>
        <p className="mt-[8px] text-[11px] font-medium text-[#475569]">
          PNG, JPG ou WEBP (max. 5 Mo)
        </p>
        <span className="mt-[18px] inline-flex h-[34px] items-center rounded-[5px] border border-[#dbe1ea] bg-white px-[18px] text-[12px] font-black text-[#111827] transition hover:border-slate-300">
          Sélectionner un fichier
        </span>
        <input type="file" name="image" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={onChange} />
      </label>

      {preview ? (
        <div className="mt-[15px] grid grid-cols-4 gap-[14px]">
          <div className="relative overflow-visible rounded-[6px]">
            <img
              src={preview}
              alt=""
              className="h-[75px] w-full rounded-[6px] object-cover shadow-[0_4px_12px_rgba(15,23,42,0.1)]"
            />
            <button
              type="button"
              className="absolute -right-[8px] -top-[8px] grid h-[18px] w-[18px] place-items-center rounded-full bg-white text-[#ff101c] shadow-[0_2px_6px_rgba(15,23,42,0.18)]"
              aria-label="Retirer l'image"
              onClick={onClear}
            >
              <X size={13} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <p className="mt-[13px] text-[12px] font-medium text-[#475569]">
        {file ? file.name : 'Vous pouvez ajouter une image principale'}
      </p>
    </FormCard>
  )
}

export default VehicleImageUpload
