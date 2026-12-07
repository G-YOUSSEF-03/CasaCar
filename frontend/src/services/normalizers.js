import { API_ASSET_URL, getCarImageUrl, PLACEHOLDER_CAR_IMAGE } from './api'

function firstValue(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '')
}

export function normalizeOffer(offer) {
  const car = firstValue(offer.car, offer.vehicle, {})
  const normalizedCar = car?.id ? normalizeCar(car) : null
  const title = firstValue(
    offer.title,
    offer.name,
    offer.car_name,
    offer.vehicle_name,
    normalizedCar?.name,
    'Offre CasaCar',
  )
  const discountValue = firstValue(
    offer.discount,
    offer.discount_percentage,
    offer.discount_percent,
    offer.reduction,
    offer.percent,
  )
  const discount = String(discountValue || '').includes('%')
    ? String(discountValue)
    : discountValue
      ? `-${discountValue}%`
      : '-0%'

  return {
    ...offer,
    id: firstValue(offer.id, `${title}-${discount}`),
    discount,
    category: displayValue(firstValue(offer.category, offer.type, offer.offer_type), 'Offre'),
    title: displayValue(title, 'Offre CasaCar'),
    details: displayValue(
      firstValue(
        offer.details,
        offer.description,
        normalizedCar
          ? `${normalizedCar.year} - ${normalizedCar.fuel} - ${normalizedCar.transmission}`
          : '',
      ),
      '',
    ),
    price: formatMoney(
      firstValue(
        offer.price,
        offer.offer_price,
        offer.discounted_price,
        offer.new_price,
        normalizedCar?.price,
      ),
    ),
    oldPrice: formatMoney(
      firstValue(offer.old_price, offer.original_price, offer.regular_price, offer.before_price),
    ),
    duration: displayValue(
      firstValue(offer.duration, offer.min_duration, offer.validity, offer.period),
      'Duree flexible',
    ),
    image: normalizeImage(
      firstValue(
        offer.image,
        offer.image_url,
        offer.image_path,
        normalizedCar?.image,
        car?.image,
      ),
    ),
  }
}

function displayValue(value, fallback = '') {
  const resolved = firstValue(
    value?.name,
    value?.title,
    value?.label,
    value?.value,
    value,
    fallback,
  )

  if (resolved === undefined || resolved === null || resolved === '') {
    return fallback
  }

  if (typeof resolved === 'object') {
    return fallback
  }

  return String(resolved)
}

function formatMoney(value, fallback = '0 DH') {
  const amount = firstValue(value?.amount, value?.price, value, fallback)

  if (typeof amount === 'number') {
    return `${amount} DH`
  }

  const text = displayValue(amount, fallback)
  if (!text) {
    return ''
  }

  return /\bDH\b/i.test(text) ? text : `${text} DH`
}

function formatDate(value, fallback = '') {
  const date = firstValue(value, fallback)

  if (!date) {
    return ''
  }

  return String(date).replace('T', ' ').slice(0, 16)
}

function formatPlaces(value, fallback = '-') {
  const places = firstValue(value?.count, value?.number, value, fallback)
  const text = displayValue(places, fallback)

  if (text === '-') {
    return text
  }

  return /place/i.test(text) ? text : `${text} places`
}

function normalizeCarStatus(status) {
  const map = {
    available: 'Disponible',
    unavailable: 'Indisponible',
    maintenance: 'Maintenance',
    reserved: 'Reserve',
    active: 'Disponible',
    inactive: 'Indisponible',
  }

  return map[String(status || '').toLowerCase()] || displayValue(status, '')
}

function formatBags(value, fallback = '-') {
  const bags = firstValue(value?.count, value?.number, value, fallback)
  const text = displayValue(bags, fallback)

  if (text === '-') {
    return text
  }

  return /bagage/i.test(text) ? text : `${text} bagages`
}

function normalizeImage(path, fallback = PLACEHOLDER_CAR_IMAGE) {
  if (!path) {
    return fallback
  }

  if (typeof path === 'object') {
    return normalizeImage(firstValue(path.url, path.path, path.image, path.image_path), fallback)
  }

  const imagePath = String(path)

  if (/^(data:|blob:|\/assets\/|\/src\/|\/images\/)/i.test(imagePath)) {
    return imagePath
  }

  return getCarImageUrl(imagePath)
}

