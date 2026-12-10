import { consultationTopics } from '../../data/services'

export default function ConsultationTopicGrid() {
  return (
    <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {consultationTopics.map(({ title, image, description }) => (
        <li key={title} className="relative overflow-hidden border border-[#303030] bg-[#101010]">
          <div className="absolute inset-x-0 top-0 h-52">
            <img
              src={`${import.meta.env.BASE_URL}images/services/${encodeURIComponent(image)}`}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/20 to-black/10" />
          </div>
          <div className="relative px-6 pb-6 pt-44 sm:px-7 sm:pb-7">
            <h3 className="text-xl font-semibold text-[#F0EDE8]">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-[#A5A5A5]">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}