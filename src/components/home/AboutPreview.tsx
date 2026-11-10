import { Link } from 'react-router-dom'
import Container from '../common/Container'

export default function AboutPreview() {
  return (
    <section className="border-b border-[#303030] py-24 sm:py-32">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A71925]">
              A little about the journey
            </p>

            <h2 className="text-4xl font-bold leading-tight text-[#F0EDE8] sm:text-5xl">
              THE JOURNEY
              <span className="block text-[#A71925]">STARTS WITHIN.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#A5A5A5]">
              Explore the connection between your thoughts, mindset
              and the way you experience life. Discover Sai Charan's
              perspective on spirituality, self-awareness and personal
              growth.
            </p>

            <Link
              to="/about"
              className="mt-7 inline-flex border-b border-[#A71925] pb-2 text-sm font-semibold text-white transition-colors hover:text-[#C32633]"
            >
              GET TO KNOW SAI CHARAN →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}