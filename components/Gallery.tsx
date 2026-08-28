'use client';
import Image from 'next/image';
import { useState } from 'react';
import { X } from 'lucide-react';
import { gallery } from '@/data/gallery';

const cats = ['All', 'Food', 'Weddings', 'Buffets', 'Traditional Functions', 'Events'];

export default function Gallery() {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState<(typeof gallery)[number] | null>(null);
  const filtered = cat === 'All' ? gallery : gallery.filter((item) => item.category === cat);

  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="container-x">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div><span className="eyebrow">A taste of our work</span><h2 className="mt-2 text-4xl md:text-5xl">Moments worth remembering</h2></div>
          <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-1">{cats.map((category) => <button key={category} onClick={() => setCat(category)} className={`whitespace-nowrap rounded-full border px-3 py-2 text-xs font-bold transition ${cat === category ? 'border-maroon bg-maroon text-white' : 'border-line bg-cream hover:border-maroon/40'}`}>{category}</button>)}</div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item, index) => (
            <button key={item.title} onClick={() => setSelected(item)} className={`group relative overflow-hidden rounded-2xl text-left ${index === 0 ? 'col-span-2 row-span-2' : ''}`} aria-label={`Open ${item.title}`}>
              <div className={`relative ${index === 0 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                <Image src={item.image} alt={item.title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-12 text-white"><span className="text-[10px] font-bold uppercase tracking-wider text-white/70">{item.category}</span><div className="font-serif text-base">{item.title}</div></div>
            </button>
          ))}
        </div>
      </div>
      {selected && <div role="dialog" aria-modal="true" aria-label="Gallery preview" className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-4" onClick={() => setSelected(null)}><div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white" onClick={(event) => event.stopPropagation()}><button aria-label="Close gallery preview" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow"><X /></button><div className="relative aspect-video"><Image src={selected.image} alt={selected.title} fill sizes="90vw" className="object-cover" /></div><div className="p-5"><h3 className="text-2xl">{selected.title}</h3><p className="text-sm text-stone-500">{selected.category}</p></div></div></div>}
    </section>
  );
}
