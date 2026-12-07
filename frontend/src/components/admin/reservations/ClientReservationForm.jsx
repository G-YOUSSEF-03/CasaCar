import { ChevronDown, Plus, User } from 'lucide-react'

function FieldLabel({ children, required = false }) {
  return (
    <label className="mb-[9px] block text-[12px] font-black leading-none text-[#111827]">
      {children}
      {required ? <span className="text-[#ff101c]"> *</span> : null}
    </label>
  )
}

function TextInput({ placeholder }) {
  return (
    <input
      className="h-[34px] w-full rounded-[5px] border border-[#dbe1ea] bg-white px-[13px] text-[12px] font-medium text-[#111827] outline-none shadow-[0_1px_2px_rgba(15,23,42,0.02)] placeholder:text-[#64748b] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
      placeholder={placeholder}
    />
  )
}

function SelectButton({ placeholder }) {
  return (
    <button
      type="button"
      className="flex h-[34px] w-full items-center justify-between gap-3 rounded-[5px] border border-[#dbe1ea] bg-white px-[13px] text-left text-[12px] font-medium text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition hover:border-slate-300 focus:border-[#ff101c] focus:outline-none focus:ring-4 focus:ring-red-50"
    >
      <span className="truncate">{placeholder}</span>
      <ChevronDown size={15} strokeWidth={2} className="shrink-0 text-[#0f172a]" aria-hidden="true" />
    </button>
  )
}

function FormCard({ icon: Icon, title, children, className = '' }) {
  return (
    <section className={`rounded-[7px] border border-[#e5e7eb] bg-white p-[16px] shadow-[0_8px_22px_rgba(15,23,42,0.04)] ${className}`}>
      <div className="flex items-center gap-[13px]">
        {Icon ? <Icon size={18} strokeWidth={2} className="text-[#0f2a4d]" aria-hidden="true" /> : null}
        <h2 className="text-[15px] font-black leading-none text-[#111827]">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function ClientReservationForm() {
  return (
    <FormCard icon={User} title="Informations client" className="min-h-[522px]">
      <div className="mt-[29px]">
        <FieldLabel required>Client</FieldLabel>
        <div className="grid gap-[10px] sm:grid-cols-[minmax(0,1fr)_119px]">
          <SelectButton placeholder="Sélectionnez un client" />
          <button
            type="button"
            className="inline-flex h-[34px] items-center justify-center gap-[8px] rounded-[5px] border border-[#dbe1ea] bg-white px-[12px] text-[12px] font-black text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition hover:border-slate-300"
          >
            <Plus size={15} strokeWidth={2.4} aria-hidden="true" />
            Nouveau client
          </button>
        </div>
      </div>

      <div className="mt-[18px] grid gap-[16px]">
        <div>
          <FieldLabel required>Nom complet</FieldLabel>
          <TextInput placeholder="Entrez le nom complet" />
        </div>
        <div>
          <FieldLabel required>Âge</FieldLabel>
          <TextInput placeholder="Entrez l'âge" />
        </div>
        <div>
          <FieldLabel required>Téléphone</FieldLabel>
          <TextInput placeholder="Entrez le numéro de téléphone" />
        </div>
        <div>
          <FieldLabel required>Email</FieldLabel>
          <TextInput placeholder="Entrez l'email du client" />
        </div>
        <div>
          <FieldLabel>Adresse (optionnel)</FieldLabel>
          <TextInput placeholder="Entrez l'adresse du client" />
        </div>
        <div>
          <FieldLabel>Pièce d'identité (optionnel)</FieldLabel>
          <TextInput placeholder="" />
        </div>
      </div>
    </FormCard>
  )
}

export { FieldLabel, FormCard, SelectButton, TextInput }
export default ClientReservationForm
