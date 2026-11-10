import { createWhatsAppUrl } from '../lib/whatsapp'
import { WHATSAPP_NUMBER } from '../lib/constants'
import type { BookingDetails } from '../types/booking'

export function useWhatsAppBooking() {
  return (booking: BookingDetails) => createWhatsAppUrl(WHATSAPP_NUMBER, booking)
}
