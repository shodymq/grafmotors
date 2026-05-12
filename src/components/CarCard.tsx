'use client';

import { useRef, MouseEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Car } from '@/data/cars';
import { formatPrice } from '@/data/cars';

interface Props {
  car: Car;
}

export default function CarCard({ car }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--mouse-x', `${x}%`);
    el.style.setProperty('--mouse-y', `${y}%`);
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--mouse-x', '50%');
    el.style.setProperty('--mouse-y', '50%');
  }

  const waUrl = `https://wa.me/77008810001?text=${encodeURIComponent(car.whatsappText)}`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="shimmer-wrap rounded-lg overflow-hidden group"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        '--mouse-x': '50%',
        '--mouse-y': '50%',
      } as React.CSSProperties}
    >
      {/* Mouse-tracking radial glow */}
      <div
        className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
        style={{
          background: `radial-gradient(300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(229,9,20,0.06), transparent 70%)`,
        }}
      />

      {/* Image */}
      <div className="car-img-wrap relative aspect-[16/10]">
        <Image
          src={car.coverImage}
          alt={car.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {/* Hover overlay with spec badges */}
        <div className="car-overlay">
          <span className="car-badge">1.5 engine</span>
          <span className="car-badge">comfort</span>
          <span className="car-badge">tech</span>
        </div>

        {/* Status badge */}
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm
                        bg-[#e50914]/90 text-white">
          {car.status}
        </div>

        {/* Year badge */}
        <div className="absolute top-3 right-3 z-10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm
                        bg-black/70 text-white border border-white/10">
          {car.year}
        </div>
      </div>

      {/* Info block */}
      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-white font-black text-lg uppercase italic leading-tight">{car.title}</h3>
            <p className="text-[#9ca3af] text-xs mt-0.5">{car.body} · {car.fuel}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[#e50914] font-black text-xl leading-tight">{formatPrice(car.price)}</div>
          </div>
        </div>

        {/* Mini specs */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          {[
            { label: 'Двигатель', value: `${car.engine}L` },
            { label: 'Год', value: car.year.toString() },
            { label: 'Кузов', value: car.body },
            { label: 'Топливо', value: car.fuel },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white/[0.03] border border-white/[0.06] rounded px-3 py-2"
            >
              <div className="text-[#9ca3af] text-[10px] uppercase tracking-wider">{s.label}</div>
              <div className="text-white text-xs font-bold mt-0.5">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link href={`/cars/${car.slug}`} className="btn-primary flex-1 justify-center text-center text-xs py-3">
            Подробнее
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-4 py-3"
            title="WhatsApp"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
