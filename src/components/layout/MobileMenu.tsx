import { Link } from 'react-router-dom'

export default function MobileMenu() {
  return (
    <nav aria-label="Mobile navigation">
      <Link to="/">Home</Link>{' '}
      <Link to="/about">About</Link>{' '}
      <Link to="/services">Services</Link>{' '}
      <Link to="/booking">Booking</Link>
    </nav>
  )
}
