'use client';
import { Home, UtensilsCrossed, ClipboardList, Images, Phone } from 'lucide-react';
import { business, whatsappUrl } from '@/data/business';
import { WhatsAppIcon } from './WhatsAppButton';

const items = [['Home', 'home', Home], ['Services', 'services', UtensilsCrossed], ['Menu', 'menu', ClipboardList], ['Gallery', 'gallery', Images], ['Contact', 'contact', Phone]] as const;

export default function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-line bg-white/95 px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 backdrop-blur lg:hidden">
      <a href={whatsappUrl(`Hi ${business.name}, I would like to enquire about your catering services.`)} target="_blank" rel="noreferrer" className="mx-auto mb-2 flex max-w-md items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3 text-sm font-bold text-white shadow-lg">
        <WhatsAppIcon size={19} /> Enquire on WhatsApp
      </a>
      <div className="mx-auto grid max-w-md grid-cols-5">
        {items.map(([label, id, Icon]) => <a key={id} href={'#' + id} className="flex flex-col items-center gap-1 rounded-xl py-1 text-[10px] font-semibold text-stone-500 transition hover:text-maroon"><Icon size={19} /><span>{label}</span></a>)}
      </div>
    </nav>
  );
}
