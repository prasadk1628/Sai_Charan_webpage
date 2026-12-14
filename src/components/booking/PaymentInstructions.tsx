import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { CONSULTATION_FEE } from '../../lib/constants'

const upiId = '8309089048@pthdfc'
const payee = 'Asamwar Sai Charan'
const amount = CONSULTATION_FEE.toFixed(2)
const paymentUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payee)}&am=${amount}&cu=INR`
const button = 'block w-full rounded-sm bg-[#A71925] px-4 py-3 text-center font-semibold text-white hover:bg-[#C32633]'

export default function PaymentInstructions() {
  const [copyStatus, setCopyStatus] = useState('')

  async function copyId() {
    try {
      await navigator.clipboard.writeText(upiId)
      setCopyStatus('UPI ID copied')
    } catch {
      setCopyStatus('Select the UPI ID above and copy it manually.')
    }
  }

  return (
    <section className="space-y-3 border-y border-[#383838] py-5 text-center text-sm leading-6 text-[#F0EDE8]">
      <h3 className="text-xl font-semibold">Pay the full fee · ₹{CONSULTATION_FEE}</h3>
      <p>Payment comes before the availability check. It does not guarantee your preferred time.</p>
      <p>Already paid? Skip to the transaction reference below.</p>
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
    </section>
  )
}
