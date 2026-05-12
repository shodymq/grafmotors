const items = [
  {
    icon: '🔥',
    title: 'Автокредит',
    desc: 'Быстрое одобрение кредита. Минимальный взнос от 20%. Срок до 72 месяцев.',
  },
  {
    icon: '🛡️',
    title: 'Сақтандыру',
    desc: 'Полное страхование авто от ведущих страховых компаний Казахстана.',
  },
  {
    icon: '🤝',
    title: 'Честная цена',
    desc: 'Никаких скрытых комиссий. Прозрачные условия сделки на каждом этапе.',
  },
  {
    icon: '🌍',
    title: '2 филиала',
    desc: 'Представлены в Қызылорде и Астане. Удобный сервис в любом городе.',
  },
  {
    icon: '📱',
    title: 'Онлайн-консультация',
    desc: 'Задайте любой вопрос в WhatsApp. Отвечаем быстро, работаем честно.',
  },
  {
    icon: '🏆',
    title: 'Авто в наличии',
    desc: 'Все автомобили готовы к выдаче. Тест-драйв по записи в любое время.',
  },
];

export default function Advantages() {
  return (
    <section className="py-20 bg-[#080808] relative overflow-hidden">
      {/* Bg accent */}
      <div className="absolute top-0 inset-x-0 h-px"
           style={{ background: 'linear-gradient(90deg, transparent, rgba(229,9,20,0.3), transparent)' }} />

      <div className="container mx-auto px-4">
        <div className="mb-12">
          <span className="section-label">Почему мы</span>
          <h2 className="section-title">
            НАШИ <span className="text-[#e50914]">ПРЕИМУЩЕСТВА</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div
              key={i}
              className="glass-card-hover shimmer-wrap p-6 flex flex-col gap-4"
            >
              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center text-2xl
                            bg-[#e50914]/10 border border-[#e50914]/20"
              >
                {item.icon}
              </div>
              <div>
                <h3 className="text-white font-black text-base uppercase italic tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-px"
           style={{ background: 'linear-gradient(90deg, transparent, rgba(229,9,20,0.2), transparent)' }} />
    </section>
  );
}