function normalizeAgencyImage(agency, fallback = PLACEHOLDER_CAR_IMAGE) {
  const path = firstValue(agency.image_url, agency.logo, agency.image)

  if (!path) return fallback

  const imagePath = String(path)

  if (/^(https?:|data:|blob:|\/assets\/|\/src\/)/i.test(imagePath)) {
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

function normalizeAgencyServices(value) {
  if (!value) return []

  if (typeof value === 'string') {
    try {
      return normalizeAgencyServices(JSON.parse(value))
    } catch {
      return value.split(',').map((item) => item.trim()).filter(Boolean)
    }
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => displayValue(firstValue(item?.label, item?.name, item?.value, item)))
      .filter(Boolean)
  }

  if (typeof value === 'object') {
    return Object.entries(value)
      .filter(([, enabled]) => Boolean(enabled))
      .map(([key]) => displayValue(key))
      .filter(Boolean)
  }

  return []
}

function normalizeAgencyHours(value) {
  if (!value) return []

  if (typeof value === 'string') {
    try {
      return normalizeAgencyHours(JSON.parse(value))
    } catch {
      return [['Horaires', value]]
    }
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => [
        displayValue(firstValue(item?.days, item?.day, item?.label, item?.name), 'Horaires'),
        displayValue(firstValue(item?.hours, item?.time, item?.value, [item?.open, item?.close].filter(Boolean).join(' - ')), ''),
      ])
      .filter(([, hours]) => hours)
  }

  if (typeof value === 'object') {
    return Object.entries(value)
      .map(([day, hours]) => [
        displayValue(day, 'Horaires'),
        typeof hours === 'object'
          ? displayValue(firstValue(hours.hours, hours.time, [hours.open, hours.close].filter(Boolean).join(' - ')), '')
          : displayValue(hours, ''),
      ])
      .filter(([, hours]) => hours)
  }

  return []
}

function getCarImage(car, fallback) {
  const image = getCarImageUrl(car)

  return image || fallback
}

function normalizeAgencyInfo(agency) {
  if (!agency || typeof agency !== 'object') {
    return agency
  }

  return {
    ...agency,
    name: displayValue(firstValue(agency.name, agency.nom, agency.title)),
    address: displayValue(firstValue(agency.address, agency.adresse, agency.location)),
    city: displayValue(firstValue(agency.city, agency.ville)),
    phone: displayValue(firstValue(agency.phone, agency.telephone, agency.phone_number)),
    email: displayValue(firstValue(agency.email, agency.contact_email)),
  }
}

function normalizeGallery(car, fallback) {
  const rawGallery = firstValue(car.images, car.gallery, car.photos, [])

  if (!Array.isArray(rawGallery)) {
    return []
  }

  return rawGallery
    .map((item) =>
      typeof item === 'object'
        ? firstValue(item.url, item.path, item.image, item.image_path, item.file, item.filename)
        : item,
    )
    .filter(Boolean)
    .map((image) => normalizeImage(image, fallback))
}

export function normalizeCar(car, fallback = PLACEHOLDER_CAR_IMAGE) {
  const brandName = displayValue(firstValue(car.brand, car.brand_name, car.marque))
  const modelName = displayValue(firstValue(car.model, car.model_name, car.modele, car.name, car.nom))
  const title = [brandName, modelName].filter(Boolean).join(' ').trim()
  const name = firstValue(title, car.name, car.nom, car.title, car.id ? `#${car.id}` : '')
  const categoryName = displayValue(
    firstValue(car.category?.name, car.category, car.category_name, car.type),
    '',
  )
  const agency = normalizeAgencyInfo(car.agency)
  const agencyName = displayValue(firstValue(agency?.name, car.agency_name))
  const imageUrl = getCarImage(car, fallback)
  const images = normalizeGallery(car, imageUrl)

  return {
    ...car,
    id: firstValue(car.id, car.car_id, car.vehicle_id),
    brand: brandName,
    model: modelName,
    title: displayValue(name, ''),
    name: displayValue(name, ''),
    brandName,
    modelName,
    category: categoryName,
    categoryName,
    pricePerDay: Number(firstValue(car.price_per_day, car.daily_price, car.rental_price, car.prix_jour, car.price, 0)),
    price: formatMoney(firstValue(car.price_per_day, car.daily_price, car.rental_price, car.prix_jour, car.price), ''),
    year: displayValue(firstValue(car.year, car.model_year), ''),
    fuel: displayValue(firstValue(car.fuel_type, car.carburant, car.fuel, car.energy), ''),
    seats: formatPlaces(firstValue(car.seats, car.places, car.number_of_seats), ''),
    bags: formatBags(firstValue(car.bags, car.luggage, car.luggage_capacity, car.bagages), ''),
    doors: displayValue(firstValue(car.doors, car.number_of_doors), ''),
    transmission: displayValue(firstValue(car.transmission, car.gearbox), ''),
    status: normalizeCarStatus(car.status),
    image: imageUrl,
    imageUrl,
    images: images.length ? images : [imageUrl],
    agency,
    agencyName,
  }
}

