import { Image } from 'lucide-react'
import agencyBuildingImage from '../../../assets/images/about-agency-building.png'

function AgencyImageUpload() {
  return (
    <section className="h-full rounded-[7px] border border-[#e5e7eb] bg-white px-[27px] py-[23px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <h2 className="text-[16px] font-black leading-none text-[#111827]">Image de l'agence</h2>

      <div className="mt-[30px] grid gap-[29px] md:grid-cols-[minmax(250px,1.15fr)_minmax(210px,0.9fr)] md:items-start">
        <label className="flex h-[228px] cursor-pointer flex-col items-center justify-center rounded-[6px] border border-dashed border-[#94a3b8] bg-white px-5 text-center transition hover:border-[#ff101c] hover:bg-red-50/30">
          <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" />
          <Image size={31} strokeWidth={1.8} className="text-[#7c8798]" aria-hidden="true" />
          <span className="mt-[17px] text-[13px] font-medium text-[#0f172a]">
            Cliquez pour sélectionner une image
          </span>
          <span className="mt-[8px] text-[11px] font-medium text-[#64748b]">ou glissez-déposez ici</span>
          <span className="mt-[9px] text-[11px] font-medium text-[#64748b]">
            PNG, JPG ou WEBP (max. 2MB)
          </span>
        </label>

        <div>
          <p className="text-[13px] font-black text-[#111827]">Aperçu</p>
          <img
            src={agencyBuildingImage}
            alt="Aperçu de l'agence"
            className="mt-[22px] h-[190px] w-full rounded-[6px] object-cover shadow-[0_4px_14px_rgba(15,23,42,0.08)]"
          />
        </div>
      </div>
    </section>
  )
}

export default AgencyImageUpload
