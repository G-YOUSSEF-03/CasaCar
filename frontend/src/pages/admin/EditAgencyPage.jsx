import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  Baby,
  Car,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  Gauge,
  Headphones,
  Plus,
  Save,
  ShieldCheck,
  SquareParking,
  Trash2,
  Upload,
  Wifi,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import fallbackAgencyImage from '../../assets/images/about-agency-building.png'
import { adminApi } from '../../services/adminApi'
import { getApiError } from '../../services/api'

const initialForm = {
  name: '',
  city: '',
  status: 'active',
  address: '',
  phone: '',
  email: '',
  description: '',
}

const serviceOptions = [
  { value: 'navette_gratuite', label: 'Navette gratuite', icon: Car },
  { value: 'parking_gratuit', label: 'Parking gratuit', icon: SquareParking },
  { value: 'wifi_gratuit', label: 'Wi-Fi gratuit', icon: Wifi },
  { value: 'sieges_enfants', label: 'Sièges enfants', icon: Baby },
  { value: 'assistance_24_7', label: 'Assistance 24/7', icon: Headphones },
  { value: 'paiement_cb', label: 'Paiement CB', icon: CreditCard },
  { value: 'kilometrage_illimite', label: 'Kilométrage illimité', icon: Gauge },
  { value: 'assurance_incluse', label: 'Assurance incluse', icon: ShieldCheck },
]

const serviceLabelMap = serviceOptions.reduce((map, service) => {
  map[normalizeKey(service.value)] = service.value
  map[normalizeKey(service.label)] = service.value
  return map
}, {})

const dayOptions = ['Lundi - Dimanche', 'Lundi - Vendredi', 'Samedi - Dimanche', 'Jours fériés']
const cityOptions = ['Casablanca', 'Rabat', 'Tanger', 'Marrakech', 'Fès', 'Agadir']

function normalizeKey(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function firstValue(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '') ?? ''
}

function normalizeStatus(value) {
  const status = String(value || '').toLowerCase()
  return ['inactive', 'disabled', 'closed', 'inactif', 'inactive'].includes(status) ? 'inactive' : 'active'
}

function normalizeServices(value) {
  if (!value) return []

  if (typeof value === 'string') {
    try {
      return normalizeServices(JSON.parse(value))
    } catch {
      return value
        .split(',')
        .map((item) => serviceLabelMap[normalizeKey(item)] || normalizeKey(item))
        .filter(Boolean)
    }
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => serviceLabelMap[normalizeKey(item?.label || item?.name || item?.value || item)] || normalizeKey(item?.label || item?.name || item?.value || item))
      .filter(Boolean)
  }

  if (typeof value === 'object') {
    return Object.entries(value)
      .filter(([, enabled]) => Boolean(enabled))
      .map(([key]) => serviceLabelMap[normalizeKey(key)] || normalizeKey(key))
  }

  return []
}

function normalizeOpeningHours(value) {
  if (!value) {
    return [{ days: 'Lundi - Dimanche', hours: '08:00 - 20:00' }]
  }

  if (typeof value === 'string') {
    try {
      return normalizeOpeningHours(JSON.parse(value))
    } catch {
      return [{ days: 'Lundi - Dimanche', hours: value }]
    }
  }

  if (Array.isArray(value)) {
    const rows = value.map((item) => ({
      days: firstValue(item.days, item.day, item.label, item.name, 'Lundi - Dimanche'),
      hours: firstValue(item.hours, item.time, item.value, [item.open, item.close].filter(Boolean).join(' - '), '08:00 - 20:00'),
    }))

    return rows.length ? rows : [{ days: 'Lundi - Dimanche', hours: '08:00 - 20:00' }]
  }

  if (typeof value === 'object') {
    const rows = Object.entries(value).map(([days, hours]) => ({
      days,
      hours: typeof hours === 'object'
        ? firstValue(hours.hours, hours.time, [hours.open, hours.close].filter(Boolean).join(' - '))
        : String(hours),
    }))

    return rows.length ? rows : [{ days: 'Lundi - Dimanche', hours: '08:00 - 20:00' }]
  }

  return [{ days: 'Lundi - Dimanche', hours: '08:00 - 20:00' }]
}

