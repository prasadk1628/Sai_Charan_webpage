import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

type CTAButtonProps = PropsWithChildren<{ to?: string }>

export default function CTAButton({ children, to = '/booking' }: CTAButtonProps) {
  return <Link to={to}>{children}</Link>
}
