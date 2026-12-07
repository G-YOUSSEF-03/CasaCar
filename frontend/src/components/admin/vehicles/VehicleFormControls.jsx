import { ChevronDown } from 'lucide-react'

export function FieldLabel({ children, required = false }) {
  return (
    <label className="mb-[9px] block text-[12px] font-black leading-none text-[#111827]">
      {children}
      {required ? <span className="text-[#ff101c]"> *</span> : null}
    </label>
  )
}

export function TextInput({ placeholder, suffix, icon: Icon, value, name, type = 'text', onChange, required = false }) {
  return (
    <div className="flex h-[34px] overflow-hidden rounded-[5px] border border-[#dbe1ea] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.02)] focus-within:border-[#ff101c] focus-within:ring-4 focus-within:ring-red-50">
      <input
        className="min-w-0 flex-1 bg-transparent px-[13px] text-[12px] font-medium text-[#111827] outline-none placeholder:text-[#7c8798]"
        placeholder={placeholder}
        name={name}
        type={type}
        value={value ?? ''}
        onChange={onChange}
        required={required}
      />
      {Icon ? (
        <span className="grid w-[42px] shrink-0 place-items-center text-[#64748b]">
          <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
        </span>
      ) : null}
      {suffix ? (
        <span className="grid w-[42px] shrink-0 place-items-center border-l border-[#dbe1ea] bg-white text-[12px] font-semibold text-[#111827]">
          {suffix}
        </span>
      ) : null}
    </div>
  )
}

export function SelectInput({ placeholder, value, name, options = [], onChange, required = false }) {
  if (onChange || options.length) {
    return (
      <div className="relative">
        <select
          name={name}
          value={value ?? ''}
          onChange={onChange}
          required={required}
          className={`h-[34px] w-full appearance-none rounded-[5px] border border-[#dbe1ea] bg-white px-[13px] pr-[38px] text-left text-[12px] font-medium shadow-[0_1px_2px_rgba(15,23,42,0.02)] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50 ${
            value ? 'text-[#111827]' : 'text-[#7c8798]'
          }`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          strokeWidth={2}
          className="pointer-events-none absolute right-[13px] top-1/2 -translate-y-1/2 text-[#64748b]"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      className="flex h-[34px] w-full items-center justify-between gap-3 rounded-[5px] border border-[#dbe1ea] bg-white px-[13px] text-left text-[12px] font-medium text-[#7c8798] shadow-[0_1px_2px_rgba(15,23,42,0.02)] transition hover:border-slate-300 focus:border-[#ff101c] focus:outline-none focus:ring-4 focus:ring-red-50"
    >
      <span className={value ? 'text-[#111827]' : ''}>{value || placeholder}</span>
      <ChevronDown size={15} strokeWidth={2} className="shrink-0 text-[#64748b]" />
    </button>
  )
}

export function FormField({ label, required, children }) {
  return (
    <div className="min-w-0">
      <FieldLabel required={required}>{label}</FieldLabel>
      {children}
    </div>
  )
}

export function FormCard({ title, children, className = '' }) {
  return (
    <section
      className={`rounded-[7px] border border-[#e5e7eb] bg-white p-[21px] shadow-[0_8px_22px_rgba(15,23,42,0.04)] ${className}`}
    >
      <h2 className="text-[15px] font-black leading-none text-[#111827]">{title}</h2>
      {children}
    </section>
  )
}
