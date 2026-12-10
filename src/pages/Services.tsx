import CTAButton from '../components/common/CTAButton'
import Container from '../components/common/Container'
import { consultationTopics } from '../data/services'

export default function Services() {
  return (
    <>
      <section className="border-b border-[#303030] py-16 sm:py-24 lg:py-28">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A5A5A5]">
            One-to-one consultation
          </p>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-none tracking-tight text-[#F0EDE8] sm:text-6xl lg:text-7xl">
            LET'S TALK ABOUT WHAT'S WITHIN<span className="text-[#A71925]">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#A5A5A5] sm:text-lg sm:leading-8">
            Maybe you're caught in a cycle of overthinking, working through a
            relationship, or wondering what direction to take next. In a
            one-to-one conversation, I'll listen to what's on your mind and share
            my perspective as we explore it together.
          </p>
          <CTAButton className="mt-8">Book a consultation</CTAButton>
        </Container>
      </section>

      <section
        aria-labelledby="consultation-topics"
        className="border-b border-[#303030] bg-[#151515] py-16 sm:py-24"
      >
        <Container>
          <h2
            id="consultation-topics"
            className="text-3xl font-bold uppercase tracking-tight text-[#F0EDE8] sm:text-4xl"
          >
            What we can talk about
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-[#A5A5A5]">
            We can start with any of these topics, or begin with what's on your mind.
          </p>
          <ul className="mt-8 grid gap-px border border-[#303030] bg-[#303030] sm:grid-cols-2 lg:grid-cols-3">
            {consultationTopics.map((topic) => (
              <li key={topic.title} className="bg-[#151515] p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-[#F0EDE8]">{topic.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#A5A5A5]">{topic.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
