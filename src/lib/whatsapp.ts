import type { BookingDetails } from '../types/booking'

export function createWhatsAppUrl(phoneNumber: string, booking: BookingDetails): string {
  const message = [
    `Booking request from ${booking.name}`,
    `Service: ${booking.service}`,
    `Date: ${booking.date}`,
    `Phone: ${booking.phone}`,
    booking.notes && `Notes: ${booking.notes}`,
  ].filter(Boolean).join('\n')

  return `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
}