export const normalizeVehicle = normalizeCar

export function normalizeFavoriteCar(favorite) {
  const car = firstValue(favorite.car, favorite.vehicle, favorite)
  const normalized = normalizeCar(car)

  return {
    ...normalized,
    id: firstValue(car.id, favorite.car_id, favorite.vehicle_id, normalized.id),
    favoriteId: firstValue(favorite.id, favorite.favorite_id),
  }
}

export function normalizeReservation(reservation) {
  const car = firstValue(reservation.car, reservation.vehicle, {})
  const normalizedCar = car?.id ? normalizeCar(car) : null
  const carName = firstValue(
    normalizedCar?.name,
    displayValue(reservation.car_name),
    displayValue(reservation.vehicle_name),
    'Vehicule reserve',
  )

  return {
    ...reservation,
    id: reservation.id,
    status: displayValue(firstValue(reservation.status, reservation.state), 'En attente'),
    carName,
    oldCarName: carName,
    carImage: normalizedCar?.image,
    agencyName: displayValue(
      firstValue(reservation.agency?.name, reservation.agency, reservation.agency_name),
    ),
    userName: displayValue(
      firstValue(reservation.user?.name, reservation.user, reservation.user_name, reservation.client?.name),
    ),
    pickupDate: formatDate(
      firstValue(reservation.pickup_date, reservation.start_date, reservation.date_start),
    ),
    returnDate: formatDate(
      firstValue(reservation.return_date, reservation.end_date, reservation.date_end),
    ),
    totalAmount: formatMoney(
      firstValue(reservation.total_price, reservation.total_amount, reservation.amount),
    ),
  }
}

export function normalizeCarDetails(car) {
  const normalized = normalizeCar(car)
  const gallery = normalizeGallery(car, normalized.image)

  return {
    ...normalized,
    rating: displayValue(firstValue(car.rating, car.average_rating), '-'),
    reviews: displayValue(firstValue(car.reviews_count, car.reviews), '-'),
    mainImage: normalizeImage(
      getCarImageUrl(car),
      normalized.image,
    ),
    gallery: gallery.length ? gallery : [normalized.image],
    description: displayValue(firstValue(car.description, car.short_description), ''),
    specs: {
      seats: formatPlaces(firstValue(car.seats, car.places, car.number_of_seats), ''),
      bags: formatBags(firstValue(car.bags, car.luggage, car.luggage_capacity, car.bagages), ''),
      consumption: displayValue(firstValue(car.consumption, car.fuel_consumption), ''),
      ac: displayValue(firstValue(car.ac, car.air_conditioning), 'Climatisation'),
      doors: displayValue(firstValue(car.doors, car.number_of_doors), ''),
      power: displayValue(firstValue(car.power, car.horsepower), ''),
      insurance: displayValue(firstValue(car.insurance), 'Assurance'),
    },
  }
}

export function normalizeAgency(agency, index = 0) {
  const rawAddress = firstValue(agency.address, agency.adresse, agency.address_line, agency.location, '')
  const addressParts = Array.isArray(rawAddress)
    ? rawAddress.map((part) => displayValue(part)).filter(Boolean)
    : [displayValue(rawAddress)].filter(Boolean)
  const cityLine = displayValue(firstValue(agency.city, agency.ville, agency.postal_code, agency.country, ''))
  const isAirport = /airport|aeroport|aéroport/i.test(
    `${displayValue(agency.name)} ${addressParts.join(' ')}`
  )

  const image = normalizeAgencyImage(agency)

  return {
    ...agency,
    id: firstValue(agency.id, agency.agency_id, agency._id),
    name: displayValue(firstValue(agency.name, agency.nom, agency.title), 'CasaCar'),
    city: cityLine,
    address: [...addressParts, cityLine].filter(Boolean),
    status: displayValue(firstValue(agency.status, agency.statut, agency.opening_status), 'Ouverte'),
    active: index === 0,
    variant: isAirport ? 'terminal' : 'city',
    phone: displayValue(firstValue(agency.phone, agency.telephone, agency.phone_number), '+212 5 22 53 90 00'),
    email: displayValue(firstValue(agency.email, agency.contact_email), 'contact@casacar.ma'),
    description: displayValue(firstValue(agency.description, agency.notes)),
    image,
    imageUrl: image,
    services: normalizeAgencyServices(firstValue(agency.services, agency.available_services)),
    openingHours: normalizeAgencyHours(firstValue(agency.opening_hours, agency.schedules, agency.schedule, agency.hours)),
  }
}
