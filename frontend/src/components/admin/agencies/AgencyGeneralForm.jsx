import { ChevronDown } from 'lucide-react'

function FieldLabel({ children, required = true }) {
  return (
    <label className="text-[12px] font-black leading-none text-[#111827]">
      {children}
      {required ? <span className="text-[#ff101c]"> *</span> : null}
    </label>
  )
}

function TextInput({ label, placeholder, className = '', type = 'text' }) {
  return (
    <div className={className}>
      <FieldLabel>{label}</FieldLabel>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-[14px] h-[47px] w-full rounded-[5px] border border-[#d9e1ea] bg-white px-[15px] text-[13px] font-medium text-[#111827] outline-none transition placeholder:text-[#64748b] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
      />
    </div>
  )
}

function SelectInput({ label, value, placeholder, options }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="relative mt-[14px]">
        <select
          defaultValue={value || ''}
          className="h-[47px] w-full appearance-none rounded-[5px] border border-[#d9e1ea] bg-white px-[15px] pr-11 text-[13px] font-medium text-[#111827] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          size={17}
          strokeWidth={2.2}
          className="pointer-events-none absolute right-[15px] top-1/2 -translate-y-1/2 text-[#0f172a]"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

function AgencyGeneralForm() {
  return (
    <section className="rounded-[7px] border border-[#e5e7eb] bg-white px-[27px] py-[24px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
      <h2 className="text-[16px] font-black leading-none text-[#111827]">Informations générales</h2>

      <div className="mt-[38px] grid gap-x-[33px] gap-y-[29px] lg:grid-cols-3">
        <TextInput label="Nom de l'agence" placeholder="Ex: Agence Casablanca" />
        <SelectInput
          label="Ville"
          placeholder="Sélectionnez une ville"
          options={['Casablanca', 'Rabat', 'Tanger', 'Marrakech']}
        />
        <SelectInput label="Statut" value="Active" options={['Active', 'Inactive']} />

        <TextInput
          label="Adresse complète"
          placeholder="Ex: 123, Boulevard Mohammed V, Casablanca 20000"
          className="lg:col-span-3"
        />

        <TextInput label="Téléphone" placeholder="Ex: 05 22 12 34 56" className="lg:col-span-1" />
        <TextInput
          label="Email"
          placeholder="Ex: casablanca@casacar.ma"
          type="email"
          className="lg:col-span-2"
        />
      </div>
    </section>
  )
}

export default AgencyGeneralForm
