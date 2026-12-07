import fallbackAgencyImage from '../assets/images/about-agency-building.png'
import fallbackOfferImage from '../assets/images/casacar-landing-hero.png'
import api, { API_ASSET_URL, getAssetUrl, getCarImageUrl, PLACEHOLDER_CAR_IMAGE } from './api'

function payload(response) {
  const data = response.data
  const resolved = data?.data?.data ?? data?.data ?? data ?? []

  if (
    resolved?.agency ||
    resolved?.car ||
    resolved?.reviews ||
    resolved?.vehicle ||
    resolved?.reservation ||
    resolved?.user ||
    resolved?.payment ||
    resolved?.category ||
    resolved?.offer ||
    resolved?.review
  ) {
    return (
      resolved.agency ??
      resolved.car ??
      resolved.reviews ??
      resolved.vehicle ??
      resolved.reservation ??
      resolved.user ??
      resolved.payment ??
      resolved.category ??
      resolved.offer ??
      resolved.review
    )
  }

  return resolved
}

function arrayPayload(response) {
  const data = payload(response)
  return Array.isArray(data) ? data : []
}

function paginatedPayload(response) {
  const data = response.data
  const items = arrayPayload(response)
  const metaSource = data?.meta ?? data

  return {
    data: items,
    meta: {
      currentPage: Number(metaSource?.current_page || 1),
      lastPage: Number(metaSource?.last_page || 1),
      perPage: Number(metaSource?.per_page || items.length || 0),
      total: Number(metaSource?.total || items.length || 0),
      from: Number(metaSource?.from || (items.length ? 1 : 0)),
      to: Number(metaSource?.to || items.length || 0),
    },
  }
}

function carPayload(response) {
  const data = response.data
  const resolved = data?.data?.data ?? data?.data ?? data ?? {}

  return resolved?.car ?? resolved?.vehicle ?? resolved
}

function value(...values) {
  return values.find((item) => item !== undefined && item !== null && item !== '') ?? ''
}

function text(input, fallback = '') {
  const resolved = value(input?.name, input?.title, input?.label, input, fallback)
  return typeof resolved === 'object' ? fallback : String(resolved)
}

function money(input) {
  const amount = value(input, 0)
  return `${Number(amount || 0).toLocaleString('fr-FR')} DH`
}

function date(input) {
  if (!input) return ''
  return String(input).replace('T', ' ').slice(0, 16)
}

function image(path, fallback = PLACEHOLDER_CAR_IMAGE) {
  if (!path) return fallback
  if (/^(https?:|data:|blob:|\/src\/|\/assets\/)/i.test(String(path))) return path
  return getAssetUrl(path)
}

function agencyImage(agency, fallback = fallbackAgencyImage) {
  const path = value(agency?.image_url, agency?.logo, agency?.image)

  if (!path) return fallback

  const imagePath = String(path)

  if (/^(https?:|data:|blob:|\/src\/|\/assets\/)/i.test(imagePath)) {
    return imagePath
  }

  if (imagePath.startsWith('/storage')) {
    return `${API_ASSET_URL}${imagePath}`
  }

  const cleanPath = imagePath.replace(/^\/+/, '')

  if (cleanPath.startsWith('storage/')) {
    return `${API_ASSET_URL}/${cleanPath}`
  }

  return `${API_ASSET_URL}/storage/${cleanPath}`
}

