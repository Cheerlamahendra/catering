import { business, whatsappUrl } from '@/data/business';
import { WhatsAppIcon } from './WhatsAppButton';

export default function FloatingWhatsAppButton() {
  return (
    <a aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp" href={whatsappUrl(`Hi ${business.name}, I would like to enquire about your catering services.`)} target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 lg:grid">
      <WhatsAppIcon size={28} />
    </a>
  );
}
