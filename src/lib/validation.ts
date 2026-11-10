import type { BookingDetails } from '../types/booking'

export function validateBooking(details: BookingDetails): string[] {
  const errors: string[] = []

  if (!details.name.trim()) errors.push('Name is required.')
  if (!details.phone.trim()) errors.push('Phone number is required.')
  if (!details.service.trim()) errors.push('Please select a service.')
  if (!details.date) errors.push('Please select a date.')

  return errors
}
