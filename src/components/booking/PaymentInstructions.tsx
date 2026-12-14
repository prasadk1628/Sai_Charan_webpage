import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Link } from 'react-router-dom'
import { CONSULTATION_FEE, WHATSAPP_NUMBER } from '../../lib/constants'

const upiId = '8309089048@pthdfc'
const payee = 'Asamwar Sai Charan'
const amount = CONSULTATION_FEE.toFixed(2)
const paymentUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payee)}&am=${amount}&cu=INR`
const button = 'block w-full rounded-sm bg-[#A71925] px-4 py-3 text-center font-semibold text-white hover:bg-[#C32633]'

export default function PaymentInstructions() {
  const [confirmed, setConfirmed] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const [reference, setReference] = useState('')
  const message = `Hi Sai, I paid ₹${CONSULTATION_FEE} for our 15-minute consultation. UPI reference: ${reference.trim()}. Please verify receipt and confirm my booking.`

  async function copyId() {
    try {
      await navigator.clipboard.writeText(upiId)
      setCopyStatus('UPI ID copied')
    } catch {
      setCopyStatus('Select the UPI ID above and copy it manually.')
    }
  }

  return (
    <section className="min-w-0 space-y-5 border border-[#303030] bg-[#151515] p-5 text-sm leading-6 text-[#F0EDE8] sm:p-8">
      <h2 className="text-2xl font-semibold">15-minute consultation call</h2>
      <Link to="/booking" className="inline-block underline underline-offset-4">
        Still need a time? Request availability
      </Link>
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1 size-4 shrink-0 accent-[#A71925]"
          checked={confirmed} onChange={event => setConfirmed(event.target.checked)} />
        Sai Charan confirmed my appointment time on WhatsApp.
      </label>
      {confirmed && (
        <>
          <div className="space-y-3 border-y border-[#383838] py-5 text-center">
            <p>Scan with a UPI app or tap below. Check the recipient and full amount before paying.</p>
            <QRCodeSVG className="mx-auto h-auto max-w-full" size={224} marginSize={4}
              value={paymentUrl} title={`Pay ₹${CONSULTATION_FEE} to ${payee} by UPI`} />
            <p className="text-lg font-semibold">{payee}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="select-all">{upiId}</span>
              <button type="button" onClick={copyId} className="underline underline-offset-4">Copy UPI ID</button>
            </div>
            <p role="status">{copyStatus}</p>
            <a className={button} href={paymentUrl}>Pay ₹{CONSULTATION_FEE} via UPI</a>
          </div>
          <form className="space-y-3" onSubmit={event => {
            event.preventDefault()
            window.location.assign(`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`)
          }}>
            <h3 className="text-lg font-semibold">After payment</h3>
            <p className="text-[#BDBDBD]">Send the reference from your successful transaction. I’ll verify receipt and confirm your booking on WhatsApp. Never share a PIN or OTP.</p>
            <label className="block">
              UPI transaction reference (UTR)
              <input required pattern="[0-9]{12}" title="Enter the 12-digit UPI reference" inputMode="numeric"
                value={reference} onChange={event => setReference(event.target.value)}
                className="mt-2 block w-full border border-[#484848] bg-[#101010] px-3 py-2 text-base" placeholder="12-digit reference" />
            </label>
            <button className={button}>Share reference on WhatsApp</button>
          </form>
        </>
      )}
    </section>
  )
}
