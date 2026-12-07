import axios from 'axios'

const DEFAULT_BACKEND_BASE_URL = 'http://localhost:8000'

function getSafeToken() {
  try {
    return localStorage.getItem('token')
  } catch {
    return null
  }
}

const configuredApiUrl = import.meta.env.VITE_API_BASE_URL?.trim()
const configuredApiBaseUrl = configuredApiUrl
  ? configuredApiUrl.replace(/\/+$/, '').replace(/\/api$/i, '')
  : DEFAULT_BACKEND_BASE_URL

export const API_BASE_URL = configuredApiBaseUrl
export const API_URL = `${API_BASE_URL}/api`
export const API_ASSET_URL = API_BASE_URL
export const PLACEHOLDER_CAR_IMAGE = '/placeholder-car.svg'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getSafeToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  } else if (config.headers?.Authorization) {
    delete config.headers.Authorization
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      try {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      } catch {
        // Ignore storage cleanup failures.
      }

      if (!['/login', '/register'].includes(window.location.pathname)) {
        window.location.assign('/login')
      }
    }

    return Promise.reject(error)
  },
)

function getPayload(response) {
  const payload = response.data

  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload?.data)) {
    return payload.data
  }

  if (Array.isArray(payload?.data?.data)) {
    return payload.data.data
  }

  if (Array.isArray(payload?.cars)) {
    return payload.cars
  }

  if (Array.isArray(payload?.vehicles)) {
    return payload.vehicles
  }

  if (Array.isArray(payload?.favorites)) {
    return payload.favorites
  }

  if (Array.isArray(payload?.reservations)) {
    return payload.reservations
  }

  if (Array.isArray(payload?.offers)) {
    return payload.offers
  }

  if (Array.isArray(payload?.agencies)) {
    return payload.agencies
  }

  if (
    payload?.car ||
    payload?.vehicle ||
    payload?.favorite ||
    payload?.reservation ||
    payload?.offer ||
    payload?.agency
  ) {
    return (
      payload.car ??
      payload.vehicle ??
      payload.favorite ??
      payload.reservation ??
      payload.offer ??
      payload.agency
    )
  }

  return payload?.data ?? payload
}

function getPaginatedPayload(response) {
  const payload = response.data
  const items = getPayload(response)
  const data = Array.isArray(items) ? items : []
  const metaSource = payload?.meta ?? payload

  return {
    data,
    meta: {
      currentPage: Number(metaSource?.current_page || 1),
      lastPage: Number(metaSource?.last_page || 1),
      perPage: Number(metaSource?.per_page || data.length || 0),
      total: Number(metaSource?.total || data.length || 0),
      from: Number(metaSource?.from || (data.length ? 1 : 0)),
      to: Number(metaSource?.to || data.length || 0),
    },
    links: payload?.links || [],
  }
}

export function getApiError(error) {
  const validationErrors = error.response?.data?.errors

  if (validationErrors && typeof validationErrors === 'object') {
    const firstError = Object.values(validationErrors).flat().find(Boolean)

    if (firstError) {
      return firstError
    }
  }

  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    'Une erreur est survenue. Veuillez réessayer.'
  )
}

export function getAssetUrl(path) {
  if (!path) {
    return ''
  }

  if (/^https?:\/\//i.test(path)) {
    return path
  }

  const cleanPath = String(path).replace(/^\/+/, '')

  if (cleanPath.startsWith('storage/') || cleanPath.startsWith('uploads/')) {
    return `${API_ASSET_URL}/${cleanPath}`
  }

  if (!cleanPath.includes('/')) {
    return `${API_ASSET_URL}/storage/cars/${cleanPath}`
  }

  return `${API_ASSET_URL}/storage/${cleanPath}`
}

export function getCarImageUrl(car) {
  const primaryImage = Array.isArray(car?.images)
    ? car.images.find((img) => img?.is_primary)?.image_path ||
      car.images.find((img) => img?.is_primary)?.image_url ||
      car.images.find((img) => img?.is_primary)?.url ||
      car.images.find((img) => img?.is_primary)?.path
    : ''
  const firstImage = Array.isArray(car?.images) ? car.images[0] : ''
  const firstPhoto = Array.isArray(car?.photos) ? car.photos[0] : ''
  const image =
    typeof car === 'string'
      ? car
      : car?.image_url ||
        car?.image ||
        car?.main_image ||
        primaryImage ||
        firstImage?.image_path ||
        firstImage?.image_url ||
        firstImage?.url ||
        firstImage?.path ||
        firstImage ||
        firstPhoto?.image_path ||
        firstPhoto?.image_url ||
        firstPhoto?.url ||
        firstPhoto?.path ||
        firstPhoto

  if (!image) {
    return PLACEHOLDER_CAR_IMAGE
  }

  if (typeof image !== 'string') {
    return PLACEHOLDER_CAR_IMAGE
  }

  const cleanImage = String(image)

  if (/^https?:\/\//i.test(cleanImage)) {
    return cleanImage
  }

  if (cleanImage.startsWith('/storage')) {
    return `${API_ASSET_URL}${cleanImage}`
  }

  const cleanPath = cleanImage.replace(/^\/+/, '')

  if (cleanPath.startsWith('storage/')) {
    return `${API_ASSET_URL}/${cleanPath}`
  }

  return `${API_ASSET_URL}/storage/${cleanPath}`
}

async function request(config) {
  const response = await api.request(config)
  return getPayload(response)
}

export const carsApi = {
  list: (params) => request({ url: '/cars', method: 'GET', params }),
  listPaginated: async (params) => {
    const response = await api.request({ url: '/cars', method: 'GET', params })
    return getPaginatedPayload(response)
  },
  getById: (id) => request({ url: `/cars/${id}`, method: 'GET' }),
}

export const favoritesApi = {
  list: () => request({ url: '/favorites', method: 'GET' }),
  add: (carId) => request({ url: `/favorites/${carId}`, method: 'POST' }),
  remove: (carId) => request({ url: `/favorites/${carId}`, method: 'DELETE' }),
}

export const reservationsApi = {
  list: () => request({ url: '/reservations', method: 'GET' }),
  create: (payload) => request({ url: '/reservations', method: 'POST', data: payload }),
}

export const offersApi = {
  list: (params) => request({ url: '/offers', method: 'GET', params }),
}

export const agenciesApi = {
  list: (params) => request({ url: '/agencies', method: 'GET', params }),
}

export default api
