import Image from 'next/image';
import { events } from '@/data/events';

export default function EventsSection() {
  return (
    <section className="section-pad overflow-hidden">
      <div className="container-x">
        <span className="eyebrow">For every occasion</span>
        <h2 className="mt-2 text-4xl md:text-5xl">Celebrate your way</h2>
        <div className="hide-scrollbar mt-8 flex gap-4 overflow-x-auto pb-3 snap-x">
          {events.map((event) => (
            <article key={event.title} className="group relative h-56 min-w-[205px] snap-start overflow-hidden rounded-[28px] bg-ink sm:min-w-[245px]">
              <Image src={event.image} alt={`${event.title} catering`} fill sizes="245px" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-serif text-xl text-white">{event.title}</h3>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/65">Sri Lakshmi Catering</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
