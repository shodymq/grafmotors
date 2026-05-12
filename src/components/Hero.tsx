'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const WA_TEXT = encodeURIComponent(
  'Здравствуйте! Хотел бы узнать об автомобилях в GRAFMOTORS KZO.'
);

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050505]">
      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Base radial glow top-right */}
        <div className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full"
             style={{ background: 'radial-gradient(circle, rgba(229,9,20,0.07) 0%, transparent 70%)' }} />
        {/* Secondary glow bottom-left */}
        <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] rounded-full"
             style={{ background: 'radial-gradient(circle, rgba(229,9,20,0.04) 0%, transparent 70%)' }} />
        {/* Horizontal neon lines */}
        <div className="absolute top-1/3 inset-x-0 h-px"
             style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(229,9,20,0.25) 40%, rgba(229,9,20,0.1) 70%, transparent 100%)' }} />
        <div className="absolute bottom-1/4 inset-x-0 h-px"
             style={{ background: 'linear-gradient(90deg, transparent 20%, rgba(229,9,20,0.15) 50%, transparent 100%)' }} />
        {/* Top accent bar */}
        <div className="absolute top-0 inset-x-0 h-0.5"
             style={{ background: 'linear-gradient(90deg, transparent, #e50914, transparent)' }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 pt-24 pb-32 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Text block */}
        <div>
          <div
            className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '0ms' }}
          >
            <span className="section-label">Автосалон нового уровня</span>
          </div>

          <div
            className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '150ms' }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase italic leading-none tracking-tight mb-6">
              <span className="text-white block">GRAFMOTORS</span>
              <span className="text-[#e50914] block" style={{ textShadow: '0 0 40px rgba(229,9,20,0.4)' }}>KZO</span>
            </h1>
          </div>

          <div
            className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <p className="text-lg md:text-xl text-[#f5f7fa]/90 font-light mb-2">
              Автосалон нового уровня в Қызылорде
            </p>
            <p className="text-[#9ca3af] text-sm mb-8">
              Автокредит, сақтандыру, сату және сатып алу
            </p>
          </div>

          <div
            className={`transition-all duration-700 flex flex-col sm:flex-row gap-4 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '450ms' }}
          >
            <Link href="/catalog" className="btn-primary group">
              <span>Смотреть авто</span>
              <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <a
              href={`https://wa.me/77008810001?text=${WA_TEXT}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp group"
            >
              <WaIcon className="w-4 h-4 mr-2" />
              Написать в WhatsApp
            </a>
          </div>
        </div>

        {/* Car image */}
        <div
          className={`relative transition-all duration-1000 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          style={{ transitionDelay: '200ms' }}
        >
          {/* Glow behind car */}
          <div className="absolute inset-0 blur-3xl opacity-20 rounded-full"
               style={{ background: 'radial-gradient(ellipse, #e50914 0%, transparent 70%)' }} />

          <div className="relative rounded-lg overflow-hidden">
            {/* Gradient overlay on left side to blend with bg */}
            <div className="absolute inset-y-0 left-0 w-1/3 z-10"
                 style={{ background: 'linear-gradient(90deg, #050505 0%, transparent 100%)' }} />
            <Image
              src="/cars/changan/1.jpg"
              alt="Changan Eado Plus — GRAFMOTORS KZO"
              width={900}
              height={600}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Floating badge */}
          <div className="absolute bottom-4 right-4 glass-card px-4 py-3 flex flex-col z-20">
            <span className="text-[10px] text-[#9ca3af] uppercase tracking-wider">от</span>
            <span className="text-white font-black text-lg leading-tight">8 200 000 ₸</span>
            <span className="text-[#e50914] text-[10px] font-bold uppercase">В наличии</span>
          </div>
        </div>
      </div>

      {/* Bottom stats bar */}
      <div className="absolute bottom-0 inset-x-0">
        <div className="neon-line mb-0" />
        <div className="bg-[#080808]/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-5 grid grid-cols-3 text-center divide-x divide-white/5">
            <div>
              <div className="text-2xl font-black text-[#e50914]">2</div>
              <div className="text-[10px] text-[#9ca3af] uppercase tracking-widest mt-0.5">Филиала</div>
            </div>
            <div>
              <div className="text-2xl font-black text-white">29K+</div>
              <div className="text-[10px] text-[#9ca3af] uppercase tracking-widest mt-0.5">Подписчиков</div>
            </div>
            <div>
              <div className="text-2xl font-black text-[#e50914]">№1</div>
              <div className="text-[10px] text-[#9ca3af] uppercase tracking-widest mt-0.5">Кызылорда</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
