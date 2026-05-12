import CarCard from '@/components/CarCard';
import { cars } from '@/data/cars';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Каталог авто | GRAFMOTORS KZO',
};

export default function CatalogPage() {
  return (
    <div className="min-h-screen bg-[#050505] pt-24 pb-20">
      {/* Page header */}
      <div className="relative py-12 mb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px"
             style={{ background: 'linear-gradient(90deg, transparent, rgba(229,9,20,0.3), transparent)' }} />
        <div className="container mx-auto px-4 relative">
          <span className="section-label">GRAFMOTORS KZO</span>
          <h1 className="section-title">
            КАТАЛО<span className="text-[#e50914]">Г</span>
          </h1>
          <p className="text-[#9ca3af] text-sm mt-3">
            {cars.length} автомобил{cars.length === 1 ? 'ь' : 'я'} в наличии · Қызылорда
          </p>
        </div>
      </div>

      {/* Filter bar (placeholder) */}
      <div className="container mx-auto px-4 mb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm
                           bg-[#e50914] text-white">
            Все авто
          </span>
          {['Sedan', 'В наличии', '2023–2025'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-sm
                         border border-white/10 text-[#9ca3af] cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Cars grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
}
