import Container from '../common/Container'
import CTAButton from '../common/CTAButton'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#303030]">
      <Container>
        <div className="grid min-h-[650px] items-center gap-12 py-20 md:grid-cols-2 md:py-24">

          {/* Hero content */}
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#C32633]">
              Mindset · Spirituality · Self-awareness
            </p>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-[#F0EDE8] sm:text-6xl lg:text-7xl">
              YOUR INNER WORLD
              <span className="mt-2 block text-[#A71925]">
                SHAPES YOUR OUTER WORLD.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#A5A5A5] sm:text-lg">
              Explore mindset, manifestation and self-awareness.
              Begin your journey towards a more conscious and
              intentional life.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <CTAButton>
                BOOK A CONSULTATION →
              </CTAButton>

              <Link
                to="/services"
                className="text-sm font-medium text-white underline decoration-[#A71925] underline-offset-8 transition-colors hover:text-[#C32633]"
              >
                Explore more
              </Link>
            </div>

            <p className="mt-8 text-xs tracking-wide text-[#777777]">
              A SPACE FOR SELF-DISCOVERY AND PERSONAL GROWTH
            </p>
          </div>

          {/* Sai Charan's portrait */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 bg-[#A71925]/10 blur-3xl" />

            <img
              src={`${import.meta.env.BASE_URL}images/hero/sai-charan.jpg`}
              alt="Sai Charan - Mindset and Personal Growth Coach"
              className="relative aspect-[4/5] w-full border border-[#383838] object-cover object-top"
            />
            </div>

        </div>
      </Container>
    </section>
  )
}