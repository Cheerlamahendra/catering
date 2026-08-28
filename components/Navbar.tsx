'use client';
import Image from 'next/image';
import { business } from '@/data/business';
import { WhatsAppButton } from './WhatsAppButton';

const links = [['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Menu', 'menu'], ['Packages', 'packages'], ['Gallery', 'gallery'], ['Contact', 'contact']];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <a href="#home" className="flex min-w-0 items-center gap-3" aria-label="Sri Lakshmi Catering Services home">
          <Image src="/images/logo.png" alt="Sri Lakshmi Catering Services logo" width={56} height={56} className="h-12 w-12 shrink-0 rounded-xl object-cover" />
          <span className="hidden min-w-0 sm:block">
            <strong className="block truncate text-sm leading-none">{business.name}</strong>
            <small className="mt-1 block text-[10px] text-stone-500">Traditional Taste • Memorable Events</small>
          </span>
        </a>
        <nav className="hidden items-center gap-5 text-sm font-semibold lg:flex" aria-label="Primary navigation">
          {links.map(([label, id]) => <a key={id} href={'#' + id} className="transition hover:text-maroon">{label}</a>)}
        </nav>
        <WhatsAppButton label="WhatsApp Us" className="!px-4 !py-2.5 text-sm" />
      </div>
    </header>
  );
}
