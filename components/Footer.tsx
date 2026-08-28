import Image from 'next/image';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { business } from '@/data/business';
import { WhatsAppButton } from './WhatsAppButton';

const quick = ['Home', 'About', 'Services', 'Menu', 'Packages', 'Gallery', 'Contact'];
const serviceLinks = ['Wedding Catering', 'Birthday Catering', 'Corporate Catering', 'Traditional Functions', 'House Functions', 'Event Catering'];
const socials = [
  { Icon: Instagram, url: business.social.instagram, label: 'Instagram' },
  { Icon: Facebook, url: business.social.facebook, label: 'Facebook' },
  { Icon: Youtube, url: business.social.youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[#211d19] pb-24 text-white lg:pb-8">
      <div className="container-x py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.25fr_.7fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3"><Image src="/images/logo.png" alt="Sri Lakshmi Catering Services logo" width={52} height={52} className="h-12 w-12 rounded-xl object-cover" /><strong className="font-serif text-lg">{business.name}</strong></div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">Traditional taste and quality food for your memorable occasions.</p>
            <div className="mt-6 flex gap-2">{socials.map(({ Icon, url, label }) => <a key={label} href={url} aria-label={label} className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white/70 hover:bg-white/10"><Icon size={18} /></a>)}</div>
          </div>
          <div><h3 className="text-base">Quick Links</h3><div className="mt-4 space-y-2 text-sm text-white/55">{quick.map((item) => <a key={item} className="block hover:text-white" href={'#' + item.toLowerCase()}>{item}</a>)}</div></div>
          <div><h3 className="text-base">Our Services</h3><div className="mt-4 space-y-2 text-sm text-white/55">{serviceLinks.map((item) => <div key={item}>{item}</div>)}</div></div>
          <div><h3 className="text-base">Contact</h3><div className="mt-4 space-y-2 text-sm text-white/55"><div>{business.phone}</div><div>{business.location}</div><div>{business.hours}</div></div></div>
        </div>
        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between"><div><h3 className="font-serif text-2xl">Planning an Event?</h3><p className="mt-1 text-sm text-white/50">Let's talk about your catering requirements.</p></div><WhatsAppButton label="Chat on WhatsApp" /></div>
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-white/40 sm:flex-row sm:justify-between"><span>© 2026 {business.name}. All rights reserved.</span><span>Designed to help local businesses grow digitally.</span></div>
      </div>
    </footer>
  );
}
