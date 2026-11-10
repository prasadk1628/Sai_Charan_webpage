import { faqs } from '../data/faqs'

export default function FAQ() {
  return (
    <section>
      <h1>Frequently asked questions</h1>
      {faqs.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  )
}
