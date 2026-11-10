import { Link, NavLink } from 'react-router-dom'
import Container from '../common/Container'
import CTAButton from '../common/CTAButton'

const navLinks = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'FAQ', to: '/faq' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#303030] bg-[#101010]/95 backdrop-blur">
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex min-h-20 flex-wrap items-center justify-between gap-4 py-3"
        >
          <Link
            to="/"
            className="text-xl font-bold tracking-wider text-white"
          >
            SAI CHARAN<span className="text-[#A71925]">.</span>
          </Link>

          <div className="flex flex-wrap items-center gap-5 sm:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm transition-colors hover:text-white ${
                    isActive ? 'text-white' : 'text-[#A5A5A5]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <CTAButton className="px-4 py-2 text-xs">
              BOOK NOW
            </CTAButton>
          </div>
        </nav>
      </Container>
    </header>
  )
}