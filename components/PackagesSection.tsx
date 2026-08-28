import { Check } from 'lucide-react';
import { packages } from '@/data/packages';
import { business, whatsappUrl } from '@/data/business';
import { WhatsAppIcon } from './WhatsAppButton';

export default function PackagesSection() {
  return (
    <section id="packages" className="section-pad bg-[#f2eadf]">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">Flexible packages</span>
          <h2 className="mt-2 text-4xl md:text-5xl">Choose a starting point. Customize the rest.</h2>
          <p className="mt-3 text-sm leading-6 text-stone-600">No fixed pricing here. Your quote depends on guest count, menu selection, event type, location, date and service requirements.</p>
        </div>
        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
          {packages.map((pkg) => (
            <article key={pkg.name} className={`relative flex h-full min-h-[560px] flex-col rounded-[28px] border bg-white p-7 shadow-[0_12px_34px_rgba(55,38,20,.07)] ${pkg.featured ? 'border-maroon ring-2 ring-maroon/15' : 'border-line'}`}>
              {pkg.featured && <span className="absolute right-5 top-5 rounded-full bg-maroon px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">Popular</span>}
              <span className="eyebrow">Package</span>
              <h3 className="mt-2 text-3xl">{pkg.name}</h3>
              <p className="mt-2 min-h-10 text-sm leading-6 text-stone-500">{pkg.description}</p>
              <ul className="mt-7 flex-1 space-y-3.5">
                {pkg.items.map((item) => <li key={item} className="flex gap-3 text-sm leading-5"><Check size={17} className="mt-0.5 shrink-0 text-saffron" />{item}</li>)}
              </ul>
              <a className="btn btn-primary mt-8 w-full" target="_blank" rel="noreferrer" href={whatsappUrl(`Hi ${business.name}, I am interested in the ${pkg.name} Catering Package. Please share the details.`)}><WhatsAppIcon size={18} />Talk to Us</a>
            </article>
          ))}
        </div>
        <div className="mt-7 rounded-[24px] border border-line bg-white p-6 text-center shadow-sm">
          <span className="eyebrow">Made for your event</span>
          <h3 className="mt-2 font-serif text-2xl">Get a Custom Quote</h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-stone-500">Tell us your guest count, menu, event type, location, date and service needs. We will discuss the right combination with you on WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
