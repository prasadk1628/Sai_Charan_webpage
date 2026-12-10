import CTAButton from '../components/common/CTAButton'
import Container from '../components/common/Container'
import { faqs } from '../data/faqs'

export default function FAQ() {
  return (
    <section className="border-b border-[#303030] py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-balance text-4xl font-bold uppercase leading-none tracking-tight text-[#F0EDE8] sm:text-6xl">
            Frequently asked questions<span className="text-[#A71925]">.</span>
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-[#A5A5A5]">
            What you can expect from a one-to-one conversation with me and how to reserve your time.
          </p>

          <div className="mt-9 divide-y divide-[#303030] border border-[#303030] bg-[#151515]">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="group open:bg-[#191919]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-base font-semibold text-[#F0EDE8] transition-colors hover:bg-[#202020] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F0EDE8] sm:px-7 sm:text-lg [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center border border-[#484848] text-lg font-normal leading-none">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p className="max-w-[65ch] px-5 pb-6 leading-7 text-[#A5A5A5] sm:px-7">
                  {answer}
                </p>
              </details>
            ))}
          </div>

          <CTAButton className="mt-8">Book a consultation</CTAButton>
        </div>
      </Container>
    </section>
  )
}
