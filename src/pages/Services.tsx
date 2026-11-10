import { services } from '../data/services'

export default function Services() {
  return (
    <section>
      <h1>Services</h1>
      {services.map((service) => (
        <article key={service.name}>
          <h2>{service.name}</h2>
          <p>{service.description}</p>
        </article>
      ))}
    </section>
  )
}
