import { Link } from 'react-router-dom'
import CTAButton from '../components/common/CTAButton'
import ConsultationTopicGrid from '../components/common/ConsultationTopicGrid'
import Container from '../components/common/Container'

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
          <div className="mt-8">
            <ConsultationTopicGrid />
          </div>
        </Container>
      </section>

      <section aria-labelledby="consultation-process" className="border-b border-[#303030] py-14 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <h2 id="consultation-process" className="text-3xl font-bold uppercase tracking-tight text-[#F0EDE8] sm:text-4xl">
                What to expect
              </h2>
              <p className="mt-4 max-w-md leading-7 text-[#A5A5A5]">
                We’ll spend 15 minutes on one question, goal, or situation that matters to you.
              </p>
            </div>
            <ol className="divide-y divide-[#303030] border-y border-[#303030]">
              <li className="py-4">
                <h3 className="font-semibold text-[#F0EDE8]">Tell me what’s on your mind</h3>
                <p className="mt-1 leading-7 text-[#A5A5A5]">Start with whatever brought you here. You can come with a question or talk it through as we go.</p>
              </li>
              <li className="py-4">
                <h3 className="font-semibold text-[#F0EDE8]">Look at it from another angle</h3>
                <p className="mt-1 leading-7 text-[#A5A5A5]">I’ll listen, ask questions, and share my perspective on what might be worth exploring.</p>
              </li>
              <li className="py-4">
                <h3 className="font-semibold text-[#F0EDE8]">Choose a next step</h3>
                <p className="mt-1 leading-7 text-[#A5A5A5]">We’ll focus on one practical thing you can try or reflect on after the call.</p>
              </li>
            </ol>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CTAButton>Book a consultation</CTAButton>
            <Link to="/faq" className="border-b border-[#A71925] pb-1 text-sm font-semibold text-[#F0EDE8] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Read the FAQ
            </Link>
          </div>
        </Container>
      </section>
    </>
  )
}
