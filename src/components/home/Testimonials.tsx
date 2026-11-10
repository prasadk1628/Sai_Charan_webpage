import Container from '../common/Container'

const INSTAGRAM_URL = 'https://www.instagram.com/charan_speaks/'

export default function InstagramPreview() {
  return (
    <section className="border-b border-[#303030] bg-[#151515] py-24 sm:py-28">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#A71925]">
              Continue the conversation
            </p>

            <h2 className="text-4xl font-bold text-[#F0EDE8] sm:text-5xl">
              FIND US ON
              <span className="block text-[#A71925]">INSTAGRAM.</span>
            </h2>

            <p className="mt-5 leading-7 text-[#A5A5A5]">
              Explore Sai Charan's videos, thoughts and content
              around mindset, spirituality and personal growth.
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center border border-[#A71925] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#A71925]"
          >
            FOLLOW @CHARAN_SPEAKS ↗
          </a>
        </div>
      </Container>
    </section>
  )
}