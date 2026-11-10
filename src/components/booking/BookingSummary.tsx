import type { BookingDetails } from '../../types/booking'

type BookingSummaryProps = {
  booking: BookingDetails
}

export default function BookingSummary({ booking }: BookingSummaryProps) {
  if (!booking.service && !booking.date) return null

  return <p>Request: {booking.service || 'Choose a service'}{booking.date && ` on ${booking.date}`}</p>
}
