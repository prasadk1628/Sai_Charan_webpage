import type { BookingDetails } from '../../types/booking'

type BookingSummaryProps = {
  booking: BookingDetails
}

export default function BookingSummary({ booking }: BookingSummaryProps) {
  if (!booking.service && !booking.date) return null

  return (
    <p className="text-sm leading-6 text-[#A5A5A5]">
      Your request {booking.service && `· ${booking.service}`}
      {booking.date && ` · ${booking.date}`}
      {booking.date && booking.time && ` at ${booking.time} IST`}
    </p>
  )
}
