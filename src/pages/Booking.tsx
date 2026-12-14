import { useSearchParams } from 'react-router-dom'
import PaymentInstructions from '../components/booking/PaymentInstructions'
import { CONSULTATION_FEE } from '../lib/constants'
import BookingForm from '../components/booking/BookingForm'
import Container from '../components/common/Container'

export default function Booking() {
  const [params] = useSearchParams()
  const payment = params.get("payment") === "1"
  return (
    <section className="border-b border-[#303030] py-14 sm:py-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A5A5A5]">
              One-to-one consultation
            </p>
            <h1 className="mt-5 max-w-xl text-balance text-4xl font-bold leading-none tracking-tight text-[#F0EDE8] sm:text-6xl">
              {payment ? "CONSULTATION PAYMENT" : "BOOK A CONSULTATION"}<span className="text-[#A71925]">.</span>
            </h1>
            <p className="mt-5 max-w-lg leading-7 text-[#A5A5A5]">
              {payment ? "Pay only after Sai Charan confirms your appointment time on WhatsApp." : "Tell me what’s on your mind. I’ll listen, share my perspective, and help you think through a practical next step."}
            </p>
            <dl className="mt-7 flex max-w-sm gap-10 border-y border-[#303030] py-5">
              <div>
                <dt className="text-sm text-[#A5A5A5]">Duration</dt>
                <dd className="mt-1 text-xl font-semibold text-[#F0EDE8]">15 minutes</dd>
              </div>
              <div>
                <dt className="text-sm text-[#A5A5A5]">Fee for all services</dt>
                <dd className="mt-1 text-xl font-semibold text-[#F0EDE8]">₹{CONSULTATION_FEE}</dd>
              </div>
            </dl>
            <p className="mt-5 max-w-lg text-sm leading-6 text-[#A5A5A5]">
              My consultations are for personal growth. For therapy or medical care,
              please reach out to a qualified professional.
            </p>
          </div>
          {payment ? <PaymentInstructions /> : <BookingForm />}
        </div>
      </Container>
    </section>
  )
}
