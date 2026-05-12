// TODO: admin CRUD for cars
// TODO: image upload storage
// TODO: authentication

import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Администратор | GRAFMOTORS KZO',
};

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-4 pt-20">
      <div className="glass-card p-10 max-w-md w-full text-center">
        {/* Icon */}
        <div className="w-16 h-16 bg-[#e50914]/10 border border-[#e50914]/20 rounded-sm flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-[#e50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        </div>

        <div className="inline-block px-3 py-1 bg-[#e50914]/10 border border-[#e50914]/20 text-[#e50914] text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm mb-4">
          В разработке
        </div>

        <h1 className="text-2xl font-black uppercase italic text-white mb-3">
          Панель администратора
        </h1>

        <p className="text-[#9ca3af] text-sm leading-relaxed mb-8">
          Раздел администрирования находится в разработке.
          Здесь будет доступно управление каталогом авто,
          загрузка фотографий и редактирование цен.
        </p>

        {/* Roadmap */}
        <div className="text-left space-y-2 mb-8">
          {[
            'CRUD автомобилей (добавить / изменить / удалить)',
            'Загрузка фотографий (S3 / Cloudinary)',
            'Управление ценами и характеристиками',
            'Авторизация (NextAuth / Supabase Auth)',
            'Подключение базы данных (Prisma + PostgreSQL)',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-[#9ca3af]">
              <span className="text-[#e50914] mt-0.5 shrink-0">○</span>
              {item}
            </div>
          ))}
        </div>

        <div className="neon-line mb-6" />

        <Link href="/" className="btn-outline w-full justify-center">
          ← Вернуться на сайт
        </Link>
      </div>
    </div>
  );
}
