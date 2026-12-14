import { CONSULTATION_FEE } from './constants'
import type { BookingDetails } from '../types/booking'

export function createWhatsAppUrl(phoneNumber: string, booking: BookingDetails): string | null {
  const recipient = phoneNumber.replace(/\D/g, '')
  if (!/^[1-9]\d{6,14}$/.test(recipient)) return null

  const message = [
    `Hi Sai, I'd like to request a one-to-one consultation.`,
    `Please verify my ₹${CONSULTATION_FEE} payment and check availability.`,
    `UPI reference: ${booking.reference.trim()}`,
    `Name: ${booking.name.trim()}`,
    `Topic: ${booking.service}`,
    `Preferred date: ${booking.date}`,
    booking.time && `Preferred time: ${booking.time} IST`,
    `Phone: ${booking.phone.trim()}`,
    booking.notes.trim() && `Notes: ${booking.notes.trim()}`,
  ].filter(Boolean).join('\n')

  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`
}
