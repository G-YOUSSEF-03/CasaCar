import { Building2, Upload } from 'lucide-react'
import logoImage from '../../../assets/images/casacar-logo.png'

function Field({ label, value, className = '' }) {
  return (
    <label className={className}>
      <span className="text-[11px] font-black leading-none text-[#111827]">{label}</span>
      <input
        defaultValue={value}
        className="mt-[9px] h-[36px] w-full rounded-[5px] border border-[#d9e1ea] bg-white px-[12px] text-[12px] font-medium text-[#0f172a] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
      />
    </label>
  )
}

function CompanySettingsCard() {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white p-[22px] shadow-[0_8px_22px_rgba(15,23,42,0.05)] xl:col-span-7">
      <header className="flex items-center gap-[17px]">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#ffe1e4] text-[#ff101c]">
          <Building2 size={18} strokeWidth={2.1} aria-hidden="true" />
        </span>
        <h2 className="text-[16px] font-black text-[#111827]">Informations de l'entreprise</h2>
      </header>

      <div className="mt-[20px] grid gap-[26px] lg:grid-cols-[1fr_210px]">
        <div className="grid gap-[15px] sm:grid-cols-2">
          <Field label="Nom de l'entreprise" value="CasaCar" className="sm:col-span-2" />
          <Field label="Email de contact" value="contact@casacar.ma" />
          <Field label="Téléphone" value="+212 5 22 53 90 00" />
          <Field
            label="Adresse"
            value="Aéroport Mohammed V, Nouasseur, Casablanca 20290"
            className="sm:col-span-2"
          />
          <button
            type="button"
            className="mt-[11px] inline-flex h-[34px] w-fit items-center justify-center rounded-[5px] bg-[#ff101c] px-[17px] text-[12px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] sm:col-span-2"
          >
            Enregistrer les modifications
          </button>
        </div>

        <div>
          <p className="text-[11px] font-medium text-[#111827]">Logo de l'entreprise</p>
          <div className="mt-[9px] grid h-[130px] place-items-center rounded-[5px] border border-[#d9e1ea] bg-white px-6">
            <img src={logoImage} alt="CasaCar" className="h-[80px] w-[160px] object-contain" />
          </div>
          <p className="mt-[16px] text-[12px] font-medium text-[#334155]">
            Formats acceptés : PNG, JPG, SVG
          </p>
          <button
            type="button"
            className="mt-[17px] inline-flex h-[41px] w-full items-center justify-center gap-[11px] rounded-[5px] border border-[#d9e1ea] bg-white px-[16px] text-[12px] font-black text-[#111827] transition hover:border-slate-300 hover:bg-slate-50"
          >
            <Upload size={16} strokeWidth={2.1} aria-hidden="true" />
            Changer le logo
          </button>
        </div>
      </div>
    </section>
  )
}

export default CompanySettingsCard
