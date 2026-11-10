import { useState, type FormEvent } from 'react'
import type { BookingDetails } from '../../types/booking'
import { validateBooking } from '../../lib/validation'
import { useWhatsAppBooking } from '../../hooks/useWhatsAppBooking'
import BookingSummary from './BookingSummary'

const emptyBooking: BookingDetails = {
  name: '',
  phone: '',
  service: '',
  date: '',
  notes: '',
}

export default function BookingForm() {
  const [booking, setBooking] = useState(emptyBooking)
  const [errors, setErrors] = useState<string[]>([])
  const getWhatsAppUrl = useWhatsAppBooking()

  function updateField(field: keyof BookingDetails, value: string) {
    setBooking((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validateBooking(booking)
    setErrors(validationErrors)
    if (validationErrors.length === 0) window.open(getWhatsAppUrl(booking), '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Name <input required value={booking.name} onChange={(event) => updateField('name', event.target.value)} /></label>
      <label>Phone <input required type="tel" value={booking.phone} onChange={(event) => updateField('phone', event.target.value)} /></label>
      <label>Service <input required value={booking.service} onChange={(event) => updateField('service', event.target.value)} /></label>
      <label>Date <input required type="date" value={booking.date} onChange={(event) => updateField('date', event.target.value)} /></label>
      <label>Notes <textarea value={booking.notes} onChange={(event) => updateField('notes', event.target.value)} /></label>
      {errors.length > 0 && <ul aria-live="polite">{errors.map((error) => <li key={error}>{error}</li>)}</ul>}
      <BookingSummary booking={booking} />
      <button type="submit">Continue with WhatsApp</button>
    </form>
  )
}
