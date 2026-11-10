import { Link } from 'react-router-dom'
import Container from '../common/Container'

const INSTAGRAM_URL = 'https://www.instagram.com/charan_speaks/'

export default function Footer() {
  return (
    <footer className="bg-[#0B0B0B]">
      <Container>
        <div className="grid gap-10 border-b border-[#303030] py-14 sm:grid-cols-2">
          <div>
            <Link to="/" className="text-2xl font-bold tracking-wider text-white">
              SAI CHARAN<span className="text-[#A71925]">.</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#858585]">
              Exploring mindset, spirituality and self-awareness
              through personal growth.
            </p>
          </div>

          <div className="sm:text-right">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#A71925]">
              Explore
            </p>

            <div className="flex flex-wrap gap-5 text-sm text-[#A5A5A5] sm:justify-end">
              <Link to="/about" className="hover:text-white">About</Link>
              <Link to="/services" className="hover:text-white">Services</Link>
              <Link to="/faq" className="hover:text-white">FAQ</Link>
              <Link to="/booking" className="hover:text-white">Book</Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Instagram ↗
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-xs text-[#777777] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sai Charan. All rights reserved.</p>
          <p>Mindset · Awareness · Growth</p>
        </div>
      </Container>
    </footer>
  )
}