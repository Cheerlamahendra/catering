import {
  Clock,
  MapPin,
  Phone,
  MessageCircle,
} from 'lucide-react';

import {
  business,
  whatsappUrl,
} from '@/data/business';

import { WhatsAppButton } from './WhatsAppButton';

const contactItems = [
  {
    icon: Phone,
    text: business.phone,
  },
  {
    icon: MessageCircle,
    text: 'WhatsApp available',
  },
  {
    icon: MapPin,
    text: business.location,
  },
  {
    icon: Clock,
    text: business.hours,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[32px] bg-[#2c2520] text-white md:grid-cols-2">

          {/* Left Content */}
          <div className="p-7 md:p-12">
            <span className="eyebrow text-gold">
              Let’s talk
            </span>

            <h2 className="mt-3 text-4xl md:text-5xl">
              Planning an event?
            </h2>

            <p className="mt-4 text-sm leading-6 text-white/70">
              Tell us your guest count, date and menu ideas.
              We’ll help you shape the right catering plan.
            </p>

            {/* Contact Details */}
            <div className="mt-8 space-y-5">
              {contactItems.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-4"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10">
                    <Icon size={18} />
                  </span>

                  <span className="text-sm font-semibold">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="btn bg-white text-ink"
                href={`tel:${business.phone.replace(/\s/g, '')}`}
              >
                Call Now
                <Phone size={17} />
              </a>

              <WhatsAppButton label="WhatsApp" />
            </div>
          </div>

          {/* Right Side */}
          <div className="relative min-h-[300px] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(210,138,53,.35),transparent_32%),linear-gradient(135deg,#6b272c,#241f1a)]" />

            <div className="absolute inset-8 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">

              <div className="flex items-start justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
                  Serving Kakinada & nearby
                </span>

                <MapPin className="text-gold" size={22} />
              </div>

              <div className="mt-24">
                <div className="font-serif text-3xl">
                  Sri Lakshmi
                </div>

                <div className="mt-1 text-sm text-white/60">
                  Catering Services
                </div>

                <div className="mt-6 h-px bg-white/10" />

                <p className="mt-5 text-sm leading-6 text-white/60">
                  Traditional taste, quality food and memorable
                  catering for every special occasion.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}