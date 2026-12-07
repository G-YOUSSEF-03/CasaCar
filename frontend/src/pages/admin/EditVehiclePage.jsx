import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import VehicleEditImages from '../../components/admin/vehicles/VehicleEditImages'
import VehicleGeneralInfoForm from '../../components/admin/vehicles/VehicleGeneralInfoForm'
import VehicleOptions from '../../components/admin/vehicles/VehicleOptions'
import VehiclePricingForm from '../../components/admin/vehicles/VehiclePricingForm'
import VehicleStatusForm from '../../components/admin/vehicles/VehicleStatusForm'
import { adminApi } from '../../services/adminApi'
import { API_ASSET_URL, getApiError, PLACEHOLDER_CAR_IMAGE } from '../../services/api'

const initialForm = {
  brand: '',
  model: '',
  year: '',
  matricule: '',
  price_per_day: '',
  status: 'available',
  description: '',
  category_id: '',
  agency_id: '',
  transmission: '',
  fuel: '',
  seats: '',
  bags: '',
  doors: '',
  power: '',
  consumption: '',
}

function normalizeEquipments(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean).map(String)
  }

  if (typeof value !== 'string' || !value.trim()) {
    return []
  }

  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed.filter(Boolean).map(String) : []
  } catch {
    return value.split(',').map((item) => item.trim()).filter(Boolean)
  }
}

function getValidationErrors(error) {
  const errors = error.response?.data?.errors

  if (!errors || typeof errors !== 'object') {
    return []
  }

  return Object.values(errors).flat().filter(Boolean)
}

function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '') ?? ''
}

function stringifyId(value) {
  const resolved = firstDefined(value)
  return resolved === '' ? '' : String(resolved)
}

function imageFromItem(item) {
  return typeof item === 'string'
    ? item
    : firstDefined(item?.image_url, item?.image_path, item?.url, item?.path, item?.image)
}

function carImageUrl(car = {}) {
  const primaryImage = Array.isArray(car.images)
    ? car.images.find((item) => item?.is_primary)
    : null
  const firstImage = Array.isArray(car.images) ? car.images[0] : null
  const firstPhoto = Array.isArray(car.photos) ? car.photos[0] : null

  const image = firstDefined(
    car.image_url,
    car.image,
    imageFromItem(primaryImage),
    imageFromItem(firstImage),
    imageFromItem(firstPhoto),
  )

  if (!image) {
    return PLACEHOLDER_CAR_IMAGE
  }

  if (/^(https?:|data:|blob:|\/assets\/|\/src\/)/i.test(String(image))) {
    return String(image)
  }

  const cleanPath = String(image).replace(/^\/+/, '')

  if (cleanPath.startsWith('storage/')) {
    return `${API_ASSET_URL}/${cleanPath}`
  }

  return `${API_ASSET_URL}/storage/${cleanPath}`
}

function mapVehicleToForm(vehicle = {}) {
  return {
    brand: firstDefined(vehicle.brand, vehicle.marque),
    model: firstDefined(vehicle.model, vehicle.modele, vehicle.name),
    year: firstDefined(vehicle.year, vehicle.annee),
    matricule: firstDefined(vehicle.matricule, vehicle.registration, vehicle.license_plate, vehicle.plate_number),
    price_per_day: firstDefined(vehicle.price_per_day, vehicle.daily_price, vehicle.price),
    status: firstDefined(vehicle.status, 'available'),
    description: firstDefined(vehicle.description),
    category_id: stringifyId(firstDefined(vehicle.category_id, vehicle.category?.id, vehicle.categoryId)),
    agency_id: stringifyId(firstDefined(vehicle.agency_id, vehicle.agency?.id, vehicle.agencyId)),
    transmission: firstDefined(vehicle.transmission),
    fuel: firstDefined(vehicle.fuel, vehicle.fuel_type, vehicle.carburant),
    seats: firstDefined(vehicle.seats, vehicle.places),
    bags: firstDefined(vehicle.bags, vehicle.luggage, vehicle.bagages),
    doors: firstDefined(vehicle.doors, vehicle.portes),
    power: firstDefined(vehicle.power, vehicle.puissance),
    consumption: firstDefined(vehicle.consumption, vehicle.consommation),
  }
}

function areValuesEqual(nextValue, previousValue) {
  return String(nextValue ?? '') === String(previousValue ?? '')
}

function areStringArraysEqual(nextValue, previousValue) {
  if (nextValue.length !== previousValue.length) {
    return false
  }

  return nextValue.every((value, index) => value === previousValue[index])
}

function hasVehicleImage(vehicle = {}) {
  return Boolean(
    firstDefined(vehicle.image, vehicle.image_url, vehicle.main_image) ||
    (Array.isArray(vehicle.images) && vehicle.images.length) ||
    (Array.isArray(vehicle.photos) && vehicle.photos.length)
  )
}

function mergeVehicleUpdate(previousVehicle, updatedVehicle) {
  if (!updatedVehicle || typeof updatedVehicle !== 'object') {
    return previousVehicle
  }

  const nextVehicle = { ...previousVehicle, ...updatedVehicle }

  if (!hasVehicleImage(updatedVehicle) && hasVehicleImage(previousVehicle)) {
    nextVehicle.image = previousVehicle.image
    nextVehicle.image_url = previousVehicle.image_url
    nextVehicle.main_image = previousVehicle.main_image
    nextVehicle.images = previousVehicle.images
    nextVehicle.photos = previousVehicle.photos
  }

  return nextVehicle
}

