export const PHONE = "+7 (960) 281-24-16";
export const PHONE_HREF = "tel:+79602812416";
export const VK_GROUP = "https://vk.ru/flowers_florist_spb";
export const VK_WRITE = "https://vk.me/flowers_florist_spb";
export const VK_FLORIST = "https://vk.ru/florist_andreeva_spb";
export const MAX_LINK = "https://vk.cc/d1C5kP";
export const ADDRESS = "Санкт-Петербург, ул. Ударников, 42";
export const HOURS = "Ежедневно с 09:00 до 21:00";

export interface Product {
  id: number;
  name: string;
  price: string;
  composition: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Букет №1 с альстромерией",
    price: "3 790 ₽",
    composition: ["Альстромерия", "Эуфорбия", "Рускус", "Фирменная упаковка"],
    image: "images/product-1.jpg",
  },
  {
    id: 2,
    name: "Букет №2 с хризантемой и голубой гипсофилой",
    price: "2 950 ₽",
    composition: ["Хризантема кустовая", "Гипсофила", "Рускус", "Фирменная упаковка"],
    image: "images/product-2.jpg",
  },
  {
    id: 3,
    name: "Букет №3 с кустовой розой и альстромерией",
    price: "4 250 ₽",
    composition: ["Кустовая роза", "Альстромерия", "Рускус", "Фирменная упаковка"],
    image: "images/product-3.jpg",
  },
  {
    id: 4,
    name: "Букет №4 с хризантемой и зелёной гипсофилой",
    price: "2 950 ₽",
    composition: ["Хризантема кустовая", "Гипсофила", "Рускус", "Фирменная упаковка"],
    image: "images/product-4.jpg",
  },
  {
    id: 5,
    name: "Букет №5 с хризантемой и лагурусом",
    price: "3 050 ₽",
    composition: ["Хризантема кустовая", "Лагурус", "Рускус", "Фирменная упаковка"],
    image: "images/product-5.jpg",
  },
  {
    id: 6,
    name: "Букет №6 с астрой",
    price: "5 160 ₽",
    composition: ["Астра", "Хризантема кустовая", "Хлопок", "Альстромерия", "Гипсофила", "Рускус"],
    image: "images/product-6.jpg",
  },
];

export const galleryImages: string[] = [
  "images/gallery-1.jpg",
  "images/gallery-2.jpg",
  "images/gallery-3.jpg",
  "images/gallery-4.jpg",
  "images/gallery-5.jpg",
  "images/gallery-6.jpg",
  "images/gallery-7.jpg",
  "images/gallery-8.jpg",
  "images/gallery-9.jpg",
  "images/gallery-10.jpg",
  "images/gallery-11.jpg",
];

export interface Article {
  title: string;
  date: string;
  excerpt: string;
  image: string;
}

export const articles: Article[] = [
  {
    title: "Сезонные цветы: почему стоит обращать на них внимание?",
    date: "21 октября 2026",
    excerpt:
      "При выборе букета полезно учитывать не только любимые оттенки, но и сезонность растений: новые сочетания, разнообразие ассортимента и свежие идеи для композиций.",
    image: "images/gallery-5.jpg",
  },
  {
    title: "3 совета по уходу за композицией на оазисе",
    date: "20 октября 2026",
    excerpt:
      "Получили цветочную композицию и хотите, чтобы она дольше сохраняла свежесть? Делимся простыми правилами ухода за флористической губкой.",
    image: "images/gallery-9.jpg",
  },
  {
    title: "Французская роза — цветок с особенным шармом",
    date: "16 сентября 2026",
    excerpt:
      "Пышный, слегка растрёпанный бутон, оттенки от молочного до пудрового — почему французские розы так часто выбирают для нежных и элегантных букетов.",
    image: "images/gallery-7.jpg",
  },
];
