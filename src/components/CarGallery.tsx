'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Props {
  images: string[];
  title: string;
}

export default function CarGallery({ images, title }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-[#0a0a0a]
                      ring-1 ring-white/10 group">
        <Image
          src={images[active]}
          alt={`${title} — фото ${active + 1}`}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority={active === 0}
        />
        {/* Red border glow on hover */}
        <div className="absolute inset-0 rounded-lg ring-2 ring-[#e50914]/0 group-hover:ring-[#e50914]/40 transition-all duration-300 pointer-events-none" />

        {/* Nav arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setActive((p) => (p - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-black/60 border border-white/10
                         flex items-center justify-center text-white hover:bg-[#e50914]/80 transition-all duration-200 z-10"
              aria-label="Предыдущее фото"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setActive((p) => (p + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-sm bg-black/60 border border-white/10
                         flex items-center justify-center text-white hover:bg-[#e50914]/80 transition-all duration-200 z-10"
              aria-label="Следующее фото"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Counter */}
        <div className="absolute bottom-3 right-3 px-2.5 py-1 text-xs font-bold text-white bg-black/60 rounded-sm border border-white/10">
          {active + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              className={`relative shrink-0 w-20 h-14 rounded overflow-hidden border-2 transition-all duration-200 focus:outline-none
                ${i === active
                  ? 'border-[#e50914] shadow-[0_0_8px_rgba(229,9,20,0.5)]'
                  : 'border-white/10 opacity-60 hover:opacity-90 hover:border-white/30'}`}
            >
              <Image
                src={src}
                alt={`${title} миниатюра ${i + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
