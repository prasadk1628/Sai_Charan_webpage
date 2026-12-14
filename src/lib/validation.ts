import type { BookingDetails } from '../types/booking'
import { consultationTopics } from '../data/services'

export function getEarliestBookingDate(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date())
}

export function validateBooking(details: BookingDetails): Partial<Record<keyof BookingDetails, string>> {
  const errors: Partial<Record<keyof BookingDetails, string>> = {}
  const phone = details.phone.trim()

  if (!details.name.trim()) errors.name = 'Enter your name.'
  if (!/^\+?[\d\s().-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Enter a valid phone number with 7 to 15 digits.'
  }
  if (!consultationTopics.some((topic) => topic.title === details.service) && details.service !== 'Something else') {
    errors.service = 'Choose a conversation topic.'
  }
  if (!details.date || details.date < getEarliestBookingDate()) {
    errors.date = 'Choose today or a future date.'
  }

  if (!/^[0-9]{12}$/.test(details.reference.trim())) {
    errors.reference = 'Enter the 12-digit UPI reference from your successful payment.'
  }

  return errors
}
