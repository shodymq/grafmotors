# GRAFMOTORS KZO

Демо-сайт премиального автосалона **GRAFMOTORS KZO** в Қызылорде.  
Тёмный агрессивный дизайн, каталог авто, кредитный калькулятор, WhatsApp-интеграция.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)

---

## Стек

| Технология | Версия |
|---|---|
| Next.js (App Router) | 16 |
| React | 18 |
| TypeScript | 5 |
| Tailwind CSS | 3 |
| Turbopack | встроен |

---

## Запуск локально

```bash
# 1. Клонировать репо
git clone https://github.com/shodymq/grafmotors.git
cd grafmotors

# 2. Установить зависимости
npm install

# 3. Запустить dev-сервер
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000)

### Production build

```bash
npm run build
npm run start
```

---

## Страницы

| URL | Описание |
|---|---|
| `/` | Главная — Hero, каталог, преимущества, кредит, контакты |
| `/catalog` | Каталог всех автомобилей |
| `/cars/changan-eado-plus` | Changan Eado Plus 2025 |
| `/cars/chevrolet-monza` | Chevrolet Monza 2023 |
| `/admin` | Заготовка под панель администратора |

---

## Структура проекта

```
src/
├── app/
│   ├── page.tsx              # Главная
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Глобальные стили + кастомные эффекты
│   ├── catalog/page.tsx      # Каталог
│   ├── cars/[slug]/page.tsx  # Детальная страница авто
│   └── admin/page.tsx        # Заглушка админки
├── components/
│   ├── Header.tsx            # Навигация + мобильное меню
│   ├── Footer.tsx            # Футер
│   ├── Hero.tsx              # Hero-секция
│   ├── CarCard.tsx           # Карточка авто
│   ├── CarGallery.tsx        # Галерея фото
│   ├── CreditCalculator.tsx  # Кредитный калькулятор
│   ├── Advantages.tsx        # Преимущества
│   └── Contacts.tsx          # Контакты
└── data/
    └── cars.ts               # Данные авто (типизированные, TODO: заменить на БД)

public/
└── cars/
    ├── changan/              # Фото Changan Eado Plus
    └── chevrolet/            # Фото Chevrolet Monza
```

---

## Добавление нового авто

1. Скопировать фото в `public/cars/<brand>/`
2. Добавить объект в массив `cars` в `src/data/cars.ts`:

```typescript
{
  id: '3',
  slug: 'brand-model',
  title: 'Brand Model',
  brand: 'Brand',
  model: 'Model',
  year: 2025,
  price: 9_000_000,
  engine: '1.5',
  mileage: 'Уточняйте',
  transmission: 'Уточняйте',
  drive: 'Уточняйте',
  body: 'Седан',
  fuel: 'Бензин',
  description: 'Описание...',
  status: 'В наличии',
  coverImage: '/cars/brand/1.jpg',
  images: ['/cars/brand/1.jpg', ...],
  whatsappText: 'Здравствуйте! Интересуюсь насчет...',
}
```

---

## Планируемые доработки

- [ ] База данных (Prisma + PostgreSQL / Supabase)
- [ ] Панель администратора (CRUD авто, загрузка фото)
- [ ] Авторизация (NextAuth)
- [ ] Загрузка изображений (Cloudinary / S3)
- [ ] Форма заявки на кредит
- [ ] SEO + sitemap

---

## Контакты автосалона

**GRAFMOTORS KZO**  
📍 Қызылорда, Астана 87  
📞 [+7 700 881 00 01](tel:+77008810001)  
💬 [WhatsApp](https://wa.me/77008810001)  
📸 [@kzografmotors](https://instagram.com/kzografmotors)