function initials(name) {
  return text(name, '?')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function vehicleName(car) {
  return text(value(car?.name, [car?.brand, car?.model].filter(Boolean).join(' ')), 'Vehicule')
}

function statusLabel(status) {
  const map = {
    available: 'Disponible',
    maintenance: 'Maintenance',
    pending: 'En attente',
    confirmed: 'Confirmée',
    active: 'Actif',
    inactive: 'Inactif',
    cancelled: 'Annulée',
    canceled: 'Annulée',
    completed: 'Terminée',
    paid: 'Payé',
    refunded: 'Remboursé',
  }

  return map[status] || text(status, 'En attente')
}

function paymentLabel(status) {
  return statusLabel(status)
}

function agencyStatusLabel(status) {
  const map = {
    active: 'Active',
    inactive: 'Inactive',
    open: 'Active',
    closed: 'Inactive',
    enabled: 'Active',
    disabled: 'Inactive',
  }

  return map[String(status || '').toLowerCase()] || text(status, 'Active')
}

function normalizeVehicle(car) {
  return {
    ...car,
    name: vehicleName(car),
    year: text(car.year, ''),
    image: getCarImageUrl(car),
    category: text(value(car.category?.name, car.category, car.category_name), 'Vehicule'),
    fuel: text(value(car.fuel_type, car.fuel, car.carburant), '-'),
    transmission: text(car.transmission, '-'),
    price: money(value(car.price_per_day, car.price)),
    status: statusLabel(car.status),
  }
}

function normalizeReservation(reservation) {
  const car = reservation.car || reservation.vehicle || {}
  const user = reservation.user || reservation.client || {}
  const payment = reservation.payment || {}

  return {
    ...reservation,
    reference: `#RES-${String(reservation.id || 0).padStart(6, '0')}`,
    createdAt: date(reservation.created_at),
    client: text(value(user.name, reservation.driver_name), 'Client'),
    email: text(value(user.email, reservation.driver_email), ''),
    phone: text(value(user.phone, reservation.driver_phone), ''),
    vehicle: vehicleName(car),
    image: image(car.image),
    category: text(value(car.category?.name, car.category, car.category_name), 'Vehicule'),
    transmission: text(car.transmission, '-'),
    fuel: text(car.fuel, '-'),
    startDate: date(reservation.start_date),
    endDate: date(reservation.end_date),
    duration: '',
    status: statusLabel(reservation.status),
    payment: paymentLabel(payment.status),
    amount: money(value(payment.amount, reservation.total_price)),
  }
}

function normalizeClient(user) {
  return {
    ...user,
    initials: initials(user.name),
    tone: 'blue',
    name: text(user.name, 'Client'),
    age: text(user.age, '-'),
    phone: text(user.phone, '-'),
    email: text(user.email, ''),
    reservations: value(user.reservations_count, user.reservations?.length, 0),
    registeredAt: date(user.created_at),
  }
}

function normalizePayment(payment) {
  const reservation = payment.reservation || {}
  const user = reservation.user || {}
  const client = text(value(user.name, reservation.driver_name), 'Client')

  return {
    ...payment,
    reference: text(value(payment.transaction_reference, `#PAY-${String(payment.id || 0).padStart(6, '0')}`)),
    reservation: `#RES-${String(reservation.id || payment.reservation_id || 0).padStart(6, '0')}`,
    client,
    initials: initials(client),
    avatarTone: 'blue',
    amount: money(payment.amount),
    method: text(payment.method, 'Carte bancaire'),
    status: paymentLabel(payment.status),
    date: date(payment.created_at),
  }
}

function normalizeCategory(category) {
  return {
    ...category,
    tone: 'red',
    name: text(category.name, 'Categorie'),
    description: text(category.description, ''),
    vehicleCount: value(category.cars_count, category.cars?.length, 0),
    minimumPrice: money(value(category.cars_min_price_per_day, category.minimum_price, category.min_price, 0)),
  }
}

function normalizeAgency(agency) {
  return {
    ...agency,
    id: value(agency.id, agency.agency_id, agency._id),
    name: text(value(agency.name, agency.nom, agency.title), 'Agence'),
    city: text(value(agency.city, agency.ville), ''),
    address: text(value(agency.address, agency.adresse), ''),
    phone: text(value(agency.phone, agency.telephone), ''),
    email: text(agency.email, ''),
    rawStatus: value(agency.status, agency.statut, 'active'),
    status: agencyStatusLabel(value(agency.status, agency.statut, 'active')),
    image: agencyImage(agency),
    imagePosition: 'center',
  }
}

function normalizeUser(user) {
  const roles = {
    admin: 'Administrateur',
    manager: 'Gestionnaire',
    agent: 'Agent',
    support: 'Support',
    user: 'Agent',
    client: 'Agent',
  }

  return {
    ...user,
    initial: initials(user.name).slice(0, 1),
    tone: 'blue',
    name: text(user.name, 'Utilisateur'),
    subtitle: text(user.role, ''),
    email: text(user.email, ''),
    role: roles[user.role] || text(user.role, 'Agent'),
    status: statusLabel(value(user.status, 'active')),
    lastLogin: date(value(user.last_login_at, user.updated_at)),
  }
}

function normalizeOffer(offer) {
  const activeStatus = ['active', 'actif', 'enabled', 'published'].includes(
    String(offer.status || '').toLowerCase(),
  )

  return {
    ...offer,
    title: text(value(offer.title, offer.name), 'Offre CasaCar'),
    code: text(value(offer.code, `OFFRE-${offer.id || 0}`)),
    type: text(value(offer.type, offer.offer_type), 'Promotion'),
    reduction: text(
      value(
        offer.discount_label,
        offer.discount,
        offer.discount_percentage,
        offer.discount_percent ? `${offer.discount_percent}%` : null,
        offer.reduction,
        '0%',
      ),
    ),
    startDate: date(offer.start_date),
    endDate: date(offer.end_date),
    status: activeStatus ? 'Active' : 'Inactive',
    usages: value(offer.usages_count, offer.usage_count, 0),
    image: image(offer.image, fallbackOfferImage),
    visual: 'weekend',
  }
}

function normalizeReview(review) {
  const user = review.user || review.client || {}
  const car = review.car || review.vehicle || {}
  const agency = car.agency || review.agency || {}
  const clientName = text(value(user.name, user.full_name, review.client_name, review.user_name), 'Client')

  return {
    ...review,
    id: value(review.id, review.review_id, `${review.user_id || clientName}-${review.car_id || review.vehicle_id}-${review.created_at || ''}`),
    initials: initials(clientName),
    avatarTone: 'blue',
    client: clientName,
    email: text(value(user.email, review.client_email, review.user_email), ''),
    agency: text(value(agency.name, review.agency_name), 'Agence'),
    agencyImage: agencyImage(agency),
    vehicle: text(value(review.car_name, review.vehicle_name, car.name, [car.brand, car.model].filter(Boolean).join(' ')), 'Vehicule'),
    transmission: text(value(car.transmission, review.transmission), '-'),
    rating: Number(value(review.rating, review.note, 0)),
    comment: text(value(review.comment, review.message), ''),
    date: date(value(review.created_at, review.date)),
    status: statusLabel(review.status),
  }
}

export async function getAdminDashboard() {
  const response = await api.get('/admin/dashboard')
  return payload(response)
}

export const adminApi = {
  vehicles: () => api.get('/admin/cars').then((response) => arrayPayload(response).map(normalizeVehicle)),
  vehiclesPage: (params) =>
    api.get('/cars', { params }).then((response) => {
      const result = paginatedPayload(response)
      return {
        ...result,
        data: result.data.map(normalizeVehicle),
      }
    }),
  vehicle: (id) => api.get(`/admin/cars/${id}`).then(carPayload),
  createVehicle: (data) => api.post('/admin/cars', data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(payload),
  updateVehicle: (id, data) => {
    if (data instanceof FormData) {
      data.append('_method', 'PUT')

      return api.post(`/cars/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then(payload)
    }

    return api.put(`/cars/${id}`, data).then(payload)
  },
  reservations: () => api.get('/admin/reservations').then((response) => arrayPayload(response).map(normalizeReservation)),
  clients: () => api.get('/admin/users').then((response) => arrayPayload(response).filter((user) => user.role !== 'admin').map(normalizeClient)),
  payments: () => api.get('/admin/payments').then((response) => arrayPayload(response).map(normalizePayment)),
  categories: () => api.get('/admin/categories').then((response) => arrayPayload(response).map(normalizeCategory)),
  categoriesRaw: () => api.get('/admin/categories').then(arrayPayload),
  agencies: () => api.get('/agencies').then((response) => arrayPayload(response).map(normalizeAgency)),
  agency: (id) => api.get(`/agencies/${id}`).then((response) => normalizeAgency(payload(response))),
  updateAgency: (id, data) => {
    if (data instanceof FormData) {
      data.append('_method', 'PUT')

      return api.post(`/agencies/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } }).then((response) => normalizeAgency(payload(response)))
    }

    return api.put(`/agencies/${id}`, data).then((response) => normalizeAgency(payload(response)))
  },
  agenciesRaw: () => api.get('/admin/agencies').then(arrayPayload),
  users: () => api.get('/admin/users').then((response) => arrayPayload(response).filter((user) => user.role === 'admin').map(normalizeUser)),
  offers: () => api.get('/admin/offers').then((response) => arrayPayload(response).map(normalizeOffer)),
  reviews: () => api.get('/admin/reviews').then((response) => arrayPayload(response).map(normalizeReview)),
}
