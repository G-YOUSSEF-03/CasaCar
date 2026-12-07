import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import VehicleGeneralInfoForm from '../../components/admin/vehicles/VehicleGeneralInfoForm'
import VehicleImageUpload from '../../components/admin/vehicles/VehicleImageUpload'
import VehicleOptions from '../../components/admin/vehicles/VehicleOptions'
import VehiclePricingForm from '../../components/admin/vehicles/VehiclePricingForm'
import VehicleStatusForm from '../../components/admin/vehicles/VehicleStatusForm'
import { adminApi } from '../../services/adminApi'
import { getApiError } from '../../services/api'

const initialForm = {
  brand: '',
  model: '',
  year: '',
  matricule: '',
  price_per_day: '',
  image: null,
  status: 'available',
  description: '',
  category_id: '',
  agency_id: '',
  fuel: '',
  transmission: '',
  seats: '',
  bags: '',
  doors: '',
  power: '',
  consumption: '',
}

function getValidationErrors(error) {
  const errors = error.response?.data?.errors

  if (!errors || typeof errors !== 'object') {
    return []
  }

  return Object.values(errors).flat().filter(Boolean)
}

function AddVehiclePage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [equipments, setEquipments] = useState([])
  const [categories, setCategories] = useState([])
  const [agencies, setAgencies] = useState([])
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingOptions, setLoadingOptions] = useState(true)
  const [error, setError] = useState('')
  const [validationErrors, setValidationErrors] = useState([])
  const [success, setSuccess] = useState('')

  useEffect(() => {
    let active = true

    async function loadOptions() {
      setLoadingOptions(true)

      try {
        const [categoryItems, agencyItems] = await Promise.all([
          adminApi.categoriesRaw(),
          adminApi.agenciesRaw(),
        ])

        if (active) {
          setCategories(categoryItems.map((category) => ({ value: String(category.id), label: category.name })))
          setAgencies(agencyItems.map((agency) => ({ value: String(agency.id), label: agency.name })))
        }
      } catch (loadError) {
        if (active) {
          setError(getApiError(loadError))
        }
      } finally {
        if (active) {
          setLoadingOptions(false)
        }
      }
    }

    loadOptions()

    return () => {
      active = false
    }
  }, [])

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview)
  }, [preview])

  const pricing = useMemo(() => ({
    price_per_day: form.price_per_day,
    consumption: form.consumption,
    description: form.description,
  }), [form])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0] || null

    if (preview) {
      URL.revokeObjectURL(preview)
    }

    setForm((current) => ({ ...current, image: file }))
    setPreview(file ? URL.createObjectURL(file) : '')
  }

  function clearImage() {
    if (preview) {
      URL.revokeObjectURL(preview)
    }

    setForm((current) => ({ ...current, image: null }))
    setPreview('')
  }

  function toggleEquipment(option) {
    setEquipments(prev =>
      prev.includes(option)
        ? prev.filter(item => item !== option)
        : [...prev, option]
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setValidationErrors([])
    setSuccess('')

    const data = new FormData()

    Object.entries(form).forEach(([key, value]) => {
      if (value !== '' && value !== null) {
        data.append(key, value)
      }
    })

    data.append('equipments', JSON.stringify(equipments))

    try {
      await adminApi.createVehicle(data)
      setSuccess('Véhicule ajouté avec succès.')
      navigate('/admin/vehicles')
    } catch (submitError) {
      setValidationErrors(getValidationErrors(submitError))
      setError(getApiError(submitError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="mx-auto w-full max-w-[1388px] pb-2" onSubmit={handleSubmit}>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-[20px]">
          <Link
            to="/admin/vehicles"
            className="mt-[9px] grid h-6 w-6 shrink-0 place-items-center rounded-full text-[#111827] transition hover:bg-slate-100"
            aria-label="Retour aux véhicules"
          >
            <ArrowLeft size={21} strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <div className="min-w-0">
            <h1 className="text-[26px] font-black leading-tight tracking-normal text-[#05070a]">
              Ajouter un véhicule
            </h1>
            <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
              Ajoutez un nouveau véhicule à votre flotte.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-[15px] sm:pt-[4px]">
          <Link
            to="/admin/vehicles"
            className="inline-flex h-[36px] items-center rounded-[5px] border border-[#dbe1ea] bg-white px-[22px] text-[12px] font-black text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={loading || loadingOptions}
            className="h-[36px] rounded-[5px] bg-[#ff101c] px-[22px] text-[12px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] disabled:cursor-not-allowed disabled:bg-[#ff9aa0]"
          >
            {loading ? 'Enregistrement...' : 'Enregistrer le véhicule'}
          </button>
        </div>
      </header>

      {error ? (
        <div className="mt-4 rounded-[6px] border border-red-100 bg-red-50 px-4 py-3 text-[13px] font-semibold text-[#ff101c]">
          {error}
          {validationErrors.length ? (
            <ul className="mt-2 list-disc pl-5 font-medium">
              {validationErrors.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {success ? (
        <p className="mt-4 rounded-[6px] border border-green-100 bg-green-50 px-4 py-3 text-[13px] font-semibold text-[#00a63e]">
          {success}
        </p>
      ) : null}

      <main className="mt-[22px] grid min-w-0 gap-[14px] xl:grid-cols-[minmax(0,1.95fr)_minmax(360px,1fr)]">
        <VehicleGeneralInfoForm vehicle={form} categories={categories} agencies={agencies} onChange={handleChange} />
        <VehicleImageUpload file={form.image} preview={preview} onChange={handleImageChange} onClear={clearImage} />
        <VehiclePricingForm pricing={pricing} onChange={handleChange} />
        <VehicleStatusForm status={form.status} onChange={handleChange} />
      </main>

      <div className="mt-[14px]">
        <VehicleOptions selectedOptions={equipments} onToggle={toggleEquipment} />
      </div>
    </form>
  )
}

export default AddVehiclePage
