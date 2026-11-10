import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  return (
    <section>
      <h2>Testimonials</h2>
      {testimonials.map((testimonial) => (
        <blockquote key={testimonial.name}>
          <p>“{testimonial.quote}”</p>
          <cite>{testimonial.name}</cite>
        </blockquote>
      ))}
    </section>
  )
}