function appendNormalVehicleFields(data, form, equipments) {
  Object.entries(form).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      data.append(key, value)
    }
  })

  data.append('equipments', JSON.stringify(equipments))
}

function EditVehiclePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [savedForm, setSavedForm] = useState(initialForm)
  const [equipments, setEquipments] = useState([])
  const [savedEquipments, setSavedEquipments] = useState([])
  const [loadedVehicle, setLoadedVehicle] = useState(null)
  const [currentImage, setCurrentImage] = useState('')
  const [selectedImageFile, setSelectedImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [categories, setCategories] = useState([])
  const [agencies, setAgencies] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [validationErrors, setValidationErrors] = useState([])

  useEffect(() => {
    let active = true

    async function loadVehicle() {
      setLoading(true)
      setError('')

      try {
        const [vehicle, categoryItems, agencyItems] = await Promise.all([
          adminApi.vehicle(id),
          adminApi.categoriesRaw(),
          adminApi.agenciesRaw(),
        ])

        if (!active) {
          return
        }

        const nextForm = mapVehicleToForm(vehicle)
        const nextEquipments = normalizeEquipments(vehicle.equipments)

        setLoadedVehicle(vehicle)
        setForm(nextForm)
        setSavedForm(nextForm)
        setCurrentImage(carImageUrl(vehicle))
        setEquipments(nextEquipments)
        setSavedEquipments(nextEquipments)
        setCategories(categoryItems.map((category) => ({ value: String(category.id), label: category.name })))
        setAgencies(agencyItems.map((agency) => ({ value: String(agency.id), label: agency.name })))
      } catch (loadError) {
        if (active) {
          setError(getApiError(loadError))
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadVehicle()

    return () => {
      active = false
    }
  }, [id])

  useEffect(() => () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }
  }, [imagePreview])

  const pricing = useMemo(() => ({
    price_per_day: form.price_per_day,
    consumption: form.consumption,
    description: form.description,
  }), [form])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function toggleEquipment(option) {
    setEquipments(prev =>
      prev.includes(option)
        ? prev.filter(item => item !== option)
        : [...prev, option]
    )
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0] || null

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }

    setSelectedImageFile(file)
    setImagePreview(file ? URL.createObjectURL(file) : '')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setValidationErrors([])

    const data = selectedImageFile ? new FormData() : {}

    if (selectedImageFile) {
      appendNormalVehicleFields(data, form, equipments)
      data.append('image', selectedImageFile)
    } else {
      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && !areValuesEqual(value, savedForm[key])) {
          data[key] = value
        }
      })

      if (!areStringArraysEqual(equipments, savedEquipments)) {
        data.equipments = equipments
      }
    }

    try {
      const updatedVehicle = await adminApi.updateVehicle(id, data)
      const refreshedVehicle = await adminApi.vehicle(id)
      const vehicle = mergeVehicleUpdate(mergeVehicleUpdate(loadedVehicle, updatedVehicle), refreshedVehicle)
      const nextForm = mapVehicleToForm(vehicle)
      const nextEquipments = normalizeEquipments(vehicle?.equipments ?? equipments)

      setLoadedVehicle(vehicle)
      setForm(nextForm)
      setSavedForm(nextForm)
      setEquipments(nextEquipments)
      setSavedEquipments(nextEquipments)
      setCurrentImage(carImageUrl(vehicle))
      setSelectedImageFile(null)
      setImagePreview('')
      navigate('/admin/vehicles')
    } catch (submitError) {
      setValidationErrors(getValidationErrors(submitError))
      setError(getApiError(submitError))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="mx-auto w-full max-w-[1468px] pb-2" onSubmit={handleSubmit}>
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
              Modifier le véhicule
            </h1>
            <p className="mt-[9px] text-[13px] font-medium leading-6 text-[#334155]">
              Modifiez les informations du véhicule dans votre flotte.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-[24px] sm:pt-[4px]">
          <Link
            to="/admin/vehicles"
            className="inline-flex h-[38px] items-center rounded-[5px] border border-[#dbe1ea] bg-white px-[28px] text-[12px] font-black text-[#111827] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-slate-300"
          >
            Annuler
          </Link>
          <button
            type="submit"
            disabled={loading || saving}
            className="h-[38px] rounded-[5px] bg-[#ff101c] px-[25px] text-[12px] font-black text-white shadow-[0_8px_18px_rgba(255,16,28,0.22)] transition hover:bg-[#df0611] disabled:cursor-not-allowed disabled:bg-[#ff9aa0]"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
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

      <main className="mt-[22px] grid min-w-0 gap-[10px] xl:grid-cols-[minmax(0,1.6fr)_minmax(430px,1fr)]">
        <VehicleGeneralInfoForm vehicle={form} categories={categories} agencies={agencies} onChange={handleChange} />
        <VehicleEditImages
          image={currentImage}
          selectedFile={selectedImageFile}
          preview={imagePreview}
          onChange={handleImageChange}
        />
        <VehiclePricingForm pricing={pricing} onChange={handleChange} />
        <VehicleStatusForm status={form.status} onChange={handleChange} />
      </main>

      <div className="mt-[12px]">
        <VehicleOptions selectedOptions={equipments} onToggle={toggleEquipment} />
      </div>
    </form>
  )
}

export default EditVehiclePage
