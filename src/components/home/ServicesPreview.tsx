import { Link } from 'react-router-dom'
import ConsultationTopicGrid from '../common/ConsultationTopicGrid'
import Container from '../common/Container'

export default function ServicesPreview() {
  return (
    <section className="border-b border-[#303030] bg-[#151515] py-24 sm:py-32">
      <Container>
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A71925]">
            Areas of exploration
          </p>

          <h2 className="text-4xl font-bold text-[#F0EDE8] sm:text-5xl">
            GROW FROM
            <span className="text-[#A71925]"> WITHIN.</span>
          </h2>

          <p className="mt-5 leading-7 text-[#A5A5A5]">
            Different aspects of personal growth, connected by one
            journey: understanding yourself better.
          </p>
        </div>

        <ConsultationTopicGrid />

        <Link
          to="/services"
          className="mt-9 inline-flex border-b border-[#A71925] pb-2 text-sm font-semibold text-white hover:text-[#C32633]"
        >
          EXPLORE THE CONSULTATION →
        </Link>
      </Container>
    </section>
  )
}
