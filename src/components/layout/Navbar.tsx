import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <Link to="/">Sai Charan</Link>{' '}
        <Link to="/about">About</Link>{' '}
        <Link to="/services">Services</Link>{' '}
        <Link to="/faq">FAQ</Link>{' '}
        <Link to="/booking">Book</Link>
      </nav>
    </header>
  )
}
