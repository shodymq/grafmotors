import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#030303] border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-[#e50914] flex items-center justify-center rounded-sm">
                <span className="text-white font-black text-sm">GM</span>
              </div>
              <div>
                <div className="text-white font-black text-sm uppercase tracking-widest">GRAFMOTORS</div>
                <div className="text-[#e50914] font-bold text-[10px] uppercase tracking-[0.3em]">KZO</div>
              </div>
            </div>
            <p className="text-[#9ca3af] text-sm leading-relaxed mb-4">
              Автосалон нового уровня в Қызылорде.<br />
              Автокредит, сақтандыру, сату және сатып алу.
            </p>
            <p className="text-[#9ca3af] text-xs">
              🌍 Қазақстан бойынша 2 филиал
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.25em] mb-5">Навигация</h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Главная' },
                { href: '/catalog', label: 'Каталог' },
                { href: '/#credit', label: 'Кредитование' },
                { href: '/#contacts', label: 'Контакты' },
                { href: '/admin', label: 'Администратор' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[#9ca3af] hover:text-[#e50914] text-sm transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-[0.25em] mb-5">Контакты</h4>
            <ul className="space-y-3 text-sm text-[#9ca3af]">
              <li className="flex items-start gap-2">
                <span className="text-[#e50914] mt-0.5">📍</span>
                <span>Астана 87, Қызылорда</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#e50914]">📞</span>
                <a href="tel:+77008810001" className="hover:text-white transition-colors">+7 700 881 00 01</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#25D366]">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                <a
                  href="https://wa.me/77008810001"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#e4405f]">📸</span>
                <a
                  href="https://instagram.com/kzografmotors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#e4405f] transition-colors"
                >
                  @kzografmotors
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="neon-line mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#9ca3af]">
          <p>© {year} GRAFMOTORS KZO. Все права защищены.</p>
          <p className="text-center">🔥 Автокредит және сақтандыру &nbsp;·&nbsp; 🇰🇿 Сату және сатып алу</p>
        </div>
      </div>
    </footer>
  );
}
