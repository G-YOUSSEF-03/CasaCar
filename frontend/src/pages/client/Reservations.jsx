import {
  BadgeCheck,
  Baby,
  Briefcase,
  Building2,
  CalendarDays,
  Clock3,
  CreditCard,
  DoorOpen,
  Download,
  Landmark,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Wifi,
  Map,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { jsPDF } from 'jspdf'
import api, {
  API_ASSET_URL,
  agenciesApi,
  getApiError,
  PLACEHOLDER_CAR_IMAGE,
  reservationsApi,
} from '../../services/api'
import { getToken, getUser } from '../../services/authService'

const steps = ['Informations', 'Options', 'Paiement', 'Confirmation']

const benefits = [
  { icon: ShieldCheck, title: 'Annulation gratuite', text: "Annulez sans frais jusqu'à 48h avant le début de votre location." },
  { icon: Clock3, title: 'Support 24/7', text: 'Notre équipe est disponible toute la journée pour vous aider.' },
  { icon: CreditCard, title: 'Paiement sécurisé', text: 'Vos informations sont protégées par un cryptage SSL.' },
  { icon: BadgeCheck, title: 'Meilleurs prix garantis', text: 'Nous vous garantissons les meilleurs prix du marché.' },
]

const availableOptions = [
  { id: 'baby_seat', label: 'Siège bébé / enfant', icon: Baby, pricePerDay: 30 },
  { id: 'gps', label: 'GPS', icon: Map, pricePerDay: 20 },
  { id: 'full_insurance', label: 'Assurance tous risques', icon: ShieldCheck, pricePerDay: 80 },
  { id: 'wifi', label: 'Wi-Fi à bord', icon: Wifi, pricePerDay: 25 },
]

const paymentMethods = [
  {
    id: 'card',
    label: 'Paiement par carte bancaire',
    icon: CreditCard,
    description: 'Payez en toute sécurité avec votre carte bancaire.',
  },
  {
    id: 'transfer',
    label: 'Virement bancaire',
    icon: Landmark,
    description: "Effectuez un virement bancaire. Votre réservation sera confirmée après réception du paiement.",
  },
  {
    id: 'agency',
    label: 'Paiement à l\'agence',
    icon: Building2,
    description: 'Payez en espèces ou par carte lors du retrait du véhicule. Aucun paiement maintenant.',
  },
]

function formatMoney(value) {
  return `${Number(value || 0).toLocaleString('fr-FR')} DH`
}

function getToday() {
  return new Date().toISOString().slice(0, 10)
}

function getTomorrow() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return date.toISOString().slice(0, 10)
}

function getDateTime(startDate, startTime) {
  if (!startDate) return null
  const date = new Date(`${startDate}T${startTime || '00:00'}`)
  return Number.isNaN(date.getTime()) ? null : date
}

function getDays(startDate, endDate, startTime, endTime) {
  const start = getDateTime(startDate, startTime)
  const end = getDateTime(endDate, endTime)
  if (!start || !end) return 1
  const diff = Math.ceil((end - start) / 86400000)
  return Math.max(1, Number.isFinite(diff) ? diff : 1)
}

function generateReservationNumber() {
  const year = new Date().getFullYear()
  const random = Math.floor(10000 + Math.random() * 90000)
  return `CCM-${year}-${random}`
}

function resolvePdfImageUrl(img) {
  if (!img) return ''
  if (/^(https?:|data:|blob:)/i.test(String(img))) return img
  const clean = String(img).replace(/^\/+/, '')
  return clean.startsWith('storage/')
    ? `${API_ASSET_URL}/${clean}`
    : `${API_ASSET_URL}/storage/${clean}`
}

async function loadPdfImage(url, timeoutMs) {
  if (!url) return null
  const timeout = timeoutMs || 3000
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)
  try {
    const resp = await fetch(url, { signal: controller.signal, cache: 'force-cache' })
    const blob = await resp.blob()
    return await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

function drawPdfTable(doc, headers, rows, x, startY, colWidths, opts) {
  const sty = opts || {}
  const fSize = sty.fontSize || 9
  const hSize = sty.headerSize || 8
  const padding = sty.padding || 4
  const rowH = fSize * 0.45 + padding * 2
  const headerH = hSize * 0.45 + padding * 2
  const pw = doc.internal.pageSize.getWidth()
  const rightX = pw - x

  const totalW = rightX - x
  const cw0 = (colWidths && colWidths[0]) ? colWidths[0] : totalW * 0.65
  const cw1 = totalW - cw0

  let cy = startY

  // Header row
  doc.setFillColor(248, 250, 252)
  doc.rect(x, cy, cw0, headerH, 'F')
  doc.rect(x + cw0, cy, cw1, headerH, 'F')
  doc.setFontSize(hSize)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(100, 116, 139)
  doc.text(headers[0], x + padding, cy + headerH - padding - 0.5)
  doc.text(headers[1], x + cw0 + cw1 - padding, cy + headerH - padding - 0.5, { align: 'right' })
  cy += headerH

  // Line under header
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.8)
  doc.line(x, cy, rightX, cy)

  // Body rows
  rows.forEach(([label, value], index) => {
    const isLast = index === rows.length - 1
    const isOptIndent = label.trim().startsWith('Prix options')

    doc.setFontSize(isLast ? 11 : (isOptIndent ? 7.5 : fSize))
    doc.setFont('helvetica', isLast ? 'bold' : 'normal')
    doc.setTextColor(isLast ? [230, 0, 18] : [5, 7, 10])

    if (isLast) {
      doc.setDrawColor(230, 0, 18)
      doc.setLineWidth(1.5)
      doc.line(x, cy, rightX, cy)
      cy += 2
    }

    const labelX = isOptIndent ? x + padding + 6 : x + padding
    doc.text(label, labelX, cy + rowH - padding - 0.5)
    doc.setFont('helvetica', isLast ? 'bold' : 'bold')
    doc.text(String(value), rightX - padding, cy + rowH - padding - 0.5, { align: 'right' })

    cy += rowH

    // Row line
    if (!isLast) {
      doc.setDrawColor(226, 232, 240)
      doc.setLineWidth(0.3)
      doc.line(x, cy, rightX, cy)
    }
  })

  return cy
}

