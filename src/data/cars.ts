// TODO: replace static cars with database query
// TODO: admin CRUD for cars
// TODO: image upload storage

export interface Car {
  id: string;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  engine: string;
  mileage: string;
  transmission: string;
  drive: string;
  body: string;
  fuel: string;
  description: string;
  status: string;
  coverImage: string;
  images: string[];
  whatsappText: string;
}

export const cars: Car[] = [
  {
    id: '1',
    slug: 'changan-eado-plus',
    title: 'Changan Eado Plus',
    brand: 'Changan',
    model: 'Eado Plus',
    year: 2025,
    price: 8_900_000,
    engine: '1.5',
    mileage: 'Уточняйте',
    transmission: 'Уточняйте',
    drive: 'Уточняйте',
    body: 'Седан',
    fuel: 'Бензин',
    description:
      'Кең, заманауи интерьер. Жайлылық пен технологияның үйлесімі.',
    status: 'В наличии',
    coverImage: '/cars/changan/1.jpg',
    images: [
      '/cars/changan/1.jpg',
      '/cars/changan/684245704_18101889454985285_3395313442032955122_n.jpg',
      '/cars/changan/686396367_18101889640985285_5306655887569814717_n.jpg',
      '/cars/changan/688936875_18101889619985285_830553791215323842_n.jpg',
      '/cars/changan/658950844_18101889625985285_2336768769055405355_n.jpg',
      '/cars/changan/686521572_18101889601985285_1074996302324209305_n.jpg',
      '/cars/changan/694128320_18101889646985285_5342405998053339018_n.jpg',
      '/cars/changan/689562166_18101889589985285_8988968411057088804_n.jpg',
      '/cars/changan/685981068_18101889634985285_5661526407877589989_n.jpg',
    ],
    whatsappText:
      'Здравствуйте! Интересуюсь насчет Changan Eado Plus 2025 года. Подскажите, пожалуйста, актуальную цену, комплектацию и условия кредита.',
  },
  {
    id: '2',
    slug: 'chevrolet-monza',
    title: 'Chevrolet Monza',
    brand: 'Chevrolet',
    model: 'Monza',
    year: 2023,
    price: 8_200_000,
    engine: '1.5',
    mileage: 'Уточняйте',
    transmission: 'Уточняйте',
    drive: 'Уточняйте',
    body: 'Седан',
    fuel: 'Бензин',
    description:
      'Кең, заманауи интерьер. Жайлылық пен технологияның үйлесімі.',
    status: 'В наличии',
    coverImage: '/cars/chevrolet/1.jpg',
    images: [
      '/cars/chevrolet/1.jpg',
      '/cars/chevrolet/684598896_18101868748985285_8945975017996577708_n.jpg',
      '/cars/chevrolet/687704820_18101868697985285_1720110600337639612_n.jpg',
      '/cars/chevrolet/685675433_18101868715985285_582749119043750510_n.jpg',
      '/cars/chevrolet/685830746_18101868727985285_2836453300017478257_n.jpg',
      '/cars/chevrolet/685644539_18101868739985285_3724655481547992906_n.jpg',
      '/cars/chevrolet/686942376_18101868766985285_390346485313304784_n.jpg',
      '/cars/chevrolet/688443245_18101868718985285_7726155902562142430_n.jpg',
      '/cars/chevrolet/688827375_18101868688985285_356972129551292831_n.jpg',
      '/cars/chevrolet/686954239_18101868757985285_6224224035226658220_n.jpg',
    ],
    whatsappText:
      'Здравствуйте! Интересуюсь насчет Chevrolet Monza 2023 года. Подскажите, пожалуйста, актуальную цену, комплектацию и условия кредита.',
  },
];

export function getCarBySlug(slug: string): Car | undefined {
  return cars.find((c) => c.slug === slug);
}

export function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU') + ' ₸';
}
