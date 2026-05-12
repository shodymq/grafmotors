import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getCarBySlug, cars, formatPrice } from '@/data/cars';
import CarGallery from '@/components/CarGallery';
import CreditCalculator from '@/components/CreditCalculator';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return cars.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) return { title: 'Авто не найдено' };
  return {
    title: `${car.title} ${car.year} — ${formatPrice(car.price)} | GRAFMOTORS KZO`,
    description: `${car.title} ${car.year} года. Цена ${formatPrice(car.price)}. ${car.description}`,
  };
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params;
  const car = getCarBySlug(slug);
  if (!car) notFound();

  const waUrl = `https://wa.me/77008810001?text=${encodeURIComponent(car.whatsappText)}`;
  const testDriveText = encodeURIComponent(
    `Здравствуйте! Хочу записаться на тест-драйв ${car.title} ${car.year} года.`
  );

  const specItems = [
    { label: 'Год', value: car.year.toString() },
    { label: 'Двигатель', value: `${car.engine}L` },
    { label: 'Пробег', value: car.mileage },
    { label: 'КПП', value: car.transmission },
    { label: 'Привод', value: car.drive },
    { label: 'Кузов', value: car.body },
    { label: 'Топливо', value: car.fuel },
    { label: 'Статус', value: car.status },
  ];

  return (
    <div className="min-h-screen bg-[#050505] pt-20 pb-20">
      {/* Back */}
      <div className="container mx-auto px-4 py-6">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-[#9ca3af] hover:text-white text-xs uppercase tracking-widest font-bold transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Назад в каталог
        </Link>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-14">
          {/* Gallery — 3/5 */}
          <div className="lg:col-span-3">
            <CarGallery images={car.images} title={car.title} />
          </div>

          {/* Info — 2/5 */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Title & price */}
            <div>
              <div className="inline-block px-2.5 py-1 bg-[#e50914]/20 border border-[#e50914]/30 text-[#e50914] text-[10px] font-bold uppercase tracking-widest rounded-sm mb-3">
                {car.status}
              </div>
              <h1 className="text-3xl md:text-4xl font-black uppercase italic leading-none text-white mb-1">
                {car.title}
              </h1>
              <p className="text-[#9ca3af] text-sm mb-4">{car.year} год · {car.body}</p>
              <div
                className="text-[#e50914] font-black text-4xl"
                style={{ textShadow: '0 0 30px rgba(229,9,20,0.3)' }}
              >
                {formatPrice(car.price)}
              </div>
            </div>

            {/* Specs grid */}
            <div className="grid grid-cols-2 gap-2">
              {specItems.map((s) => (
                <div key={s.label} className="spec-pill">
                  <span className="text-[10px] text-[#9ca3af] uppercase tracking-wider">{s.label}</span>
                  <span className="text-white text-sm font-bold">{s.value}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="glass-card p-4">
              <p className="text-sm text-[#9ca3af] leading-relaxed">{car.description}</p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center"
              >
                <WaIcon className="w-4 h-4 mr-2" />
                Написать о цене в WhatsApp
              </a>
              <a
                href={`https://wa.me/77008810001?text=${testDriveText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-testdrive justify-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                Записаться на тест-драйв
              </a>
              <Link href="/catalog" className="btn-ghost justify-center">
                Смотреть другие авто
              </Link>
            </div>
          </div>
        </div>

        {/* Credit calculator */}
        <div className="mb-14">
          <div className="mb-8">
            <span className="section-label">Рассчитайте</span>
            <h2 className="section-title">
              КРЕДИТНЫЙ <span className="text-[#e50914]">КАЛЬКУЛЯТОР</span>
            </h2>
          </div>
          <CreditCalculator defaultPrice={car.price} />
        </div>

        {/* Bottom CTA banner */}
        <div className="glass-card p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-black text-xl uppercase italic mb-1">
              Интересует {car.title}?
            </h3>
            <p className="text-[#9ca3af] text-sm">
              Напишите нам прямо сейчас — уточним цену, наличие и условия.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp shrink-0"
          >
            <WaIcon className="w-4 h-4 mr-2" />
            Написать в WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function WaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
