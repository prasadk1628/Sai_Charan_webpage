import { Link } from 'react-router-dom'
import Container from '../common/Container'
import { consultationTopics } from '../../data/services'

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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {consultationTopics.map((topic) => (
            <article
              key={topic.title}
              className="relative overflow-hidden border border-[#303030] bg-[#101010]"
            >
              <div className="absolute inset-x-0 top-0 h-52">
                <img
                  src={`/images/services/${encodeURIComponent(topic.image)}`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/20 to-black/10" />
              </div>
              <div className="relative px-6 pb-6 pt-44 sm:px-7 sm:pb-7">
                <h3 className="text-xl font-semibold text-[#F0EDE8]">
                  {topic.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#A5A5A5]">
                  {topic.description}
                </p>
              </div>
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
