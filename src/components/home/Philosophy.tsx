import Container from '../common/Container'

export default function Philosophy() {
  return (
    <section className="border-b border-[#303030] py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-[#A71925]">
            A thought to carry with you
          </p>

          <h2 className="text-3xl font-semibold leading-relaxed text-[#F0EDE8] sm:text-5xl sm:leading-tight">
            "The way you understand yourself can change the way you
            experience the world."
          </h2>

          <div className="mx-auto mt-9 h-1 w-16 bg-[#A71925]" />

          <p className="mt-7 text-sm tracking-wide text-[#A5A5A5]">
            MINDSET · AWARENESS · PERSONAL GROWTH
          </p>
        </div>
      </Container>
    </section>
  )
}