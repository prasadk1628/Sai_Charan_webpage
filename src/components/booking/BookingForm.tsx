import PaymentInstructions from './PaymentInstructions'
import { useState, type FormEvent } from 'react'
import { consultationTopics } from '../../data/services'
import { useWhatsAppBooking } from '../../hooks/useWhatsAppBooking'
import { getEarliestBookingDate, validateBooking } from '../../lib/validation'
import type { BookingDetails } from '../../types/booking'
import BookingSummary from './BookingSummary'

const emptyBooking: BookingDetails = {
  name: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  notes: '',
  reference: '',
}

const controlClass = 'min-w-0 w-full rounded-sm border border-[#484848] bg-[#101010] px-3 py-2.5 text-base text-[#F0EDE8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0EDE8] aria-[invalid=true]:border-[#FF969D]'

export default function BookingForm() {
  const [booking, setBooking] = useState(emptyBooking)
  const [errors, setErrors] = useState<ReturnType<typeof validateBooking>>({})
  const [handoffError, setHandoffError] = useState('')
  const getWhatsAppUrl = useWhatsAppBooking()

  function updateField(field: keyof BookingDetails, value: string) {
    setBooking((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setHandoffError('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validateBooking(booking)
    setErrors(validationErrors)
    setHandoffError('')

    const firstInvalid = Object.keys(validationErrors)[0]
    if (firstInvalid) {
      const field = event.currentTarget.elements.namedItem(firstInvalid)
      if (field instanceof HTMLElement) field.focus()
      return
    }

    const url = getWhatsAppUrl(booking)
    if (!url) {
      setHandoffError('The WhatsApp booking contact is currently unavailable.')
      return
    }
    window.location.assign(url)
  }

  function fieldError(field: keyof BookingDetails) {
    return errors[field] && (
      <span id={`booking-${field}-error`} className="text-sm font-normal text-[#FF969D]" role="alert">
        {errors[field]}
      </span>
    )
  }

  return (
    <form
      aria-labelledby="booking-form-title"
      noValidate
      onSubmit={handleSubmit}
      className="min-w-0 space-y-5 border border-[#303030] bg-[#151515] p-5 [color-scheme:dark] sm:p-8"
    >
      <div>
        <h2 id="booking-form-title" className="text-2xl font-semibold text-[#F0EDE8]">
          Request a session
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#A5A5A5]">
          Enter your details, pay by UPI, then send your request on WhatsApp.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          Name
          <input
            name="name"
            required
            autoComplete="name"
            maxLength={120}
            value={booking.name}
            onChange={(event) => updateField('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'booking-name-error' : undefined}
            className={controlClass}
          />
          {fieldError('name')}
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          Phone
          <input
            name="phone"
            required
            type="tel"
            autoComplete="tel"
            maxLength={30}
            value={booking.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
            className={controlClass}
          />
          {fieldError('phone')}
        </label>
      </div>

      <label className="grid min-w-0 gap-2 text-sm font-medium">
        Conversation topic
        <select
          name="service"
          required
          value={booking.service}
          onChange={(event) => updateField('service', event.target.value)}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? 'booking-service-error' : undefined}
          className={controlClass}
        >
          <option value="" disabled>Choose a topic</option>
          {consultationTopics.map(({ title }) => (
            <option key={title} value={title}>{title}</option>
          ))}
          <option value="Something else">Something else</option>
        </select>
        {fieldError('service')}
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          Preferred date
          <input
            name="date"
            required
            type="date"
            min={getEarliestBookingDate()}
            value={booking.date}
            onChange={(event) => updateField('date', event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'booking-date-error' : undefined}
            className={controlClass}
          />
          {fieldError('date')}
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          Preferred time (IST, optional)
          <input
            name="time"
            type="time"
            value={booking.time}
            onChange={(event) => updateField('time', event.target.value)}
            className={controlClass}
          />
        </label>
      </div>

      <label className="grid min-w-0 gap-2 text-sm font-medium">
        What's on your mind? (optional)
        <textarea
          name="notes"
          rows={3}
          maxLength={500}
          value={booking.notes}
          onChange={(event) => updateField('notes', event.target.value)}
          className={controlClass}
        />
      </label>

      <BookingSummary booking={booking} />
      <PaymentInstructions />
      <label className="grid gap-2 text-sm font-medium">
        UPI transaction reference (UTR)
        <input
          name="reference"
          required
          inputMode="numeric"
          placeholder="12-digit reference"
          value={booking.reference}
          onChange={(event) => updateField('reference', event.target.value)}
          aria-invalid={Boolean(errors.reference)}
          aria-describedby={errors.reference ? 'booking-reference-error' : undefined}
          className={controlClass}
        />
        {fieldError('reference')}
      </label>
      {handoffError && <p className="text-sm text-[#FF969D]" role="alert">{handoffError}</p>}
      <div className="space-y-3 border-t border-[#303030] pt-5">
        <button
          type="submit"
          className="w-full rounded-sm bg-[#A71925] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C32633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Request availability on WhatsApp
        </button>
        <p className="text-sm leading-6 text-[#A5A5A5]">Send the prefilled message so I can verify your payment and check availability. Never share your PIN or OTP.</p>
      </div>
    </form>
  )
}
