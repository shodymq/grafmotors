import Hero from '@/components/Hero';
import CarCard from '@/components/CarCard';
import CreditCalculator from '@/components/CreditCalculator';
import Advantages from '@/components/Advantages';
import Contacts from '@/components/Contacts';
import { cars } from '@/data/cars';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Catalog preview */}
      <section id="catalog" className="py-20 bg-[#050505]">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <span className="section-label">Автомобили</span>
            <h2 className="section-title">
              НАШИ <span className="text-[#e50914]">АВТО</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="flex justify-center">
            <Link href="/catalog" className="btn-outline">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
              Весь каталог
            </Link>
          </div>
        </div>
      </section>

      <Advantages />

      {/* Credit section */}
      <section id="credit" className="py-20 bg-[#050505] relative">
        <div className="absolute top-0 inset-x-0 h-px"
             style={{ background: 'linear-gradient(90deg, transparent, rgba(229,9,20,0.25), transparent)' }} />

        <div className="container mx-auto px-4">
          <div className="mb-12">
            <span className="section-label">Кредит</span>
            <h2 className="section-title">
              АВТО<span className="text-[#e50914]">КРЕДИТ</span>
            </h2>
            <p className="text-[#9ca3af] text-sm mt-4 max-w-xl leading-relaxed">
              Рассчитайте примерный ежемесячный платёж прямо сейчас.
              Финальные условия уточняйте в салоне.
            </p>
          </div>
          <CreditCalculator defaultPrice={8_900_000} />
        </div>
      </section>

      <Contacts />
    </>
  );
}