function mapAgencyToForm(agency) {
  return {
    name: firstValue(agency.name, agency.nom, agency.title),
    city: firstValue(agency.city, agency.ville),
    status: normalizeStatus(firstValue(agency.rawStatus, agency.status, agency.statut)),
    address: firstValue(agency.address, agency.adresse),
    phone: firstValue(agency.phone, agency.telephone),
    email: firstValue(agency.email),
    description: firstValue(agency.description),
  }
}

function FieldLabel({ children, required = true }) {
  return (
    <label className="block text-[13px] font-black leading-none text-[#111827]">
      {children}
      {required ? <span className="text-[#ff101c]"> *</span> : null}
    </label>
  )
}

function TextInput({ label, name, value, onChange, required = true, type = 'text', className = '', helper }) {
  return (
    <div className={className}>
      <FieldLabel required={required}>{label}</FieldLabel>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="mt-[13px] h-[42px] w-full rounded-[5px] border border-[#d9e1ea] bg-white px-[15px] text-[13px] font-medium text-[#111827] outline-none transition placeholder:text-[#64748b] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
      />
      {helper ? <p className="mt-[7px] text-[11px] font-medium text-[#64748b]">{helper}</p> : null}
    </div>
  )
}

function SelectInput({ label, name, value, onChange, options, status = false }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="relative mt-[13px]">
        {status ? <span className="pointer-events-none absolute left-[15px] top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full bg-[#00a94f]" /> : null}
        <select
          name={name}
          value={value}
          onChange={onChange}
          required
          className={`h-[42px] w-full appearance-none rounded-[5px] border border-[#d9e1ea] bg-white px-[15px] pr-11 text-[13px] font-medium text-[#111827] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50 ${status ? 'pl-[33px]' : ''}`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} strokeWidth={2.2} className="pointer-events-none absolute right-[15px] top-1/2 -translate-y-1/2 text-[#0f172a]" aria-hidden="true" />
      </div>
    </div>
  )
}

function Card({ title, children, className = '' }) {
  return (
    <section className={`rounded-[7px] border border-[#e5e7eb] bg-white p-[24px] shadow-[0_8px_22px_rgba(15,23,42,0.05)] ${className}`}>
      <h2 className="text-[16px] font-black leading-none text-[#111827]">{title}</h2>
      {children}
    </section>
  )
}

function EditAgencyPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [agency, setAgency] = useState(null)
  const [form, setForm] = useState(initialForm)
  const [openingHours, setOpeningHours] = useState([])
  const [services, setServices] = useState([])
  const [currentImage, setCurrentImage] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadAgency() {
      setLoading(true)
      setError('')

      try {
        const result = await adminApi.agency(id)

        if (!active) return

        setAgency(result)
        setForm(mapAgencyToForm(result))
        setOpeningHours(normalizeOpeningHours(firstValue(result.opening_hours, result.schedules, result.schedule, result.hours)))
        setServices(normalizeServices(firstValue(result.services, result.available_services)))
        setCurrentImage(result.image || fallbackAgencyImage)
      } catch (loadError) {
        if (active) {
          setAgency(null)
          setError(getApiError(loadError))
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadAgency()

    return () => {
      active = false
    }
  }, [id])

  useEffect(() => () => {
    if (preview) {
      URL.revokeObjectURL(preview)
    }
  }, [preview])

  const imageSrc = preview || currentImage || fallbackAgencyImage
  const descriptionCount = useMemo(() => form.description.length, [form.description])
  const citySelectOptions = useMemo(
    () => Array.from(new Set([form.city, ...cityOptions].filter(Boolean))).map((city) => ({ value: city, label: city })),
    [form.city],
  )

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleOpeningHoursChange(index, key, value) {
    setOpeningHours((current) => current.map((row, rowIndex) => (
      rowIndex === index ? { ...row, [key]: value } : row
    )))
  }

  function addPeriod() {
    setOpeningHours((current) => [...current, { days: 'Lundi - Dimanche', hours: '08:00 - 20:00' }])
  }

  function removePeriod(index) {
    setOpeningHours((current) => current.length > 1 ? current.filter((_, rowIndex) => rowIndex !== index) : current)
  }

  function toggleService(value) {
    setServices((current) => (
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    ))
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0] || null

    if (preview) {
      URL.revokeObjectURL(preview)
    }

    setSelectedFile(file)
    setPreview(file ? URL.createObjectURL(file) : '')
  }

  function clearReplacementImage() {
    if (preview) {
      URL.revokeObjectURL(preview)
    }

    setSelectedFile(null)
    setPreview('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')

    const data = new FormData()

    Object.entries(form).forEach(([key, value]) => {
      data.append(key, value ?? '')
    })
    data.append('opening_hours', JSON.stringify(openingHours))
    data.append('schedules', JSON.stringify(openingHours))
    data.append('services', JSON.stringify(services))

    if (selectedFile) {
      data.append('image', selectedFile)
    }

    try {
      await adminApi.updateAgency(id, data)
      const refreshedAgency = await adminApi.agency(id)

      setAgency(refreshedAgency)
      setForm(mapAgencyToForm(refreshedAgency))
      setOpeningHours(normalizeOpeningHours(firstValue(refreshedAgency.opening_hours, refreshedAgency.schedules, refreshedAgency.schedule, refreshedAgency.hours)))
      setServices(normalizeServices(firstValue(refreshedAgency.services, refreshedAgency.available_services)))
      setCurrentImage(refreshedAgency.image || fallbackAgencyImage)
      clearReplacementImage()
      navigate('/admin/agencies')
    } catch (submitError) {
      setError(getApiError(submitError))
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-[1338px] pb-2">
        <p className="rounded-[7px] border border-[#e5e7eb] bg-white px-5 py-4 text-[13px] font-semibold text-[#334155] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
          Chargement de l'agence...
        </p>
      </div>
    )
  }

  if (!agency && error) {
    return (
      <div className="mx-auto w-full max-w-[1338px] pb-2">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
              Modifier l'agence
            </h1>
            <p className="mt-[12px] text-[13px] font-medium leading-6 text-[#334155]">
              Agences &gt; Modifier l'agence
            </p>
          </div>

          <Link
            to="/admin/agencies"
            className="inline-flex h-[43px] shrink-0 items-center justify-center gap-[12px] rounded-[5px] border border-[#d9e1ea] bg-white px-[21px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50 sm:mt-[13px]"
          >
            <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
            Retour à la liste
          </Link>
        </header>
        <p className="mt-4 rounded-[6px] border border-red-100 bg-red-50 px-4 py-3 text-[13px] font-semibold text-[#ff101c]">
          {error}
        </p>
      </div>
    )
  }

  if (!agency) {
    return (
      <div className="mx-auto w-full max-w-[1338px] pb-2">
        <p className="rounded-[7px] border border-[#e5e7eb] bg-white px-5 py-4 text-[13px] font-semibold text-[#334155] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
          Aucune agence trouvée.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1338px] pb-2">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-[27px] font-black leading-tight tracking-normal text-[#05070a]">
            Modifier l'agence
          </h1>
          <p className="mt-[12px] text-[13px] font-medium leading-6 text-[#334155]">
            Agences &gt; Modifier l'agence
          </p>
        </div>

        <Link
          to="/admin/agencies"
          className="inline-flex h-[43px] shrink-0 items-center justify-center gap-[12px] rounded-[5px] border border-[#d9e1ea] bg-white px-[21px] text-[13px] font-black text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.03)] transition hover:border-slate-300 hover:bg-slate-50 sm:mt-[13px]"
        >
          <ArrowLeft size={17} strokeWidth={2.2} aria-hidden="true" />
          Retour à la liste
        </Link>
      </header>

      {error ? (
        <p className="mt-4 rounded-[6px] border border-red-100 bg-red-50 px-4 py-3 text-[13px] font-semibold text-[#ff101c]">
          {error}
        </p>
      ) : null}

      <form className="mt-[35px]" onSubmit={handleSubmit}>
        <div className="grid gap-[16px] xl:grid-cols-[minmax(0,1.7fr)_minmax(360px,1fr)]">
          <div className="grid gap-[12px]">
            <Card title="Informations générales">
              <div className="mt-[36px] grid gap-x-[20px] gap-y-[28px] lg:grid-cols-[1.55fr_1fr_0.9fr]">
                <TextInput label="Nom de l'agence" name="name" value={form.name} onChange={handleChange} />
                <SelectInput
                  label="Ville"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  options={citySelectOptions}
                />
                <SelectInput
                  label="Statut"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  status
                  options={[
                    { value: 'active', label: 'Active' },
                    { value: 'inactive', label: 'Inactive' },
                  ]}
                />
                <TextInput
                  label="Adresse complète"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="lg:col-span-3"
                  helper="Entrez l'adresse complète de l'agence"
                />
                <TextInput label="Téléphone" name="phone" value={form.phone} onChange={handleChange} className="lg:col-span-[span_1]" />
                <TextInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} className="lg:col-span-2" />
              </div>

              <div className="mt-[28px]">
                <p className="text-[13px] font-black leading-none text-[#111827]">Horaires d'ouverture</p>
                <div className="mt-[14px] grid gap-[12px]">
                  {openingHours.map((row, index) => (
                    <div key={`${row.days}-${index}`} className="grid gap-[12px] sm:grid-cols-[minmax(180px,1fr)_minmax(170px,0.9fr)_46px]">
                      <div className="relative">
                        <select
                          value={row.days}
                          onChange={(event) => handleOpeningHoursChange(index, 'days', event.target.value)}
                          className="h-[42px] w-full appearance-none rounded-[5px] border border-[#d9e1ea] bg-white px-[15px] pr-10 text-[13px] font-medium text-[#111827] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
                        >
                          {Array.from(new Set([row.days, ...dayOptions].filter(Boolean))).map((option) => <option key={option} value={option}>{option}</option>)}
                        </select>
                        <ChevronDown size={15} strokeWidth={2.2} className="pointer-events-none absolute right-[15px] top-1/2 -translate-y-1/2 text-[#0f172a]" aria-hidden="true" />
                      </div>
                      <div className="relative">
                        <input
                          value={row.hours}
                          onChange={(event) => handleOpeningHoursChange(index, 'hours', event.target.value)}
                          className="h-[42px] w-full rounded-[5px] border border-[#d9e1ea] bg-white px-[15px] pr-11 text-[13px] font-medium text-[#111827] outline-none transition focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
                        />
                        <Clock size={16} strokeWidth={2} className="pointer-events-none absolute right-[15px] top-1/2 -translate-y-1/2 text-[#334155]" aria-hidden="true" />
                      </div>
                      <button
                        type="button"
                        onClick={() => removePeriod(index)}
                        className="grid h-[42px] w-full place-items-center rounded-[5px] border border-red-100 bg-white text-[#ff101c] transition hover:bg-red-50"
                        aria-label="Supprimer la période"
                      >
                        <Trash2 size={16} strokeWidth={2.2} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addPeriod}
                  className="mt-[12px] inline-flex h-[34px] w-full items-center justify-center gap-[8px] rounded-[5px] border border-dashed border-[#ff101c] bg-white text-[12px] font-black text-[#ff101c] transition hover:bg-red-50"
                >
                  <Plus size={15} strokeWidth={2.3} aria-hidden="true" />
                  Ajouter une période
                </button>
              </div>
            </Card>

            <Card title="Services disponibles">
              <div className="mt-[26px] grid gap-[13px] sm:grid-cols-2 xl:grid-cols-4">
                {serviceOptions.map(({ value, label, icon: Icon }) => {
                  const checked = services.includes(value)

                  return (
                    <label
                      key={value}
                      className="flex h-[42px] cursor-pointer items-center gap-[11px] rounded-[6px] border border-[#e1e7ef] bg-white px-[10px] transition hover:border-slate-300"
                    >
                      <span className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px] border ${checked ? 'border-[#ff101c] bg-[#ff101c] text-white' : 'border-[#cbd5e1] text-transparent'}`}>
                        <Check size={13} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(value)}
                        className="sr-only"
                      />
                      <Icon size={15} strokeWidth={2.2} className={checked ? 'text-[#ff101c]' : 'text-[#64748b]'} aria-hidden="true" />
                      <span className="min-w-0 truncate text-[12px] font-black text-[#111827]">{label}</span>
                    </label>
                  )
                })}
              </div>
            </Card>
          </div>

          <div className="grid gap-[16px]">
            <Card title="Image de l'agence">
              <div className="mt-[35px]">
                <p className="text-[13px] font-black text-[#111827]">Image actuelle</p>
                <img
                  src={imageSrc}
                  alt="Agence"
                  className="mt-[18px] h-[252px] w-full rounded-[5px] border border-[#d9e1ea] object-cover"
                  onError={(event) => {
                    event.currentTarget.src = fallbackAgencyImage
                  }}
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg,image/webp"
                  className="sr-only"
                  onChange={handleImageChange}
                />
                <div className="mt-[17px] grid gap-[12px] sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex h-[40px] items-center justify-center gap-[10px] rounded-[5px] border border-[#d9e1ea] bg-white px-4 text-[13px] font-black text-[#111827] transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    <Upload size={16} strokeWidth={2.2} aria-hidden="true" />
                    Remplacer
                  </button>
                  <button
                    type="button"
                    onClick={clearReplacementImage}
                    className="inline-flex h-[40px] items-center justify-center gap-[10px] rounded-[5px] border border-[#ff101c] bg-white px-4 text-[13px] font-black text-[#ff101c] transition hover:bg-red-50"
                  >
                    <Trash2 size={16} strokeWidth={2.2} aria-hidden="true" />
                    Supprimer
                  </button>
                </div>
                <p className="mt-[16px] text-[12px] font-medium text-[#64748b]">
                  Formats acceptés : JPG, PNG, WebP (max. 5MB)
                </p>
              </div>
            </Card>

            <Card title="Description (optionnelle)" className="h-full">
              <div className="relative mt-[30px]">
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  maxLength={500}
                  className="h-[190px] w-full resize-none rounded-[5px] border border-[#d9e1ea] bg-white px-[13px] py-[14px] text-[13px] font-medium leading-6 text-[#111827] outline-none transition placeholder:text-[#64748b] focus:border-[#ff101c] focus:ring-4 focus:ring-red-50"
                />
                <span className="absolute bottom-[12px] right-[12px] text-[11px] font-medium text-[#64748b]">
                  {descriptionCount}/500
                </span>
              </div>
            </Card>
          </div>
        </div>

        <footer className="mt-[16px] rounded-[7px] border border-[#e5e7eb] bg-white px-[22px] py-[21px] shadow-[0_8px_22px_rgba(15,23,42,0.05)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex h-[43px] w-full items-center justify-center rounded-[5px] border border-[#d9e1ea] bg-white px-[25px] text-[13px] font-black text-[#111827] transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-[43px] w-full items-center justify-center gap-[10px] rounded-[5px] bg-[#ff101c] px-[25px] text-[13px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] disabled:cursor-not-allowed disabled:bg-[#ff9aa0] sm:w-auto"
            >
              <Save size={16} strokeWidth={2.3} aria-hidden="true" />
              {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </div>
        </footer>
      </form>
    </div>
  )
}

export default EditAgencyPage