async function downloadReservationPdf(reservation) {
  try {
    const doc = new jsPDF('p', 'mm', 'a4')
    const PW = doc.internal.pageSize.getWidth()
    const M = 18
    const CW = PW - M * 2

    const RED = [230, 0, 18]
    const DARK = [5, 7, 10]
    const GRAY = [100, 116, 139]
    const GREEN = [22, 163, 74]
    const BLUE_BG = [239, 246, 255]
    const RED_BG = [254, 242, 242]

    function t(text, x, y, opts) {
      const size = opts?.size || 10
      const style = opts?.bold ? 'bold' : 'normal'
      const color = opts?.color || DARK
      doc.setFontSize(size)
      doc.setFont('helvetica', style)
      doc.setTextColor(color[0], color[1], color[2])
      const align = opts?.align || 'left'
      if (align === 'right') doc.text(text, x, y, { align: 'right' })
      else if (align === 'center') doc.text(text, x, y, { align: 'center' })
      else doc.text(text, x, y)
    }

    function ln(y, color, width) {
      doc.setDrawColor(color[0], color[1], color[2])
      doc.setLineWidth(width || 1.5)
      doc.line(M, y, PW - M, y)
    }

    function rc(x, y, w, h, color, radius) {
      doc.setFillColor(color[0], color[1], color[2])
      if (radius) doc.roundedRect(x, y, w, h, radius, radius, 'F')
      else doc.rect(x, y, w, h, 'F')
    }

    // --- Load images with timeout ---
    const [carImg, pickupImg, returnImg] = await Promise.all([
      loadPdfImage(reservation.vehicleImage, 4000),
      loadPdfImage(resolvePdfImageUrl(reservation.pickupAgencyImage), 4000),
      loadPdfImage(resolvePdfImageUrl(reservation.returnAgencyImage), 4000),
    ]).catch(() => [null, null, null])

    // ===================== PAGE 1 =====================
    let y = M + 2

    // --- Header ---
    t('CasaCar', M, y, { size: 22, bold: true, color: RED })
    t('R\u00e9servation confirm\u00e9e', PW - M, y, { size: 16, bold: true, color: GREEN, align: 'right' })
    y += 7
    t('Merci pour votre confiance', PW - M, y, { size: 9, color: GRAY, align: 'right' })

    // Status badge
    rc(PW - M - 30, y + 2.5, 30, 5, GREEN, 2.5)
    t('Confirm\u00e9e', PW - M - 15, y + 6, { size: 7, bold: true, color: [255, 255, 255], align: 'center' })

    y += 12
    ln(y, RED, 1.5)
    y += 10

    // --- Section title ---
    t('R\u00e9capitulatif de votre r\u00e9servation', M, y, { size: 13, bold: true })
    y += 4
    ln(y, [230, 230, 230], 0.5)
    y += 8

    // --- Vehicle + Info card ---
    const imgH = 55
    const imgW = 85
    const cardX = M + imgW + 10
    const cardW = CW - imgW - 10

    // Vehicle image box
    rc(M, y, imgW, imgH, [248, 250, 252], 4)
    if (carImg) {
      try { doc.addImage(carImg, 'JPEG', M + 2, y + 2, imgW - 4, imgH - 4) } catch {
        // Ignore images the PDF renderer cannot decode.
      }
    } else {
      t('CasaCar', M + imgW / 2, y + imgH / 2 + 2, { size: 14, bold: true, color: [200, 200, 200], align: 'center' })
    }

    // Vehicle name
    const vnameY = y + imgH + 6
    t(reservation.vehicleName || '', M, vnameY, { size: 12, bold: true })

    // Specs tags
    const specs = [
      reservation.vehicleYear, reservation.vehicleFuel, reservation.vehicleTransmission,
      reservation.vehicleSeats ? `${reservation.vehicleSeats} places` : null,
      reservation.vehicleBags ? `${reservation.vehicleBags} bagages` : null,
      reservation.vehicleDoors ? `${reservation.vehicleDoors} portes` : null,
    ].filter(Boolean)

    let specX = M
    let specY = vnameY + 6
    specs.forEach((s) => {
      const tw = doc.getTextWidth(s) + 4
      if (specX + tw > M + imgW) { specX = M; specY += 5 }
      rc(specX, specY, tw, 4.5, [241, 245, 249], 2)
      t(s, specX + 2, specY + 3.3, { size: 7, color: [71, 85, 105] })
      specX += tw + 3
    })

    // Info card (right side)
    rc(cardX, y, cardW, 50, [248, 250, 252], 6)

    const infoRows = [
      ['N\u00b0 R\u00e9servation', reservation.number, true],
      ['Statut', 'Confirm\u00e9e', false],
      ['Date', new Date().toLocaleDateString('fr-FR'), false],
      ['Client', reservation.clientName, false],
    ]

    infoRows.forEach(([label, value, highlight], i) => {
      const iy = y + 8 + i * 10
      t(label, cardX + 6, iy, { size: 8, color: GRAY })
      t(String(value), cardX + cardW - 6, iy, { size: highlight ? 10 : 8, bold: true, color: highlight ? RED : DARK, align: 'right' })
      if (i < infoRows.length - 1) ln(iy + 4, [226, 232, 240], 0.5)
    })

    y = y + 50 + 12
    const specEndY = Math.max(specY + 6, y)
    y = specEndY + 6

    // --- D\u00e9tails section ---
    ln(y, [230, 230, 230], 0.5)
    y += 2
    t('D\u00e9tails', M, y, { size: 13, bold: true })
    y += 10

    const details = [
      ['Prise en charge', `${reservation.pickupAgency} \u2014 ${reservation.startDate} \u00e0 ${reservation.startTime}`],
      ['Restitution', `${reservation.returnAgency} \u2014 ${reservation.endDate} \u00e0 ${reservation.endTime}`],
      ['Dur\u00e9e de location', `${reservation.duration} jour${reservation.duration > 1 ? 's' : ''}`],
      ['V\u00e9hicule', reservation.vehicleName],
      ['M\u00e9thode de paiement', reservation.paymentMethodLabel],
    ]

    details.forEach(([label, value]) => {
      t(label, M, y, { size: 9, color: [71, 85, 105] })
      t(String(value), PW - M, y, { size: 9, bold: true, align: 'right' })
      y += 7.5
      ln(y - 1, [226, 232, 240], 0.5)
    })

    // Total
    y += 1
    ln(y, RED, 1.5)
    y += 6
    t('Prix total', M, y, { size: 12, bold: true, color: RED })
    t(reservation.total || '', PW - M, y, { size: 12, bold: true, color: RED, align: 'right' })
    y += 14

    // --- Support + Security boxes ---
    const boxW = (CW - 10) / 2

    // Support box
    rc(M, y, boxW, 28, RED_BG, 4)
    doc.setDrawColor(254, 202, 202)
    doc.setLineWidth(0.5)
    doc.rect(M, y, boxW, 28)
    t('Besoin d\'aide ?', M + 6, y + 6, { size: 9, bold: true, color: DARK })
    const supportPhone = reservation.pickupAgencyPhone || '0520-000000'
    const supportEmail = reservation.pickupAgencyEmail || 'contact@casacar.ma'
    t(`T\u00e9l: ${supportPhone}`, M + 6, y + 13, { size: 7.5, color: [71, 85, 105] })
    t(`Email: ${supportEmail}`, M + 6, y + 19, { size: 7.5, color: [71, 85, 105] })

    // Security box
    const secX = M + boxW + 10
    rc(secX, y, boxW, 28, BLUE_BG, 4)
    doc.setDrawColor(191, 219, 254)
    doc.setLineWidth(0.5)
    doc.rect(secX, y, boxW, 28)
    t('Paiement s\u00e9curis\u00e9', secX + 6, y + 6, { size: 9, bold: true, color: DARK })
    t('Vos donn\u00e9es sont prot\u00e9g\u00e9es', secX + 6, y + 14, { size: 7.5, color: [71, 85, 105] })
    t('et crypt\u00e9es.', secX + 6, y + 20, { size: 7.5, color: [71, 85, 105] })

    y += 40

    // --- Footer Page 1 ---
    ln(y, [226, 232, 240], 0.5)
    y += 4
    t('CasaCar', M, y, { size: 10, bold: true, color: RED })
    t('www.casacar.ma  |  contact@casacar.ma  |  ' + supportPhone, PW - M, y, { size: 7, color: GRAY, align: 'right' })

    // ===================== PAGE 2 =====================
    doc.addPage()
    y = M + 2

    // --- D\u00e9tail des co\u00fbts ---
    t('D\u00e9tail des co\u00fbts', M, y, { size: 13, bold: true })
    y += 4
    ln(y, [230, 230, 230], 0.5)
    y += 6

    // --- Cost table (self-contained, no plugin) ---
    const basePrice = Number(reservation.pricePerDay || 0) * Number(reservation.rentalDays || 1)
    const hasOptions = reservation.selectedOptionsList && reservation.selectedOptionsList.length > 0

    const tableRows = []
    tableRows.push(['Prix par jour', formatMoney(reservation.pricePerDay || 0)])
    tableRows.push(['Dur\u00e9e de location', `${reservation.rentalDays || 1} jour${(reservation.rentalDays || 1) > 1 ? 's' : ''}`])
    if (hasOptions) {
      const optsList = reservation.selectedOptionsList.map((o) => o.label).join(', ')
      tableRows.push(['Options s\u00e9lectionn\u00e9es', optsList])
      tableRows.push(['      Prix options', formatMoney(reservation.optionsTotal || 0)])
    }
    tableRows.push(['Sous-total', formatMoney(basePrice)])
    tableRows.push(['Total \u00e0 payer', reservation.total || ''])

    const tableEndY = drawPdfTable(doc, ['Description', 'Montant'], tableRows, M, y, [null, 40], { fontSize: 9, headerSize: 8, padding: 4 })
    y = tableEndY + 10

    // --- Conditions ---
    t('Conditions importantes', M, y, { size: 13, bold: true })
    y += 4
    ln(y, [230, 230, 230], 0.5)
    y += 7

    const conditions = [
      'Restituer le v\u00e9hicule avec le m\u00eame niveau de carburant qu\'au d\u00e9part.',
      'Des frais de retard s\u2019appliquent en cas de restitution tardive.',
      'Un permis de conduire valide est requis pour la prise en charge.',
      'Annulation gratuite jusqu\u2019\u00e0 48h avant le d\u00e9but de la location.',
    ]

    conditions.forEach((cond) => {
      doc.setFillColor(RED[0], RED[1], RED[2])
      doc.circle(M + 2.5, y - 2, 1.2, 'F')
      t(cond, M + 7, y, { size: 8, color: [71, 85, 105] })
      y += 5.5
    })

    y += 8

    // --- Agencies ---
    t('Centres concern\u00e9s', M, y, { size: 13, bold: true })
    y += 4
    ln(y, [230, 230, 230], 0.5)
    y += 8

    const agencyCardW = (CW - 10) / 2
    const agencyCardH = 55

    function drawAgencyCard(cx, cy, img, name, address, phone, badge) {
      rc(cx, cy, agencyCardW, agencyCardH, [255, 255, 255], 4)
      doc.setDrawColor(226, 232, 240)
      doc.setLineWidth(0.5)
      doc.rect(cx, cy, agencyCardW, agencyCardH)

      const aimgH = 25
      rc(cx + 4, cy + 4, agencyCardW - 8, aimgH, [248, 250, 252], 4)
      if (img) {
        try { doc.addImage(img, 'JPEG', cx + 5, cy + 5, agencyCardW - 10, aimgH - 2) } catch {
          // Ignore images the PDF renderer cannot decode.
        }
      } else {
        t('C', cx + agencyCardW / 2, cy + aimgH / 2 + 2, { size: 14, bold: true, color: [200, 200, 200], align: 'center' })
      }

      t(name || '', cx + 5, cy + aimgH + 9, { size: 9, bold: true })
      t(address || 'Adresse non disponible', cx + 5, cy + aimgH + 16, { size: 7, color: [100, 116, 139] })
      if (phone) {
        t(`T\u00e9l: ${phone}`, cx + 5, cy + aimgH + 22, { size: 7, color: [100, 116, 139] })
      }
      t(badge, cx + agencyCardW - 5, cy + agencyCardH - 3, { size: 6.5, color: [148, 163, 184], bold: true, align: 'right' })
    }

    drawAgencyCard(M, y, pickupImg, reservation.pickupAgencyName || reservation.pickupAgency, reservation.pickupAgencyAddress, reservation.pickupAgencyPhone, 'PRISE EN CHARGE')
    drawAgencyCard(M + agencyCardW + 10, y, returnImg, reservation.returnAgencyName || reservation.returnAgency, reservation.returnAgencyAddress, reservation.returnAgencyPhone, 'RESTITUTION')

    y += agencyCardH + 20

    // --- Thank you ---
    t('Merci d\'avoir choisi CasaCar', PW / 2, y, { size: 14, bold: true, color: DARK, align: 'center' })
    y += 7
    t('Nous vous souhaitons un excellent voyage !', PW / 2, y, { size: 9, color: GRAY, align: 'center' })
    y += 18

    // --- Footer Page 2 ---
    ln(y, [226, 232, 240], 0.5)
    y += 4
    t('CasaCar', M, y, { size: 10, bold: true, color: RED })
    t('Facebook    Instagram    LinkedIn', PW - M, y, { size: 7.5, color: GRAY, align: 'right' })
    y += 6
    t('CasaCar Maroc \u00a9 2026 - Tous droits r\u00e9serv\u00e9s', PW / 2, y, { size: 6.5, color: [148, 163, 184], align: 'center' })

    doc.save(`Reservation-CasaCar-${reservation.number}.pdf`)
  } catch {
    // Fallback: generate minimal PDF even if everything fails
    try {
      const doc = new jsPDF('p', 'mm', 'a4')
      doc.setFontSize(22)
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(230, 0, 18)
      doc.text('CasaCar', 18, 28)
      doc.setFontSize(13)
      doc.setFont('helvetica', 'normal')
      doc.setTextColor(30, 41, 59)
      doc.text(`R\u00e9servation : ${reservation.number || 'N/A'}`, 18, 42)
      doc.text(`Client : ${reservation.clientName || 'N/A'}`, 18, 52)
      doc.text(`V\u00e9hicule : ${reservation.vehicleName || 'N/A'}`, 18, 62)
      doc.text(`Total : ${reservation.total || 'N/A'}`, 18, 72)
      doc.text(`Date : ${new Date().toLocaleDateString('fr-FR')}`, 18, 82)
      doc.save(`Reservation-CasaCar-${reservation.number || 'error'}.pdf`)
    } catch {
      // Nothing else we can do if the fallback PDF also fails.
    }
  }
}

