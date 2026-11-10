import type { PropsWithChildren } from 'react'

type WhatsAppButtonProps = PropsWithChildren<{ href: string }>

export default function WhatsAppButton({ href, children }: WhatsAppButtonProps) {
  return <a href={href} target="_blank" rel="noreferrer">{children}</a>
}
