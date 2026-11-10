import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

type CTAButtonProps = PropsWithChildren<{
  to?: string
  className?: string
}>

export default function CTAButton({
  children,
  to = '/booking',
  className = '',
}: CTAButtonProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-sm bg-[#A71925] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#c32633] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
    >
      {children}
    </Link>
  )
}