function getDriverName(user) {
  return [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.name || ''
}

function getAgencyLabel(agency) {
  return [agency?.name, agency?.city || agency?.address].filter(Boolean).join(' - ')
}

function normalizeAgencyOption(agency) {
  return {
    ...agency,
    id: agency?.id,
    label: getAgencyLabel(agency),
  }
}

function storageImageUrl(path) {
  if (!path) return PLACEHOLDER_CAR_IMAGE
  if (/^(https?:|data:|blob:|\/assets\/|\/src\/)/i.test(String(path))) return path
  const cleanPath = String(path).replace(/^\/+/, '')
  return cleanPath.startsWith('storage/')
    ? `${API_ASSET_URL}/${cleanPath}`
    : `${API_ASSET_URL}/storage/${cleanPath}`
}

function mapReservationCar(car = {}) {
  const agency = car.agency && typeof car.agency === 'object' ? car.agency : {}
  const title = [car.brand, car.model].filter(Boolean).join(' ')
  return {
    ...car,
    id: car.id,
    name: title,
    image: car.image_url || storageImageUrl(car.image),
    pricePerDay: Number(car.price_per_day || 0),
    seats: car.seats,
    bags: car.luggage || car.bags || car.bagages,
    doors: car.doors,
    transmission: car.transmission,
    fuel: car.fuel || car.carburant || car.fuel_type,
    agency: {
      ...agency,
      id: car.agency_id || agency.id,
      name: agency.name || '',
      address: agency.address || '',
      city: agency.city || '',
    },
  }
}

function Stepper({ currentStep = 1 }) {
  return (
    <div className="-mx-4 mt-6 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
      <ol className="flex min-w-[680px] items-center text-[14px] font-medium text-gray-700 sm:min-w-0">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isActive = stepNumber === currentStep
          const isComplete = stepNumber < currentStep
          return (
            <li key={step} className="flex min-w-0 items-center">
              <span
                className={`grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full text-[13px] font-bold ${
                  isActive || isComplete
                    ? 'bg-[#E60012] text-white'
                    : 'border border-slate-300 bg-white text-slate-600'
                }`}
              >
                {stepNumber}
              </span>
              <span className={`ml-3 whitespace-nowrap ${isActive ? 'text-[#05070A]' : ''}`}>
                {step}
              </span>
              {index < steps.length - 1 ? (
                <span className="mx-4 h-px w-[72px] shrink-0 bg-slate-200 lg:mx-6 lg:w-[92px]" />
              ) : null}
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function InputField({ label, name, value, onChange, icon: Icon, type = 'text', required = false, min, invalid = false }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-[14px] font-medium leading-none text-[#05070A]">{label}</span>
      <span
        className={`flex h-[50px] w-full items-center rounded-[6px] border bg-white px-4 text-[15px] font-medium text-[#05070A] focus-within:border-[#E60012] focus-within:ring-4 focus-within:ring-red-50 ${
          invalid ? 'border-[#E60012]' : 'border-[#D6DCE4]'
        }`}
      >
        <Icon size={19} strokeWidth={1.75} className="mr-4 shrink-0 text-[#05070A]" />
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          min={min}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-[#6B7280]"
        />
      </span>
    </label>
  )
}

function SelectField({ label, name, value, onChange, icon: Icon, options, required = false, disabled = false }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-[14px] font-medium leading-none text-[#05070A]">{label}</span>
      <span className="flex h-[50px] w-full items-center rounded-[6px] border border-[#D6DCE4] bg-white px-4 text-[15px] font-medium text-[#05070A] focus-within:border-[#E60012] focus-within:ring-4 focus-within:ring-red-50">
        <Icon size={19} strokeWidth={1.75} className="mr-4 shrink-0 text-[#05070A]" />
        <select
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className="min-w-0 flex-1 appearance-none bg-transparent outline-none disabled:text-[#64748b]"
        >
          <option value="">Sélectionner une agence</option>
          {options.map((agency, index) => (
            <option key={`agency-${agency.id}-${index}`} value={agency.id}>
              {agency.label}
            </option>
          ))}
        </select>
      </span>
    </label>
  )
}

function SummaryRow({ label, value, subtext, strong = false }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[14px] font-extrabold leading-5 text-[#05070A]">{label}</p>
        {subtext ? <p className="mt-0.5 text-[14px] font-medium leading-5 text-[#4B5563]">{subtext}</p> : null}
      </div>
      <p
        className={`shrink-0 text-right text-[14px] leading-5 ${
          strong ? 'font-extrabold text-[#05070A]' : 'font-medium text-[#05070A]'
        }`}
      >
        {value}
      </p>
    </div>
  )
}

function Benefit({ icon: Icon, title, text, showDivider }) {
  return (
    <div
      className={`flex min-w-0 gap-5 px-6 py-6 ${
        showDivider ? 'lg:border-r lg:border-[#DDE2EA]' : ''
      }`}
    >
      <span className="grid h-[66px] w-[66px] shrink-0 place-items-center rounded-full border border-red-100 bg-white text-[#E60012] shadow-[0_0_0_12px_rgba(230,0,18,0.035)]">
        <Icon size={33} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="min-w-0 pt-1">
        <h3 className="text-[15px] font-black leading-5 text-[#05070A]">{title}</h3>
        <p className="mt-2 text-[14px] font-medium leading-6 text-[#4B5563]">{text}</p>
      </div>
    </div>
  )
}

function Reservations() {
  const { vehicleId } = useParams()
  const location = useLocation()
  const token = getToken()
  const user = useMemo(() => getUser(), [])
  const selectedCarId = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return (
      vehicleId ||
      location.state?.car_id ||
      location.state?.vehicle_id ||
      params.get('car_id') ||
      params.get('vehicle_id') ||
      ''
    )
  }, [location.search, location.state, vehicleId])
  const [selectedCar, setSelectedCar] = useState(null)
  const [agencies, setAgencies] = useState([])
  const [agenciesLoading, setAgenciesLoading] = useState(true)
  const [agenciesError, setAgenciesError] = useState('')
  const [carLoading, setCarLoading] = useState(true)
  const [carError, setCarError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const [reservationResult, setReservationResult] = useState(null)
  const [currentStep, setCurrentStep] = useState(1)

  const [form, setForm] = useState({
    pickup_agency_id: '',
    return_agency_id: '',
    start_date: getToday(),
    end_date: getTomorrow(),
    start_time: '10:00',
    end_time: '10:00',
    driver_name: getDriverName(user),
    driver_email: user?.email || '',
    driver_phone: user?.phone || user?.telephone || user?.phone_number || '',
    driver_age: user?.age ? String(user.age) : '',
    special_requests: '',
    payment_method: 'card',
  })

  const [selectedOptions, setSelectedOptions] = useState([])
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    let active = true

    async function loadSelectedCar() {
      setCarLoading(true)
      setCarError('')

      try {
        if (!selectedCarId) {
          throw new Error('Véhicule introuvable.')
        }

        const response = await api.get(`/cars/${selectedCarId}`)
        const vehicle = response.data?.data || response.data || {}

        if (active) {
          const normalized = vehicle ? mapReservationCar(vehicle) : null
          setSelectedCar(normalized)

          if (normalized) {
            const agencyId = normalized.agency?.id || normalized.agency_id || ''
            setForm((current) => ({
              ...current,
              pickup_agency_id: agencyId || current.pickup_agency_id,
              return_agency_id: current.return_agency_id || agencyId || '',
            }))
          }

          setCarError(normalized ? '' : 'Véhicule introuvable.')
        }
      } catch {
        if (active) {
          setSelectedCar(null)
          setCarError('Véhicule introuvable. Veuillez choisir un véhicule disponible.')
        }
      } finally {
        if (active) setCarLoading(false)
      }
    }

    loadSelectedCar()

    return () => {
      active = false
    }
  }, [selectedCarId])

  useEffect(() => {
    let active = true

    async function loadAgencies() {
      setAgenciesLoading(true)
      setAgenciesError('')

      try {
        const items = await agenciesApi.list()
        const normalized = (Array.isArray(items) ? items : []).map(normalizeAgencyOption)

        if (active) {
          setAgencies(normalized)
        }
      } catch (error) {
        if (active) {
          setAgencies([])
          setAgenciesError(getApiError(error))
        }
      } finally {
        if (active) setAgenciesLoading(false)
      }
    }

    loadAgencies()

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    let active = true

    async function loadCurrentUser() {
      if (!getToken()) return

      try {
        const response = await api.get('/user')
        const currentUser = response.data?.data || response.data || {}

        if (active) {
          setForm((current) => ({
            ...current,
            driver_name: [currentUser?.first_name, currentUser?.last_name].filter(Boolean).join(' ') || currentUser?.name || '',
            driver_email: currentUser?.email || '',
            driver_phone: currentUser?.phone || currentUser?.telephone || currentUser?.phone_number || '',
            driver_age: currentUser?.age ? String(currentUser.age) : current.driver_age,
          }))
        }
      } catch {
        if (active && user) {
          setForm((current) => ({
            ...current,
            driver_name: [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.name || '',
            driver_email: user?.email || '',
            driver_phone: user?.phone || user?.telephone || user?.phone_number || '',
          }))
        }
      }
    }

    loadCurrentUser()

    return () => {
      active = false
    }
  }, [user])

  const dailyPrice = useMemo(() => Number(selectedCar?.pricePerDay || 0), [selectedCar])
  const rentalDays = getDays(form.start_date, form.end_date, form.start_time, form.end_time)
  const optionsTotal = useMemo(() => {
    return selectedOptions.reduce((sum, id) => {
      const opt = availableOptions.find((o) => o.id === id)
      return sum + (opt ? opt.pricePerDay * rentalDays : 0)
    }, 0)
  }, [selectedOptions, rentalDays])
  const totalPrice = dailyPrice * rentalDays + optionsTotal
  const startDateTime = getDateTime(form.start_date, form.start_time)
  const endDateTime = getDateTime(form.end_date, form.end_time)
  const invalidDates = Boolean(startDateTime && endDateTime && endDateTime <= startDateTime)
  const noAgencies = !agenciesLoading && agencies.length === 0
  const carAgency =
    selectedCar?.agency && typeof selectedCar.agency === 'object'
      ? normalizeAgencyOption(selectedCar.agency)
      : null
  const agencyOptions = useMemo(() => {
    if (!carAgency?.id || agencies.some((agency) => String(agency.id) === String(carAgency.id))) {
      return agencies
    }
    return [carAgency, ...agencies]
  }, [agencies, carAgency])
  const selectedPickupAgency =
    agencyOptions.find((agency) => String(agency.id) === String(form.pickup_agency_id)) || carAgency
  const selectedReturnAgency = agencyOptions.find((agency) => String(agency.id) === String(form.return_agency_id))
  const carSpecs = [
    selectedCar?.seats ? { icon: User, value: selectedCar.seats } : null,
    selectedCar?.bags ? { icon: Briefcase, value: selectedCar.bags } : null,
    selectedCar?.doors ? { icon: DoorOpen, value: selectedCar.doors } : null,
  ].filter(Boolean)
  const ageNumber = Number(form.driver_age)
  const ageInvalid = form.driver_age !== '' && (!Number.isFinite(ageNumber) || ageNumber < 18)
  const stepOneValid = Boolean(
    selectedCar &&
      !carLoading &&
      !agenciesLoading &&
      !noAgencies &&
      !invalidDates &&
      form.pickup_agency_id &&
      form.return_agency_id &&
      form.start_date &&
      form.end_date &&
      form.start_time &&
      form.end_time &&
      form.driver_name.trim() &&
      form.driver_email.trim() &&
      form.driver_phone.trim() &&
      form.driver_age !== '' &&
      !ageInvalid,
  )
  const stepTwoValid = true
  const stepThreeValid = Boolean(form.payment_method)
  const canUseStepButton =
    currentStep === 1 ? stepOneValid : currentStep === 2 ? stepTwoValid : currentStep === 3 ? stepThreeValid : true

  const stepButtonText =
    currentStep === 1
      ? 'Continuer vers les options'
      : currentStep === 2
        ? 'Continuer vers le paiement'
        : currentStep === 3
          ? 'Continuer'
          : 'Terminer'

  function handleChange(event) {
    const { name, type, checked, value } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function toggleOption(optionId) {
    setSelectedOptions((prev) =>
      prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId],
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaveError('')

    if (currentStep === 1) {
      if (!stepOneValid) return
      setCurrentStep(2)
      return
    }

    if (currentStep === 2) {
      setCurrentStep(3)
      return
    }

    if (currentStep === 3) {
      if (!stepThreeValid) return
      if (submitted || reservationResult) {
        setCurrentStep(4)
        return
      }

      setSubmitted(true)
      setSaving(true)
      setSaveError('')

      try {
        const reservationNumber = generateReservationNumber()
        const payload = {
          vehicle_id: selectedCar.id,
          car_id: selectedCar.id,
          pickup_agency_id: form.pickup_agency_id,
          return_agency_id: form.return_agency_id,
          start_date: form.start_date,
          end_date: form.end_date,
          start_time: form.start_time,
          end_time: form.end_time,
          driver_name: form.driver_name,
          driver_email: form.driver_email,
          driver_phone: form.driver_phone,
          driver_age: form.driver_age,
          special_requests: form.special_requests,
          options: selectedOptions,
          payment_method: form.payment_method,
          total_price: totalPrice,
          reservation_number: reservationNumber,
          status: 'confirmed',
        }

        const response = await reservationsApi.create(payload)
        const result = response && typeof response === 'object' ? response : {}

        setReservationResult({
          ...result,
          number: reservationNumber,
          vehicleImage: selectedCar?.image || '',
          vehicleYear: selectedCar?.year || '',
          vehicleFuel: selectedCar?.fuel || '',
          vehicleSeats: selectedCar?.seats || '',
          vehicleBags: selectedCar?.bags || '',
          vehicleDoors: selectedCar?.doors || '',
          vehicleTransmission: selectedCar?.transmission || '',
          vehicleCategory: typeof selectedCar?.category === 'object' ? (selectedCar.category.name || '') : (selectedCar?.category || ''),
          vehicleName: selectedCar?.name || '',
          pricePerDay: dailyPrice,
          rentalDays: rentalDays,
          optionsTotal: optionsTotal,
          selectedOptionsList: availableOptions
            .filter((o) => selectedOptions.includes(o.id))
            .map((o) => ({ label: o.label, pricePerDay: o.pricePerDay, id: o.id })),
          transmission: selectedCar?.transmission || '',
          clientName: form.driver_name,
          clientEmail: form.driver_email,
          clientPhone: form.driver_phone,
          pickupAgency: selectedPickupAgency?.label || '',
          pickupAgencyId: selectedPickupAgency?.id || '',
          pickupAgencyName: selectedPickupAgency?.name || '',
          pickupAgencyAddress: [selectedPickupAgency?.address, selectedPickupAgency?.city].filter(Boolean).join(', '),
          pickupAgencyPhone: selectedPickupAgency?.phone || selectedPickupAgency?.telephone || '',
          pickupAgencyEmail: selectedPickupAgency?.email || '',
          pickupAgencyImage: selectedPickupAgency?.image_url || selectedPickupAgency?.logo || selectedPickupAgency?.image || '',
          returnAgency: selectedReturnAgency?.label || '',
          returnAgencyId: selectedReturnAgency?.id || '',
          returnAgencyName: selectedReturnAgency?.name || '',
          returnAgencyAddress: [selectedReturnAgency?.address, selectedReturnAgency?.city].filter(Boolean).join(', '),
          returnAgencyPhone: selectedReturnAgency?.phone || selectedReturnAgency?.telephone || '',
          returnAgencyEmail: selectedReturnAgency?.email || '',
          returnAgencyImage: selectedReturnAgency?.image_url || selectedReturnAgency?.logo || selectedReturnAgency?.image || '',
          startDate: form.start_date,
          startTime: form.start_time,
          endDate: form.end_date,
          endTime: form.end_time,
          duration: rentalDays,
          paymentMethodLabel: paymentMethods.find((m) => m.id === form.payment_method)?.label || form.payment_method,
          total: formatMoney(totalPrice),
        })

        setCurrentStep(4)
      } catch (error) {
        setSaveError(getApiError(error))
        setSubmitted(false)
      } finally {
        setSaving(false)
      }

      return
    }

    if (submitted || reservationResult) return

    setSubmitted(true)
    setSaving(true)
    setSaveError('')

    try {
      const reservationNumber = generateReservationNumber()
      const payload = {
        vehicle_id: selectedCar.id,
        car_id: selectedCar.id,
        pickup_agency_id: form.pickup_agency_id,
        return_agency_id: form.return_agency_id,
        start_date: form.start_date,
        end_date: form.end_date,
        start_time: form.start_time,
        end_time: form.end_time,
        driver_name: form.driver_name,
        driver_email: form.driver_email,
        driver_phone: form.driver_phone,
        driver_age: form.driver_age,
        special_requests: form.special_requests,
        options: selectedOptions,
        payment_method: form.payment_method,
        total_price: totalPrice,
        reservation_number: reservationNumber,
        status: 'confirmed',
      }

      const response = await reservationsApi.create(payload)
      const result = response && typeof response === 'object' ? response : {}

      setReservationResult({
        ...result,
        number: reservationNumber,
        vehicleName: selectedCar?.name || '',
        vehicleImage: selectedCar?.image || '',
        vehicleYear: selectedCar?.year || '',
        vehicleFuel: selectedCar?.fuel || '',
        vehicleSeats: selectedCar?.seats || '',
        vehicleBags: selectedCar?.bags || '',
        vehicleDoors: selectedCar?.doors || '',
        vehicleTransmission: selectedCar?.transmission || '',
        vehicleCategory: typeof selectedCar?.category === 'object' ? (selectedCar.category.name || '') : (selectedCar?.category || ''),
        pricePerDay: dailyPrice,
        rentalDays: rentalDays,
        optionsTotal: optionsTotal,
        selectedOptionsList: availableOptions
          .filter((o) => selectedOptions.includes(o.id))
          .map((o) => ({ label: o.label, pricePerDay: o.pricePerDay, id: o.id })),
        transmission: selectedCar?.transmission || '',
        clientName: form.driver_name,
        clientEmail: form.driver_email,
        clientPhone: form.driver_phone,
        pickupAgency: selectedPickupAgency?.label || '',
        pickupAgencyId: selectedPickupAgency?.id || '',
        pickupAgencyName: selectedPickupAgency?.name || '',
        pickupAgencyAddress: [selectedPickupAgency?.address, selectedPickupAgency?.city].filter(Boolean).join(', '),
        pickupAgencyPhone: selectedPickupAgency?.phone || selectedPickupAgency?.telephone || '',
        pickupAgencyEmail: selectedPickupAgency?.email || '',
        pickupAgencyImage: selectedPickupAgency?.image_url || selectedPickupAgency?.logo || selectedPickupAgency?.image || '',
        returnAgency: selectedReturnAgency?.label || '',
        returnAgencyId: selectedReturnAgency?.id || '',
        returnAgencyName: selectedReturnAgency?.name || '',
        returnAgencyAddress: [selectedReturnAgency?.address, selectedReturnAgency?.city].filter(Boolean).join(', '),
        returnAgencyPhone: selectedReturnAgency?.phone || selectedReturnAgency?.telephone || '',
        returnAgencyEmail: selectedReturnAgency?.email || '',
        returnAgencyImage: selectedReturnAgency?.image_url || selectedReturnAgency?.logo || selectedReturnAgency?.image || '',
        startDate: form.start_date,
        startTime: form.start_time,
        endDate: form.end_date,
        endTime: form.end_time,
        duration: rentalDays,
        paymentMethodLabel: paymentMethods.find((m) => m.id === form.payment_method)?.label || form.payment_method,
        total: formatMoney(totalPrice),
      })
    } catch (error) {
      setSaveError(getApiError(error))
      setSubmitted(false)
    } finally {
      setSaving(false)
    }
  }

  function handleBack() {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  const carYearFuel = [selectedCar?.year, selectedCar?.fuel, selectedCar?.transmission]
    .filter(Boolean)
    .join(' • ')

  const showOptionsPriceSection =
    selectedOptions.length > 0 &&
    availableOptions.filter((o) => selectedOptions.includes(o.id)).length > 0

  return (
    <div className="relative left-1/2 -mb-10 -mt-10 min-h-screen w-screen -translate-x-1/2 overflow-x-hidden bg-white pb-20 text-[#05070A]">
      <div className="mx-auto w-full max-w-[1450px] px-4 py-8 sm:px-8 lg:px-10">
        <header>
          <h1 className="text-[31px] font-black leading-tight tracking-normal text-[#05070A] sm:text-[34px]">
            Réserver votre véhicule
          </h1>
          <Stepper currentStep={currentStep} />
        </header>

        <form
          className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1fr)_392px] xl:grid-cols-[minmax(0,1fr)_404px]"
          onSubmit={handleSubmit}
        >
          <section className="min-w-0 rounded-[10px] border border-[#E5E7EB] bg-white px-6 py-6 shadow-[0_8px_26px_rgba(15,23,42,0.06)] sm:px-7">
            {currentStep === 1 ? (
              <>
                <h2 className="text-[20px] font-black leading-tight text-[#05070A]">
                  Informations de réservation
                </h2>

                <div className="mt-7 grid gap-x-8 gap-y-6 md:grid-cols-2">
                  <SelectField
                    label="Lieu de prise en charge"
                    name="pickup_agency_id"
                    value={form.pickup_agency_id}
                    onChange={handleChange}
                    icon={MapPin}
                    options={agencyOptions}
                    required
                    disabled
                  />
                  <SelectField
                    label="Lieu de restitution"
                    name="return_agency_id"
                    value={form.return_agency_id}
                    onChange={handleChange}
                    icon={MapPin}
                    options={agencyOptions}
                    required
                  />
                  <InputField
                    label="Date de début"
                    name="start_date"
                    type="date"
                    value={form.start_date}
                    onChange={handleChange}
                    icon={CalendarDays}
                    min={getToday()}
                    required
                  />
                  <InputField
                    label="Date de fin"
                    name="end_date"
                    type="date"
                    value={form.end_date}
                    onChange={handleChange}
                    icon={CalendarDays}
                    min={form.start_date || getToday()}
                    required
                  />
                  <InputField
                    label="Heure de début"
                    name="start_time"
                    type="time"
                    value={form.start_time}
                    onChange={handleChange}
                    icon={Clock3}
                    required
                  />
                  <InputField
                    label="Heure de fin"
                    name="end_time"
                    type="time"
                    value={form.end_time}
                    onChange={handleChange}
                    icon={Clock3}
                    required
                  />
                </div>

                {agenciesLoading ? (
                  <p className="mt-3 text-[13px] font-semibold text-[#4B5563]">
                    Chargement des agences...
                  </p>
                ) : null}
                {agenciesError ? (
                  <p className="mt-3 text-[13px] font-semibold text-[#E60012]">{agenciesError}</p>
                ) : null}
                {noAgencies ? (
                  <p className="mt-3 text-[13px] font-semibold text-[#E60012]">
                    Aucune agence disponible.
                  </p>
                ) : null}
                {invalidDates ? (
                  <p className="mt-3 text-[13px] font-semibold text-[#E60012]">
                    La date de fin doit être après la date de début.
                  </p>
                ) : null}

                <div className="my-6 h-px bg-[#E5E7EB]" />

                <h2 className="text-[18px] font-black leading-tight text-[#05070A]">
                  Informations du conducteur
                </h2>

                <div className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
                  <InputField
                    label="Nom complet"
                    name="driver_name"
                    value={form.driver_name}
                    onChange={handleChange}
                    icon={User}
                    required
                  />
                  <InputField
                    label="Email"
                    name="driver_email"
                    type="email"
                    value={form.driver_email}
                    onChange={handleChange}
                    icon={Mail}
                    required
                  />
                  <InputField
                    label="Numéro de téléphone"
                    name="driver_phone"
                    value={form.driver_phone}
                    onChange={handleChange}
                    icon={Phone}
                    required
                  />
                  <div>
                    <InputField
                      label="Âge"
                      name="driver_age"
                      type="number"
                      value={form.driver_age}
                      onChange={handleChange}
                      icon={User}
                      min="18"
                      required
                      invalid={ageInvalid}
                    />
                    {ageInvalid ? (
                      <p className="mt-2 text-[13px] font-semibold text-[#E60012]">Age not valid</p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-7 flex gap-4">
                  <button
                    type="submit"
                    disabled={!canUseStepButton}
                    className="ml-auto inline-flex h-12 items-center justify-center gap-3 rounded-[6px] bg-[#E60012] px-6 text-[15px] font-black text-white shadow-[0_10px_22px_rgba(230,0,18,0.22)] transition hover:bg-[#c90010] disabled:cursor-not-allowed disabled:bg-[#ee8a92]"
                  >
                    <Lock size={17} strokeWidth={2} aria-hidden="true" />
                    {stepButtonText}
                  </button>
                </div>
              </>
            ) : null}

            {currentStep === 2 ? (
              <>
                <h2 className="text-[20px] font-black leading-tight text-[#05070A]">Options</h2>
                <p className="mt-3 text-[14px] font-medium leading-6 text-[#4B5563]">
                  Ajoutez des demandes ou options facultatives pour personnaliser votre réservation.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {availableOptions.map((option) => {
                    const isSelected = selectedOptions.includes(option.id)
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => toggleOption(option.id)}
                        className={`flex items-start gap-4 rounded-[8px] border-2 p-4 text-left transition ${
                          isSelected
                            ? 'border-[#E60012] bg-red-50'
                            : 'border-[#E5E7EB] bg-white hover:border-red-200'
                        }`}
                      >
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                            isSelected ? 'bg-[#E60012] text-white' : 'bg-slate-100 text-[#05070A]'
                          }`}
                        >
                          <option.icon size={18} strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[14px] font-extrabold leading-5 text-[#05070A]">
                              {option.label}
                            </p>
                            <div
                              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[4px] border-2 ${
                                isSelected
                                  ? 'border-[#E60012] bg-[#E60012]'
                                  : 'border-slate-300 bg-white'
                              }`}
                            >
                              {isSelected ? (
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  className="text-white"
                                >
                                  <path
                                    d="M3 6l2 2 4-4"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              ) : null}
                            </div>
                          </div>
                          <p className="mt-1 text-[13px] font-medium text-[#E60012]">
                            {option.pricePerDay} DH / jour
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <div className="mt-6">
                  <label className="block">
                    <span className="mb-2 block text-[14px] font-medium leading-none text-[#05070A]">
                      Demandes spéciales (facultatif)
                    </span>
                    <textarea
                      name="special_requests"
                      maxLength={300}
                      className="min-h-[112px] w-full resize-y rounded-[6px] border border-[#D6DCE4] bg-white px-4 py-3 text-[15px] font-medium leading-7 text-[#05070A] outline-none transition placeholder:text-[#6B7280] focus:border-[#E60012] focus:ring-4 focus:ring-red-50"
                      placeholder="Écrivez vos demandes spéciales ici..."
                      value={form.special_requests}
                      onChange={handleChange}
                    />
                    <p className="mt-1 text-right text-[12px] font-medium text-[#6B7280]">
                      {form.special_requests.length}/300
                    </p>
                  </label>
                </div>

                <div className="mt-6 rounded-[8px] border border-amber-200 bg-amber-50 px-4 py-3 text-[13px] font-medium leading-5 text-amber-800">
                  Les options seront confirmées lors de votre prise en charge en agence selon
                  disponibilité.
                </div>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] border border-[#D6DCE4] bg-white px-6 text-[15px] font-black text-[#05070A] transition hover:border-red-200 hover:text-[#E60012]"
                  >
                    Retour
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] bg-[#E60012] px-6 text-[15px] font-black text-white shadow-[0_10px_22px_rgba(230,0,18,0.22)] transition hover:bg-[#c90010]"
                  >
                    {stepButtonText}
                  </button>
                </div>
              </>
            ) : null}

            {currentStep === 3 ? (
              <>
                <h2 className="text-[20px] font-black leading-tight text-[#05070A]">Paiement</h2>
                <p className="mt-3 text-[14px] font-medium leading-6 text-[#4B5563]">
                  Choisissez votre méthode de paiement.
                </p>
                <p className="mt-1 text-[14px] font-medium leading-6 text-[#4B5563]">
                  Sélectionnez le mode de paiement qui vous convient.
                </p>

                <div className="mt-6 grid gap-4">
                  {paymentMethods.map((method) => {
                    const isSelected = form.payment_method === method.id
                    const Icon = method.icon
                    return (
                      <label
                        key={method.id}
                        className={`flex cursor-pointer items-start gap-4 rounded-[10px] border-2 p-5 transition ${
                          isSelected
                            ? 'border-[#E60012] bg-red-50'
                            : 'border-[#E5E7EB] bg-white hover:border-red-200'
                        }`}
                      >
                        <span
                          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 mt-0.5 ${
                            isSelected ? 'border-[#E60012]' : 'border-slate-300'
                          }`}
                        >
                          {isSelected ? (
                            <span className="h-3.5 w-3.5 rounded-full bg-[#E60012]" />
                          ) : null}
                        </span>
                        <input
                          type="radio"
                          name="payment_method"
                          value={method.id}
                          checked={isSelected}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                                isSelected ? 'bg-[#E60012] text-white' : 'bg-slate-100 text-[#05070A]'
                              }`}>
                                <Icon size={18} strokeWidth={1.8} />
                              </span>
                              <p className="text-[15px] font-extrabold leading-5 text-[#05070A]">
                                {method.label}
                              </p>
                            </div>
                          </div>
                          <p className="mt-3 pl-[52px] text-[14px] font-medium leading-5 text-[#4B5563] whitespace-pre-line">
                            {method.description}
                          </p>
                          {method.id === 'card' ? (
                            <div className="mt-3 flex items-center gap-3 pl-[52px]">
                              <span className="rounded-[4px] border border-[#D6DCE4] bg-white px-2 py-1 text-[11px] font-extrabold text-[#1A1F71]">VISA</span>
                              <span className="rounded-[4px] border border-[#D6DCE4] bg-white px-2 py-1 text-[11px] font-extrabold text-[#EB001B]">Mastercard</span>
                              <span className="rounded-[4px] border border-[#D6DCE4] bg-white px-2 py-1 text-[11px] font-extrabold text-[#005BAC]">CB</span>
                            </div>
                          ) : null}
                        </div>
                      </label>
                    )
                  })}
                </div>

                <div className="mt-6 rounded-[8px] border border-blue-100 bg-blue-50 px-5 py-4">
                  <div className="flex items-start gap-3">
                    <Lock size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-blue-600" />
                    <div>
                      <p className="text-[13px] font-semibold leading-5 text-blue-800">
                        Vos données sont sécurisées et cryptées.
                      </p>
                      <p className="mt-1 text-[13px] font-medium leading-5 text-blue-700">
                        Nous ne stockons jamais vos informations de carte bancaire.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] border border-[#D6DCE4] bg-white px-6 text-[15px] font-black text-[#05070A] transition hover:border-red-200 hover:text-[#E60012]"
                  >
                    Retour
                  </button>
                  <button
                    type="submit"
                    disabled={!canUseStepButton}
                    className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] bg-[#E60012] px-6 text-[15px] font-black text-white shadow-[0_10px_22px_rgba(230,0,18,0.22)] transition hover:bg-[#c90010] disabled:cursor-not-allowed disabled:bg-[#ee8a92]"
                  >
                    {stepButtonText}
                  </button>
                </div>
              </>
            ) : null}

            {currentStep === 4 ? (
              <>
                {saving ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#E5E7EB] border-t-[#E60012]" />
                    <p className="mt-6 text-[16px] font-medium text-[#4B5563]">
                      Confirmation de votre réservation...
                    </p>
                  </div>
                ) : saveError ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <p className="text-[15px] font-semibold text-[#E60012]">{saveError}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setSaveError('')
                      }}
                      className="mt-4 inline-flex h-12 items-center justify-center rounded-[6px] bg-[#E60012] px-6 text-[15px] font-black text-white shadow-[0_10px_22px_rgba(230,0,18,0.22)] transition hover:bg-[#c90010]"
                    >
                      Réessayer
                    </button>
                  </div>
                ) : reservationResult ? (
                  <>
                    <div className="flex flex-col items-center py-4 text-center">
                      <span className="grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-600">
                        <BadgeCheck size={36} strokeWidth={1.5} />
                      </span>
                      <h2 className="mt-4 text-[22px] font-black leading-tight text-[#05070A]">
                        Votre réservation a été confirmée avec succès !
                      </h2>
                    </div>

                    <div className="mt-6 rounded-[10px] border border-[#E5E7EB] bg-white px-6 py-6 shadow-[0_4px_16px_rgba(15,23,42,0.06)]">
                      <h3 className="text-[18px] font-black leading-tight text-[#05070A]">
                        Merci ! Votre réservation est confirmée
                      </h3>
                      <p className="mt-2 text-[14px] font-medium leading-5 text-[#4B5563]">
                        Nous vous avons envoyé un e-mail avec tous les détails de votre réservation.
                      </p>

                      <div className="mt-5 rounded-[8px] bg-red-50 px-4 py-3">
                        <p className="text-center text-[14px] font-medium text-[#4B5563]">
                          Numéro de réservation :{' '}
                          <span className="font-extrabold text-[#E60012]">
                            {reservationResult.number}
                          </span>
                        </p>
                      </div>

                      <div className="mt-6 grid gap-3">
                        <SummaryRow label="Agence de prise en charge" value={reservationResult.pickupAgency} strong />
                        <SummaryRow label="Agence de restitution" value={reservationResult.returnAgency} strong />
                        <SummaryRow label="Date début" value={`${reservationResult.startDate} à ${reservationResult.startTime}`} strong />
                        <SummaryRow label="Date fin" value={`${reservationResult.endDate} à ${reservationResult.endTime}`} strong />
                        <SummaryRow label="Durée de location" value={`${reservationResult.duration} jour${reservationResult.duration > 1 ? 's' : ''}`} strong />
                        <SummaryRow label="Véhicule" value={reservationResult.vehicleName} strong />
                        <SummaryRow label="Catégorie" value={reservationResult.vehicleCategory || '-'} strong />
                        <SummaryRow label="Transmission" value={reservationResult.transmission || '-'} strong />
                        <SummaryRow label="Méthode de paiement" value={reservationResult.paymentMethodLabel} strong />
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-4 rounded-[6px] bg-red-50 px-4 py-4">
                        <div>
                          <p className="text-[20px] font-black leading-none text-[#05070A]">Prix total</p>
                          <p className="mt-2 text-[13px] font-medium text-[#4B5563]">TTC</p>
                        </div>
                        <p className="text-[25px] font-black leading-none text-[#E60012]">
                          {reservationResult.total}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
                      <Link
                        to="/vehicles"
                        className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] border border-[#D6DCE4] bg-white px-6 text-[15px] font-black text-[#05070A] transition hover:border-red-200 hover:text-[#E60012]"
                      >
                        Retour à mes réservations
                      </Link>
                      <button
                        type="button"
                        onClick={() => downloadReservationPdf(reservationResult)}
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-white px-6 text-[15px] font-black text-[#E60012] shadow-[0_4px_12px_rgba(230,0,18,0.15)] transition hover:bg-red-50"
                      >
                        <Download size={18} strokeWidth={2} />
                        Télécharger en PDF
                      </button>
                      <Link
                        to="/vehicles"
                        className="inline-flex h-12 items-center justify-center gap-3 rounded-[6px] bg-[#E60012] px-6 text-[15px] font-black text-white shadow-[0_10px_22px rgba(230,0,18,0.22)] transition hover:bg-[#c90010]"
                      >
                        Terminer
                      </Link>
                    </div>
                  </>
                ) : null}
              </>
            ) : null}
          </section>

          <aside className="min-w-0 self-start rounded-[10px] border border-[#E5E7EB] bg-white px-6 py-6 shadow-[0_8px_28px_rgba(15,23,42,0.08)]">
            <h2 className="text-[20px] font-black leading-tight text-[#05070A]">
              Votre réservation
            </h2>

            {carLoading ? (
              <p className="mt-7 text-[14px] font-medium text-[#4B5563]">
                Chargement du véhicule...
              </p>
            ) : carError ? (
              <div className="mt-7">
                <p className="text-[14px] font-semibold text-[#E60012]">{carError}</p>
                <Link
                  to="/vehicles"
                  className="mt-4 inline-flex h-10 items-center rounded-[6px] bg-[#E60012] px-4 text-[13px] font-black text-white"
                >
                  Retour aux véhicules
                </Link>
              </div>
            ) : (
              <>
                <div className="mt-6 flex justify-center">
                  <img
                    src={selectedCar?.image || PLACEHOLDER_CAR_IMAGE}
                    alt={`${selectedCar?.brand || ''} ${selectedCar?.model || selectedCar?.name || ''}`.trim()}
                    className="h-[142px] w-full max-w-[285px] object-contain"
                    onError={(event) => {
                      event.currentTarget.src = PLACEHOLDER_CAR_IMAGE
                    }}
                  />
                </div>

                <div className="mt-3">
                  <h3 className="text-[21px] font-black leading-tight text-[#05070A]">
                    {selectedCar?.name}
                  </h3>
                  {carYearFuel ? (
                    <p className="mt-3 text-[14px] font-medium text-[#4B5563]">{carYearFuel}</p>
                  ) : null}
                  {carSpecs.length ? (
                    <div className="mt-5 grid grid-cols-3 gap-2 text-[13px] font-medium text-[#374151]">
                      {carSpecs.map(({ icon: Icon, value }, index) => (
                        <span key={`spec-${index}`} className="inline-flex items-center gap-2 whitespace-nowrap">
                          <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                          {value}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="my-6 h-px bg-[#E5E7EB]" />

                <div className="space-y-4">
                  <SummaryRow
                    label="Prise en charge"
                    value={`${form.start_date} à ${form.start_time}`}
                    subtext={selectedPickupAgency?.label}
                    strong
                  />
                  <SummaryRow
                    label="Restitution"
                    value={`${form.end_date} à ${form.end_time}`}
                    subtext={selectedReturnAgency?.label}
                    strong
                  />
                  <SummaryRow
                    label="Durée de location"
                    value={`${rentalDays} jour${rentalDays > 1 ? 's' : ''}`}
                    strong
                  />
                </div>

                <div className="my-6 h-px bg-[#E5E7EB]" />

                <div className="space-y-3 text-[14px] font-medium text-[#05070A]">
                  <div className="flex justify-between gap-4">
                    <span>Prix par jour</span>
                    <span>{formatMoney(dailyPrice)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Sous-total ({rentalDays} jour{rentalDays > 1 ? 's' : ''})</span>
                    <span>{formatMoney(dailyPrice * rentalDays)}</span>
                  </div>
                  {showOptionsPriceSection ? (
                    <div className="flex justify-between gap-4 border-t border-[#E5E7EB] pt-3 text-[13px]">
                      <span>Prix options</span>
                      <span>{formatMoney(optionsTotal)}</span>
                    </div>
                  ) : null}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 rounded-[6px] bg-red-50 px-4 py-4">
                  <div>
                    <p className="text-[20px] font-black leading-none text-[#05070A]">Total à payer</p>
                    <p className="mt-2 text-[13px] font-medium text-[#4B5563]">TTC</p>
                  </div>
                  <p className="text-[25px] font-black leading-none text-[#E60012]">
                    {formatMoney(totalPrice)}
                  </p>
                </div>
              </>
            )}

            {saveError && currentStep < 4 ? (
              <p className="mt-4 text-[13px] font-semibold leading-5 text-[#E60012]">{saveError}</p>
            ) : null}
          </aside>
        </form>

        {currentStep < 4 ? (
          <section className="mt-4 rounded-[10px] border border-[#E5E7EB] bg-white shadow-[0_8px_26px_rgba(15,23,42,0.06)]">
            <div className="grid md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => (
                <Benefit
                  key={benefit.title}
                  {...benefit}
                  showDivider={index < benefits.length - 1}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  )
}

export default Reservations
