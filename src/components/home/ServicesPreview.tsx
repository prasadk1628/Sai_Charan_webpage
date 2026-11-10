import { Link } from 'react-router-dom'
import Container from '../common/Container'

const areas = [
  {
    number: '01',
    title: 'Mindset',
    description: 'Explore your thinking patterns and develop a more intentional perspective.',
  },
  {
    number: '02',
    title: 'Manifestation',
    description: 'Explore intention, focus and the role of mindset in pursuing your goals.',
  },
  {
    number: '03',
    title: 'Self-awareness',
    description: 'Understand your thoughts, reactions and patterns more deeply.',
  },
  {
    number: '04',
    title: 'Meditation',
    description: 'Discover practices for stillness, reflection and greater awareness.',
  },
  {
    number: '05',
    title: 'Relationships',
    description: 'Reflect on communication, connections and personal boundaries.',
  },
  {
    number: '06',
    title: 'Spiritual growth',
    description: 'Explore spirituality and develop a deeper connection with yourself.',
  },
]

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

        <div className="grid gap-px overflow-hidden border border-[#303030] bg-[#303030] sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <article
              key={area.number}
              className="bg-[#151515] p-7 transition-colors duration-300 hover:bg-[#202020] sm:p-9"
            >
              <span className="text-sm font-semibold text-[#A71925]">
                {area.number}
              </span>

              <h3 className="mt-8 text-xl font-semibold text-[#F0EDE8]">
                {area.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#A5A5A5]">
                {area.description}
              </p>
            </article>
          ))}
        </div>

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