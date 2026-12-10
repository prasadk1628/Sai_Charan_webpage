import CTAButton from '../components/common/CTAButton'
import Container from '../components/common/Container'

export default function About() {
  return (
    <>
      <section className="border-b border-[#303030] py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-9 md:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-balance text-4xl font-bold uppercase leading-none tracking-tight text-[#F0EDE8] sm:text-6xl lg:text-7xl">
                Hi, I’m{' '}
                <span className="block">Sai Charan<span className="text-[#A71925]">.</span></span>
              </h1>
              <p className="mt-6 max-w-xl leading-7 text-[#A5A5A5] sm:text-lg sm:leading-8">
                I’m a spirituality, manifestation, and mindset coach. I share ways to notice
                the thoughts and habits that shape your day, reflect on what matters to you,
                and turn that reflection into a practical next step.
              </p>
              <a
                href="https://www.instagram.com/charan_speaks/"
                className="mt-7 inline-flex border-b border-[#A71925] pb-2 text-sm font-semibold text-[#F0EDE8] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Explore my content on Instagram
              </a>
            </div>

            <img
              src={`${import.meta.env.BASE_URL}images/hero/sai-charan.jpg`}
              alt="Sai Charan"
              className="mx-auto aspect-[4/5] w-full max-w-sm border border-[#303030] object-cover object-top"
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="my-approach" className="border-b border-[#303030] bg-[#151515] py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 id="my-approach" className="text-3xl font-bold uppercase tracking-tight text-[#F0EDE8] sm:text-4xl">
              How I approach personal growth
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-[#A5A5A5]">
              I see meditation as a way to pause and pay attention to what you’re feeling.
              I use manifestation to clarify what you want, then ask what you can do about
              it. In a one-to-one conversation, we can start with one thing you’d like to
              understand or change.
            </p>
            <CTAButton to="/services" className="mt-7">Explore the consultation</CTAButton>
          </div>
        </Container>
      </section>
    </>
  )
}